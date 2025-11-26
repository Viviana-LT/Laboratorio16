document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('formUsuario');
    const nombreInput = document.getElementById('nombreCrud');
    const edadInput = document.getElementById('edadCrud');
    const cuerpoTabla = document.getElementById('cuerpoTabla');
    let userId = 1;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const nombre = nombreInput.value.trim();
        const edad = parseInt(edadInput.value);

        if (nombre && !isNaN(edad) && edad > 0) {
            const fila = cuerpoTabla.insertRow();
            fila.dataset.userId = userId;

            fila.insertCell().textContent = nombre;
            fila.insertCell().textContent = edad;
            
            const celdaAcciones = fila.insertCell();
            celdaAcciones.innerHTML = `
                <button class="btn-accion btn-eliminar" data-id="${userId}">Eliminar</button>
            `;
            
            userId++;
            form.reset();
        }
    });

    cuerpoTabla.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-eliminar')) {
            const id = e.target.dataset.id;
            const fila = document.querySelector(`tr[data-user-id='${id}']`);
            if (fila) {
                fila.remove();
            }
        }
    });
});