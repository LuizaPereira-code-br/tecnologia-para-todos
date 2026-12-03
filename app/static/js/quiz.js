/** Quiz "É golpe ou não é?" da página Segurança Digital. */

const TEMPO_ENTRE_PERGUNTAS_MS = 3200;

function embaralhar(lista) {
    const copia = [...lista];
    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
}

export function iniciarQuiz() {
    const caixa = document.getElementById("quiz-golpes");
    if (!caixa) return;

    const perguntasOriginais = JSON.parse(caixa.dataset.perguntas);

    const elementos = {
        progresso: document.getElementById("quiz-progresso"),
        pergunta: document.getElementById("quiz-pergunta"),
        feedback: document.getElementById("quiz-feedback"),
        botaoGolpe: document.getElementById("quiz-sim"),
        botaoNaoGolpe: document.getElementById("quiz-nao"),
        botaoReiniciar: document.getElementById("quiz-reiniciar"),
    };

    let perguntas = embaralhar(perguntasOriginais);
    let indiceAtual = 0;
    let acertos = 0;

    function definirBotoesDeResposta({ visiveis, habilitados }) {
        [elementos.botaoGolpe, elementos.botaoNaoGolpe].forEach((botao) => {
            botao.hidden = !visiveis;
            botao.disabled = !habilitados;
        });
    }

    function mostrarResultadoFinal() {
        elementos.progresso.textContent = "Resultado final";
        elementos.pergunta.textContent =
            `Você acertou ${acertos} de ${perguntas.length} situações.`;

        definirBotoesDeResposta({ visiveis: false, habilitados: false });
        elementos.botaoReiniciar.hidden = false;
    }

    function mostrarPerguntaAtual() {
        elementos.feedback.textContent = "";
        elementos.feedback.className = "quiz-feedback";

        if (indiceAtual >= perguntas.length) {
            mostrarResultadoFinal();
            return;
        }

        elementos.progresso.textContent = `Situação ${indiceAtual + 1} de ${perguntas.length}`;
        elementos.pergunta.textContent = perguntas[indiceAtual].texto;

        definirBotoesDeResposta({ visiveis: true, habilitados: true });
        elementos.botaoReiniciar.hidden = true;
    }

    function responder(respostaEhGolpe) {
        const pergunta = perguntas[indiceAtual];
        const acertou = respostaEhGolpe === pergunta.golpe;

        if (acertou) acertos++;

        const prefixo = acertou ? "✅ Certo! " : "❌ Não foi dessa vez. ";
        elementos.feedback.textContent = prefixo + pergunta.explicacao;
        elementos.feedback.className = `quiz-feedback ${acertou ? "correto" : "errado"}`;

        definirBotoesDeResposta({ visiveis: true, habilitados: false });

        setTimeout(() => {
            indiceAtual++;
            mostrarPerguntaAtual();
        }, TEMPO_ENTRE_PERGUNTAS_MS);
    }

    function reiniciar() {
        perguntas = embaralhar(perguntasOriginais);
        indiceAtual = 0;
        acertos = 0;
        mostrarPerguntaAtual();
    }

    elementos.botaoGolpe.addEventListener("click", () => responder(true));
    elementos.botaoNaoGolpe.addEventListener("click", () => responder(false));
    elementos.botaoReiniciar.addEventListener("click", reiniciar);

    mostrarPerguntaAtual();
}
