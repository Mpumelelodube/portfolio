import { projects } from '../data/projects'

export function Projects() {
  return (
    <section id="projects" className="section">
      <div className="section__header">
        <p className="eyebrow">Selected work</p>
        <h2>Projects that blend craft and impact</h2>
        <p>
          I care about measurable results, accessible experiences, and docs that
          future teammates actually enjoy reading.
        </p>
      </div>
      <div className="projects">
        {projects.map((project) => (
          <article key={project.name} className="project-card">
            <header>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
            </header>
            <ul className="project-card__tags">
              {project.tech.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
            <p className="project-card__highlight">{project.highlight}</p>
            <div className="project-card__links">
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noreferrer">
                  Live site ↗
                </a>
              )}
              {project.webUrl && (
                <a href={project.webUrl} target="_blank" rel="noreferrer">
                  Web console ↗
                </a>
              )}
              {project.playStoreUrl && (
                <a
                  href={project.playStoreUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Play Store ↗
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}


