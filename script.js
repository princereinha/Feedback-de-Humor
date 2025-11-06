const selectHumor = document.getElementById("humor");

const btn = document.getElementById("btn");

const msgFeliz = document.getElementById("mensagem-feliz");
const msgTriste = document.getElementById("mensagem-triste");
const msgNeutro = document.getElementById("mensagem-neutro");
const msgIrritado = document.getElementById("mensagem-irritado");
const msgSentimental = document.getElementById("mensagem-sentimental");

function mostraMensagem() {
    msgFeliz.textContent = "";
    msgTriste.textContent = "";
    msgNeutro.textContent = "";
    msgIrritado.textContent = "";
    msgSentimental.textContent = "";

    const valor = selectHumor.value;

    // sei que existe o switch e o switch case para otimizar esse processo do excesso de if e else, porém eu não aprendi a usá-lo com eficiência ainda, então optei pelo mais seguro pra mim no momento.

    if(valor === "feliz") {
        msgFeliz.textContent = "Que sua felicidade seja contagiante para os seus colegas e você tenha um dia maravilhoso! 😍";
        document.body.style.backgroundColor = "green";
    }

    else if(valor === "neutro") {
        msgNeutro.textContent = "O que podemos fazer para ajudá-lo a ficar feliz?😊"
        document.body.style.backgroundColor = "grey";
    }

    else if(valor === "triste") {
        msgTriste.textContent = "Você precisa de ajuda psicológica ou alguém para conversar? Pode entrar em contato conosco (22) 99999-9999 que estamos prontos para ajudá-lo a passar por isso, saiba que não está sozinho! 😁";
        document.body.style.backgroundColor = "blue";
    }

    else if(valor === "irritado") {
        msgIrritado.textContent = "Fique calmo que vai dar tudo certo! Agende uma sessão de Yoga em nossa academia para relaxar. 🤭"
        document.body.style.backgroundColor = "red";
    }

    else if(valor === "sentimental") {
        msgSentimental.textContent = "Gostaria de um ombro amigo? Estamos aqui para o que você precisar! Entre em contato conosco se quiser conversar (22) 99999-9999 ❤️"
        document.body.style.backgroundColor = "purple"
    }

}

btn.addEventListener("click", mostraMensagem);