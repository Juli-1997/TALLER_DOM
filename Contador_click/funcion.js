let numero = 0;
const contador = document.getElementById("contador");
const sumar = document.getElementById("sumar");
const reiniciar = document.getElementById("reiniciar");

sumar.addEventListener("click", function() {
    numero = numero + 1;
    contador.textContent = numero;

    if (numero >= 10) {
        contador.style.color = "green";
    }
});

reiniciar.addEventListener("click", function() {
    numero = 0;
    contador.textContent = numero;
    contador.style.color = "black";
});