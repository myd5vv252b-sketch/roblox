const boton = document.querySelector("button");

boton.addEventListener("click", function() {
    if (boton.textContent === "Agregar amigo") {
        boton.textContent = "Solicitud enviada ✓";
        boton.style.background = "#555";
    } else {
        boton.textContent = "Agregar amigo";
        boton.style.background = "#335fff";
    }
});