/*
 * Aplica as preferências de acessibilidade salvas ANTES da página ser
 * desenhada, para o site não "piscar" no visual padrão a cada troca de página.
 * É um script comum (não módulo) porque precisa rodar de forma síncrona no <head>.
 */
(function aplicarPreferenciasSalvas() {
    try {
        var preferencias = JSON.parse(localStorage.getItem("prefsAcessibilidade")) || {};
        var raiz = document.documentElement;

        if (preferencias.fonte) raiz.style.fontSize = preferencias.fonte + "%";
        if (preferencias.contraste) raiz.classList.add("alto-contraste");
        if (preferencias.dislexia) raiz.classList.add("fonte-dislexia");
        if (preferencias.animacoes) raiz.classList.add("reduzir-animacoes");
    } catch (erro) {
        // localStorage indisponível: o site simplesmente usa o visual padrão
    }
})();
