const tarea = document.getElementById("tarea");
const resultado = document.getElementById("resultado");

tarea.addEventListener("keydown", function(event) {
    if (event.key == "Enter") {
        if (tarea.value == "") {
            resultado.textContent = "Escribe una tarea";
        } else {
            resultado.textContent = "Nueva tarea: " + tarea.value;
            tarea.value = "";
        }
    }
});