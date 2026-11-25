
const prompt = require("prompt-sync")()

const perguntas = [
    "Quanto é 10 + 5?",
    "Quanto é 8 x 2?",
    "Quanto é 20 / 4?",
    "Quanto é 10 + 10?",
 "Quanto é 5 x 5?"
]

function jogar() {
    let pontos = 0
    let respostas = []

    // Faz as perguntas
    for (let i = 0; i < perguntas.length; i++) {
        respostas[i] = prompt(perguntas[i] + " ")
    }

    // Confere as respostas
    let i = 0

    while (i < perguntas.length) {

        switch (respostas[i] == gabarito[i]) {
            case true:
                console.log("Acertou!")
                pontos++
                break

            case false:
                console.log("Errou!")
                break
        }

        i++
    }

    // Mostra o resultado
    const mostrarResultado = () => {
        console.log("Você fez " + pontos + " pontos!")

        if (pontos >= 3) {
            console.log("Parabéns!")
        } else {
            console.log("Continue estudando!")
        }
    }

    mostrarResultado()
}

// Respostas corretas
const gabarito = ["15", "16", "5", "20", "25"]

// Pergunta se quer jogar novamente
let continuar

do {
    jogar()
    continuar = prompt("Quer jogar novamente? (sim/nao) ")
} while (continuar == "sim")
