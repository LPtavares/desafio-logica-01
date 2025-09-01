function calcularValorProduto (precoOriginal, desconto) {
    const valorComDesconto = (precoOriginal * (desconto/100));
    const valorPrecoFinal = precoOriginal - valorComDesconto;
    return valorPrecoFinal;
}

module.exports = {
    calcularValorProduto
}