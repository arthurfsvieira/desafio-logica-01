const {calcularProdutoComDesconto} = require ('../src/calculoDesconto')

const valorFinalDoProduto = calcularProdutoComDesconto(100, 20);

console.log(valorFinalDoProduto);

//Para executar nosso teste devemos digitar no terminal o seguinte comando: 'node tests/calculoDesconto.test.js'