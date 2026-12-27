// import React from 'react'

const TECHNOLOGIES = [
  { name: 'React', icon: 'react-icon' },
  { name: 'Next.js', icon: 'nextjs-icon' },
  { name: 'Tailwind CSS', icon: 'tailwind-icon' },
  { name: 'HTML5', icon: 'html5-icon' },
  { name: 'CSS3', icon: 'css3-icon' },
  { name: 'JavaScript', icon: 'javascript-icon' },
  { name: 'Figma', icon: 'figma-icon' },
  { name: 'Git', icon: 'git-icon' },
  { name: 'WordPress', icon: 'wordpress-icon' },
  { name: 'Elementor', icon: 'elementor-icon' },
];

// Enough copies to keep the strip full on ultra-wide screens while one scrolls out
const MARQUEE_COPIES = 4;

const About = () => {
  return (
    <section id="about">
      <div className="marquee py-4 overflow-hidden relative bg-blue-200">
        <div className="marquee-track">
          {Array.from({ length: MARQUEE_COPIES }, (_, copy) => (
            // Only the first list is announced by screen readers
            <ul key={copy} className="marquee-group" aria-hidden={copy > 0 ? true : undefined}>
              {TECHNOLOGIES.map(({ name, icon }) => (
                <li key={name} className="marquee-item">
                  <svg className="marquee-icon" aria-hidden="true">
                    <use href={`/icons.svg#${icon}`} />
                  </svg>
                  {name}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <div className="container mt-20">
        <div className="section-label mb-4">
          <span>01 | Sobre mi</span>
        </div>
        <div className="flex flex-col xl:flex-row gap-7">
          <div className="xl:w-2/3">
            <h2>Un poco de mi historia dentro del mundo del <span>Desarrollo Web</span></h2>
            <p>¡Hola!, soy Matias Di Iorio, Desarrollador Frontend Senior con más de 12 años de experiencia en la creación de interfaces web responsive,accesibles y optimizadas para SEO para medios de comunicación, el sector hotelero y agencias.</p>
            <p>Sólido dominio de HTML5, CSS3/Sass, JavaScript (ES6+), React, Next.js y Tailwind CSS/MUI/Bootstrap.</p> 
            <p>Experiencia transformando diseños de Figma en interfaces pixel-perfect y compatibles con múltiples navegadores (crossbrowser), y colaborando con equipos de diseño y backend en entornos Agile/Scrum.</p>
            <p>Uso herramientas de desarrollo asistido por IA (Claude Code, GitHub Copilot) para acelerar las entregas.</p>
          </div>
          <div className="xl:w-1/3 grid grid-cols-2 gap-4 *:border *:border-gray-300 *:bg-white *:p-4 *:rounded-lg *:shadow-card">
            <div className="shadow-card">
              Zona de habilidades técnicas y herramientas que utilizo en mis proyectos:
            </div>
            <div className="shadow-card">
              Zona de habilidades técnicas y herramientas que utilizo en mis proyectos:
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About