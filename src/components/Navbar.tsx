import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { ArrowUpRight, Moon, Sun } from 'lucide-react';
import { profileData } from '../data/profile';
import { languagePath, useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import './chrome.css';

export default function Navbar() {
  const { lang, ui } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });
  const isZh = lang === 'zh';
  const isLight = theme === 'light';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const themeAriaLabel = isZh
    ? (isLight ? '切换为暗黑模式' : '切换为明亮模式')
    : (isLight ? 'Switch to dark mode' : 'Switch to light mode');

  return (
    <header id="main-navbar" className={`chrome-header${scrolled ? ' chrome-header--scrolled' : ''}`}>
      <div className="section-shell">
        <div className="chrome-dock">
          <a id="nav-brand-logo" href="#hero" className="chrome-brand" aria-label={ui.nav.brandAria}>
            <span className="chrome-avatar-wrap">
              <img src={profileData.avatar.src} alt="" width={28} height={28} decoding="async" />
            </span>
            <span className="chrome-brand-wordmark">CDUYZH</span>
          </a>

          <nav aria-label={ui.nav.mainNavAria} className="chrome-nav">
            <div className="chrome-nav-links">
              <a id="nav-link-projects" href="#projects" className="chrome-nav-link">
                {ui.nav.projects}
              </a>
              <a href="#contact" className="chrome-nav-link">{ui.nav.contact}</a>
            </div>

            <div className="chrome-controls">
              <button
                type="button"
                className="chrome-theme-toggle"
                onClick={toggleTheme}
                aria-label={themeAriaLabel}
                aria-pressed={isLight}
                title={themeAriaLabel}
              >
                <span className="chrome-theme-icon" aria-hidden="true">
                  {isLight ? <Moon size={16} /> : <Sun size={16} />}
                </span>
              </button>

              <div className="chrome-language" role="group" aria-label={isZh ? '页面语言' : 'Page language'}>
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
                <span>{ui.nav.cta}</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </nav>

          <motion.div className="chrome-scroll-progress" style={{ scaleX }} aria-hidden="true" />
        </div>
      </div>
    </header>
  );
}
