document.addEventListener('DOMContentLoaded', () => {
    const btnAnimar = document.getElementById('btnAnimar');
    const btnReiniciar = document.getElementById('btnReiniciar');
    const cuadrado = document.getElementById('cuadradoMover');

    btnAnimar.addEventListener('click', () => {
        cuadrado.classList.add('mover');
    });

    btnReiniciar.addEventListener('click', () => {
        cuadrado.classList.remove('mover');
    });
});