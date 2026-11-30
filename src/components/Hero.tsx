import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getPublishedProjects } from '../data/publishedProjects';
import './hero.css';

export default function Hero() {
  const { lang, projects } = useLanguage();
  const published = getPublishedProjects(projects);
  const featured = published.find(project => project.slug === 'iscreenshot') ?? published[0];
  const related = published.filter(project => ['mac-translator', 'panda-svg'].includes(project.slug));
  const isZh = lang === 'zh';

  if (!featured) return null;

  return (
    <section className="portfolio-hero" id="hero" aria-labelledby="hero-title">
      <div className="section-shell">
        <div className="portfolio-hero-inner">
          <div className="portfolio-hero-copy">
            <p className="portfolio-kicker">CDUYZH / MAC APP</p>
            <h1 id="hero-title">{featured.slug === 'iscreenshot' ? 'iScreenshot' : featured.title}</h1>
            <p className="portfolio-hero-subtitle">{isZh ? '截屏、标注、长图与录屏。' : 'Capture. Annotate. Scroll. Record.'}</p>
            <div className="portfolio-hero-actions">
              <a className="button-primary" href={featured.demoUrl || featured.repoUrl} target="_blank" rel="noopener noreferrer">
                {isZh ? '了解 iScreenshot' : 'Explore iScreenshot'} <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <a className="portfolio-hero-link" href="#projects">
                {isZh ? '全部作品' : 'All projects'} <ArrowDownRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
          <a className="portfolio-hero-art" href={featured.demoUrl || featured.repoUrl} target="_blank" rel="noopener noreferrer" aria-label={featured.title}>
            <img src={featured.cover} alt={featured.coverAlt} width="1280" height="800" fetchPriority="high" />
            <span className="portfolio-art-caption">{isZh ? '功能概念配图' : 'Concept artwork'} <ArrowUpRight size={17} aria-hidden="true" /></span>
          </a>
        </div>
        <div className="portfolio-hero-related" aria-label={isZh ? '更多作品' : 'More projects'}>
          {related.map(project => (
            <a key={project.id} href={project.demoUrl || project.repoUrl} target="_blank" rel="noopener noreferrer">
              <img src={project.cover} alt="" width="128" height="96" decoding="async" />
              <span>
                <strong>{project.title}</strong>
                <small>{project.slug === 'mac-translator'
                  ? (isZh ? '选中文字，快捷键翻译。' : 'Select text. Press a shortcut. Translate.')
                  : (isZh ? '熊猫骑车，大模型各显身手。' : 'One cycling panda. Many different models.')}</small>
              </span>
              <ArrowUpRight size={19} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
