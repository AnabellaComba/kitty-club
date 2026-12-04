const formulario = document.querySelector('#contact-form');
if (formulario) {
  formulario.addEventListener('submit', async evento => {
    evento.preventDefault();
    const estado = document.querySelector('#form-status');
    const enviar = formulario.querySelector('[type="submit"]');
    enviar.disabled = true;
    estado.textContent = 'Enviando tu mensaje…';
    try {
      const respuesta = await fetch(formulario.action, {
        method: 'POST',
        body: new FormData(formulario),
        headers: { Accept: 'application/json' }
      });
      if (!respuesta.ok) throw new Error('No se pudo enviar el mensaje');
      formulario.reset();
      estado.textContent = '¡Gracias! Tu mensaje llegó. Te responderemos pronto ♡';
    } catch {
      estado.textContent = 'No pudimos enviar el mensaje. Revisá tu conexión e intentá nuevamente.';
    } finally {
      enviar.disabled = false;
    }
  });
}
