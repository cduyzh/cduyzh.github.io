import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { getPublishedProjects } from '../data/publishedProjects';
import ProjectCard from './ProjectCard';
import './projects.css';

type ProjectCategory = 'all' | 'game' | 'mobile' | 'mac' | 'web';

export default function ProjectsSection() {
  const { ui, projects } = useLanguage();
  const [category, setCategory] = useState<ProjectCategory>('all');

  const categories: { value: ProjectCategory; label: string }[] = [
    { value: 'all', label: ui.projects.categories.all },
    { value: 'mac', label: ui.projects.categories.mac },
    { value: 'web', label: ui.projects.categories.web },
    { value: 'game', label: ui.projects.categories.game },
    { value: 'mobile', label: ui.projects.categories.mobile },
  ];

  const results = getPublishedProjects(projects).filter((project) => {
    if (category !== 'all' && project.category !== category) return false;
    return true;
  });

  return (
    <section id="projects" className="projects-section" aria-labelledby="projects-title">
      <div className="section-shell">
        <header className="projects-header">
          <div>
            <p className="eyebrow">{ui.projects.eyebrow}</p>
            <h2 id="projects-title">{ui.projects.title}</h2>
          </div>
        </header>

        <div className="projects-toolbar">
          <div className="projects-filters" role="group" aria-label={ui.projects.filterGroupAria}>
            {categories.map((item) => (
              <button
                key={item.value}
                type="button"
                aria-pressed={category === item.value}
                aria-controls="projects-list"
                onClick={() => setCategory(item.value)}
              >
                <span className="projects-filter-label">{item.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="projects-results-bar">
          <p className="projects-count" role="status" aria-live="polite" aria-atomic="true">
            {ui.projects.countText(results.length)}
          </p>
        </div>

        <div id="projects-list" className="projects-grid" data-category={category}>
          {results.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

      </div>
    </section>
  );
}
