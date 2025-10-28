const form = document.querySelector("#formContato");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();
        const toast = document.createElement("div");
        toast.classList.add("feedback-toast");
        toast.textContent = "Mensagem enviada com sucesso!";
        document.body.appendChild(toast);

        setTimeout(() => {
            toast.classList.add("show");
        }, 100);

        setTimeout(() => {
            toast.classList.remove("show");
            setTimeout(() => toast.remove(), 400);
        }, 3000);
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


