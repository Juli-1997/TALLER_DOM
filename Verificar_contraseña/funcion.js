const clave = document.getElementById("clave");
const mensaje = document.getElementById("mensaje");

clave.addEventListener("input", function() {
    let cantidad = clave.value.length;

    if (cantidad < 6) {
        mensaje.textContent = "Contraseña muy corta";
        mensaje.style.color = "red";

    } else if (cantidad <= 9) {
        mensaje.textContent = "Contraseña aceptable";
        mensaje.style.color = "orange";

    } else {
        mensaje.textContent = "Contraseña fuerte";
        mensaje.style.color = "green";
    }
});