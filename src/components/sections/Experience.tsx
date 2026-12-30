import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll } from 'motion/react';
import { JOBS } from '../../data/experience';
import type { Job } from '../../data/experience';

const JobCard = ({ job }: { job: Job }) => (
  <article className="experience-card">
    <div className='experience-header'>
        <div>
            <h3>{job.role}</h3>
            <p className="experience-meta text-xl">{[job.company, job.location].filter(Boolean).join(' · ')}</p>
        </div>
        <p className="experience-meta text-text-accent">{job.start} - {job.end}</p>
    </div>
    <ul className="experience-tasks">
      {job.tasks.map((task) => (
        <li key={task}>{task}</li>
      ))}
      {job.projects?.map(({ name, url, detail }) => (
        <li key={name} className="ml-5">
          <a href={url} target="_blank" rel="noopener noreferrer" className="underline hover:text-text-accent">{name}</a> ({detail})
        </li>
      ))}
    </ul>
    {job.technologies && (
      <ul className="experience-technologies">
        {job.technologies.map((technology) => (
          <li key={technology}>{technology}</li>
        ))}
      </ul>
    )}
  </article>
);

const Experience = () => {
  const listRef = useRef<HTMLOListElement>(null);
  const [reachedCount, setReachedCount] = useState(0);
  // The line fills up to a point 60% down the window
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 60%', 'end 60%'] });

  // A dot is marked once the line gets to it
  useMotionValueEvent(scrollYProgress, 'change', (progress) => {
    const list = listRef.current;
    if (!list) return;
    const dots = [...list.querySelectorAll('.experience-dot')];
    const { top, height } = list.getBoundingClientRect();
    const filledTo = top + progress * height;
    setReachedCount(dots.filter((dot) => dot.getBoundingClientRect().top <= filledTo).length);
  });

  return (
    <section id="experience" className="experience pb-20">
      <div className="container">
        <div className="section-label mb-8">
          <span>02 | Experiencia</span>
        </div>
        <h2>Donde trabajé</h2>
        <div className="relative mt-12">
          <div className="experience-rail">
            <motion.span className="experience-fill" style={{ scaleY: scrollYProgress }} />
          </div>
          <ol ref={listRef} className="experience-list">
            {JOBS.map((job, index) => (
              <li key={job.company}>
                <span className={`experience-dot ${index < reachedCount ? 'is-reached' : ''}`} aria-hidden="true" />
                <JobCard job={job} />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Experience;
