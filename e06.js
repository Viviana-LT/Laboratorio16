document.addEventListener('DOMContentLoaded', () => {
    let valorActual = 0;
    const contadorSpan = document.getElementById('contadorValor');
    const btnIncrementar = document.getElementById('btnIncrementar');
    const btnDecrementar = document.getElementById('btnDecrementar');
    const mensajeP = document.getElementById('mensajeContador');

    btnIncrementar.addEventListener('click', () => {
        valorActual++;
        contadorSpan.textContent = valorActual;
        mensajeP.textContent = '';
    });

    btnDecrementar.addEventListener('click', () => {
        if (valorActual > 0) {
            valorActual--;
            contadorSpan.textContent = valorActual;
            mensajeP.textContent = '';
        } else {
            mensajeP.textContent = " ¡El contador no puede ser menor que cero!";
        }
    });
});