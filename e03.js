const boton = document.getElementById("btnCambio");
const texto = document.getElementById("texto");

boton.addEventListener("click", () => {
    texto.textContent = "Texto cambiado";
});