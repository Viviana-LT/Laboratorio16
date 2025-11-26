document.addEventListener('DOMContentLoaded', () => {
    const productos = [
        { nombre: "Tablet", precio: 800 },
        { nombre: "Auriculares", precio: 120 },
        { nombre: "Cargador", precio: 50 }
    ];

    const productosJSON = JSON.stringify(productos);
    const productosObjeto = JSON.parse(productosJSON);

    const listaProductos = document.getElementById('listaProductos');

    productosObjeto.forEach(producto => {
        const li = document.createElement('li');
        li.textContent = producto.nombre + " (S/ " + producto.precio + ")";
        listaProductos.appendChild(li);
    });
});