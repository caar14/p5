const usuario = localStorage.getItem("usuario");

async function validarPago(event) {

    // para que no se actualice por defecto antes de tiempo
    event.preventDefault();

    const form = document.querySelector("form");

    if (!form.checkValidity()) {
        form.reportValidity(); // muestra errores del navegador
        return false; //  cancela el envío
    }

    const carrito = await getCarrito(usuario);
    if (carrito.precio == 0){

        alert("El carrito esta vacío");
       

    }else{

        await borrarCarrito("mariola"); //espera a que se realice 
        alert("Pago realizado correctamente");
        // reinicia los inputs del formulario
        document.querySelector("form").reset();
        window.location.href = "index.html";
    
    }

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

