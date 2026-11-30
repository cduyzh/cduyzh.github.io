import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { profileData } from '../data/profile';
import { useLanguage } from '../context/LanguageContext';
import './chrome.css';

export default function Footer() {
  const { lang, ui } = useLanguage();
  const isZh = lang === 'zh';

  return (
    <footer className="footer-section">
      <div className="section-shell">
        <div className="footer-card">
          <div className="footer-topline">
            <a href="#hero" className="footer-brand">
              <span className="footer-avatar-ring">
                <img src={profileData.avatar.src} alt="" width={30} height={30} decoding="async" />
              </span>
              <span className="footer-brand-text">
                <strong>{profileData.name}</strong>
                <span>{isZh ? '独立作品集 · Mac 应用与 Web 工具' : 'Indie Portfolio · macOS & Web Craft'}</span>
              </span>
            </a>

            <div className="footer-links-group">
              <nav className="footer-nav" aria-label={isZh ? '页脚导航' : 'Footer navigation'}>
                <a href="#projects">{ui.nav.projects}</a>
                <a href="#contact">{ui.nav.contact}</a>
                <a href="https://github.com/cduyzh" target="_blank" rel="noopener noreferrer">
                  GitHub <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </nav>
              <a href="#hero" className="footer-back-top">
                {ui.footer.backToTop} <ArrowUp size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="footer-bottomline">
            <span>Copyright © {new Date().getFullYear()} {profileData.name}. {ui.footer.rights}</span>
            <div className="footer-meta">
              <a href={`https://${profileData.domain}`} target="_blank" rel="noopener noreferrer">{profileData.domain}</a>
              <span className="footer-dot" aria-hidden="true" />
              <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer">{profileData.beian}</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
