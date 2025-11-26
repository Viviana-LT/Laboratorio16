const boton = document.getElementById("btnCambio");
const texto = document.getElementById("texto");

boton.addEventListener("click", () => {
    if(texto.textContent === "Texto cambiado")
        texto.textContent = "Texto original";
    else
        texto.textContent = "Texto cambiado";
});