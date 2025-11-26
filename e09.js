document.addEventListener('DOMContentLoaded', () => {
    const miniaturas = document.querySelectorAll('.miniatura');
    const visorPrincipal = document.getElementById('imagenPrincipal');
    
    const urlInicial = miniaturas[0].getAttribute('data-full-url');
    visorPrincipal.style.backgroundImage = `url('${urlInicial}')`;
    visorPrincipal.textContent = '';

    miniaturas.forEach(miniatura => {
        miniatura.addEventListener('click', (e) => {
            const urlImagenGrande = e.target.getAttribute('data-full-url');
            
            visorPrincipal.style.backgroundImage = `url('${urlImagenGrande}')`;
            visorPrincipal.textContent = '';
        });
    });
});