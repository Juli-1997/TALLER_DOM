const nombre = document.getElementById("nombre");
const profesion = document.getElementById("profesion");
const urlFoto = document.getElementById("urlFoto");
const nombrePerfil = document.getElementById("nombrePerfil");
const profesionPerfil = document.getElementById("profesionPerfil");
const foto = document.getElementById("foto");

nombre.addEventListener("input", function() {
    nombrePerfil.textContent = nombre.value;
});

profesion.addEventListener("input", function() {
    profesionPerfil.textContent = profesion.value;
});

urlFoto.addEventListener("input", function() {
    foto.src = urlFoto.value;
});

