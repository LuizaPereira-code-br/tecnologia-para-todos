/** Botão "Ler página em voz alta" do painel de acessibilidade. */

import { falar, pararFala, vozSuportada } from "./voz.js";
import { mostrarMensagem } from "./mensagem.js";
import { EVENTO_PREFERENCIAS_RESTAURADAS } from "./ajustes.js";

export function iniciarLeituraDaPagina() {
    const botao = document.getElementById("leitura");
    const conteudo = document.querySelector("main");
    if (!botao || !conteudo) return;

    let lendo = false;

    function definirEstado(estaLendo) {
        lendo = estaLendo;
        botao.setAttribute("aria-pressed", String(estaLendo));
    }

    function interromper(mensagem) {
        pararFala();
        definirEstado(false);
        if (mensagem) mostrarMensagem(mensagem);
    }

    botao.addEventListener("click", () => {
        if (!vozSuportada()) {
            mostrarMensagem("Seu navegador não suporta leitura automática.");
            return;
        }

        if (lendo) {
            interromper("Leitura interrompida");
            return;
        }

        falar(conteudo.innerText, {
            velocidade: 0.9,
            aoIniciar: () => {
                definirEstado(true);
                mostrarMensagem("Leitura iniciada");
            },
            aoTerminar: () => definirEstado(false),
        });
    });

    document.addEventListener(EVENTO_PREFERENCIAS_RESTAURADAS, () => interromper());
}
