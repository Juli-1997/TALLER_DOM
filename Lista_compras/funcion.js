const producto = document.getElementById("producto");
const boton = document.getElementById("agregar");
const lista = document.getElementById("lista");
const mensaje = document.getElementById("mensaje");

boton.addEventListener("click", function() {
    let nombre = producto.value;

    if (nombre == "") {
        mensaje.textContent = "Escribe un producto";

    } else {
        let elemento = document.createElement("li");
        elemento.textContent = nombre;
        lista.appendChild(elemento);
        producto.value = "";
        mensaje.textContent = "";
    }
});