document.addEventListener('DOMContentLoaded', () => {
    const persona = {
        nombre: "Alex",
        edad: 30,
        ciudad: "Lima"
    };

    const personaJSON = JSON.stringify(persona);
    console.log("14. Objeto convertido a JSON:");
    console.log(personaJSON);
});