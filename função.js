//sem função
console.log('===bolo de chocolate===');
console.log('1. Misture os ingredientes');
console.log('2. Asse por 40 minutos');
console.log('3. Decore com chocolate');

console.log('===bolo de cenoura===');
console.log('1. Misture os ingredientes'); //repetido
console.log('2. Asse por 40 minutos'); //repetido
console.log('3. Decore com cream chease');

function mostrarReceita(nome,decoracao) {
    console.log('===' + nome + '===');
    console.log('1. Misture os ingredientes');
    console.log('2. Asse por 40 minutos');
    console.log('3. Decore com' + decoracao);
}
 mostrarReceita('bolo de chocolate','chocolate');
 mostrarReceita('bolo de cenoura','cream chease');
 mostrarReceita('bolo de laranja','casca de laranja');
 mostrarReceita('bolo de limão');