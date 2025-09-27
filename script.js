let valor = 100; 

const mensajeElemento = document.getElementById("mensaje");
const ejecutarBtn = document.getElementById("ejecutarBtn");
const resultBox = document.getElementById("resultBox");

function verificarValor() {
    mensajeElemento.textContent = "";

    if (valor === 100) {
        mensajeElemento.innerHTML = "Correcto! El valor es exactamente igual a 100.";
        resultBox.classList.add('success');
    }
}

ejecutarBtn.addEventListener("click", verificarValor);