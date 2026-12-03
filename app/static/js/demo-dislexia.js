/** Botão da página Acessibilidade que liga/desliga a fonte OpenDyslexic no site todo. */

import { EVENTO_PREFERENCIAS_ALTERADAS } from "./ajustes.js";

const ROTULO_ATIVAR = "Ativar OpenDyslexic em todo o site";
const ROTULO_DESATIVAR = "Desativar OpenDyslexic";

export function iniciarDemoDislexia() {
    const botaoDemo = document.getElementById("ativar-dislexia-demo");
    const botaoDoPainel = document.getElementById("fonte-dislexia");
    if (!botaoDemo || !botaoDoPainel) return;

    function atualizarRotulo() {
        const ativada = document.documentElement.classList.contains("fonte-dislexia");
        botaoDemo.firstChild.textContent = (ativada ? ROTULO_DESATIVAR : ROTULO_ATIVAR) + " ";
    }

    // Reaproveita o botão do painel: assim há um único lugar com a lógica
    botaoDemo.addEventListener("click", () => botaoDoPainel.click());
    document.addEventListener(EVENTO_PREFERENCIAS_ALTERADAS, atualizarRotulo);

    atualizarRotulo();
}
