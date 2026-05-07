const imagenes = {
  Twix: "https://m.media-amazon.com/images/I/71EkSsfl-wL.jpg",
  KitKat: "https://m.media-amazon.com/images/I/71W-LffUiyL._AC_UF1000,1000_QL80_.jpg",
  Huesitos: "https://www.huesitos.es/images/productos/huesitos-original-grande-new.png"
};

async function cargarCarrito(usuario){

    try{


        const response = await fetch(`http://localhost:8080/api/carritos/${usuario}/linea`, {
            method: "GET",
            headers: {
                'Content-Type': 'application/json'
            },
            
        });

        if (!response.ok) {
        
            throw new Error("Error al mostrar las lineas del Carrito");
        }


        let total = 0;

        const lineas = await response.json();
        console.log(lineas);
        const mostrarLineas = document.getElementById("cargar");

        if(lineas.length != 0){
            

            
            mostrarLineas.innerHTML = ''; // vacias por si ya hubiera algo

            lineas.forEach(linea => {


                
                total += linea.coste_total; 

                document.getElementById("total-precio").textContent = total + " €";

                // creo un elemento de tipo <div>
                const lineaNueva = document.createElement('div');
                // le añado su respectiva clase para que adquiera el formato correcto en función del css
                lineaNueva.classList.add("linea");

                
                
                // le meto el código html
                lineaNueva.innerHTML = `
                            <img src="${imagenes[linea.nombre]}" >
                            <span class="nombre">${linea.nombre}</span>
                            <span class="unidades">
                                x${linea.unidades}
                            </span>
                            <span class="precio">${linea.coste_total} €
                            
                            </span>
                            <div class="acciones">
                                <button class="modificar">Modificar</button>
                                <button class="eliminar" onclick = "eliminarLinea(this)">Eliminar</button>
                            </div>`;

                // añado mi elemento como hijo de mi <div> principal
                mostrarLineas.appendChild(lineaNueva);
            });

        }else{

            mostrarLineas.innerHTML = 'No hay nada en el carrito';
            document.getElementById("total-precio").textContent = "0 €";

        }


        

    }catch{

        console.log("Error");

    }

    let total = 0;

    



}



async function eliminarLinea(boton){

    const producto = boton.closest(".linea");

    const nombre = producto.querySelector(".nombre").textContent;

    await eliminar(nombre);
    alert("Artículo eliminado con éxito");
    await cargarCarrito("mariola");


}


async function eliminar(nombre){
    try{

        const carrito = "mariola";
        const response = await fetch(`http://localhost:8080/api/carritos/${carrito}/${nombre}`, {
            method: "DELETE",
            headers: {
                'Content-Type': 'application/json'
            },
            
        });

        if (!response.ok) {
        
            throw new Error("Error al añadir la linea de Carrito");
    }
    }catch{

        console.log("Error");

    }
}



cargarCarrito("mariola");