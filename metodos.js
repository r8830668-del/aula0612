//tirar espaços (início e fim) e deixar todo em maiúsculo e mostrar quantidade de letras 
let nome = '   Robert   '
let nomeFormatado = nome.trim().toUpperCase();
console.log(nomeFormatado +'tem'+ nomeFormatado.replace(/ /g,''). length + 'letras')

//escrever uma frase e deixá-la toda em minúsculo 
 let frase = ' AULA DE PROGRAMAÇÃO';
 let fraseMinuscula = frase.toLowerCase();
 console.log(fraseMinuscula);

 let compras = ['pão','açucar','leite','ovos','café']
 console.log(compras)
 compras.push('laranja')
 console.log(compras)
 compras.shift()
 console.log(compras)
 let temLeite = compras.includes('leite')
 console.log(temLeite)

 console.log(compras.length)