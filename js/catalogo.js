import { productos } from './productos.js';
import { formatoPrecio } from './formato.js';

const fotosSeleccionadas = new Map();

function fotosDe(producto) {
  return producto.fotos?.length ? producto.fotos : [producto.imagen];
}

function actualizarFoto(producto, paso) {
  const fotos = fotosDe(producto);
  const indiceActual = fotosSeleccionadas.get(producto.id) || 0;
  const indiceNuevo = (indiceActual + paso + fotos.length) % fotos.length;
  fotosSeleccionadas.set(producto.id, indiceNuevo);

  document.querySelectorAll('.product-card[data-product-id]').forEach(tarjeta => {
    if (tarjeta.dataset.productId !== producto.id) return;
    const imagen = tarjeta.querySelector('[data-product-image]');
    const contador = tarjeta.querySelector('[data-gallery-count]');
    if (imagen) {
      imagen.src = fotos[indiceNuevo];
      imagen.alt = producto.alt + ' (foto ' + (indiceNuevo + 1) + ' de ' + fotos.length + ')';
    }
    if (contador) contador.textContent = (indiceNuevo + 1) + ' / ' + fotos.length;
  });
}

function crearTarjeta(producto) {
  const tarjeta = document.createElement('article');
  tarjeta.className = 'product-card';
  tarjeta.dataset.category = producto.categoria;
  tarjeta.dataset.productId = producto.id;

  const arte = document.createElement('div');
  arte.className = 'product-art';
  if (producto.destacado) {
    const etiqueta = document.createElement('span');
    etiqueta.className = 'product-badge';
    etiqueta.textContent = 'Favorito ♡';
    arte.append(etiqueta);
  }
  const fotos = fotosDe(producto);
  const indiceFoto = fotosSeleccionadas.get(producto.id) || 0;
  const imagen = document.createElement('img');
  imagen.src = fotos[indiceFoto];
  imagen.alt = producto.alt + (fotos.length > 1 ? ' (foto ' + (indiceFoto + 1) + ' de ' + fotos.length + ')' : '');
  imagen.dataset.productImage = '';
  imagen.width = 480;
  imagen.height = 480;
  imagen.loading = 'lazy';
  arte.append(imagen);

  if (fotos.length > 1) {
    const galeria = document.createElement('div');
    galeria.className = 'product-gallery-controls';
    galeria.setAttribute('role', 'group');
    galeria.setAttribute('aria-label', 'Fotos de ' + producto.nombre);

    const anterior = document.createElement('button');
    anterior.type = 'button';
    anterior.className = 'product-gallery-button';
    anterior.setAttribute('aria-label', 'Ver foto anterior de ' + producto.nombre);
    anterior.textContent = '←';
    anterior.addEventListener('click', () => actualizarFoto(producto, -1));

    const contador = document.createElement('span');
    contador.className = 'product-gallery-count';
    contador.dataset.galleryCount = '';
    contador.setAttribute('aria-live', 'polite');
    contador.setAttribute('aria-atomic', 'true');
    contador.textContent = (indiceFoto + 1) + ' / ' + fotos.length;

    const siguiente = document.createElement('button');
    siguiente.type = 'button';
    siguiente.className = 'product-gallery-button';
    siguiente.setAttribute('aria-label', 'Ver foto siguiente de ' + producto.nombre);
    siguiente.textContent = '→';
    siguiente.addEventListener('click', () => actualizarFoto(producto, 1));

    galeria.append(anterior, contador, siguiente);
    arte.append(galeria);
  }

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
