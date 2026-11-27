
const prompt = require("prompt-sync")()

const perguntas = [
    "Quanto é 10 + 5?",
    "Quanto é 8 x 2?",
    "Quanto é 20 / 4?",
    "Quanto é 10 + 10?",
    "Quanto é 5 x 5?"
]

const gabarito = ["15", "16", "5", "20", "25"]

function jogar() {
    let pontos = 0
    let respostas = []

    console.log("===== QUIZ DE MATEMATICA =====")

    for (let i = 0; i < perguntas.length; i++) {
        respostas[i] = prompt(perguntas[i] + " ")
    }

    let i = 0

    while (i < perguntas.length) {
        switch (respostas[i] == gabarito[i]) {
            case true:
                console.log("certa resposta")
                pontos = pontos + 1
                break

            case false:
                console.log("Não foi dessa vez")
                break
        }

        i++
    }
    
    const mostrarResultado = () => {
        console.log("Voce fez " + pontos + " pontos")

        if (pontos >= 3) {
            console.log("boa,continue assim ")
        } else {
            console.log("tenta da proxima vez")
        }
        
    }
    mostrarResultado()
}
let continuar
do {
    jogar()
    continuar = prompt("quer jogar novamente?? (sim/nao) ")
} while (continuar == "sim")
console.log("Fim do jogo")
