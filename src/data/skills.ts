import type { IconName } from './icons';

// ✏️ Añade o quita tecnologías. Deja solo las que de verdad uses o estés aprendiendo.
export const skills: { category: string; note: string; items: { name: string; icon: IconName }[] }[] = [
  {
    category: 'Frontend',
    note: 'Lo que se ve y se usa',
    items: [
      { name: 'HTML5', icon: 'html' },
      { name: 'CSS3', icon: 'css' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'Astro', icon: 'astro' },
    ],
  },
  {
    category: 'Backend',
    note: 'La lógica detrás',
    items: [
      { name: 'Python', icon: 'python' },
      { name: 'Node.js', icon: 'node' },
    ],
  },
  {
    category: 'Herramientas',
    note: 'El taller de trabajo',
    items: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'Visual Studio Code', icon: 'vscode' },
      { name: 'Figma', icon: 'figma' },
    ],
  },
];
