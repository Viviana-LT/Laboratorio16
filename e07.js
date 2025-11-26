document.addEventListener('DOMContentLoaded', () => {
    const itemInput = document.getElementById('itemInput');
    const btnAgregar = document.getElementById('btnAgregar');
    const btnBorrar = document.getElementById('btnBorrarUltimo');
    const lista = document.getElementById('listaElementos');

    btnAgregar.addEventListener('click', () => {
        const texto = itemInput.value.trim();
        if (texto !== "") {
            const nuevoLi = document.createElement('li');
            nuevoLi.textContent = texto;
            lista.appendChild(nuevoLi);
            itemInput.value = '';
            itemInput.focus();
        }
    });

    btnBorrar.addEventListener('click', () => {
        const elementos = lista.getElementsByTagName('li');
        if (elementos.length > 0) {
            lista.removeChild(elementos[elementos.length - 1]);
        }
    });
});