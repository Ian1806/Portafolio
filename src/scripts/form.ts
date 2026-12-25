type Field = HTMLInputElement | HTMLTextAreaElement;

function errorFor(field: Field): string {
  const value = field.value.trim();
  if (!value) return 'Este campo es obligatorio.';
  if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) return 'Escribe un correo válido.';
  if (value.length < field.minLength) return `Escribe al menos ${field.minLength} caracteres.`;
  return '';
}

export function initForm() {
  const form = document.querySelector<HTMLFormElement>('#contact-form');
  if (!form) return;
  const fields = [...form.querySelectorAll<Field>('[required]')];
  const status = form.querySelector<HTMLElement>('.form__status')!;
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  button.disabled = false;
  form.noValidate = true;

  const validate = (field: Field) => {
    const message = errorFor(field);
    field.setAttribute('aria-invalid', String(!!message));
    form.querySelector(`#${field.id}-error`)!.textContent = message;
    return !message;
  };
  fields.forEach((f) => f.addEventListener('input', () => { if (f.getAttribute('aria-invalid') === 'true') validate(f); }));

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const invalid = fields.filter((f) => !validate(f));
    if (invalid.length) {
      status.textContent = 'Revisa los campos marcados.';
      invalid[0].focus();
      return;
    }
    const endpoint = form.dataset.endpoint;
    if (!endpoint) {
      status.textContent = 'Tu mensaje NO se ha enviado: el formulario aún no está configurado.';
      return;
    }
    button.disabled = true;
    status.textContent = 'Enviando…';
    try {
      const response = await fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error(String(response.status));
      form.reset();
      status.textContent = 'Mensaje enviado. ¡Gracias!';
    } catch {
      status.textContent = 'No se pudo enviar. Tu texto sigue aquí; inténtalo de nuevo más tarde.';
    } finally {
      button.disabled = false;
    }
  });
}
