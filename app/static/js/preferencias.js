/** Leitura e gravação das preferências de acessibilidade no localStorage. */

const CHAVE_PREFERENCIAS = "prefsAcessibilidade";

export function carregarPreferencias() {
    try {
        return JSON.parse(localStorage.getItem(CHAVE_PREFERENCIAS)) || {};
    } catch (erro) {
        return {};
    }
}

export function salvarPreferencias(preferencias) {
    try {
        localStorage.setItem(CHAVE_PREFERENCIAS, JSON.stringify(preferencias));
    } catch (erro) {
        // sem localStorage as escolhas valem apenas para a página atual
    }
}
