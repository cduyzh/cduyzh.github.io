import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, BookHeart, Check, Copy, Github, Mail, MessageSquare, Newspaper, Video } from 'lucide-react';
import { contactData, socialsData } from '../data/socials';
import { useLanguage } from '../context/LanguageContext';
import './contact.css';

type CopyNotice = { kind: 'success' | 'error'; message: string };
type CopyCommandEvent = Event & { command?: string; source?: HTMLElement };

function SocialIcon({ name }: { name?: string }) {
  switch (name) {
    case 'Github': return <Github size={22} aria-hidden="true" />;
    case 'Mail': return <Mail size={22} aria-hidden="true" />;
    case 'MessageSquare': return <MessageSquare size={22} aria-hidden="true" />;
    case 'BookHeart': return <BookHeart size={22} aria-hidden="true" />;
    case 'Video': return <Video size={22} aria-hidden="true" />;
    case 'Newspaper': return <Newspaper size={22} aria-hidden="true" />;
    default: return <ArrowUpRight size={22} aria-hidden="true" />;
  }
}

export default function ContactSection() {
  const { lang } = useLanguage();
  const isZh = lang === 'zh';
  const sectionRef = useRef<HTMLElement>(null);
  const [notice, setNotice] = useState<CopyNotice | null>(null);
  const [copiedItem, setCopiedItem] = useState<string | null>(null);
  const noticeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mounted = useRef(true);
  const copyRequest = useRef(0);
  const lastMessage = useRef('');

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      if (noticeTimer.current !== null) clearTimeout(noticeTimer.current);
    };
  }, []);

  const handleCopy = useCallback(async (text: string, label: string) => {
    const request = ++copyRequest.current;
    if (noticeTimer.current !== null) clearTimeout(noticeTimer.current);
    setNotice(null);
    setCopiedItem(null);
    let nextNotice: CopyNotice;
    try {
      await navigator.clipboard.writeText(text);
      nextNotice = {
        kind: 'success',
        message: isZh ? `已复制${label}` : `Copied ${label}`,
      };
    } catch {
      nextNotice = {
        kind: 'error',
        message: isZh ? `复制失败，请手动复制 ${text}` : `Copy failed. Select and copy ${text}`,
      };
    }
    if (!mounted.current || request !== copyRequest.current) return;
    if (nextNotice.message === lastMessage.current) nextNotice.message += '\u00a0';
    lastMessage.current = nextNotice.message;
    setNotice(nextNotice);
    if (nextNotice.kind === 'success') {
      setCopiedItem(label);
      noticeTimer.current = setTimeout(() => {
        setCopiedItem(null);
        setNotice(null);
        noticeTimer.current = null;
      }, 3000);
    }
  }, [isZh]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const onCommand = (event: CopyCommandEvent) => {
      if (event.command !== '--copy' || !(event.target instanceof HTMLElement)) return;
      const text = event.target.innerText.trim();
      const label = event.source?.dataset.copyLabel;
      if (text && label) void handleCopy(text, label);
    };
    section.addEventListener('command', onCommand, true);
    return () => section.removeEventListener('command', onCommand, true);
  }, [handleCopy]);

  const getLocalizedName = (name: string) => {
    if (isZh) return name;
    switch (name) {
      case '微信 / 公众号': return 'WeChat / Official';
      case 'B 站': return 'Bilibili';
      case 'X（推特）': return 'X (Twitter)';
      case '小红书': return 'Xiaohongshu';
      default: return name;
    }
  };

  return (
    <section ref={sectionRef} id="contact" className="contact-section" aria-labelledby="contact-heading">
      <div className="section-shell">
        <div className="contact-intro">
          <div>
            <p className="eyebrow contact-eyebrow">CONTACT / LINKS</p>
            <h2 id="contact-heading">{isZh ? '联系与关注' : 'Find me online'}</h2>
          </div>
          <a href={`mailto:${contactData.email}`} className="contact-email-send">
            {isZh ? '发邮件' : 'Send an email'} <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>

        <div className="contact-channels" aria-label={isZh ? '社交账号与联系方式' : 'Social accounts and contact details'}>
          {socialsData.map((social, index) => {
            const displayName = getLocalizedName(social.name);
            const isMergedWechat = social.name === '微信 / 公众号';
            const label = social.name === 'Email'
              ? (isZh ? '邮箱地址' : 'email address')
              : displayName;
            const targetId = `contact-value-${index}`;
            const content = (
              <>
                <span className="contact-channel-icon"><SocialIcon name={social.icon} /></span>
                <span className="contact-channel-content">
                  <span className="contact-channel-name">
                    {displayName}
                    {isMergedWechat && !isZh && <span className="sr-only"> (WeChat Official Account)</span>}
                  </span>
                  <span id={targetId} className="contact-channel-handle">{social.handle}</span>
                </span>
                <span className="contact-channel-action">
                  {social.isCopyable ? (
                    copiedItem === label ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />
                  ) : <ArrowUpRight size={18} aria-hidden="true" />}
                </span>
              </>
            );

            return social.isCopyable ? (
              <button
                key={social.name}
                type="button"
                className="contact-channel"
                {...{ command: '--copy', commandfor: targetId }}
                data-copy-label={label}
                aria-label={`${isZh ? '复制' : 'Copy'} ${displayName} ${social.copyValue ?? social.handle ?? ''}`}
                onClick={() => {
                  if (!('CommandEvent' in window) && social.copyValue) void handleCopy(social.copyValue, label);
                }}
              >
                {content}
              </button>
            ) : (
              <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer" className="contact-channel">
                {content}
              </a>
            );
          })}
        </div>

        <p className={`contact-copy-status${notice ? ` contact-copy-status-${notice.kind}` : ''}`} role="status" aria-atomic="true">
          {notice?.message ?? ''}
        </p>
      </div>
    </section>
  );
}
