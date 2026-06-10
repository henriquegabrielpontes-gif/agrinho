// Scroll suave para a seção Missão
function scrollToSection(){
    document.getElementById('missao').scrollIntoView({
        behavior:'smooth'
    });
}

// Contadores animados
function animateCounter(id, target){
    let value = 0;
    const increment = target / 100;

    const timer = setInterval(() => {
        value += increment;

        if(value >= target){
            value = target;
            clearInterval(timer);
        }

        document.getElementById(id).innerText =
            Math.floor(value).toLocaleString('pt-BR');
    }, 20);
}

// Inicia contadores
animateCounter("count1", 50000);
animateCounter("count2", 350);
animateCounter("count3", 1200);

// Animação de fade-in ao rolar a página
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }
    });
});

document.querySelectorAll(".fade").forEach(el => {
    observer.observe(el);
});