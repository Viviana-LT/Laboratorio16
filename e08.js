document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('formularioValidacion');
    const nombreInput = document.getElementById('nombreInput');
    const correoInput = document.getElementById('correoInput');
    
    function mostrarError(contenedorId, mensaje) {
        const contenedor = document.getElementById(contenedorId);
        contenedor.innerHTML = '';
        
        const spanError = document.createElement('span');
        spanError.textContent = mensaje;
        spanError.style.color = 'red'; 
        spanError.style.fontSize = '0.9em';
        
        contenedor.appendChild(spanError);
    }
    
    function limpiarError(contenedorId) {
        document.getElementById(contenedorId).innerHTML = '';
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let esValido = true;

        if (nombreInput.value.trim() === "") {
            mostrarError('error-nombre', 'El campo Nombre no puede estar vacío.');
            esValido = false;
        } else {
            limpiarError('error-nombre');
        }

        if (correoInput.value.trim() === "") {
            mostrarError('error-correo', 'El campo Correo no puede estar vacío.');
            esValido = false;
        } else {
            limpiarError('error-correo');
        }

        if (esValido) {
            alert('Formulario enviado con éxito!');
            form.reset();
        }
    });
});