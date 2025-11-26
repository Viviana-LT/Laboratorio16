document.addEventListener('DOMContentLoaded', () => {
    const listaLibrosJSON = `
        [
            {"titulo": "Cien años de soledad", "autor": "Gabriel García Márquez"},
            {"titulo": "1984", "autor": "George Orwell"},
            {"titulo": "El Principito", "autor": "Antoine de Saint-Exupéry"}
        ]
    `;

    const libros = JSON.parse(listaLibrosJSON);
    const contenedor = document.getElementById('contenedorTabla');

    const tabla = document.createElement('table');
    tabla.id = 'tablaLibros';

    const thead = tabla.createTHead();
    const trHead = thead.insertRow();
    
    trHead.insertCell().textContent = "Título";
    trHead.insertCell().textContent = "Autor";

    const tbody = tabla.createTBody();

    libros.forEach(libro => {
        const fila = tbody.insertRow();
        fila.insertCell().textContent = libro.titulo;
        fila.insertCell().textContent = libro.autor;
    });

    contenedor.appendChild(tabla);
});