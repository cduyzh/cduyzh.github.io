import { useRef, type PointerEvent } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, QrCode } from 'lucide-react';
import type { LocalizedProject } from '../types/i18n';
import { useLanguage } from '../context/LanguageContext';

interface ProjectCardProps {
  project: LocalizedProject;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const { ui } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cardRef = useRef<HTMLElement>(null);
  const projectUrl = project.demoUrl || project.repoUrl;

  const p = ui.projects;
  const isReleasePage = project.demoUrl?.includes('/releases/') ?? false;
  const actionLabel = project.demoUrl ? (isReleasePage ? p.downloadRelease : p.openProject) : p.viewSource;

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    el.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };

  const visibleTags = (project.tags || []).slice(0, 3);

  return (
    <motion.article
      ref={cardRef}
      layout="position"
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.24), ease: [0.22, 1, 0.36, 1] }}
      onPointerMove={handlePointerMove}
      id={`project-card-${project.slug}`}
      className={`projects-card projects-card--${project.slug}`}
      aria-labelledby={`project-title-${project.slug}`}
    >
      <div className="projects-card-spotlight" aria-hidden="true" />

      <div className="projects-cover">
        <img
          src={project.cover}
          alt={project.coverAlt || `${project.title}`}
          width={1280}
          height={800}
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="projects-card-content">
        <div className="projects-meta">
          <span className="projects-category">{p.categories[project.category]}</span>
          <span className="projects-status">
            <span aria-hidden="true" />
            {project.year}
          </span>
        </div>

        <h3 id={`project-title-${project.slug}`}>{project.title}</h3>
        <p className="projects-summary">{project.summary}</p>

        {visibleTags.length > 0 && (
          <ul className="projects-tags" aria-label={project.title}>
            {visibleTags.map(tag => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        )}

        <div className="projects-card-bottom">
          <div className="projects-card-action">
            {project.qrCode ? (
              <button
                type="button"
                className="text-link"
                onClick={() => dialogRef.current?.showModal()}
                aria-haspopup="dialog"
                aria-controls={`qr-dialog-${project.slug}`}
              >
                <QrCode size={15} aria-hidden="true" />
                <span>{p.scanQr}</span>
                <ArrowUpRight size={15} className="action-arrow" aria-hidden="true" />
              </button>
            ) : projectUrl ? (
              <a
                className="text-link"
                href={projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${actionLabel} · ${project.title}`}
              >
                <span>{actionLabel}</span>
                <ArrowUpRight size={15} className="action-arrow" aria-hidden="true" />
              </a>
            ) : (
              <span className="projects-in-progress">
                {project.status === '即将上线' || project.status === 'Coming Soon' ? p.comingSoon : p.inProgress}
              </span>
            )}
            {project.repoUrl && (project.qrCode || project.repoUrl !== projectUrl) && (
              <a
                className="project-source-link"
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`GitHub · ${project.title}`}
              >
                <span>GitHub</span>
                <ArrowUpRight size={14} className="action-arrow" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>

      {project.qrCode && (
        <dialog
          ref={dialogRef}
          id={`qr-dialog-${project.slug}`}
          className="projects-qr-dialog"
          {...{ closedby: 'any' }}
          aria-labelledby={`qr-title-${project.slug}`}
          aria-describedby={`qr-description-${project.slug}`}
          onClick={(event) => {
            const dialog = event.currentTarget;
            if ('closedBy' in dialog || event.target !== dialog) return;
            const bounds = dialog.getBoundingClientRect();
            if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) {
              dialog.close();
            }
          }}
          data-lenis-prevent
        >
          <div className="projects-qr-content">
            <button
              type="button"
              className="projects-qr-close"
              onClick={() => dialogRef.current?.close()}
              aria-label={p.qrModalClose}
            >
              <span aria-hidden="true">×</span>
            </button>
            <p className="eyebrow">{p.qrModalEyebrow}</p>
            <h3 id={`qr-title-${project.slug}`}>{project.title}</h3>
            <p id={`qr-description-${project.slug}`}>{p.qrModalDesc}</p>
            <img src={project.qrCode} alt={`${project.title} QR code`} width={288} height={288} />
            <button type="button" className="button-primary" onClick={() => dialogRef.current?.close()}>
              {p.qrModalDone}
            </button>
          </div>
        </dialog>
      )}
    </motion.article>
  );
}
