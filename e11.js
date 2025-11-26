document.addEventListener('DOMContentLoaded', () => {
    const lista = document.getElementById('listaDelegacion');

    lista.addEventListener('click', (e) => {
        if (e.target.tagName === 'LI') {
            e.target.remove();
        }
    });
});