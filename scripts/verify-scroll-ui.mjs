// 生产构建的项目目录回归检查，仅启动独立 Chromium Headless Shell。
// 先执行 npm run build 与 npm run preview -- --port 3101，再运行本脚本。
// 可用 UI_QA_URL / UI_QA_OUTPUT / BROWSER_QA_RUNTIME 覆盖本机配置。
import { mkdir, writeFile } from 'node:fs/promises';
import { homedir, tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const runtimePath = process.env.BROWSER_QA_RUNTIME
  || resolve(homedir(), '.codex/tools/browser-qa/runtime.mjs');
const { withManagedBrowser } = await import(pathToFileURL(runtimePath).href);
const output = process.env.UI_QA_OUTPUT || resolve(tmpdir(), 'cduyzh-projects-qa');
const baseUrl = new URL(process.env.UI_QA_URL || 'http://127.0.0.1:3101/');
const linuxDoUrl = 'https://linux.do/u/cduyzh/summary';
const checks = [];
const pageErrors = [];
const consoleErrors = [];
const failedResponses = [];
const expectedProjectSlugs = [
  'iscreenshot', 'mac-translator', 'cards-score',
  'hsr-archive', 'hsr-trend', 'hsr-action-lab', 'panda-svg',
];
const categorySlugs = [
  expectedProjectSlugs,
  ['iscreenshot', 'mac-translator'],
  ['panda-svg'],
  ['hsr-archive', 'hsr-trend', 'hsr-action-lab'],
  ['cards-score'],
];

await mkdir(output, { recursive: true });

function record(name, pass, evidence) {
  const result = { name, pass, evidence };
  checks.push(result);
  console.log(JSON.stringify(result));
}

async function check(name, evaluate) {
  try {
    const result = await evaluate();
    record(name, result.pass, result.evidence);
  } catch (error) {
    record(name, false, error.message);
  }
}

function sameValues(actual, expected) {
  return actual.length === expected.length
    && actual.every((value, index) => value === expected[index]);
}

async function projectSlugs(page) {
  return page.locator('#projects-list article').evaluateAll((articles) => (
    articles.map((article) => article.id.replace('project-card-', ''))
  ));
}

async function capture(page, filename) {
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.screenshot({ path: resolve(output, filename), fullPage: true, animations: 'disabled' });
}

async function layoutEvidence(page) {
  return page.evaluate(() => {
    const viewport = window.innerWidth;
    const overflowing = [...document.querySelectorAll(
      '#main-navbar, #nav-brand-logo, .chrome-nav, .chrome-language, #nav-github, #hero h1, .portfolio-hero-art, #projects, .projects-card, .projects-filters button, #contact, .contact-channel, .footer-section',
    )].flatMap((element) => {
      const rect = element.getBoundingClientRect();
      if (rect.width === 0 || (rect.left >= -1 && rect.right <= viewport + 1)) return [];
      return [{ selector: element.id || element.className, left: rect.left, right: rect.right }];
    });
    const navigationItems = [...document.querySelectorAll(
      '.chrome-brand > *, .chrome-nav > .chrome-nav-link, .chrome-language, #nav-github',
    )].map((element) => ({ element, rect: element.getBoundingClientRect() }))
      .filter(({ rect }) => rect.width > 0 && rect.height > 0);
    const navigationOverlaps = navigationItems.flatMap((item, index) => (
      navigationItems.slice(index + 1).filter((other) => (
        Math.min(item.rect.right, other.rect.right) - Math.max(item.rect.left, other.rect.left) > 1
        && Math.min(item.rect.bottom, other.rect.bottom) - Math.max(item.rect.top, other.rect.top) > 1
      )).map((other) => [item.element.textContent || item.element.tagName, other.element.textContent || other.element.tagName])
    ));
    const headerBottom = document.querySelector('#main-navbar').getBoundingClientRect().bottom;
    const heroContentTop = document.querySelector('.portfolio-kicker').getBoundingClientRect().top;
    return {
      viewport,
      scrollWidth: document.documentElement.scrollWidth,
      overflowing,
      navigationOverlaps,
      headerBottom,
      heroContentTop,
      headings: [...document.querySelectorAll('.projects-card-content > h3')].filter((heading) => (
        heading.scrollWidth > heading.clientWidth + 1
      )).map((heading) => heading.textContent),
    };
  });
}

try {
  await withManagedBrowser(async ({ browser, context, signal }) => {
    await context.route('https://cloud.umami.is/**', (route) => route.abort());
    await context.route('https://umami.cduyzh.top/**', (route) => route.abort());
    const page = await context.newPage();
    page.setDefaultTimeout(8000);
    page.on('pageerror', (error) => pageErrors.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error' && !message.text().includes('Failed to load resource')) {
        consoleErrors.push(message.text());
      }
    });
    page.on('response', (response) => {
      if (response.url().startsWith(baseUrl.origin) && response.status() >= 400) {
        failedResponses.push({ status: response.status(), url: response.url() });
      }
    });

    const locales = [
      { path: './', lang: 'zh-CN', suffix: '/', other: 'EN' },
      { path: 'en.html', lang: 'en', suffix: '/en.html', other: '中' },
    ];

    for (const locale of locales) {
      signal.throwIfAborted();
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(new URL(locale.path, baseUrl).href, { waitUntil: 'networkidle' });
      await page.locator('#projects-list article').first().waitFor();
      await page.waitForFunction(() => !document.getElementById('initial-loader'));

      await check(`${locale.lang} localized document and canonical`, async () => {
        const evidence = await page.evaluate(() => ({
          lang: document.documentElement.lang,
          h1: [...document.querySelectorAll('h1')].map((heading) => heading.textContent),
          canonical: document.querySelector('link[rel="canonical"]')?.href,
          ogUrl: document.querySelector('meta[property="og:url"]')?.content,
          alternates: [...document.querySelectorAll('link[hreflang]')].map((link) => [link.hreflang, link.href]),
        }));
        const canonical = new URL(evidence.canonical);
        return {
          pass: evidence.lang === locale.lang && evidence.h1.length === 1
            && evidence.h1[0].trim().length > 0 && canonical.pathname === locale.suffix
            && evidence.ogUrl === evidence.canonical
            && evidence.alternates.some(([lang, url]) => lang === locale.lang && url === evidence.canonical),
          evidence,
        };
      });

      await check(`${locale.lang} all released projects visible initially`, async () => {
        const slugs = await projectSlugs(page);
        return { pass: sameValues(slugs, expectedProjectSlugs), evidence: slugs };
      });

      await check(`${locale.lang} unpublished apps are absent from page and metadata`, async () => {
        const html = await page.content();
        const matches = html.match(/DiskSweep|MediaForge/gi) || [];
        return { pass: matches.length === 0, evidence: matches };
      });

      await check(`${locale.lang} contact channels expose profiles and copyable accounts`, async () => {
        const evidence = await page.locator('#contact .contact-channel').evaluateAll((channels) => channels.map((channel) => ({
          name: channel.querySelector('.contact-channel-name')?.textContent.trim(),
          handle: channel.querySelector('.contact-channel-handle')?.textContent.trim(),
          href: channel.getAttribute('href'),
          copyable: channel.tagName === 'BUTTON' && !channel.disabled,
        })));
        const names = evidence.map((channel) => channel.name).join(' ');
        return {
          pass: evidence.length === 6
            && [/GitHub/i, /Email|邮箱/i, /推特|Twitter/i, /微信|WeChat/i, /B\s*站|Bilibili/i, /公众号|WeChat Official Account/i].every((pattern) => pattern.test(names))
            && evidence.every((channel) => channel.handle && (channel.copyable || /^(https:\/\/|mailto:)/.test(channel.href || '')))
            && evidence.some((channel) => channel.href === 'https://space.bilibili.com/21083720')
            && evidence.some((channel) => channel.name === 'LINUX DO' && channel.handle === '@cduyzh' && channel.href === linuxDoUrl)
            && evidence.some((channel) => channel.copyable && channel.handle === 'cduyzh')
            && evidence.some((channel) => channel.copyable && channel.handle.includes('@')),
          evidence,
        };
      });

      await check(`${locale.lang} account copy reports success and failure`, async () => {
        const copyButton = page.locator('#contact button.contact-channel').first();
        await page.evaluate(() => {
          window.__uiQaClipboard = Object.getOwnPropertyDescriptor(navigator, 'clipboard');
          window.__uiQaCopiedText = null;
          Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async (text) => { window.__uiQaCopiedText = text; } } });
        });
        try {
          await copyButton.click();
          await page.waitForFunction(() => Boolean(document.querySelector('.contact-copy-status')?.textContent.trim()));
          const success = await page.evaluate(() => ({
            copiedText: window.__uiQaCopiedText,
            notice: document.querySelector('.contact-copy-status')?.textContent.trim(),
          }));
          await page.evaluate(() => {
            Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async () => { throw new Error('UI QA denied clipboard'); } } });
          });
          await copyButton.click();
          await page.waitForFunction(() => /失败|failed/i.test(document.querySelector('.contact-copy-status')?.textContent || ''));
          const failure = await page.locator('.contact-copy-status').textContent();
          return { pass: Boolean(success.copiedText) && /已复制|copied/i.test(success.notice) && /失败|failed/i.test(failure), evidence: { success, failure } };
        } finally {
          await page.evaluate(() => {
            if (window.__uiQaClipboard) Object.defineProperty(navigator, 'clipboard', window.__uiQaClipboard);
            else delete navigator.clipboard;
            delete window.__uiQaClipboard;
            delete window.__uiQaCopiedText;
          });
          await page.reload({ waitUntil: 'networkidle' });
        }
      });

      await check(`${locale.lang} schema matches visible catalog`, async () => {
        const evidence = await page.evaluate(() => {
          const graphs = [...document.querySelectorAll('script[type="application/ld+json"]')]
            .flatMap((script) => {
              const value = JSON.parse(script.textContent);
              return value['@graph'] || [value];
            });
          const website = graphs.find((entity) => entity['@type'] === 'WebSite');
          return {
            schemaNames: (website?.hasPart || []).map((project) => project.name),
            visibleNames: [...document.querySelectorAll('.projects-card-content > h3')].map((heading) => heading.textContent),
            hasFaq: Boolean(document.getElementById('faq')) || graphs.some((entity) => entity['@type'] === 'FAQPage'),
          };
        });
        return { pass: sameValues(evidence.visibleNames, evidence.schemaNames) && !evidence.hasFaq, evidence };
      });

      await check(`${locale.lang} meaningful, loaded project images`, async () => {
        await page.locator('.projects-cover img').evaluateAll((images) => {
          images.forEach((image) => { image.loading = 'eager'; });
        });
        await page.waitForFunction(() => [...document.querySelectorAll('#hero img, .projects-cover img')]
          .every((image) => image.complete && image.naturalWidth > 0));
        const evidence = await page.locator('.portfolio-hero-art img, .projects-cover img').evaluateAll((images) => (
          images.map((image) => ({ alt: image.alt, width: image.naturalWidth, src: image.getAttribute('src') }))
        ));
        return { pass: evidence.every((image) => image.alt.trim() && image.width > 0), evidence };
      });

      await check(`${locale.lang} project actions have destinations`, async () => {
        const evidence = await page.locator('#projects-list article').evaluateAll((articles) => articles.map((article) => ({
          id: article.id,
          links: [...article.querySelectorAll('a')].map((link) => link.href),
          qr: Boolean(article.querySelector('button[aria-haspopup="dialog"]')),
        })));
        return { pass: evidence.every((article) => article.qr || article.links.some((href) => href.startsWith('https://'))), evidence };
      });

      const filters = page.locator('.projects-filters button');
      await check(`${locale.lang} category controls filter released projects`, async () => {
        const evidence = [];
        for (let index = 0; index < categorySlugs.length; index += 1) {
          signal.throwIfAborted();
          await filters.nth(index).click();
          const slugs = await projectSlugs(page);
          const selected = await filters.nth(index).getAttribute('aria-pressed');
          evidence.push({ label: await filters.nth(index).innerText(), slugs, selected });
        }
        await filters.first().click();
        return {
          pass: evidence.every((category, index) => category.selected === 'true'
            && sameValues(category.slugs, categorySlugs[index])),
          evidence,
        };
      });

      await check(`${locale.lang} QR dialog supports keyboard and restores focus`, async () => {
        const trigger = page.locator('#project-card-cards-score button[aria-haspopup="dialog"]');
        const previousOverflow = await page.evaluate(() => getComputedStyle(document.documentElement).overflow);
        await trigger.click();
        const dialog = page.locator('dialog[open]');
        await dialog.waitFor({ state: 'visible' });
        const opened = await dialog.evaluate((element) => ({
          modal: element.matches(':modal'),
          focusedWithin: element.contains(document.activeElement),
          labelled: Boolean(document.getElementById(element.getAttribute('aria-labelledby'))),
          scrollLocked: getComputedStyle(document.documentElement).overflow === 'hidden',
        }));
        const focusSteps = [];
        for (let step = 0; step < 4; step += 1) {
          await page.keyboard.press('Tab');
          focusSteps.push(await dialog.evaluate((element) => element.contains(document.activeElement) || document.activeElement === document.body));
        }
        await page.keyboard.press('Escape');
        await page.waitForFunction(() => !document.querySelector('dialog[open]'));
        const restored = await trigger.evaluate((element) => element === document.activeElement);
        const scrollRestored = await page.evaluate((previous) => getComputedStyle(document.documentElement).overflow === previous, previousOverflow);
        return { pass: Object.values(opened).every(Boolean) && focusSteps.every(Boolean) && restored && scrollRestored, evidence: { opened, focusSteps, restored, scrollRestored } };
      });

      for (const width of [320, 375, 768, 1024, 1440]) {
        signal.throwIfAborted();
        await page.setViewportSize({ width, height: 900 });
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
        await check(`${locale.lang} ${width}px layout fits viewport`, async () => {
          const evidence = await layoutEvidence(page);
          return { pass: evidence.scrollWidth <= width + 1 && evidence.overflowing.length === 0
            && evidence.navigationOverlaps.length === 0 && evidence.heroContentTop >= evidence.headerBottom
            && evidence.headings.length === 0, evidence };
        });
      }
      await capture(page, `${locale.lang}-desktop.png`);

      await page.setViewportSize({ width: 375, height: 812 });
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
      await check(`${locale.lang} mobile language and GitHub controls are reachable`, async () => {
        const evidence = await page.locator('.chrome-language a, #nav-github').evaluateAll((links) => links.map((link) => {
          const rect = link.getBoundingClientRect();
          return { text: link.textContent, href: link.getAttribute('href'), width: rect.width, height: rect.height,
            visible: rect.top >= 0 && rect.bottom <= innerHeight && rect.left >= 0 && rect.right <= innerWidth };
        }));
        return { pass: evidence.length === 3 && evidence.every((link) => link.visible && link.width >= 44 && link.height >= 44 && link.href), evidence };
      });

      await check(`${locale.lang} desktop and mobile macOS filters preserve layout`, async () => {
        const evidence = [];
        await filters.nth(1).click();
        for (const width of [1440, 375]) {
          await page.setViewportSize({ width, height: 900 });
          const bounds = await page.locator('#projects-list').evaluate((grid) => {
            const rect = grid.getBoundingClientRect();
            return { grid: { left: rect.left, width: rect.width }, cards: [...grid.querySelectorAll('article')].map((article) => {
              const card = article.getBoundingClientRect();
              return { left: card.left, width: card.width };
            }) };
          });
          evidence.push({ width, ...bounds });
        }
        await filters.first().click();
        const desktop = evidence[0], mobile = evidence[1];
        return { pass: desktop.cards.length === 2 && new Set(desktop.cards.map((card) => Math.round(card.left))).size >= 2
          && mobile.cards.length === 2 && mobile.cards.every((card) => Math.abs(card.left - mobile.grid.left) <= 1 && Math.abs(card.width - mobile.grid.width) <= 1), evidence };
      });
      await capture(page, `${locale.lang}-mobile.png`);

      for (const width of [375, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        await check(`${locale.lang} ${width}px text at 200% remains readable`, async () => {
          const originalStyles = await page.evaluate(() => {
            const entries = [...document.querySelectorAll('#main-navbar *, #hero *, #projects *, #contact *')]
              .filter((element) => [...element.childNodes].some((child) => child.nodeType === Node.TEXT_NODE && child.textContent.trim()))
              .map((element, index) => ({ element, index, style: element.getAttribute('style'), size: Number.parseFloat(getComputedStyle(element).fontSize) }));
            entries.forEach(({ element, index, size }) => {
              element.setAttribute('data-ui-qa-font', String(index));
              element.style.fontSize = `${size * 2}px`;
            });
            return entries.map(({ index, style }) => ({ index, style }));
          });
          try {
            const layout = await layoutEvidence(page);
            await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
            await page.screenshot({ path: resolve(output, `${locale.lang}-text200-${width}.png`), animations: 'disabled' });
            const clipped = await page.locator('#hero h1, .projects-card-content > h3, .projects-filters button, .chrome-language a, #nav-github, .projects-card-action a, .projects-card-action button, .contact-channel-name, .contact-channel-handle')
              .evaluateAll((elements) => elements.filter((element) => element.clientWidth > 0
                && (element.scrollWidth > element.clientWidth + 1 || (['hidden', 'clip'].includes(getComputedStyle(element).overflowY) && element.scrollHeight > element.clientHeight + 1)))
                .map((element) => ({ text: element.textContent, width: element.clientWidth, scrollWidth: element.scrollWidth, height: element.clientHeight, scrollHeight: element.scrollHeight })));
            return { pass: layout.scrollWidth <= width + 1 && layout.overflowing.length === 0
              && layout.navigationOverlaps.length === 0 && layout.heroContentTop >= layout.headerBottom
              && clipped.length === 0, evidence: { layout, clipped } };
          } finally {
            await page.evaluate((originals) => {
              originals.forEach(({ index, style }) => {
                const element = document.querySelector(`[data-ui-qa-font="${index}"]`);
                if (!element) return;
                if (style === null) element.removeAttribute('style');
                else element.setAttribute('style', style);
                element.removeAttribute('data-ui-qa-font');
              });
            }, originalStyles);
          }
        });
      }

      await page.emulateMedia({ reducedMotion: 'reduce' });
      await check(`${locale.lang} reduced motion leaves visible project content`, async () => {
        await page.locator('#project-card-iscreenshot').scrollIntoViewIfNeeded();
        const evidence = await page.locator('#project-card-iscreenshot').evaluate((element) => {
          const style = getComputedStyle(element);
          return { opacity: style.opacity, animation: style.animationName, transition: style.transitionDuration };
        });
        return { pass: Number(evidence.opacity) === 1 && evidence.animation === 'none' && evidence.transition.split(',').every((duration) => Number.parseFloat(duration) === 0), evidence };
      });
      await page.emulateMedia({ reducedMotion: 'no-preference' });

      await page.setViewportSize({ width: 375, height: 812 });
      await check(`${locale.lang} mobile language link navigates to canonical translation`, async () => {
        const languageLink = page.locator('.chrome-language a')
          .filter({ hasText: locale.other }).first();
        const href = await languageLink.getAttribute('href');
        await languageLink.click();
        const expectedLang = locale.lang === 'en' ? 'zh-CN' : 'en';
        await page.waitForFunction((lang) => document.documentElement.lang === lang, expectedLang);
        const expectedPath = locale.lang === 'en' ? '/' : '/en.html';
        return { pass: Boolean(href) && new URL(page.url()).pathname === expectedPath, evidence: { href, destination: page.url() } };
      });
    }

    const noJsContext = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 375, height: 812 } });
    try {
      const staticPage = await noJsContext.newPage();
      for (const locale of locales) {
        signal.throwIfAborted();
        await staticPage.goto(new URL(locale.path, baseUrl).href, { waitUntil: 'networkidle' });
        await check(`${locale.lang} no-JS page exposes all project content and locale navigation`, async () => {
          const slugs = await projectSlugs(staticPage);
          const visible = await staticPage.locator('.projects-card-content > h3').evaluateAll((headings) => headings.every((heading) => {
            const style = getComputedStyle(heading);
            return style.visibility !== 'hidden' && style.display !== 'none' && Number(style.opacity) > 0 && heading.getBoundingClientRect().height > 0;
          }));
          const languageLink = staticPage.locator('.chrome-language a').filter({ hasText: locale.other }).first();
          const contactNames = await staticPage.locator('#contact .contact-channel-name').allTextContents();
          await languageLink.click();
          const expectedPath = locale.lang === 'en' ? '/' : '/en.html';
          return { pass: sameValues(slugs, expectedProjectSlugs) && visible && contactNames.length === 6 && contactNames.includes('LINUX DO') && new URL(staticPage.url()).pathname === expectedPath,
            evidence: { slugs, visible, contactNames, destination: staticPage.url() } };
        });
      }
    } finally {
      await noJsContext.close();
    }

    record('no runtime or hydration errors', pageErrors.length === 0 && consoleErrors.length === 0, { pageErrors, consoleErrors });
    record('no failed local page or asset responses', failedResponses.length === 0, failedResponses);
  }, { timeoutMs: 120000 });
} catch (error) {
  record('verification run completes', false, error.stack || error.message);
} finally {
  await writeFile(resolve(output, 'results-final.json'), JSON.stringify(checks, null, 2));
}

if (checks.length === 0 || checks.some((result) => !result.pass)) process.exitCode = 1;
