function start() {
    let erro = document.getElementById('erro');
    let sucesso = document.getElementById('sucesso');

    erro.style.display = 'none';
    sucesso.style.display = 'none';
}

document.addEventListener("DOMContentLoaded", function () { //Quando todo o conteúdo HTML da página tiver sido completamente carregado e analisado (antes ainda de imagens e folhas de estilo), execute a função fornecida
    start(); // A função será chamada aqui
    });

function validarDados() {
    let data = frmRegistro.inData.value;
    let nomeCliente = frmRegistro.inCli.value;
    let telefone = frmRegistro.inFone.value;
    let mail = frmRegistro.inMail.value;
    let nomeProduto = frmRegistro.inProd.value;
    let qtde = frmRegistro.inQtd.value;
    let valorUnitario = frmRegistro.inVal.value;
    let qtdCaracteresNc = nomeCliente.length;
    let qtdCaracteresNp = nomeProduto.length;
    let erro = document.getElementById('erro');
    let sucesso = document.getElementById('sucesso');
    let verificar = '';

    if (qtdCaracteresNc < 5 || qtdCaracteresNp < 5 || qtde < 0 || valorUnitario < 0 || data == '' || nomeCliente == '' || telefone == '' || mail == '' || nomeProduto == '' || qtde == '' || valorUnitario == '') {
        verificar = '!';
    } else {
        verificar = 'ok';
    }

    erro.innerHTML = 'Algum campo não foi preenchido ou foi preenchido incorretamente!';

    if (verificar == '!') {
        erro.style.display = 'block';
        sucesso.style.display = 'none';

    } else if (verificar = 'ok') {
        sucesso.style.display = 'block';
        erro.style.display = 'none';
    }
}