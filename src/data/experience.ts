export type Project = {
  name: string;
  url: string;
  detail: string;
};

export type Job = {
  company: string;
  role: string;
  start: string;
  end: string;
  location?: string;
  tasks: string[];
  /** Websites listed under the last task */
  projects?: Project[];
  technologies?: string[];
};

export const JOBS: Job[] = [
  {
    company: '451° Digital Agency',
    role: 'Frontend Developer / UI Developer',
    start: 'Jun 2020',
    end: 'Nov 2026',
    tasks: [
      'Desarrollé sitios web responsive para clientes utilizando React/Next.js, Tailwind CSS/Bootstrap y WordPress.',
      'Convertí diseños de Figma y Photoshop en interfaces pixel-perfect y compatibles con múltiples navegadores (cross-browser), reduciendo las revisiones entre diseño y desarrollo.',
      'Creé y personalicé sitios en WordPress con Divi y Elementor, acortando los tiempos de entrega mediante componentes y plantillas reutilizables.',
      'Desarrollé campañas de email marketing en HTML compatibles con los principales clientes de correo para los equipos de marketing.',
      'Apliqué buenas prácticas de SEO y accesibilidad web, mejorando las puntuaciones de rendimiento en Lighthouse.',
      'Colaboré con diseñadores, desarrolladores backend y project managers en sprints de Scrum utilizando Jira y Teamwork.',
    ],
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'Bootstrap', 'WordPress', 'Divi', 'Elementor', 'Figma', 'Photoshop'],
  },
    {
    company: 'Autónomo',
    role: 'Desarrollo Web Freelance',
    start: '2010',
    end: 'Presente',
    tasks: [
      'Diseñé y desarrollé sitios web de principio a fin para pequeñas empresas y clientes del sector inmobiliario:',
    ],
    projects: [
      { name: 'lucioteposiciona.com', url: 'https://www.lucioteposiciona.com/', detail: 'Diseño & Desarrollo HTML + CSS + JS' },
      { name: 'kerlintasaciones.com.ar', url: 'https://www.kerlintasaciones.com.ar', detail: 'Diseño & Desarrollo Next.js + Tailwind CSS + GSAP' },
      { name: 'kerlincampos.com.ar', url: 'https://kerlin-campos.vercel.app/', detail: 'Diseño & Desarrollo Next.js + Tailwind CSS + animaciones AOS' },
      { name: 'videocopilot.com.ar', url: 'https://videocopilot.com.ar/', detail: 'WordPress - Elementor + WooCommerce' },
      { name: 'loteoskerlin.com.ar', url: 'https://loteoskerlin.com.ar/', detail: 'Diseño & Desarrollo HTML + CSS + JS' },
      { name: 'tccar.com.ar', url: 'https://tccar.com.ar', detail: 'Diseño & Desarrollo HTML + CSS + JS' },
      { name: 'mateque.com.ar', url: 'https://www.mateque.com.ar', detail: 'Diseño & Desarrollo HTML + CSS + JS' },
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'Next.js', 'Tailwind CSS', 'GSAP', 'AOS', 'WordPress', 'Elementor', 'WooCommerce'],
  },
  {
    company: 'Sabre Hospitality Solutions',
    role: 'UX/UI Developer',
    start: 'Nov 2017',
    end: 'May 2020',
    tasks: [
      'Personalicé motores de reserva para grandes cadenas hoteleras, adaptando la interfaz de usuario (UI) y los layouts a cada marca.',
      'Implementé scripts de seguimiento y analítica mediante Google Tag Manager, habilitando el rastreo de conversiones.',
      'Desarrollé layouts de interfaz responsive siguiendo los estándares de accesibilidad WCAG y ADA.',
    ],
    technologies: ['Google Tag Manager', 'WCAG', 'ADA'],
  },
  {
    company: 'AGEA S.A (Grupo Clarín)',
    role: 'Analista Integrador Web / Desarrollador Frontend',
    start: 'Jul 2014',
    end: 'Oct 2017',
    tasks: [
      'Desarrollé y mantuve el código frontend de clarin.com, uno de los sitios de noticias más grandes de Argentina con más de 1 millón de visitas diarias, así como otros proyectos periodísticos.',
      'Integré plantillas frontend con el CMS y los equipos de backend, dando soporte a la publicación diaria a gran escala y mejorando los tiempos de carga de página.',
    ],
    technologies: ['JavaScript', 'HTML', 'CSS'],
  },
  {
    company: 'Institutos MAS y Cursos CEA',
    role: 'Profesor de Informática',
    start: '2007',
    end: '2015',
    location: 'Monte Grande, Ezeiza, Lomas de Zamora y Temperley',
    tasks: [
      'Dicté cursos de ofimática, Corel Draw, Photoshop, HTML & CSS & JS, Tango Gestión Evolution, Autocad 2d/3d.',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'Photoshop', 'Corel Draw', 'Autocad'],
  },
];
