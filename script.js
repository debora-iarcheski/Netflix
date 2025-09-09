let botao = document.querySelector(".botao-pergunta")
let resposta = document.querySelector(".respostas-frequentes")
let imagemRotacao = document.querySelector(".imagem-rotacao")
let corPergunta = document.querySelector(".botao-pergunta")

function avisar(){

    if (resposta.style.display == "block") {
        resposta.style.display = "none"
        imagemRotacao.style.transform = "rotate(45deg)" 
        corPergunta.style.color = "#ffffff"       

    } else {
        resposta.style.display = "block"
        imagemRotacao.style.transform = "rotate(90deg)"
        corPergunta.style.color = "#ff0000"
    }
}

botao.addEventListener("click", avisar)