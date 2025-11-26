document.addEventListener('DOMContentLoaded', () => {
    const productoJSON = '{"nombre": "Tablet Pro", "precio": 500, "stock": 10}';
    
    document.getElementById('jsonOriginal').textContent = productoJSON;

    const productoObjeto = JSON.parse(productoJSON);
    
    productoObjeto.precio = 650;

    const nuevoProductoJSON = JSON.stringify(productoObjeto);

    document.getElementById('jsonActualizado').textContent = nuevoProductoJSON;
});