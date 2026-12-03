/** Ajustes de acessibilidade: tamanho da fonte, contraste, dislexia e animações. */

import { carregarPreferencias, salvarPreferencias } from "./preferencias.js";
import { mostrarMensagem } from "./mensagem.js";

export const EVENTO_PREFERENCIAS_ALTERADAS = "preferencias:alteradas";
export const EVENTO_PREFERENCIAS_RESTAURADAS = "preferencias:restauradas";

const TAMANHO_PADRAO = 100;
const TAMANHO_MINIMO = 80;
const TAMANHO_MAXIMO = 150;
const PASSO_TAMANHO = 10;

const raiz = document.documentElement;

// Cada ajuste "liga/desliga" é descrito por dados, sem repetir código.
const AJUSTES_ALTERNAVEIS = [
    {
        botaoId: "contraste",
        classe: "alto-contraste",
        preferencia: "contraste",
        mensagemAtivado: "Alto contraste ativado",
        mensagemDesativado: "Alto contraste desativado",
    },
    {
        botaoId: "fonte-dislexia",
        classe: "fonte-dislexia",
        preferencia: "dislexia",
        mensagemAtivado: "Fonte OpenDyslexic ativada",
        mensagemDesativado: "Fonte OpenDyslexic desativada",
    },
    {
        botaoId: "reduzir-animacoes",
        classe: "reduzir-animacoes",
        preferencia: "animacoes",
        mensagemAtivado: "Animações reduzidas",
        mensagemDesativado: "Animações restauradas",
    },
];

let preferencias = carregarPreferencias();

function guardarPreferencia(nome, valor) {
    preferencias[nome] = valor;
    salvarPreferencias(preferencias);
    document.dispatchEvent(new CustomEvent(EVENTO_PREFERENCIAS_ALTERADAS));
}

function iniciarAjusteAlternavel(ajuste) {
    const botao = document.getElementById(ajuste.botaoId);
    if (!botao) return;

    botao.setAttribute("aria-pressed", String(Boolean(preferencias[ajuste.preferencia])));

    botao.addEventListener("click", () => {
        const ativado = raiz.classList.toggle(ajuste.classe);

        botao.setAttribute("aria-pressed", String(ativado));
        guardarPreferencia(ajuste.preferencia, ativado);
        mostrarMensagem(ativado ? ajuste.mensagemAtivado : ajuste.mensagemDesativado);
    });
}

function iniciarTamanhoDaFonte() {
    let tamanhoAtual = preferencias.fonte || TAMANHO_PADRAO;

    function alterarTamanho(variacao, textoMensagem) {
        const novoTamanho = tamanhoAtual + variacao;
        if (novoTamanho < TAMANHO_MINIMO || novoTamanho > TAMANHO_MAXIMO) return;

        tamanhoAtual = novoTamanho;
        raiz.style.fontSize = `${tamanhoAtual}%`;
        guardarPreferencia("fonte", tamanhoAtual);
        mostrarMensagem(`${textoMensagem} para ${tamanhoAtual}%`);
    }

    document.getElementById("aumentar-fonte")
        ?.addEventListener("click", () => alterarTamanho(PASSO_TAMANHO, "Fonte aumentada"));

    document.getElementById("diminuir-fonte")
        ?.addEventListener("click", () => alterarTamanho(-PASSO_TAMANHO, "Fonte reduzida"));

    // Ao restaurar, o tamanho volta ao padrão
    document.addEventListener(EVENTO_PREFERENCIAS_RESTAURADAS, () => {
        tamanhoAtual = TAMANHO_PADRAO;
    });
}

function iniciarRestauracao() {
    document.getElementById("resetar")?.addEventListener("click", () => {
        raiz.style.fontSize = `${TAMANHO_PADRAO}%`;

        AJUSTES_ALTERNAVEIS.forEach((ajuste) => {
            raiz.classList.remove(ajuste.classe);
            document.getElementById(ajuste.botaoId)?.setAttribute("aria-pressed", "false");
        });

        preferencias = {};
        salvarPreferencias(preferencias);

        document.dispatchEvent(new CustomEvent(EVENTO_PREFERENCIAS_RESTAURADAS));
        document.dispatchEvent(new CustomEvent(EVENTO_PREFERENCIAS_ALTERADAS));
        mostrarMensagem("Configurações restauradas");
    });
}

export function iniciarAjustes() {
    AJUSTES_ALTERNAVEIS.forEach(iniciarAjusteAlternavel);
    iniciarTamanhoDaFonte();
    iniciarRestauracao();
}
