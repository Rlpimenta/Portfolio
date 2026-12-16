function configurarCarrossel() {
    const faixa = document.querySelector(".projetos-grid");
    const anterior = document.querySelector(".projeto-anterior");
    const proximo = document.querySelector(".projeto-proximo");
    const pausa = document.querySelector(".carousel-pause");
    const carrossel = faixa?.closest(".projetos-carrossel");
    if (!faixa || !anterior || !proximo || !pausa || !carrossel) return;

    carrossel.classList.add("carrossel-ativo");
    const reduzirMovimento = window.matchMedia("(prefers-reduced-motion: reduce)");
    let pausado = false;
    let ponteiro = false;
    let interacaoAte = 0;

    function atualizarBotoes() {
        const limite = Math.max(0, faixa.scrollWidth - faixa.clientWidth);
        anterior.hidden = proximo.hidden = limite <= 2;
        anterior.disabled = faixa.scrollLeft <= 2;
        proximo.disabled = faixa.scrollLeft >= limite - 2;
        pausa.hidden = limite <= 2 || reduzirMovimento.matches;
        pausa.textContent = pausado ? "Retomar carrossel" : "Pausar carrossel";
        pausa.setAttribute("aria-pressed", String(pausado));
    }

    function deslocar(direcao) {
        const cartao = faixa.querySelector(".projeto-card");
        const passo = (cartao?.getBoundingClientRect().width || faixa.clientWidth) + 16;
        faixa.scrollBy({ left: direcao * passo, behavior: reduzirMovimento.matches ? "auto" : "smooth" });
        interacaoAte = Date.now() + 5000;
    }

    anterior.addEventListener("click", () => deslocar(-1));
    proximo.addEventListener("click", () => deslocar(1));
    pausa.addEventListener("click", () => { pausado = !pausado; atualizarBotoes(); });
    carrossel.addEventListener("pointerenter", () => { ponteiro = true; });
    carrossel.addEventListener("pointerleave", () => { ponteiro = false; });
    faixa.addEventListener("pointerdown", () => { interacaoAte = Date.now() + 6000; });
    faixa.addEventListener("scroll", atualizarBotoes, { passive: true });
    window.addEventListener("resize", atualizarBotoes);
    reduzirMovimento.addEventListener?.("change", atualizarBotoes);

    window.setInterval(() => {
        if (pausado || ponteiro || document.hidden || reduzirMovimento.matches ||
            carrossel.contains(document.activeElement) || Date.now() < interacaoAte) return;
        const limite = faixa.scrollWidth - faixa.clientWidth;
        if (limite <= 2) return;
        if (faixa.scrollLeft >= limite - 2) faixa.scrollTo({ left: 0, behavior: "smooth" });
        else deslocar(1);
    }, 4500);
    atualizarBotoes();
}

function configurarTransicoes() {
    const mensagem = document.querySelector(".nav-toast");
    if (!mensagem) return;
    const nomes = { sobre: "Sobre mim", experiencia: "Experiência profissional", projetos: "Projetos", competencias: "Competências", contactos: "Contactos" };
    let temporizador;

    function mostrar(id) {
        const secao = document.getElementById(id);
        if (!secao || !nomes[id]) return;
        mensagem.textContent = `A abrir ${nomes[id]}…`;
        mensagem.classList.add("is-visible");
        secao.classList.remove("section-arrive");
        void secao.offsetWidth;
        secao.classList.add("section-arrive");
        window.clearTimeout(temporizador);
        temporizador = window.setTimeout(() => mensagem.classList.remove("is-visible"), 1100);
    }

    document.querySelectorAll('.site-header nav a[href^="#"]').forEach((link) => {
        link.addEventListener("click", () => mostrar(link.hash.slice(1)));
    });
    const hash = window.location.hash.slice(1);
    if (hash) window.setTimeout(() => mostrar(hash), 120);
}

configurarCarrossel();
configurarTransicoes();

function configurarExperiencias() {
    document.querySelectorAll(".experience-toggle").forEach((botao) => {
        botao.addEventListener("click", () => {
            const resumo = document.getElementById(botao.getAttribute("aria-controls"));
            const cartao = botao.closest(".timeline article");
            if (!resumo || !cartao) return;

            const expandido = botao.getAttribute("aria-expanded") === "true";
            botao.setAttribute("aria-expanded", String(!expandido));
            resumo.hidden = expandido;
            cartao.classList.toggle("is-expanded", !expandido);
            botao.querySelector("span").textContent = expandido ? "Ver resumo" : "Fechar resumo";
        });
    });
}

configurarExperiencias();

