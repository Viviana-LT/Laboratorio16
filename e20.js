document.addEventListener('DOMContentLoaded', () => {
    const nombreInput = document.getElementById('nombreInput');
    const btnGuardar = document.getElementById('btnGuardar');

    btnGuardar.addEventListener('click', () => {
        const nombre = nombreInput.value.trim();
        
        if (nombre) {
            const datosUsuario = {
                nombre: nombre,
                timestamp: new Date().toISOString()
            };

            const datosJSON = JSON.stringify(datosUsuario);
            
            console.log("20. Objeto JSON guardado desde input:");
            console.log(datosJSON);
        } else {
            console.log("El nombre no puede estar vacío.");
        }
    });
});