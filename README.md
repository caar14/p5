# p5
Practica 5 de PAT: Consumo API REST

## Endpoints utilizados

* Añadir línea: agrega un producto al carrito.
* Eliminar línea: elimina un producto del carrito.
* Eliminar carrito: borra todo el carrito después del pago.
* Crear carrito: crea un nuevo carrito vacío.
* Ver líneas: muestra los productos del carrito.

## Funcionamiento

* El carrito se crea automáticamente después de realizar un pago.
* En la página de artículos (`index.html`) se añaden productos al carrito.
* En la página del carrito (`carrito.html`) se muestran los productos usando el endpoint de ver líneas.
* Al eliminar un producto, la lista y el precio total se actualizan automáticamente.
* En la página de pago (`pago.html`), al confirmar el pago:

  * Se elimina el carrito.
  * Se crea uno nuevo.
  * Se redirige a la página principal (`index.html`).

## Estructura

* `index.html`: página de productos donde se añaden artículos.
* `carrito.html`: muestra el carrito y permite eliminar productos.
* `pago.html`: gestiona el pago y reinicia el carrito.

