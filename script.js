// Pega todos os botões de cor
const botoes = document.getElementsByName('cor');
const quadrado = document.getElementById('quadrado');
const texto = document.getElementById('texto');

// Adiciona evento a cada botão
botoes.forEach(botao => {
    botao.addEventListener('click', () => {
        const cor = botao.value;

        // Muda a cor do quadrado
        quadrado.style.backgroundColor = cor;

        // Atualiza o texto com a cor escolhida (primeira letra maiúscula)
        texto.textContent = cor.charAt(0).toUpperCase() + cor.slice(1);
    });
});
