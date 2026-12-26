import type { IconName } from './icons';

export interface SocialLink { name: string; icon: IconName; description: string; url: string }

// ✏️ Sustituye TU-USUARIO por tu perfil real. Mientras no lo hagas, el enlace aparece
// marcado como "pendiente" y no se puede pulsar. Borra las plataformas que no uses.
export const socialLinks: SocialLink[] = [
  { name: 'GitHub', icon: 'github', description: 'Código y repositorios de mis proyectos.', url: 'https://github.com/TU-USUARIO' },
  { name: 'GitLab', icon: 'gitlab', description: 'Repositorios y experimentos.', url: 'https://gitlab.com/TU-USUARIO' },
  { name: 'CodePen', icon: 'codepen', description: 'Pruebas de interfaz y animaciones.', url: 'https://codepen.io/TU-USUARIO' },
  { name: 'freeCodeCamp', icon: 'freecodecamp', description: 'Mi recorrido de aprendizaje.', url: 'https://www.freecodecamp.org/TU-USUARIO' },
  { name: 'LinkedIn', icon: 'linkedin', description: 'Perfil profesional y contacto.', url: 'https://www.linkedin.com/in/TU-USUARIO' },
  { name: 'Behance', icon: 'behance', description: 'Diseño visual e interfaces.', url: 'https://www.behance.net/gallery/249188817/PORTAFOLIO-2026' },
  { name: 'Dev.to', icon: 'devto', description: 'Notas y artículos técnicos.', url: 'https://dev.to/TU-USUARIO' },
];

export const isPending = (url: string) => !url || url.includes('TU-USUARIO');
