const form = document.querySelector("#formContato");
const feedback = document.querySelector("#feedbackMsg");
const botao = document.querySelector("#botaoEnviar");

if (form && botao && feedback) {
    form.addEventListener("submit", function (e) {
        e.preventDefault(); 
        feedback.textContent = "Mensagem enviada com sucesso! Em breve entraremos em contato.";
        feedback.style.color = "#008000";
        feedback.style.fontWeight = "bold";
        feedback.style.marginTop = "1rem";
        botao.style.backgroundColor = "#e30613";
        botao.style.color = "#fff";
        botao.style.transition = "0.3s";
        form.reset();
    });
}

const imagensProdutos = document.querySelectorAll(".produto img, .categoria-item img");
imagensProdutos.forEach((img) => {
    img.addEventListener("mouseover", () => {
        img.style.transform = "scale(1.1)";
        img.style.border = "3px solid #e30613";
        img.style.transition = "0.3s";
    });

    img.addEventListener("mouseout", () => {
        img.style.transform = "scale(1)";
        img.style.border = "none";
    });
});

