

async function validarPago(event) {

    event.preventDefault();

    const form = document.querySelector("form");

    if (!form.checkValidity()) {
        form.reportValidity(); // muestra errores del navegador
        return false; //  cancela el envío
    }

    await borrarCarrito("mariola"); //espera a que se realice 
    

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

