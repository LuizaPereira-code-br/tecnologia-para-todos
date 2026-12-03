/** Abertura e fechamento do painel de acessibilidade. */

export function iniciarPainel() {
    const botaoAbrir = document.getElementById("abrir-acessibilidade");
    const botaoFechar = document.getElementById("fechar-acessibilidade");
    const painel = document.getElementById("painel-acessibilidade");
    if (!painel || !botaoAbrir) return;

    function abrir() {
        painel.classList.add("ativo");
        painel.setAttribute("aria-hidden", "false");
        botaoAbrir.setAttribute("aria-expanded", "true");
        botaoFechar?.focus();
    }

    function fechar() {
        painel.classList.remove("ativo");
        painel.setAttribute("aria-hidden", "true");
        botaoAbrir.setAttribute("aria-expanded", "false");
        botaoAbrir.focus();
    }

    botaoAbrir.addEventListener("click", abrir);
    botaoFechar?.addEventListener("click", fechar);

    document.addEventListener("keydown", (evento) => {
        if (evento.key === "Escape" && painel.classList.contains("ativo")) {
            fechar();
        }
    });
}
