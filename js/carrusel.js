const carrusel = document.querySelector('[data-carousel]');
if (carrusel) {
  const diapositivas = Array.from(carrusel.querySelectorAll('[data-slide]'));
  const puntos = carrusel.querySelector('[data-carousel-dots]');
  const anterior = carrusel.querySelector('[data-carousel-prev]');
  const siguiente = carrusel.querySelector('[data-carousel-next]');
  const pausar = carrusel.querySelector('[data-carousel-toggle]');
  const reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let actual = 0;
  let intervalo;
  let pausado = reducirMovimiento;

  diapositivas.forEach((diapositiva, indice) => {
    const punto = document.createElement('button');
    punto.type = 'button';
    punto.className = 'carousel-dot';
    punto.setAttribute('aria-label', 'Mostrar imagen ' + (indice + 1) + ' de ' + diapositivas.length);
    punto.addEventListener('click', () => mostrar(indice));
    puntos.append(punto);
  });
  const puntosLista = Array.from(puntos.children);

  function mostrar(indice) {
    actual = (indice + diapositivas.length) % diapositivas.length;
    diapositivas.forEach((diapositiva, lugar) => {
      const visible = lugar === actual;
      diapositiva.hidden = !visible;
      diapositiva.setAttribute('aria-hidden', String(!visible));
      if (visible) {
        const imagen = diapositiva.querySelector('img');
        if (imagen) diapositiva.style.setProperty('--slide-background', 'url("' + imagen.src + '")');
      }
      puntosLista[lugar].classList.toggle('is-active', visible);
      puntosLista[lugar].setAttribute('aria-current', visible ? 'true' : 'false');
    });
  }

  function actualizarRotacion() {
    window.clearInterval(intervalo);
    if (!pausado) intervalo = window.setInterval(() => mostrar(actual + 1), 5200);
    pausar.setAttribute('aria-pressed', String(pausado));
    pausar.setAttribute('aria-label', pausado ? 'Reanudar el carrusel automático' : 'Pausar el carrusel automático');
    pausar.textContent = pausado ? 'Reanudar' : 'Pausar';
  }

  anterior.addEventListener('click', () => mostrar(actual - 1));
  siguiente.addEventListener('click', () => mostrar(actual + 1));
  pausar.addEventListener('click', () => {
    pausado = !pausado;
    actualizarRotacion();
  });
  carrusel.addEventListener('mouseenter', () => window.clearInterval(intervalo));
  carrusel.addEventListener('mouseleave', actualizarRotacion);
  carrusel.addEventListener('focusin', () => window.clearInterval(intervalo));
  carrusel.addEventListener('focusout', event => {
    if (!carrusel.contains(event.relatedTarget)) actualizarRotacion();
  });
  mostrar(0);
  actualizarRotacion();
}
