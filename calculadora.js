//inserir um console.log para ser o'Título'
//criar 3 variávei(nome,anoNascimento,anoAtual)
//crias uma função sem parâmetro que calcula indade,usandp return
//chamar a função e mostrar o resultado
//---------

//criar uma função com parâmetros para fazer o mesmo cálculo de idade da questão acima
//-----

//criar uma função com parâmetro e return para mostrar a quantidade de DIAS vividos
//-------

// criar uma função para verificar se é maior de idade(com if e else)


console.log('   Calculadora   ')
let nome = 'Robert'
let anoNascimento = 2004;
let anoAtual = 2025;
 function Calculadora(){
    return anoAtual - anoNascimento;
 }
 console.log(`A idade de ${nome} é de ${Calculadora()} anos.`)




 function idade(anoAtual,anoNascimento) {
   return anoAtual - anoNascimento
 } 
  console.log(`roberto tem:` + idade(2025,2004),'anos')



  function diasVividos(anoAtual,anoNascimento){
    return (anoAtual - anoNascimento) * 365
  } 
  console.log(`eu tenho :`+ diasVividos(2025,2004),`dias vividos`);

  function maioridade(anoAtual,anoNascimento){
    let calculo= anoAtual- anoNascimento
    if(calculo>=18){
        return ('VocÊ é maior de idade')
    }else{
        return ('Você não é maior de idade')
    }
  }
  console.log(maioridade(2025,2004))
