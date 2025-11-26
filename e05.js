const boton = document.getElementById("oscuro");
const cuerpo = document.body;

boton.addEventListener("click", () => {
    cuerpo.classList.toggle("oscuro");
    if (cuerpo.classList.contains("oscuro")) {
        boton.textContent = "Desactivar";
    } else {
        boton.textContent = "Activar";
    }
});