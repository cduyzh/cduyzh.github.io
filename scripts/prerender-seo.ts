import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { zhProjects, zhUI } from '../src/data/i18n/zh';
import { enProjects, enUI } from '../src/data/i18n/en';
import { createServer } from 'vite';
import { verifyBuild } from './verify-build.mjs';
import { sitemapIndexEntries, networkSiteCatalog, canonicalHost } from '../src/data/discovery';
import { getPublishedProjects } from '../src/data/publishedProjects';
import { socialsData } from '../src/data/socials';
import { faqEntries } from '../src/data/faq';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const publicDir = path.resolve(__dirname, '../public');
const distDir = path.resolve(__dirname, '../dist');
const distHtmlPath = path.resolve(distDir, 'index.html');
const distEnHtmlPath = path.resolve(distDir, 'en.html');
const distSitemapPath = path.resolve(distDir, 'sitemap.xml');
const distSitemapPagesPath = path.resolve(distDir, 'sitemap-pages.xml');
const distRobotsPath = path.resolve(distDir, 'robots.txt');
const distLlmsPath = path.resolve(distDir, 'llms.txt');
const distLlmsFullPath = path.resolve(distDir, 'llms-full.txt');

if (!fs.existsSync(distHtmlPath)) {
  console.error('⚠️ dist/index.html 不存在，请先执行 vite build。');
  process.exit(1);
}

const publishedZhProjects = getPublishedProjects(zhProjects);
const publishedEnProjects = getPublishedProjects(enProjects);
const zhProjectIds = publishedZhProjects.map(project => project.id);
const enProjectIds = publishedEnProjects.map(project => project.id);
if (zhProjectIds.length !== enProjectIds.length || zhProjectIds.some((id, index) => id !== enProjectIds[index])) {
  throw new Error(`中英文已上线项目 ID 不一致：zh=${zhProjectIds.join(',')} en=${enProjectIds.join(',')}`);
}

const escapeJsonLd = (value: unknown) => JSON.stringify(value, null, 2).replace(/</g, '\\u003c');
const escapeAttribute = (value: string) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const toProjectSchema = (project: typeof publishedZhProjects[number], language: 'zh' | 'en') => ({
  '@type': project.category === 'game' || project.category === 'web' ? 'WebApplication' : 'SoftwareApplication',
  '@id': `https://${canonicalHost}/${language === 'en' ? 'en.html' : ''}#project-card-${project.slug}`,
  name: project.title,
  url: project.demoUrl || project.repoUrl || `https://${canonicalHost}/${language === 'en' ? 'en.html' : ''}#project-card-${project.slug}`,
  ...(project.repoUrl ? { sameAs: project.repoUrl } : {}),
  applicationCategory: project.slug === 'mediaforge' ? 'MultimediaApplication' : project.category === 'game' ? 'GameApplication' : project.category === 'web' ? 'DeveloperApplication' : 'UtilitiesApplication',
  operatingSystem: project.category === 'mac' ? 'macOS' : project.category === 'mobile' ? 'WeChat Mini Program' : 'Web',
  description: project.summary,
  inLanguage: language === 'zh' ? 'zh-CN' : 'en',
});

