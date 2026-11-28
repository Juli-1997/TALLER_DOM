const peso = document.getElementById("peso");
const estatura = document.getElementById("estatura");
const boton = document.getElementById("calcular");
const resultado = document.getElementById("resultado");

boton.addEventListener("click", function() {
    let p = Number(peso.value);
    let e = Number(estatura.value);

    if (peso.value == "" || estatura.value == "") {
        resultado.textContent = "Completa todos los datos";
    } else if (p <= 0 || e <= 0) {
        resultado.textContent = "Escribe números mayores que cero";
    } else {
        let imc = p / (e * e);
        resultado.textContent = "Tu IMC es " + imc.toFixed(2);
    }
});