import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const origin = 'https://www.cduyzh.top';
const locales = [
  { file: 'index.html', lang: 'zh-CN', url: `${origin}/` },
  { file: 'en.html', lang: 'en', url: `${origin}/en.html` },
];
const expectedProjectSlugs = [
  'iscreenshot', 'mac-translator', 'cards-score', 'hsr-archive',
  'hsr-trend', 'hsr-action-lab', 'panda-svg',
];
const hiddenProjectPattern = /DiskSweep|MediaForge/i;
const decodeText = value => value.replace(/<[^>]*>|<!--.*?-->/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

export function verifyBuild(directory = 'dist') {
  const root = path.resolve(directory);
  const catalogs = [];
  const projectNames = [];
  for (const locale of locales) {
    const html = readFileSync(path.join(root, locale.file), 'utf8');
    const label = locale.file;
    assert.ok(!hiddenProjectPattern.test(html), `${label} unpublished apps excluded from HTML, metadata and schema`);
    assert.ok(html.includes(`<html lang="${locale.lang}">`), `${label} document language`);
    assert.equal([...html.matchAll(/<h1\b/g)].length, 1, `${label} must have one H1`);
    assert.ok(html.includes(`<link rel="canonical" href="${locale.url}"`), `${label} self canonical`);
    assert.ok(html.includes(`property="og:url" content="${locale.url}"`), `${label} Open Graph URL`);
    for (const alternate of locales) {
      assert.ok(html.includes(`hreflang="${alternate.lang}" href="${alternate.url}"`), `${label} alternate ${alternate.lang}`);
    }
    assert.ok(html.includes('hreflang="x-default"'), `${label} default alternate`);
    assert.ok(html.includes(`hreflang="x-default" href="${origin}/en.html"`), `${label} consistent default alternate`);
    const graph = JSON.parse(html.match(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1] ?? '{}')['@graph'];
    assert.ok(Array.isArray(graph), `${label} JSON-LD graph`);
    const site = graph.find(entity => entity['@type'] === 'WebSite');
    const page = graph.find(entity => entity['@type'] === 'CollectionPage');
    const person = graph.find(entity => entity['@type'] === 'Person');
    const profile = graph.find(entity => entity['@type'] === 'ProfilePage');
    const faq = graph.find(entity => entity['@type'] === 'FAQPage');
    assert.equal(person?.['@id'], `${origin}/#person`, `${label} stable author identity`);
    assert.equal(site?.publisher?.['@id'], person?.['@id'], `${label} publisher identity`);
    assert.equal(page?.url, locale.url, `${label} CollectionPage URL`);
    assert.equal(profile?.mainEntity?.['@id'], person?.['@id'], `${label} ProfilePage author identity`);
    assert.equal(profile?.url, locale.url, `${label} ProfilePage URL`);
    assert.equal(faq?.url, `${locale.url}#faq`, `${label} FAQPage URL`);
    const faqHtml = html.match(/<section\b[^>]*\bid="faq"[^>]*>([\s\S]*?)<\/section>/)?.[1];
    assert.ok(faqHtml, `${label} visible FAQ section exists`);
    const visibleFaq = [...faqHtml.matchAll(/<details\b[^>]*\bid="([^"]+)"[^>]*>\s*<summary>([\s\S]*?)<\/summary>\s*<p>([\s\S]*?)<\/p>\s*<\/details>/g)]
      .map(([, id, question, answer]) => ({ id, question: decodeText(question), answer: decodeText(answer) }));
    assert.ok(visibleFaq.length > 0, `${label} native FAQ disclosures are prerendered`);
    assert.deepEqual(visibleFaq.map(entry => entry.question), faq?.mainEntity?.map(entry => entry.name), `${label} visible FAQ questions match schema`);
    assert.deepEqual(visibleFaq.map(entry => entry.answer), faq?.mainEntity?.map(entry => entry.acceptedAnswer?.text), `${label} visible FAQ answers match schema`);
    assert.deepEqual(visibleFaq.map(entry => `${locale.url}#${entry.id}`), faq?.mainEntity?.map(entry => entry['@id']), `${label} FAQ anchors match schema`);
    const projects = site?.hasPart;
    assert.ok(projects?.length > 0, `${label} projects schema`);
    const ids = [...html.matchAll(/<article\b[^>]*\bid="project-card-([^"]+)"/g)].map(match => match[1]);
    assert.equal(new Set(ids).size, ids.length, `${label} unique project anchors`);
    assert.deepEqual(ids, expectedProjectSlugs, `${label} expected public project catalog`);
    assert.deepEqual(ids, projects.map(project => project['@id'].split('#project-card-')[1]), `${label} visible projects match schema`);
    const headings = [...html.matchAll(/<h3\b[^>]*\bid="project-title-[^"]+"[^>]*>([\s\S]*?)<\/h3>/g)].map(match => decodeText(match[1]));
    assert.deepEqual(headings, projects.map(project => project.name), `${label} visible project names match schema`);
    assert.equal(page.mainEntity.numberOfItems, ids.length, `${label} ItemList count`);
    assert.equal(page.mainEntity.itemListElement.length, ids.length, `${label} ItemList entries`);
    for (const project of projects) {
      assert.ok(html.includes(`id="${project['@id'].split('#')[1]}"`), `${label} schema anchor exists`);
      assert.ok(project.url?.startsWith('https://'), `${label} public project URL`);
    }
    for (const match of html.matchAll(/<(?:img|script|link)\b[^>]*(?:src|href)="(\/[^"#?]+)[^"]*"/g)) {
      assert.ok(existsSync(path.join(root, decodeURIComponent(match[1]))), `${label} missing asset ${match[1]}`);
    }
    assert.ok(!html.includes('seo-static-content') && !html.includes('initial-loader'), `${label} actual app prerender`);
    assert.ok(!/\b(?:href|src)=""/.test(html), `${label} empty destination`);
    const contact = html.match(/<section\b[^>]*\bid="contact"[^>]*>([\s\S]*?)<\/section>/)?.[1];
    assert.ok(contact, `${label} prerendered contact section`);
    const contactText = decodeText(contact);
    for (const platform of [/GitHub/i, /Email|邮箱/i, /X|推特|Twitter/i, /小红书|Xiaohongshu/i, /微信|WeChat/i, /B\s*站|Bilibili/i, /公众号|WeChat Official Account/i]) {
      assert.ok(platform.test(contactText), `${label} contact platform ${platform}`);
    }
    assert.ok(contact.includes('https://github.com/cduyzh'), `${label} GitHub contact URL`);
    assert.ok(contact.includes('https://space.bilibili.com/21083720'), `${label} Bilibili contact URL`);
    assert.ok(contact.includes('https://x.com/cduyzh_top'), `${label} X contact URL`);
    assert.ok(contact.includes('https://www.xiaohongshu.com/user/profile/'), `${label} Xiaohongshu profile URL`);
    assert.ok(!/待补充|Account details pending/i.test(contactText), `${label} no pending contact placeholders`);
    catalogs.push(ids);
    projectNames.push(projects.map(project => project.name));
    console.log(`Verified ${label}: ${ids.length} prerendered projects, canonical, alternates, JSON-LD and local assets.`);
  }
  assert.deepEqual(catalogs[0], catalogs[1], 'Localized catalogs must contain the same projects');
  for (const file of ['robots.txt', 'sitemap.xml', 'sitemap-pages.xml', 'llms.txt', 'llms-full.txt']) {
    assert.ok(existsSync(path.join(root, file)), `Missing discovery file ${file}`);
  }
  const sitemap = readFileSync(path.join(root, 'sitemap-pages.xml'), 'utf8');
  const sitemapPages = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(match => match[1]);
  assert.equal(sitemapPages.length, locales.length, 'Sitemap locale entry count');
  for (const locale of locales) {
    const entries = sitemapPages.filter(entry => entry.includes(`<loc>${locale.url}</loc>`));
    assert.equal(entries.length, 1, `Sitemap unique locale ${locale.url}`);
    const entry = entries[0];
    assert.equal([...entry.matchAll(/<xhtml:link\b/g)].length, locales.length + 1, `Sitemap ${locale.lang} alternate count`);
    for (const alternate of locales) {
      assert.ok(entry.includes(`rel="alternate" hreflang="${alternate.lang}" href="${alternate.url}"`), `Sitemap ${locale.lang} reciprocal ${alternate.lang}`);
    }
    assert.ok(entry.includes(`rel="alternate" hreflang="x-default" href="${origin}/en.html"`), `Sitemap ${locale.lang} default alternate`);
  }
  const llms = readFileSync(path.join(root, 'llms.txt'), 'utf8');
  assert.ok(!hiddenProjectPattern.test(llms), 'Unpublished apps excluded from LLM discovery');
  assert.equal([...llms.matchAll(/^- \[/gm)].length, catalogs[0].length, 'LLM project catalog matches visible projects');
  const fullLlms = readFileSync(path.join(root, 'llms-full.txt'), 'utf8');
  assert.ok(!hiddenProjectPattern.test(fullLlms), 'Unpublished apps excluded from full LLM documentation');
  const fullCatalog = fullLlms.split('## 2. Featured Projects Catalog\n')[1];
  assert.ok(fullCatalog, 'Full LLM project catalog section');
  const fullProjectNames = [...fullCatalog.split(/\n## /)[0].matchAll(/^### (.+)$/gm)].map(match => match[1]);
  const bilingualNames = projectNames[0].map((name, index) => `${name} / ${projectNames[1][index]}`);
  assert.deepEqual(fullProjectNames, bilingualNames, 'Full LLM project names and count match both visible locales');
  return catalogs[0].length;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  verifyBuild(process.argv[2]);
}
