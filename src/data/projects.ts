/** `id` links projects to filters; `label` is only the visible name, so it can change freely */
export const FILTERS = [
  { id: 'all', label: 'Todos' },
  { id: 'website', label: 'Website' },
  { id: 'wordpress', label: 'WordPress' }
] as const;

export type FilterId = (typeof FILTERS)[number]['id'];

export type Project = {
  year: number;
  title: string;
  category: Exclude<FilterId, 'all'>;
  description: string;
  image: string;
  technologies: string[];
  url: string;
  github?: string;
};

const PLACEHOLDER_IMAGE = '/images/projects/placeholder.svg';

// TODO: dummy content, replace with the real projects
export const PROJECTS: Project[] = [
  {
    year: 2026,
    title: 'Kerlin Tasaciones',
    category: 'website',
    description: 'Landing page para inmobiliaria de San Nicolás de Los Arroyos, con el objetivo de que futuros clientes puedan tasar sus propiedades. Posee formulario que se integra con el CRM Tokko Broker.',
    image: '/images/projects/kerlin_tasaciones_screenshot.webp',
    technologies: ['Next.js', 'PHP Mailer', 'Tailwind CSS', 'GSAP'],
    url: 'https://example.com',
    github: 'https://example.com',
  },
  {
    year: 2024,
    title: 'Kerlin Campos',
    category: 'website',
    description: 'E-commerce con catálogo filtrable, carrito y pagos en línea.',
    image: '/images/projects/kerlin_campos_card.webp',
    technologies: ['Next.js', 'Tailwind CSS'],
    url: 'https://kerlin-campos.vercel.app/',
  },
  {
    year: 2025,
    title: 'Videocopilot Argentina',
    category: 'wordpress',
    description: 'Página de presentación para un desarrollo inmobiliario, con galería y formulario de contacto.',
    image: '/images/projects/videocopilot_card.webp',
    technologies: ['Wordpress', 'Elementor', 'WooCommerce'],
    url: 'https://videocopilot.com.ar',
  },
  {
    year: 2025,
    title: 'Panel de métricas',
    category: 'website',
    description: 'Dashboard con gráficos interactivos, filtros por fecha y reportes listos para compartir con el equipo.',
    image: PLACEHOLDER_IMAGE,
    technologies: ['React', 'TypeScript', 'MUI'],
    url: 'https://example.com',
    github: 'https://example.com',
  },
  {
    year: 2024,
    title: 'Revista digital',
    category: 'wordpress',
    description: 'Sitio editorial con secciones personalizadas, buscador y plantillas reutilizables para cada tipo de nota.',
    image: PLACEHOLDER_IMAGE,
    technologies: ['WordPress', 'Divi', 'PHP'],
    url: 'https://example.com',
  },
  {
    year: 2024,
    title: 'Menú de restaurante',
    category: 'website',
    description: 'Carta digital responsive, pensada para leerse desde el celular.',
    image: PLACEHOLDER_IMAGE,
    technologies: ['HTML', 'Sass', 'JavaScript'],
    url: 'https://example.com',
    github: 'https://example.com',
  },
  {
    year: 2023,
    title: 'Gestor de tareas',
    category: 'website',
    description: 'Tablero para organizar tareas por estado, prioridad y responsable.',
    image: PLACEHOLDER_IMAGE,
    technologies: ['React', 'React Query', 'Tailwind CSS'],
    url: 'https://example.com',
    github: 'https://example.com',
  },
  {
    year: 2023,
    title: 'Portfolio de fotografía',
    category: 'website',
    description: 'Galería a pantalla completa con transiciones suaves y carga optimizada de imágenes.',
    image: PLACEHOLDER_IMAGE,
    technologies: ['HTML', 'CSS', 'GSAP'],
    url: 'https://example.com',
  },
];
