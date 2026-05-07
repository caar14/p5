const twix = document.getElementById("1");
const kitkat = document.getElementById("2");
const huesitos = document.getElementById("3");

localStorage.setItem("usuario", "mariola");
const carrito = localStorage.getItem("usuario");



async function info(boton){
       
    const producto = boton.closest(".producto");

    const articuloId = parseInt(producto.id);
    const nombre = producto.querySelector("h3").textContent;
    const precio_unitario = parseFloat(producto.querySelector("p").textContent);
    const unidades = parseInt(producto.querySelector("input").value);

    const lineaPedido = {      
        articuloId, 
        nombre,
        precio_unitario,
        unidades
    }

    
    console.log(lineaPedido);
    

    await anadirLinea(lineaPedido);

    alert("Artículo añadido con éxito");

}


async function anadirLinea(lineaPedido){
    try{

        //const carrito = "mariola";
        const response = await fetch(`http://localhost:8080/api/carritos/${carrito}/linea`, {
            method: "PUT",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(lineaPedido) //el json que quieres enviar
        });

        if (!response.ok) {
        
            throw new Error("Error al añadir la linea de Carrito");
    }
    }catch{

        console.log("Error");

    }
}


async function getCarrito(usuario){

try{

        
        const response = await fetch(`http://localhost:8080/api/carritos/${usuario}`, {
            method: "GET",
            headers: {
                'Content-Type': 'application/json'
            },
           
            
        });

        if (response.status === 404) {
            console.log("Carrito no existente, creando uno nuevo...");
            await crearCarrito();
            return;
        }


        if (!response.ok) {
        
            throw new Error("Error al devolver el carrito");
         }

        const carrito = await response.json();
        console.log(carrito);
        // para poderlo utilizar en otros js y obtener valores del carrito
        return carrito;
        
    }catch{

        console.log("Error");

    }


    

}


async function crearCarrito(){

    const usuarioId = "mariola";
    const correo = "mar@correo.com";

    const carrito = {      
        usuarioId, 
        correo,
        
    }

    await crear(carrito);

}



async function crear(carrito){
    try{

        
        const response = await fetch(`http://localhost:8080/api/carritos`, {
            method: "POST",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(carrito) //el json que quieres enviar
            
        });

        if (!response.ok) {
        
            throw new Error("Error al crear un nuevo carrito");
    }
    }catch{

        console.log("Error");

    }
}


getCarrito("mariola");