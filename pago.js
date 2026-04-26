

async function validarPago(event) {

    event.preventDefault();

    const form = document.querySelector("form");

    if (!form.checkValidity()) {
        form.reportValidity(); // muestra errores del navegador
        return false; //  cancela el envío
    }

    await borrarCarrito("mariola"); //espera a que se realice 
    await crearCarrito();

    // reinicia los inputs del formulario
    document.querySelector("form").reset();

    alert("Pago realizado correctamente");

    

    window.location.href = "index.html";

    return true;
}


async function borrarCarrito(usuario){
    try{

        
        const response = await fetch(`http://localhost:8080/api/carritos/${usuario}`, {
            method: "DELETE",
            headers: {
                'Content-Type': 'application/json'
            },
        });

        

        if (!response.ok) {
        
            throw new Error("Error al borrar la linea de Carrito");
        }
        
        console.log('Carrito tramitado con éxito');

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
            method: "DELETE",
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



