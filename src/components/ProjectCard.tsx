import { useRef } from 'react';
import type { LocalizedProject } from '../types/i18n';
import { useLanguage } from '../context/LanguageContext';

interface ProjectCardProps {
  project: LocalizedProject;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const { ui, lang } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const projectUrl = project.demoUrl || project.repoUrl;

  const p = ui.projects;
  const isReleasePage = project.demoUrl?.includes('/releases/') ?? false;
  const actionLabel = project.demoUrl ? (isReleasePage ? p.downloadRelease : p.openProject) : p.viewSource;

  return (
    <article
      id={`project-card-${project.slug}`}
      className={`projects-card projects-card--${project.slug}`}
      aria-labelledby={`project-title-${project.slug}`}
    >
      <div className="projects-cover">
        <img
          src={project.cover}
          alt={project.coverAlt || `${project.title}`}
          width={1280}
          height={800}
          loading="lazy"
          decoding="async"
        />
        <span className="projects-art-label">{lang === 'zh' ? '概念配图' : 'Concept artwork'}</span>
      </div>

      <div className="projects-card-content">
        <div className="projects-meta">
          <span className="projects-category">{p.categories[project.category]}</span>
        </div>
        <h3 id={`project-title-${project.slug}`}>{project.title}</h3>
        <p className="projects-summary">{project.summary}</p>

        <div className="projects-card-bottom">
          <div className="projects-card-action">
            {project.qrCode ? (
              <button type="button" className="text-link" onClick={() => dialogRef.current?.showModal()} aria-haspopup="dialog" aria-controls={`qr-dialog-${project.slug}`}>
                {p.scanQr} <span aria-hidden="true">↗</span>
              </button>
            ) : projectUrl ? (
              <a
                className="text-link"
                href={projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${actionLabel} · ${project.title}`}
              >
                {actionLabel} <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <span className="projects-in-progress">
                {project.status === '即将上线' || project.status === 'Coming Soon' ? p.comingSoon : p.inProgress}
              </span>
            )}
            {project.repoUrl && (project.qrCode || project.repoUrl !== projectUrl) && (
              <a className="project-source-link" href={project.repoUrl} target="_blank" rel="noopener noreferrer" aria-label={`GitHub · ${project.title}`}>
                GitHub <span aria-hidden="true">↗</span>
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
    </article>
  );
}
