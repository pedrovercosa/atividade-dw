export function calcular(a, b, oper) {
    switch (oper) {
        case "+":
            return a + b
        case "-":
            return a - b
        case "*":
            return a * b
        case "/":
            return a / b
        default:
            return "Inválido. Tente novamente."
    }

}