const createJsonLd = (language: 'zh' | 'en') => {
  const isZh = language === 'zh';
  const projects = isZh ? publishedZhProjects : publishedEnProjects;
  const suffix = isZh ? '/' : '/en.html';
  const locale = isZh ? 'zh-CN' : 'en';
  const ui = isZh ? zhUI : enUI;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `https://${canonicalHost}${suffix}#webpage`,
        url: `https://${canonicalHost}${suffix}`,
        name: ui.seo.title,
        description: ui.seo.description,
        inLanguage: locale,
        isPartOf: { '@id': `https://${canonicalHost}${suffix}#website` },
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: projects.length,
          itemListElement: projects.map((project, index) => ({ '@type': 'ListItem', position: index + 1, item: { '@id': toProjectSchema(project, language)['@id'] } }))
        }
      },
      {
        '@type': 'Person',
        '@id': `https://${canonicalHost}/#person`,
        name: 'cduyzh',
        alternateName: ['CDUYZH', 'cduyzh'],
        url: `https://${canonicalHost}/`,
        image: `https://${canonicalHost}/assets/avatar-cduyzh.png`,
        address: { '@type': 'PostalAddress', addressLocality: isZh ? '成都' : 'Chengdu', addressRegion: 'Sichuan', addressCountry: 'CN' },
        sameAs: socialsData.filter(social => !social.isCopyable && social.url.startsWith('https://')).map(social => social.url)
      },
      {
        '@type': 'ProfilePage',
        '@id': `https://${canonicalHost}${suffix}#profile`,
        url: `https://${canonicalHost}${suffix}`,
        inLanguage: locale,
        mainEntity: { '@id': `https://${canonicalHost}/#person` },
        isPartOf: { '@id': `https://${canonicalHost}${suffix}#website` },
      },
      {
        '@type': 'FAQPage',
        '@id': `https://${canonicalHost}${suffix}#faq`,
        url: `https://${canonicalHost}${suffix}#faq`,
        inLanguage: locale,
        isPartOf: { '@id': `https://${canonicalHost}${suffix}#webpage` },
        mainEntity: faqEntries.map(entry => ({
          '@type': 'Question',
          '@id': `https://${canonicalHost}${suffix}#faq-${entry.id}`,
          name: entry[language].question,
          acceptedAnswer: { '@type': 'Answer', text: entry[language].answer },
        })),
      },
      {
        '@type': 'WebSite',
        '@id': `https://${canonicalHost}${suffix}#website`,
        url: `https://${canonicalHost}${suffix}`,
        name: ui.seo.title,
        description: ui.seo.description,
        inLanguage: locale,
        publisher: { '@id': `https://${canonicalHost}/#person` },
        hasPart: projects.map(project => toProjectSchema(project, language))
      },
    ]
  };
};

// Render the same tree that the browser hydrates, including every visible project.
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
let zhSeoHtml: string;
let enSeoHtml: string;
try {
  const { render } = await server.ssrLoadModule('/src/entry-server.tsx');
  zhSeoHtml = render('zh');
  enSeoHtml = render('en');
} finally {
  await server.close();
}

// 读取 dist/index.html 基础模板
const baseHtml = fs.readFileSync(distHtmlPath, 'utf-8');

function localizeMetadata(html: string, language: 'zh' | 'en') {
  const ui = language === 'zh' ? zhUI : enUI;
  const pageUrl = `https://${canonicalHost}/${language === 'zh' ? '' : 'en.html'}`;
  html = html.replace(/<html lang="[^"]*">/, `<html lang="${language === 'zh' ? 'zh-CN' : 'en'}">`);
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttribute(ui.seo.title)}</title>`);
  const values = {
    description: ui.seo.description,
    keywords: ui.seo.keywords,
    'geo.placename': language === 'zh' ? '成都' : 'Chengdu, China',
    'og:title': ui.seo.ogTitle,
    'og:description': ui.seo.ogDescription,
    'og:url': pageUrl,
    'og:locale': language === 'zh' ? 'zh_CN' : 'en_US',
    'twitter:title': ui.seo.ogTitle,
    'twitter:description': ui.seo.ogDescription,
  };
  html = html.replace(/<meta\s+(name|property)="([^"]+)"\s+content="[^"]*"\s*\/>/g, (tag, attribute, name) => {
    const value = values[name as keyof typeof values];
    return value === undefined ? tag : `<meta ${attribute}="${name}" content="${escapeAttribute(value)}" />`;
  });
  return html.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/, `<link rel="canonical" href="${pageUrl}" />`);
}

// ==================== A. 写入 dist/index.html (中文版) ====================
let zhHtml = localizeMetadata(baseHtml, 'zh');
zhHtml = zhHtml.replace('<div id="root"></div>', `<div id="root">${zhSeoHtml}</div>`);

// ==================== B. 生成 dist/en.html (英文版) ====================
let enHtml = localizeMetadata(baseHtml, 'en');

// 用同一批已上线项目生成双语 Schema.org JSON-LD。
const zhJsonLd = createJsonLd('zh');
const enJsonLd = createJsonLd('en');
const zhJsonLdScript = `<script type="application/ld+json">\n${escapeJsonLd(zhJsonLd)}\n    </script>`;
const enJsonLdScript = `<script type="application/ld+json">\n${escapeJsonLd(enJsonLd)}\n    </script>`;
zhHtml = zhHtml.replace(/<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/, zhJsonLdScript);
enHtml = enHtml.replace(/<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/, enJsonLdScript);
fs.writeFileSync(distHtmlPath, zhHtml, 'utf-8');

// 注入与英文客户端页面相同的 React 输出。
enHtml = enHtml.replace('<div id="root"></div>', `<div id="root">${enSeoHtml}</div>`);

fs.writeFileSync(distEnHtmlPath, enHtml, 'utf-8');
console.log('✅ 成功生成 dist/en.html (全英文版静态直出、Meta 与 JSON-LD Schema)');

// ==================== C. 生成 sitemapindex 与 sitemap-pages.xml ====================
const sitemapIndexXml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapIndexEntries.map(loc => `  <sitemap>
    <loc>${loc}</loc>
  </sitemap>`).join('\n')}
</sitemapindex>
`;

const sitemapPagesXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url>
    <loc>https://www.cduyzh.top/</loc>
    <xhtml:link rel="alternate" hreflang="zh-CN" href="https://www.cduyzh.top/" />
    <xhtml:link rel="alternate" hreflang="en" href="https://www.cduyzh.top/en.html" />
    <xhtml:link rel="alternate" hreflang="x-default" href="https://www.cduyzh.top/en.html" />
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://www.cduyzh.top/en.html</loc>
    <xhtml:link rel="alternate" hreflang="zh-CN" href="https://www.cduyzh.top/" />
    <xhtml:link rel="alternate" hreflang="en" href="https://www.cduyzh.top/en.html" />
    <xhtml:link rel="alternate" hreflang="x-default" href="https://www.cduyzh.top/en.html" />
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
</urlset>
`;

fs.writeFileSync(distSitemapPath, sitemapIndexXml.trim() + '\n', 'utf-8');
fs.writeFileSync(distSitemapPagesPath, sitemapPagesXml.trim() + '\n', 'utf-8');
fs.writeFileSync(path.resolve(publicDir, 'sitemap.xml'), sitemapIndexXml.trim() + '\n', 'utf-8');
fs.writeFileSync(path.resolve(publicDir, 'sitemap-pages.xml'), sitemapPagesXml.trim() + '\n', 'utf-8');
console.log('✅ 成功生成 sitemap.xml (Sitemap Index) 与 sitemap-pages.xml (主站双语映射)');

// ==================== D. 生成 dist/robots.txt ====================
const robotsTxt = `User-agent: *
Allow: /

Sitemap: https://www.cduyzh.top/sitemap.xml
Sitemap: https://www.cduyzh.top/sitemap-pages.xml
`;

fs.writeFileSync(distRobotsPath, robotsTxt, 'utf-8');
fs.writeFileSync(path.resolve(publicDir, 'robots.txt'), robotsTxt, 'utf-8');
console.log('✅ 成功生成 robots.txt');

// ==================== E. 生成 llms.txt 与 llms-full.txt (GEO 语义发现文件) ====================
let llmsTxt = `# CDUYZH Projects

> Released macOS apps, web tools, game data sites and a WeChat mini program by cduyzh. / cduyzh 已上线的 Mac 应用、Web 工具、游戏数据站与微信小程序。

