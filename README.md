# Kitty Club ♡

Sitio estático para una tienda ficticia de accesorios inspirados en la estética kawaii. Este proyecto educativo está hecho con HTML, CSS y JavaScript, sin frameworks ni pasos de compilación.

## Ver el sitio

Como el proyecto usa módulos de JavaScript, abrilo con un servidor local (por ejemplo, la extensión **Live Server** de Visual Studio Code):

1. Abrí esta carpeta en Visual Studio Code.
2. Hacé clic derecho en `index.html` y elegí **Open with Live Server**.
3. Recorré Inicio, Catálogo, Nuestra historia y Contacto.

También se puede publicar como sitio estático con GitHub Pages.

## Requisitos de la cursada

| Requisito | Dónde se cumple |
| --- | --- |
| Varias páginas HTML semánticas con navegación | `index.html`, `catalogo.html`, `historia.html` y `contacto.html`; usan `header`, `nav`, `main`, `section`, `article` y `footer`, con enlaces entre páginas. |
| CSS propio en archivo separado | `styles.css`, enlazado desde las cuatro páginas. |
| Diseño adaptable | Flexbox y CSS Grid; media queries para escritorio, tablet y celular. |
| Contenido dinámico desde objetos | `js/productos.js` contiene el arreglo de objetos; `js/catalogo.js` crea las tarjetas, galerías de fotos y filtros. |
| Interacción con el DOM y eventos | `js/carrusel.js`, `js/catalogo.js`, `js/carrito.js` y `js/contacto.js` responden a clics, filtros y envío del formulario. |
| Guardado en el navegador | `js/carrito.js` guarda cantidades en `localStorage` y las restaura al volver. |
| JavaScript separado y organizado | Datos, formato de precios, catálogo, carrusel, carrito y formulario están en módulos dentro de `js/`. |
| Repositorio y README | [AnabellaComba/kitty-club](https://github.com/AnabellaComba/kitty-club) y este archivo. |

## Qué incluye

- Un carrusel de once imágenes de bienvenida en Inicio, con botones anterior/siguiente, indicadores, pausa y rotación automática. Se detiene al enfocarlo y respeta la preferencia del sistema por reducir movimiento.
- Un catálogo de doce productos cargados desde un arreglo de objetos, filtros por categoría y galerías de fotos para el bolso, las zapatillas y las tazas.
- Una bolsita de demostración compartida entre páginas, con cantidades, subtotal, total y guardado local. No realiza compras ni pagos.
- Un formulario de contacto preparado con el endpoint de Formspree que ya tenía el proyecto. El envío necesita conexión a internet y no se verificó contra la cuenta de Formspree.
- Imágenes locales en `imagenes/` y descripciones alternativas para las imágenes de contenido.

## Organización de archivos

- `index.html`: portada, carrusel y productos destacados.
- `script.js`: punto de entrada que carga los módulos necesarios para cada página.
- `catalogo.html`: catálogo dinámico y filtros.
- `historia.html`: presentación del concepto del proyecto.
- `contacto.html`: formulario de contacto.
- `styles.css`: paleta, componentes, grillas y reglas adaptables.
- `js/productos.js`: datos del catálogo.
- `js/formato.js`: formato de precios en pesos argentinos.
- `js/catalogo.js`: tarjetas y filtros.
- `js/carrusel.js`: controles y rotación del carrusel.
- `js/carrito.js`: interacción y guardado de la bolsita.
- `js/contacto.js`: envío y estados del formulario.
- `imagenes/`: recursos gráficos locales.

## Publicar con GitHub Pages

1. Abrí **Settings → Pages** en el repositorio.
2. En **Build and deployment**, elegí **Deploy from a branch**.
3. Seleccioná la rama `main` y la carpeta `/(root)`; guardá los cambios.
4. Cuando finalice la publicación, probá las cuatro páginas desde el enlace de Pages, además de las imágenes, el carrusel, los filtros y la bolsita.

No hace falta compilar ni instalar dependencias. Para actualizar la publicación, confirmá los cambios en `main`; Pages vuelve a desplegar el sitio.

## Alcance

Los productos y los precios son ilustrativos; los precios se expresan en pesos argentinos. El carrito es una demostración que guarda datos solo en el navegador. El formulario depende de Formspree y de su configuración. El proyecto es educativo y no tiene afiliación con Sanrio; Hello Kitty y las imágenes correspondientes pertenecen a sus titulares.
