/** Aviso temporário exibido no rodapé da tela (também lido por leitores de tela). */

const DURACAO_MENSAGEM_MS = 2500;

export function mostrarMensagem(texto) {
    const elemento = document.getElementById("mensagem-acessibilidade");
    if (!elemento) return;

    elemento.textContent = texto;
    elemento.classList.add("mostrar");

    setTimeout(() => elemento.classList.remove("mostrar"), DURACAO_MENSAGEM_MS);
}
