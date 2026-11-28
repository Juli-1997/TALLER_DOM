const colores = document.getElementById("colores");
const tarjeta = document.getElementById("tarjeta");

colores.addEventListener("change", function() {
    tarjeta.style.backgroundColor = colores.value;

});