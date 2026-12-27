// import React from 'react'
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import WeatherWidget from '../UI/WeatherWidget';

const Hero = () => {
  return (
    <section id='hero' className="hero h-screen relative">
      <span className="portfolio-text absolute inset-0 uppercase">Design. Create. Code.</span>
      <div className="container h-screen flex flex-col justify-center">
        <h2 className="text-3xl! xl:text-4xl! font-bold tracking-tight mb-2"><span className='bullet'></span>Matias Di Iorio</h2>
        <h1 className="text-4xl xl:text-6xl font-extrabold tracking-tight"><span className="text-text-accent">Senior</span> Frontend Developer</h1>
        <p className="mt-4 lg:max-w-[40vw]">Creo interfaces web modernas, pixel-perfect, interactivas y accesibles con las últimas tecnologías. Me especializo en los frameworks React/Next.js y Wordpress.</p>
        <div className="flex items-center gap-4">
          <a href="#" className="btn btn-primary self-start mt-8">
            Ver Proyectos
            <span className="icon">
              <ArrowDownwardIcon fontSize="small" className="text-black" />
            </span>
          </a>
          <a href="/pdf/CV_Matias_Di_Iorio.pdf" className="btn btn-outline self-start mt-8" target="_blank" rel="noopener noreferrer">
            Descargar CV
            <span className="icon">
              <ArrowDownwardIcon fontSize="small" className="text-white" />
            </span>
          </a>
        </div>
      </div>
      <img src="/images/matias_diiorio_photo.png" alt="" width="600" className="h-[50vh] lg:h-[80vh] w-auto absolute bottom-0 right-10" />
      <WeatherWidget />
    </section>
  )
}

export default Hero