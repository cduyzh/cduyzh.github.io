import { useState } from 'react';
import { motion } from 'motion/react';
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

  const published = getPublishedProjects(projects);
  const results = published.filter((project) => {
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
          {ui.projects.intro && <p className="projects-intro">{ui.projects.intro}</p>}
        </header>

        <div className="projects-toolbar">
          <div className="projects-filters" role="group" aria-label={ui.projects.filterGroupAria}>
            {categories.map((item) => {
              const active = category === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  aria-pressed={active}
                  aria-controls="projects-list"
                  onClick={() => setCategory(item.value)}
                >
                  {active && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      className="projects-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="projects-filter-label">{item.label}</span>
                </button>
              );
            })}
          </div>
          <p className="projects-count" role="status" aria-live="polite" aria-atomic="true">
            {ui.projects.countText(results.length)}
          </p>
        </div>

        <motion.div
          layout
          id="projects-list"
          className="projects-grid"
          data-category={category}
          transition={{ layout: { type: 'spring', stiffness: 320, damping: 32 } }}
        >
          {results.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
