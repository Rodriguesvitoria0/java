function mudarCor(cor) {
    const quadrado = document.getElementById("quadrado");
    const texto = document.getElementById("textoCor");


    if (cor === "azul") {
        quadrado.style.backgroundColor = "blue";
        texto.textContent = "Azul";
    } else if (cor === "vermelho") {
        quadrado.style.backgroundColor = "red";
        texto.textContent = "Vermelho";
    }
}

