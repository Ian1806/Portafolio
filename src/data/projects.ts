export interface Project {
  name: string;
  description: string;
  image: string;       // ruta dentro de public/, proporción 16:10
  tech: string[];
  demoUrl?: string;    // vacío = se muestra "Demo pendiente"
  repoUrl?: string;
  example?: boolean;   // true muestra la etiqueta "Proyecto de ejemplo"
}

// ✏️ Para añadir un proyecto, copia un bloque y cambia sus datos.
export const projects: Project[] = [
  {
    name: 'Cafetería Aurora',
    description: 'Ejemplo de landing page para un negocio local, con menú y sección de ubicación.',
    image: 'images/ejemplo-1.svg',
    tech: ['Astro', 'CSS3', 'TypeScript'],
    example: true,
  },
  {
    name: 'Agenda de estudio',
    description: 'Ejemplo de aplicación para organizar tareas y sesiones de aprendizaje.',
    image: 'images/ejemplo-2.svg',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    example: true,
  },
  {
    name: 'Catálogo artesanal',
    description: 'Ejemplo de catálogo adaptable con filtros por categoría.',
    image: 'images/ejemplo-3.svg',
    tech: ['Astro', 'JavaScript', 'Figma'],
    example: true,
  },
];
