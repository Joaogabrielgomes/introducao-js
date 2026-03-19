function alerta(){
    alert ("Boas Vindas ao nosso site!")
    console.log("teste")
}

function somas(){

var num1 = parseInt(prompt("Digite o primeiro número"))
var num2 = parseInt(prompt("Digite o segundo número"))

var soma = num1 + num2
var sub = num1 - num2
var mult = num1 * num2
var div = num1 / num2

alert(
  "Resultados:\n" +
  "Soma: " + soma + "\n" +
  "Subtração: " + sub + "\n" +
  "Multiplicação: " + mult + "\n" +
  "Divisão: " + div
)
console.log("Soma:", soma, "Subtração:", sub, "Multiplicação:", mult, "Divisão:", div)
}