//1-//Criar uma função de boas vindas (sem parâmetro) com dois console e frases
//chamar a função.

function Boasvindas(){
 
    console.log('1. Boas vindas','você foi convidado com boas vindas');
    console.log('2. seja bem vindo','foi convidado com seja bem vindo');
}

Boasvindas;

//2-//Criar uma função com dois parâmetros.
//dentro da função criar uma variável para calcular a soma de dois números e um console mostrando o resultado
//chame a função para mostrar vários resultados diferentes


function numero(n1,n2) {
    let numero= n1 + n2
    console.log('função vai  ser =${n1+n2}')
}
calcularArea(10,5)
//3-//Criar uma função para retornar o dobro de um valor. Precisa ter 1 parâmetro. Uma variável dentro da função. Usar'return'dentro da função. console.log vai fora da fução. 
function calcularArea(largura,altura) {
    let area = largura * altura//erro de digitação
    console.log('Área:', area)//outro erro
}
calcularArea(10,5)