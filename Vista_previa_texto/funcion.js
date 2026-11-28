const texto = document.getElementById("texto");
const vista = document.getElementById("vista");

texto.addEventListener("input", function() {
    vista.textContent = texto.value;
});