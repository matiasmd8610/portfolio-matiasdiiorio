import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import GitHubIcon from '@mui/icons-material/GitHub';
import { FILTERS, PROJECTS } from '../../data/projects';
import type { FilterId, Project } from '../../data/projects';

// Rows alternate 2+1 and 1+2 columns, so the pattern repeats every four cards.
// A card that would start the last row alone is wide too.
const isWide = (index: number, total: number): boolean => {
  const position = index % 4;
  const isAloneInRow = index === total - 1 && position === 2;
  return position === 0 || position === 3 || isAloneInRow;
};

// Every row holds two cards: the second one follows the first, so all rows animate the same
const STAGGER_SECONDS = 0.15;
const getEntranceDelay = (index: number): number => (index % 2) * STAGGER_SECONDS;

const ProjectCard = ({ project, number }: { project: Project; number: number }) => (
  <article className="card project-card">
    <div className="project-media">
      <img src={project.image} alt="" width="1200" height="1200" loading="lazy" />
    </div>
    <div className="project-body">
      <div className="project-meta">
        <span className="project-category">{project.year} • {FILTERS.find(({ id }) => id === project.category)?.label}</span>
        <span aria-hidden="true">{String(number).padStart(2, '0')}</span>
      </div>
      <div>
        {/* <p className="project-year">{project.year}</p> */}
        <h3 className='mb-3!'>{project.title}</h3>
        <p className="project-description">{project.description}</p>
      </div>
      <ul className="card-technologies">
        {project.technologies.map((technology) => (
          <li key={technology}>{technology}</li>
        ))}
      </ul>
      <div className="project-links">
        <a href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Ver sitio: ${project.title}`}>
          Ver sitio <ArrowOutwardIcon fontSize="small" />
        </a>
        {project.github && (
          <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`GitHub: ${project.title}`}>
            GitHub <GitHubIcon fontSize="small" />
          </a>
        )}
      </div>
    </div>
  </article>
);

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState<FilterId>('all');
  const reduceMotion = useReducedMotion();
  const projects = PROJECTS.filter(({ category }) => activeFilter === 'all' || category === activeFilter);

  return (
    <section id="projects" className="projects pb-20">
      <div className="container">
        <div className="section-label mb-8">
          <span>03 | Proyectos</span>
        </div>
        <h2 className='mb-0!'>Mis proyectos destacados</h2>
        <div className="project-intro">
          <p>Una selección de sitios y aplicaciones web que diseñé y desarrollé.</p>
          <div className="project-filters" role="group" aria-label="Filtrar proyectos por categoría">
            {FILTERS.map(({ id, label }) => (
              <button key={id} type="button" aria-pressed={id === activeFilter} onClick={() => setActiveFilter(id)}>
                {label}
              </button>
            ))}
          </div>
        </div>
        <p className="sr-only" role="status">Proyectos en pantalla: {projects.length}</p>

        <ul className="project-grid">
          {projects.map((project, index) => (
            // The filter is part of the key so the cards fade in again when it changes
            <motion.li
              key={`${activeFilter}-${project.title}`}
              className={isWide(index, projects.length) ? 'is-wide' : undefined}
              initial={{ opacity: 0, y: reduceMotion ? 0 : 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1], delay: getEntranceDelay(index) }}
            >
              <ProjectCard project={project} number={index + 1} />
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Projects;
