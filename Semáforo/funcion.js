const rojo = document.getElementById("rojo");
const amarillo = document.getElementById("amarillo");
const verde = document.getElementById("verde");
const btnRojo = document.getElementById("btnRojo");
const btnAmarillo = document.getElementById("btnAmarillo");
const btnVerde = document.getElementById("btnVerde");
const mensaje = document.getElementById("mensaje");

btnRojo.addEventListener("click", function() {
    rojo.style.backgroundColor = "red";
    amarillo.style.backgroundColor = "gray";
    verde.style.backgroundColor = "gray";
    mensaje.textContent = "Detente";
});

btnAmarillo.addEventListener("click", function() {
    rojo.style.backgroundColor = "gray";
    amarillo.style.backgroundColor = "yellow";
    verde.style.backgroundColor = "gray";
    mensaje.textContent = "Precaución";
});

btnVerde.addEventListener("click", function() {
    rojo.style.backgroundColor = "gray";
    amarillo.style.backgroundColor = "gray";
    verde.style.backgroundColor = "green";
    mensaje.textContent = "Puedes avanzar";
});