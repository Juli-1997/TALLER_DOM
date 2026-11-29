const numero = document.getElementById("numero");
const boton = document.getElementById("generar");
const resultado = document.getElementById("resultado");

boton.addEventListener("click", function() {
    let n = Number(numero.value);
    resultado.innerHTML = "";

    if (numero.value == "") {
        resultado.textContent = "Escribe un número";

    } else {

        for (let i = 1; i <= 10; i++) {
            let multiplicacion = n * i;
            resultado.innerHTML += n + " x " + i + " = " + multiplicacion + "<br>";
        }
    }
});