// 1 - Função para calcular área de um quadrado
function areaQuadrado(lado) {
    return lado * lado
}
console.log('A área do quadrado é?', areaQuadrado(8));

// 2 - Função para calcular área de um retângulo
function retangulo(base,altura){
    let area=base*altura
    return area
}
 let area_retangulo= retangulo(3,2)
 console.log('a area do meu retângulo é:'+ area_retangulo);

// 3 - Função para converter Celsius em Fahrenheit
function celsisusParaFahrenheit (celsius) {
   return(celsius * 9/5) + 32
}
console.log(`30°C em fahrenheit é:`,celsisusParaFahrenheit (30));

// 4 - Função para formatar preço com duas cass decimais
function formatar(A){
    return A.toFixed(2)
} 
 console.log (`O seu valor será =",${formatar(9555.088868686860)}`)

// Todas com return dentro da função e console fora da função

