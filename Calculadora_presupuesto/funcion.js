const presupuesto = document.getElementById("presupuesto");
const nombreGasto = document.getElementById("nombreGasto");
const valorGasto = document.getElementById("valorGasto");
const boton = document.getElementById("agregar");
const lista = document.getElementById("lista");
const total = document.getElementById("total");
const restante = document.getElementById("restante");
const mensaje = document.getElementById("mensaje");
let gastado = 0;

boton.addEventListener("click", function() {
    let nombre = nombreGasto.value;
    let valor = Number(valorGasto.value);
    let dinero = Number(presupuesto.value);

    if (presupuesto.value == "" || nombre == "" || valorGasto.value == "") {
        mensaje.textContent = "Completa todos los datos";

    } else if (valor <= 0 || dinero < 0) {
        mensaje.textContent = "Escribe valores válidos";

    } else {
        let elemento = document.createElement("li");
        elemento.textContent = nombre + ": $" + valor;
        lista.appendChild(elemento);
        gastado = gastado + valor;
        let queda = dinero - gastado;
        total.textContent = "Total gastado: $" + gastado;
        restante.textContent = "Dinero restante: $" + queda;

        if (queda < 0) {
            mensaje.textContent = "Has superado tu presupuesto";
            restante.style.color = "red";
        } else {
            mensaje.textContent = "";
            restante.style.color = "green";
        }

        nombreGasto.value = "";
        valorGasto.value = "";
    }
});