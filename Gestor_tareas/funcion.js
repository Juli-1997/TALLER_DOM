const tarea = document.getElementById("tarea");
const prioridad = document.getElementById("prioridad");
const boton = document.getElementById("agregar");
const lista = document.getElementById("lista");
const contador = document.getElementById("contador");
let pendientes = 0;

boton.addEventListener("click", function() {
    let nombre = tarea.value;
    let nivel = prioridad.value;

    if (nombre == "") {
        alert("Escribe una tarea");

    } else {
        let elemento = document.createElement("li");
        elemento.textContent = nombre + " - Prioridad: " + nivel + " ";

        let completar = document.createElement("button");
        completar.textContent = "Completar";
        elemento.appendChild(completar);
        
        lista.appendChild(elemento);
        pendientes = pendientes + 1;
        contador.textContent = "Tareas pendientes: " + pendientes;
        tarea.value = "";
        completar.addEventListener("click", function() {
            if (elemento.style.textDecoration != "line-through") {
                elemento.style.textDecoration = "line-through";
                pendientes = pendientes - 1;
                contador.textContent = "Tareas pendientes: " + pendientes;
            }
        });
    }
});