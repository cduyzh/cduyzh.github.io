import { profileData } from '../data/profile';
import { languagePath, useLanguage } from '../context/LanguageContext';
import './chrome.css';

export default function Navbar() {
  const { lang, ui } = useLanguage();

  return (
    <header id="main-navbar" className="chrome-header">
      <div className="section-shell chrome-bar">
        <a id="nav-brand-logo" href="#hero" className="chrome-brand" aria-label={ui.nav.brandAria}>
          <img src={profileData.avatar.src} alt="" width={28} height={28} decoding="async" />
          <span>CDUYZH</span>
        </a>
        <nav aria-label={ui.nav.mainNavAria} className="chrome-nav">
          <a id="nav-link-projects" href="#projects" className="chrome-nav-link">
            {ui.nav.projects}
          </a>
          <a href="#contact" className="chrome-nav-link">{ui.nav.contact}</a>
          <div className="chrome-language" role="group" aria-label={lang === 'zh' ? '页面语言' : 'Page language'}>
            <a
              href={languagePath('en')}
              hrefLang="en"
              lang="en"
              aria-current={lang === 'en' ? 'page' : undefined}
              aria-label="English"
            >
              EN
            </a>
            <a
              href={languagePath('zh')}
              hrefLang="zh-CN"
              lang="zh-CN"
              aria-current={lang === 'zh' ? 'page' : undefined}
              aria-label="中文"
            >
              中
            </a>
          </div>
          <a id="nav-github" href="https://github.com/cduyzh" target="_blank" rel="noopener noreferrer" className="chrome-cta">
            {ui.nav.cta}
          </a>
        </nav>
      </div>
    </header>
  );
}
