const formulario = document.getElementById("formulario");
const nombre = document.getElementById("nombre");
const correo = document.getElementById("correo");
const edad = document.getElementById("edad");
const errorNombre = document.getElementById("errorNombre");
const errorCorreo = document.getElementById("errorCorreo");
const errorEdad = document.getElementById("errorEdad");
const resultado = document.getElementById("resultado");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    errorNombre.textContent = "";
    errorCorreo.textContent = "";
    errorEdad.textContent = "";
    resultado.textContent = "";

    let correcto = true;

    if (nombre.value == "") {
        errorNombre.textContent = "Escribe tu nombre";
        correcto = false;
    }

    if (correo.value == "" || !correo.value.includes("@")) {
        errorCorreo.textContent = "Escribe un correo válido";
        correcto = false;
    }

    if (edad.value == "" || Number(edad.value) < 18) {
        errorEdad.textContent = "Debes tener 18 años o más";
        correcto = false;
    }

    if (correcto == true) {
        resultado.textContent = "Registro completado correctamente";
    }
});