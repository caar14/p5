const twix = document.getElementById("1");
const kitkat = document.getElementById("2");
const huesitos = document.getElementById("3");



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

        const carrito = "mariola";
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
























