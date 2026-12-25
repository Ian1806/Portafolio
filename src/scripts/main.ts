import { initNav } from './nav';
import { initReveal } from './reveal';
import { initForm } from './form';

initNav();
initReveal();
initForm();
const year = document.querySelector('[data-year]');
if (year) year.textContent = String(new Date().getFullYear());
