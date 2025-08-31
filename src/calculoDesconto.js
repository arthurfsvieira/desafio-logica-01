function calcularProdutoComDesconto (valorDaCompra, valorDoDesconto) {
    //Subtrair valor da compra pelo valor calculado do desconto 
    const valorFinalComDesconto = valorDaCompra - (valorDaCompra * valorDoDesconto / 100);
    //Retornar valor final com desconto
    return valorFinalComDesconto;
}

//Exportar minha função 'para o mundo'
module.exports = {
    calcularProdutoComDesconto
}

//Nota: 
// 1. Na regra, pude identificar duas entradas (valor da compra, valor do desconto) e um retorno (valor final com desconto)