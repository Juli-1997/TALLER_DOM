const principal = document.getElementById("principal");
const titulo = document.getElementById("titulo");
const miniaturas = document.querySelectorAll(".miniatura");

miniaturas[0].addEventListener("click", function() {
    principal.src = miniaturas[0].src;
    titulo.textContent = "Cielo Estrellado";
});

miniaturas[1].addEventListener("click", function() {
    principal.src = miniaturas[1].src;
    titulo.textContent = "Mirador Nocturno";
});

miniaturas[2].addEventListener("click", function() {
    principal.src = miniaturas[2].src;
    titulo.textContent = "Pueblito";
});