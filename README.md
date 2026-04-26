# p5
Practica 5 de PAT: Consumo API REST

## Endpoints utilizados

* Añadir línea: agrega un producto al carrito.
* Eliminar línea: elimina un producto del carrito.
* Eliminar carrito: elimina el carrito tras el pago.
* Crear carrito: crea un carrito nuevo.
* Obtener carrito: comprueba si existe el carrito del usuario.
* Ver líneas: muestra los productos del carrito.

## Funcionamiento

### Página de artículos (`index.html`)

* Es la página principal.
* Al cargar la página se ejecuta el endpoint de obtener carrito.
* Si el carrito no existe (404), se crea automáticamente.
* Desde esta página también se añaden productos al carrito mediante el endpoint de añadir línea.

### Página del carrito (`carrito.html`)

* Muestra los productos del carrito usando el endpoint de ver líneas.
* Permite eliminar productos del carrito.
* Al eliminar productos, se actualiza la lista y el precio total.

### Página de pago (`pago.html`)

* Se validan los datos del formulario.
* Al confirmar el pago:

  * Se elimina el carrito.
  * Se redirige a la página principal (`index.html`).

## Estructura

* `index.html`: lista de productos y creación/comprobación del carrito.
* `carrito.html`: visualización y gestión del carrito.
* `pago.html`: proceso de pago y reinicio del carrito.
