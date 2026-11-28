const nombre = document.getElementById("nombre");
const boton = document.getElementById("btn");
const resultado = document.getElementById("resultado");

boton.addEventListener("click", function() {
    let texto = nombre.value;

    if (texto == "") {
        resultado.textContent = "Primero escribe tu nombre";
    } else {
        resultado.textContent = "¡Holis, " + texto + "! Bienvenidaaaa.";
    }
});