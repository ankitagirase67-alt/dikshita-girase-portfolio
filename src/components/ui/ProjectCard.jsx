import { ArrowUpRight } from 'lucide-react';

export default function ProjectCard({ project, featured = false }) {
  return (
    <article className={`project-card project-card--${project.color} ${featured ? 'project-card--featured' : ''}`}>
      <div className="project-art" aria-hidden="true">
        <span className="project-art__index mono">{project.number}</span>
        <div className="project-art__window"><span /><span /><span /></div>
        <div className="project-art__shape"><i /><i /><i /></div>
        <span className="project-art__label">{project.type}</span>
      </div>
      <div className="project-card__content">
        <div className="project-card__meta"><span>{project.type}</span><span>{project.year}</span></div>
        <h3>
          {project.url ? (
            <a className="project-card__title-link" href={project.url} target="_blank" rel="noreferrer" aria-label={`Visit ${project.name} project`}>
              {project.name}<ArrowUpRight size={17} aria-hidden="true" />
            </a>
          ) : project.name}
        </h3>
        <p>{project.description}</p>
        <ul className="tag-list" aria-label="Project technologies">{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
      </div>
    </article>
  );
}