Official website: https://www.cduyzh.top/
English portal: https://www.cduyzh.top/en.html
Sitemap index: https://www.cduyzh.top/sitemap.xml
Full LLM documentation: https://www.cduyzh.top/llms-full.txt
GitHub: https://github.com/cduyzh

## Catalog Context

- Author: cduyzh (Chengdu, Sichuan, China / 中国四川成都)
- Project types: native macOS utilities, Web applications, game data tools, and WeChat Mini Programs.
- Languages Supported: Chinese (zh-CN) and English (en).
`;

llmsTxt = llmsTxt.replace('## Catalog Context', `## Released Projects & Public URLs\n\n${publishedZhProjects.map((project, index) => {
  const en = publishedEnProjects[index];
  const url = project.demoUrl || project.repoUrl || `https://${canonicalHost}/#project-card-${project.slug}`;
  return `- [${project.title} / ${en?.title || project.title}](${url}): ${project.summary} / ${en?.summary || ''}`;
}).join('\n')}\n\n## Catalog Context`);

let llmsFullTxt = `# CDUYZH Projects — Complete Catalog

> Project facts and public entry points generated from the same published catalog as the visible website.

Author: cduyzh
Location: Chengdu, Sichuan, China (中国四川成都)
Canonical URL: https://www.cduyzh.top/
English Portal: https://www.cduyzh.top/en.html
Sitemap Index: https://www.cduyzh.top/sitemap.xml
GitHub Profile: https://github.com/cduyzh

---

## 1. Network Sites & Endpoints

`;

networkSiteCatalog.forEach(site => {
  llmsFullTxt += `### ${site.zh.title} (${site.host})
- Host: https://${site.host}/
- Sitemap: ${site.sitemapUrl}
${site.llmsUrl ? `- LLM discovery: ${site.llmsUrl}\n` : ''}- Chinese Description: ${site.zh.description}
- English Description: ${site.en.description}
- Chinese Keywords: ${site.zh.keywords.join(', ')}
- English Keywords: ${site.en.keywords.join(', ')}
- Public URLs:
${site.pages.map(url => `  - ${url}`).join('\n')}

`;
});

llmsFullTxt += `---

## 2. Featured Projects Catalog

`;

publishedZhProjects.forEach((p, idx) => {
  const en = publishedEnProjects.find(e => e.id === p.id) || publishedEnProjects[idx];
  llmsFullTxt += `### ${p.title} / ${en?.title || p.title}
- Category: ${p.category}
- Status: ${p.status} (${en?.status || 'Active'})
- Year: ${p.year}
- Role: ${p.role}
${p.demoUrl ? `- Demo / Live URL: ${p.demoUrl}\n` : ''}${p.repoUrl ? `- Source / Project Repository: ${p.repoUrl}\n` : ''}- Technologies: ${(p.technologies || []).join(', ')}
- Chinese Summary: ${p.summary}
- English Summary: ${en?.summary || ''}
- Chinese Highlights:
${(p.highlights || []).map(h => `  - ${h}`).join('\n')}

`;
});

llmsFullTxt += `## 3. Public Contact Channels

${socialsData.map(social => `- ${social.name}: ${social.handle}${social.isCopyable ? '' : ` (${social.url})`}`).join('\n')}
`;

llmsFullTxt += `
## 4. Frequently Asked Questions

${faqEntries.map(entry => `### ${entry.zh.question} / ${entry.en.question}
- Chinese Answer: ${entry.zh.answer}
- English Answer: ${entry.en.answer}
`).join('\n')}`;

fs.writeFileSync(distLlmsPath, llmsTxt, 'utf-8');
fs.writeFileSync(distLlmsFullPath, llmsFullTxt, 'utf-8');
fs.writeFileSync(path.resolve(publicDir, 'llms.txt'), llmsTxt, 'utf-8');
fs.writeFileSync(path.resolve(publicDir, 'llms-full.txt'), llmsFullTxt, 'utf-8');
console.log('✅ 成功生成 llms.txt 与 llms-full.txt (GEO 知识库)');

verifyBuild(distDir);
