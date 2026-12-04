import { productos } from './productos.js';
import { formatoPrecio } from './formato.js';

const CLAVE_CARRITO = 'kitty-club-cart';
const dialogo = document.querySelector('#cart-dialog');
const lista = document.querySelector('#cart-items');
const contador = document.querySelector('#cart-count');
const total = document.querySelector('#cart-total');
const aviso = document.querySelector('#toast');
let temporizadorAviso;
let carrito = cargarCarrito();

function cargarCarrito() {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE_CARRITO) || '{}');
    return Object.fromEntries(productos
      .filter(producto => Number.isInteger(guardado[producto.id]) && guardado[producto.id] > 0)
      .map(producto => [producto.id, Math.min(guardado[producto.id], 99)]));
  } catch {
    return {};
  }
}

function guardarCarrito() {
  try {
    localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
  } catch {
    // El carrito sigue funcionando durante esta visita aunque el navegador bloquee el almacenamiento.
  }
}

function mostrarAviso(mensaje) {
  if (!aviso) return;
  aviso.textContent = mensaje;
  window.clearTimeout(temporizadorAviso);
  temporizadorAviso = window.setTimeout(() => { aviso.textContent = ''; }, 2600);
}

function renderizarCarrito() {
  if (!lista || !contador || !total) return;
  lista.replaceChildren();
  let cantidadTotal = 0;
  let precioTotal = 0;

  productos.filter(producto => carrito[producto.id]).forEach(producto => {
    const cantidad = carrito[producto.id];
    cantidadTotal += cantidad;
    precioTotal += producto.precio * cantidad;

    const item = document.createElement('li');
    const imagen = document.createElement('img');
    imagen.src = producto.imagen;
    imagen.alt = '';
    const detalle = document.createElement('div');
    detalle.className = 'cart-item-copy';
    const nombre = document.createElement('strong');
    nombre.textContent = producto.nombre;
    const precio = document.createElement('small');
    precio.textContent = formatoPrecio(producto.precio) + ' c/u · subtotal: ' + formatoPrecio(producto.precio * cantidad);
    detalle.append(nombre, precio);

    const controles = document.createElement('div');
    controles.className = 'cart-quantity';
    controles.setAttribute('aria-label', 'Cantidad de ' + producto.nombre);
    controles.append(crearControl('−', 'decrease', producto.id, 'Quitar una unidad de ' + producto.nombre));
    const valor = document.createElement('span');
    valor.textContent = cantidad;
    controles.append(valor);
    controles.append(crearControl('+', 'increase', producto.id, 'Agregar una unidad de ' + producto.nombre));

    const quitar = document.createElement('button');
    quitar.type = 'button';
    quitar.className = 'cart-remove';
    quitar.dataset.cartAction = 'remove';
    quitar.dataset.id = producto.id;
    quitar.setAttribute('aria-label', 'Quitar ' + producto.nombre + ' de la bolsa');
    quitar.textContent = 'Quitar';
    item.append(imagen, detalle, controles, quitar);
    lista.append(item);
  });

  if (cantidadTotal === 0) {
    const vacio = document.createElement('li');
    vacio.className = 'cart-empty';
    vacio.textContent = 'Tu bolsita está esperando un favorito ♡';
    lista.append(vacio);
  }

  contador.textContent = cantidadTotal;
  total.textContent = formatoPrecio(precioTotal);
  const vaciar = document.querySelector('#clear-cart');
  if (vaciar) vaciar.disabled = cantidadTotal === 0;
  guardarCarrito();
}

function crearControl(texto, accion, id, etiqueta) {
  const boton = document.createElement('button');
  boton.type = 'button';
  boton.dataset.cartAction = accion;
  boton.dataset.id = id;
  boton.setAttribute('aria-label', etiqueta);
  boton.textContent = texto;
  return boton;
}

export function agregarAlCarrito(id) {
  const producto = productos.find(item => item.id === id);
  if (!producto) return;
  carrito[id] = Math.min((carrito[id] || 0) + 1, 99);
  renderizarCarrito();
  mostrarAviso(producto.nombre + ' se sumó a tu bolsita ♡');
}

document.addEventListener('click', event => {
  const agregar = event.target.closest('[data-cart-add]');
  if (agregar) {
    agregarAlCarrito(agregar.dataset.cartAdd);
    return;
  }

  const control = event.target.closest('[data-cart-action]');
  if (!control) return;
  const { cartAction, id } = control.dataset;
  if (cartAction === 'increase') carrito[id] = Math.min((carrito[id] || 0) + 1, 99);
  if (cartAction === 'decrease') {
    carrito[id] = (carrito[id] || 0) - 1;
    if (carrito[id] <= 0) delete carrito[id];
  }
  if (cartAction === 'remove') delete carrito[id];
  renderizarCarrito();
});

document.querySelector('#open-cart')?.addEventListener('click', () => dialogo?.showModal());
document.querySelector('#close-cart')?.addEventListener('click', () => dialogo?.close());
document.querySelector('#clear-cart')?.addEventListener('click', () => {
  carrito = {};
  renderizarCarrito();
  mostrarAviso('Tu bolsita quedó vacía. ¡Podés volver a llenarla!');
});
dialogo?.addEventListener('click', event => {
  if (event.target === dialogo) dialogo.close();
});
window.addEventListener('storage', event => {
  if (event.key === CLAVE_CARRITO) {
    carrito = cargarCarrito();
    renderizarCarrito();
  }
});

renderizarCarrito();
