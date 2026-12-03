/** Página de Alfabetização: qualquer elemento com data-falar lê seu texto em voz alta. */

import { falar, vozSuportada } from "./voz.js";
import { mostrarMensagem } from "./mensagem.js";

export function iniciarAlfabetizacao() {
    const elementosFalaveis = document.querySelectorAll("[data-falar]");
    if (elementosFalaveis.length === 0) return;

    document.addEventListener("click", (evento) => {
        const elemento = evento.target.closest("[data-falar]");
        if (!elemento) return;

        if (!vozSuportada()) {
            mostrarMensagem("Seu navegador não suporta a leitura em voz alta.");
            return;
        }

        falar(elemento.dataset.falar);
    });
}
