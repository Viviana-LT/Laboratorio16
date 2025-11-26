document.addEventListener('DOMContentLoaded', () => {
    const usuario = {
        nombre: "Carlos",
        correo: "carlos@example.com",
        rol: "admin"
    };

    const usuarioJSON = JSON.stringify(usuario);
    localStorage.setItem('datosUsuario', usuarioJSON);

    const datosRecuperadosJSON = localStorage.getItem('datosUsuario');
    const datosRecuperados = JSON.parse(datosRecuperadosJSON);

    const divMostrar = document.getElementById('mostrarUsuario');
    divMostrar.innerHTML = `
        <p>Nombre: ${datosRecuperados.nombre}</p>
        <p>Correo: ${datosRecuperados.correo}</p>
        <p>Rol: ${datosRecuperados.rol}</p>
    `;
});