/** Síntese de voz (Web Speech API) usada na leitura da página e na alfabetização. */

const IDIOMA = "pt-BR";

export function vozSuportada() {
    return "speechSynthesis" in window;
}

export function pararFala() {
    if (vozSuportada()) speechSynthesis.cancel();
}

/**
 * Fala um texto em voz alta, interrompendo qualquer fala anterior.
 * @param {string} texto
 * @param {{velocidade?: number, aoIniciar?: Function, aoTerminar?: Function}} opcoes
 */
export function falar(texto, { velocidade = 0.85, aoIniciar, aoTerminar } = {}) {
    pararFala();

    const fala = new SpeechSynthesisUtterance(texto);
    fala.lang = IDIOMA;
    fala.rate = velocidade;
    fala.onstart = aoIniciar ?? null;
    fala.onend = aoTerminar ?? null;

    speechSynthesis.speak(fala);
}
