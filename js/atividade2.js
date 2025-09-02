function gerarImagens() {
    let qtdImagens = inQtdImg.value;
    let cImagem = 'img/computador.png';
    let boxGeral = document.getElementById('canvas');

    boxGeral.innerHTML = '';

    for (let i = 0; i < qtdImagens; i++) {
    let imagem =     `<div class="imagens">
                        <img src="${cImagem}">
                    </div>`

    boxGeral.innerHTML += imagem;
    }
}