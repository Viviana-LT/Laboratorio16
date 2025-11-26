document.addEventListener('DOMContentLoaded', () => {
    const tareasJSON = `
        [
            {"titulo": "Hacer la compra", "completada": true},
            {"titulo": "Estudiar JS", "completada": false},
            {"titulo": "Llamar al cliente", "completada": true},
            {"titulo": "Actualizar currículum", "completada": false}
        ]
    `;

    const tareas = JSON.parse(tareasJSON);
    const lista = document.getElementById('listaTareas');

    tareas.forEach(tarea => {
        const li = document.createElement('li');
        li.textContent = tarea.titulo;
        
        if (tarea.completada) {
            li.textContent += " (Completada)";
            li.classList.add('completada');
        } else {
            li.textContent += " (Pendiente)";
            li.classList.add('pendiente');
        }

        lista.appendChild(li);
    });
});