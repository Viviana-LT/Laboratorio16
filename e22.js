document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('formPerfil');
    const mostrarDiv = document.getElementById('mostrarPerfil');

    function mostrarPerfil(perfil) {
        mostrarDiv.innerHTML = `
            <p><strong>Nombre:</strong> ${perfil.nombre}</p>
            <p><strong>Edad:</strong> ${perfil.edad}</p>
            <p><strong>País:</strong> ${perfil.pais}</p>
        `;
    }

    const perfilGuardadoJSON = localStorage.getItem('perfilUsuario');
    
    if (perfilGuardadoJSON) {
        const perfil = JSON.parse(perfilGuardadoJSON);
        mostrarPerfil(perfil);
    } else {
        mostrarDiv.innerHTML = '<p>Perfil no encontrado. Por favor, guárdalo usando el formulario.</p>';
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const nombre = document.getElementById('perfilNombre').value.trim();
        const edad = document.getElementById('perfilEdad').value;
        const pais = document.getElementById('perfilPais').value.trim();

        const nuevoPerfil = {
            nombre: nombre,
            edad: edad,
            pais: pais
        };

        const nuevoPerfilJSON = JSON.stringify(nuevoPerfil);
        localStorage.setItem('perfilUsuario', nuevoPerfilJSON);
        
        mostrarPerfil(nuevoPerfil);
        alert('Perfil guardado con éxito!');
    });
});