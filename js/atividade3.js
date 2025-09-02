function acenderApagar() {
    let imagem = document.getElementById('lampada'); // pega a tag de imagem
    let caminho = imagem.src; // pega o caminho da imagem
    let posicaoUltimaBarra = caminho.lastIndexOf('/'); // pega a posição da última barra ('/') do caminho da imagem
    let arquivo = caminho.substring(posicaoUltimaBarra + 1);

    if (arquivo == 'apagada.jpg')
        imagem.src = 'img/acesa.jpg'
    else
        imagem.src = 'img/apagada.jpg'

    //-----------------------------------------------------------------------------------------------------------------------

    let botao = document.getElementById('btnEnviar');

    if (botao.textContent == 'Acender') {
        botao.textContent = 'Apagar'
    } else {
        botao.textContent = 'Acender'
    }
}