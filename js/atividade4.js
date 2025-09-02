function calcular() {
    let valor = frmCalc.inValorPedido.value;
    let pctgDesconto = 0;
    let reaisDisconto = 0;
    let valorLiquido = 0;
    
    if (valor >= 500) {
        pctgDesconto = 0.5;
        reaisDisconto = 0.5 / 100 * valor
    } else if (valor >= 1000) {
        pctgDesconto = 0.8;
        reaisDisconto = 0.8 / 100 * valor
    } else if (valor >= 1500) {
        pctgDesconto = 1;
        reaisDisconto = 1 / 100 * valor
    } else if (valor >= 2000) {
        pctgDesconto = 1.5;
        reaisDisconto = 1.5 / 100 * valor
    }

    valorLiquido = valor - reaisDisconto;

    frmCalc.inPercDesc.value = pctgDesconto;
    frmCalc.inValDesc.value = reaisDisconto;
    frmCalc.inValFinal.value = valorLiquido;
}