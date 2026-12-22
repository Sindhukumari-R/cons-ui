import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Clock, MapPin, X } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS_LIST,
  ProjectCategory,
  ProjectItem,
} from './Projects';
import './Projects.css';

interface ProjectsProps {
  onRequestSimilar?: (project: ProjectItem) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onRequestSimilar }) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS_LIST;
    return PROJECTS_LIST.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    if (!selectedProject) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  const handleEnquireSimilar = (project: ProjectItem) => {
    setSelectedProject(null);
    onRequestSimilar?.(project);
  };

  return (
    <section id="projects" className="section-pad projects-section">
      <div className="container">
        <div className="section-header" data-animate="fade-up">
          <div className="eyebrow">Projects</div>
          <h2 className="section-title">Currently on site</h2>
          <p className="section-subtitle">
            Tap any active project to inspect its milestone progress and site engineer log.
          </p>
        </div>

        <div
          className="project-filters"
          role="tablist"
          aria-label="Filter projects by category"
          data-animate="fade-up"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const count =
              category === 'All'
                ? PROJECTS_LIST.length
                : PROJECTS_LIST.filter((p) => p.category === category).length;
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`project-filter-btn ${isActive ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                <span>{category}</span>
                <span className="filter-count">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="project-card"
              onClick={() => setSelectedProject(project)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedProject(project);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`View progress timeline for ${project.title}`}
            >
              <div className="project-thumb">
                <img src={project.image} alt={project.alt} className="project-image" />
                <div className="project-badges">
                  <span className="project-badge">{project.category}</span>
                  <span className="project-badge stage">{project.stage}</span>
                </div>
              </div>

              <div className="project-body">
                <div className="project-title-row">
                  <h3 className="project-title">{project.title}</h3>
                  <ArrowUpRight size={18} className="project-arrow" aria-hidden="true" />
                </div>
                <p className="project-specs">{project.specs}</p>

                <div className="project-progress-wrap">
                  <div className="project-progress-meta">
                    <span>Site Progress</span>
                    <span className="project-progress-pct">{project.progress}%</span>
                  </div>
                  <div className="project-progress-track" aria-hidden="true">
                    <div
                      className="project-progress-fill"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          className="project-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div className="project-modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="project-modal-close"
              aria-label="Close project details"
              onClick={() => setSelectedProject(null)}
            >
              <X size={20} />
            </button>

            <div className="modal-hero">
              <img
                src={selectedProject.image}
                alt={selectedProject.alt}
                className="modal-hero-img"
              />
              <div className="project-badges">
                <span className="project-badge">{selectedProject.category}</span>
                <span className="project-badge stage">{selectedProject.stage}</span>
              </div>
            </div>

            <div className="modal-content">
              <div className="modal-meta-row">
                <span className="modal-meta-chip">
                  <MapPin size={14} aria-hidden="true" />
                  {selectedProject.location}
                </span>
                <span className="modal-meta-chip">
                  <Clock size={14} aria-hidden="true" />
                  Est. {selectedProject.completion}
                </span>
              </div>

              <h3 id="project-modal-title" className="modal-title">
                {selectedProject.title}
              </h3>
              <p className="modal-summary">{selectedProject.summary}</p>

              <div className="modal-progress-box">
                <div className="project-progress-meta">
                  <span>Overall Completion · {selectedProject.area}</span>
                  <span className="project-progress-pct">{selectedProject.progress}%</span>
                </div>
                <div className="project-progress-track" aria-hidden="true">
                  <div
                    className="project-progress-fill"
                    style={{ width: `${selectedProject.progress}%` }}
                  />
                </div>
              </div>

              <div className="modal-milestones">
                <p className="modal-section-label">Construction Milestones</p>
                <ul className="milestone-timeline">
                  {selectedProject.milestones.map((ms) => (
                    <li key={ms.label} className={`timeline-item is-${ms.status}`}>
                      <span className="timeline-dot" aria-hidden="true">
                        {ms.status === 'done' && <CheckCircle2 size={15} />}
                      </span>
                      <span className="timeline-label">{ms.label}</span>
                      <span className="timeline-status">
                        {ms.status === 'done'
                          ? 'Completed'
                          : ms.status === 'active'
                            ? 'In Progress'
                            : 'Upcoming'}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="modal-note">
                <p className="modal-section-label">Latest Site Engineer Note</p>
                <p>{selectedProject.engineerNote}</p>
              </div>

              <div className="modal-actions">
                <a
                  href="#contact"
                  className="btn btn-primary"
                  onClick={() => handleEnquireSimilar(selectedProject)}
                >
                  Request a Similar Build
                </a>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setSelectedProject(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
