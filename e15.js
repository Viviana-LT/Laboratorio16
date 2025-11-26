document.addEventListener('DOMContentLoaded', () => {
    const cadenaJSON = '{"nombre": "Maria", "edad": 25, "ciudad": "Arequipa"}';
    const pElement = document.getElementById('valorCiudad');

    try {
        const objetoPersona = JSON.parse(cadenaJSON);
        pElement.textContent = objetoPersona.ciudad;
    } catch (error) {
        pElement.textContent = 'Error al parsear JSON.';
    }
});