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
            <p className="portfolio-kicker">
              <span className="portfolio-kicker-dot" aria-hidden="true" />
              <span>CDUYZH / MAC APP · {isZh ? '精选新作' : 'FEATURED'}</span>
            </p>
            <h1 id="hero-title">{featured.slug === 'iscreenshot' ? 'iScreenshot' : featured.title}</h1>
            <p className="portfolio-hero-subtitle">
              {isZh ? '截屏、标注、长图与录屏，一站顺手完成。' : 'Capture. Annotate. Scroll. Record.'}
            </p>
            <p className="portfolio-hero-lead">
              {featured.summary}
            </p>
            <div className="portfolio-hero-actions">
              <a className="button-primary" href={featured.demoUrl || featured.repoUrl} target="_blank" rel="noopener noreferrer">
                {isZh ? '了解 iScreenshot' : 'Explore iScreenshot'} <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <a className="portfolio-hero-link" href="#projects">
                {isZh ? `浏览全部 ${published.length} 个作品` : `Browse all ${published.length} projects`} <ArrowDownRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>

          <a
            className="portfolio-hero-art"
            href={featured.demoUrl || featured.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={featured.title}
          >
            <div className="portfolio-hero-art-frame">
              <img src={featured.cover} alt={featured.coverAlt} width="1280" height="800" fetchPriority="high" />
            </div>
            <span className="portfolio-art-caption">
              <span>{isZh ? '前往产品页' : 'Visit product'}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </span>
          </a>
        </div>

        <div className="portfolio-hero-related" aria-label={isZh ? '更多精选作品' : 'More featured projects'}>
          {related.map((project, index) => (
            <a
              key={project.id}
              href={project.demoUrl || project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="portfolio-related-card"
              style={{ animationDelay: `${260 + index * 90}ms` }}
            >
              <span className="portfolio-related-thumb">
                <img src={project.cover} alt="" width="144" height="96" decoding="async" />
              </span>
              <span className="portfolio-related-body">
                <strong>{project.title}</strong>
                <small>
                  {project.slug === 'mac-translator'
                    ? (isZh ? '选中文字，快捷键即时翻译。' : 'Select text. Press a shortcut. Translate.')
                    : (isZh ? '同一提示词，对比大模型 SVG 动画。' : 'One cycling panda. Many different models.')}
                </small>
              </span>
              <span className="portfolio-related-arrow" aria-hidden="true">
                <ArrowUpRight size={18} />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
