import type { LocalizedProject } from '../types/i18n';

const PUBLISHED_STATUSES = new Set(['已上线', 'Released']);

export function isPublishedProject(project: Pick<LocalizedProject, 'status'>) {
  return PUBLISHED_STATUSES.has(project.status);
}

export function getPublishedProjects(projects: LocalizedProject[]) {
  return projects.filter(project => isPublishedProject(project) && Boolean(project.demoUrl || project.repoUrl || project.qrCode));
}
