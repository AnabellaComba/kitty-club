import { productos } from './productos.js';
import { formatoPrecio } from './formato.js';

function crearTarjeta(producto) {
  const tarjeta = document.createElement('article');
  tarjeta.className = 'product-card';
  tarjeta.dataset.category = producto.categoria;

  const arte = document.createElement('div');
  arte.className = 'product-art';
  if (producto.destacado) {
    const etiqueta = document.createElement('span');
    etiqueta.className = 'product-badge';
    etiqueta.textContent = 'Favorito ♡';
    arte.append(etiqueta);
  }
  const imagen = document.createElement('img');
  imagen.src = producto.imagen;
  imagen.alt = producto.alt;
  imagen.width = 480;
  imagen.height = 480;
  imagen.loading = 'lazy';
  arte.append(imagen);

  const info = document.createElement('div');
  info.className = 'product-info';
  const categoria = document.createElement('p');
  categoria.className = 'eyebrow';
  categoria.textContent = producto.categoria;
  const nombre = document.createElement('h3');
  nombre.textContent = producto.nombre;
  const descripcion = document.createElement('p');
  descripcion.className = 'product-description';
  descripcion.textContent = producto.descripcion;
  const pie = document.createElement('div');
  pie.className = 'product-bottom';
  const precio = document.createElement('strong');
  precio.textContent = formatoPrecio(producto.precio);
  const sumar = document.createElement('button');
  sumar.type = 'button';
  sumar.className = 'add-to-cart';
  sumar.dataset.cartAdd = producto.id;
  sumar.setAttribute('aria-label', 'Agregar ' + producto.nombre + ' a la bolsita');
  sumar.innerHTML = '<span aria-hidden="true">+</span><span class="visually-hidden">Agregar a la bolsita</span>';
  pie.append(precio, sumar);
  info.append(categoria, nombre, descripcion, pie);
  tarjeta.append(arte, info);
  return tarjeta;
}

function renderizarProductos(contenedor, lista) {
  const fragmento = document.createDocumentFragment();
  lista.forEach(producto => fragmento.append(crearTarjeta(producto)));
  contenedor.replaceChildren(fragmento);
}

const destacados = document.querySelector('#featured-products');
if (destacados) renderizarProductos(destacados, productos.filter(producto => producto.destacado).slice(0, 4));

const catalogo = document.querySelector('#product-grid');
if (catalogo) {
  renderizarProductos(catalogo, productos);
  const botones = document.querySelectorAll('[data-filter]');
  const estado = document.querySelector('#filter-status');
  botones.forEach(boton => boton.addEventListener('click', () => {
    botones.forEach(item => {
      const activo = item === boton;
      item.classList.toggle('is-active', activo);
      item.setAttribute('aria-pressed', String(activo));
    });
    const filtro = boton.dataset.filter;
    const visibles = productos.filter(producto => filtro === 'Todos' || producto.categoria === filtro);
    renderizarProductos(catalogo, visibles);
    if (estado) estado.textContent = visibles.length + (visibles.length === 1 ? ' producto' : ' productos');
  }));
  if (estado) estado.textContent = productos.length + ' productos';
}
