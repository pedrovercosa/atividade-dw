import { somar } from "./soma.js"
import { calcular } from "./calculator.js"
import { classificar } from "./triangulo.js"

console.log("Soma:")
console.log(somar(1, 2))
console.log(somar(3, 2))
console.log("----------------")
console.log("Cálculos matemáticos:")
console.log("Soma: ", calcular(1, 1, "+"))
console.log("Subtração: ", calcular(1, 1, "-"))
console.log("Multiplicação: ", calcular(1, 1, "*"))
console.log("Divisão: ", calcular(1, 1, "/"))
console.log("----------------")
console.log("Classificação de Triângulos:")
console.log("2, 2, 2: ", classificar(2, 2, 2))
console.log("3, 4, 4: ", classificar(3, 4, 4))
console.log("3, 4, 5: ", classificar(3, 4, 5))
console.log("3, 4, -5: ", classificar(3, 4, -5))