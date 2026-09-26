document.addEventListener("DOMContentLoaded", () => {

    // ==============================
    // ELEMENTOS - PAINEL DE ACESSIBILIDADE
    // ==============================

    const abrir = document.getElementById("abrir-acessibilidade");
    const fechar = document.getElementById("fechar-acessibilidade");
    const painel = document.getElementById("painel-acessibilidade");

    const aumentar = document.getElementById("aumentar-fonte");
    const diminuir = document.getElementById("diminuir-fonte");
    const contraste = document.getElementById("contraste");
    const fonteDislexia = document.getElementById("fonte-dislexia");
    const leitura = document.getElementById("leitura");
    const animacoes = document.getElementById("reduzir-animacoes");
    const resetar = document.getElementById("resetar");

    const mensagem = document.getElementById("mensagem-acessibilidade");

    const CHAVE_PREFS = "prefsAcessibilidade";

    let lendo = false;

    // ==============================
    // PREFERÊNCIAS (persistem entre páginas)
    // ==============================

    function carregarPrefs() {
        try {
            return JSON.parse(localStorage.getItem(CHAVE_PREFS)) || {};
        } catch (e) {
            return {};
        }
    }

    function salvarPrefs(prefs) {
        try {
            localStorage.setItem(CHAVE_PREFS, JSON.stringify(prefs));
        } catch (e) {}
    }

    let prefs = carregarPrefs();
    let tamanhoFonte = prefs.fonte || 100;

    // Reflete o estado salvo nos botões (a classe no <html> já foi
    // aplicada antes da página renderizar, pelo script no base.html)

    if (contraste) {
        contraste.setAttribute("aria-pressed", String(!!prefs.contraste));
    }
    if (fonteDislexia) {
        fonteDislexia.setAttribute("aria-pressed", String(!!prefs.dislexia));
    }
    if (animacoes) {
        animacoes.setAttribute("aria-pressed", String(!!prefs.animacoes));
    }

    // ==============================
    // MENSAGEM
    // ==============================

    function mostrarMensagem(texto) {
        if (!mensagem) return;

        mensagem.textContent = texto;
        mensagem.classList.add("mostrar");

        setTimeout(() => {
            mensagem.classList.remove("mostrar");
        }, 2500);
    }

    // ==============================
    // ABRIR / FECHAR PAINEL
    // ==============================

    abrir?.addEventListener("click", () => {
        painel.classList.add("ativo");
        painel.setAttribute("aria-hidden", "false");
        abrir.setAttribute("aria-expanded", "true");
        fechar?.focus();
    });

    function fecharPainel() {
        painel.classList.remove("ativo");
        painel.setAttribute("aria-hidden", "true");
        abrir.setAttribute("aria-expanded", "false");
        abrir?.focus();
    }

    fechar?.addEventListener("click", fecharPainel);

    document.addEventListener("keydown", (evento) => {
        if (evento.key === "Escape") {
            fecharPainel();
        }
    });

    // ==============================
    // AUMENTAR / DIMINUIR FONTE
    // ==============================

    aumentar?.addEventListener("click", () => {
        if (tamanhoFonte < 150) {
            tamanhoFonte += 10;
            document.documentElement.style.fontSize = `${tamanhoFonte}%`;

            prefs.fonte = tamanhoFonte;
            salvarPrefs(prefs);

            mostrarMensagem(`Fonte aumentada para ${tamanhoFonte}%`);
        }
    });

    diminuir?.addEventListener("click", () => {
        if (tamanhoFonte > 80) {
            tamanhoFonte -= 10;
            document.documentElement.style.fontSize = `${tamanhoFonte}%`;

            prefs.fonte = tamanhoFonte;
            salvarPrefs(prefs);

            mostrarMensagem(`Fonte reduzida para ${tamanhoFonte}%`);
        }
    });

    // ==============================
    // ALTO CONTRASTE
    // ==============================

    function alternarContraste(forcarMensagem = true) {
        document.documentElement.classList.toggle("alto-contraste");

        const ativado = document.documentElement.classList.contains("alto-contraste");

        contraste?.setAttribute("aria-pressed", String(ativado));

        prefs.contraste = ativado;
        salvarPrefs(prefs);

        if (forcarMensagem) {
            mostrarMensagem(ativado ? "Alto contraste ativado" : "Alto contraste desativado");
        }
    }

    contraste?.addEventListener("click", () => alternarContraste());

    // ==============================
    // FONTE PARA DISLEXIA (OpenDyslexic)
    // ==============================

    function alternarFonteDislexia(forcarMensagem = true) {
        document.documentElement.classList.toggle("fonte-dislexia");

        const ativado = document.documentElement.classList.contains("fonte-dislexia");

        fonteDislexia?.setAttribute("aria-pressed", String(ativado));

        prefs.dislexia = ativado;
        salvarPrefs(prefs);

        if (forcarMensagem) {
            mostrarMensagem(
                ativado ? "Fonte OpenDyslexic ativada" : "Fonte OpenDyslexic desativada"
            );
        }
    }

    fonteDislexia?.addEventListener("click", () => alternarFonteDislexia());

    // Botão de demonstração na página de Acessibilidade
    const botaoDemoDislexia = document.getElementById("ativar-dislexia-demo");

    botaoDemoDislexia?.addEventListener("click", () => {
        alternarFonteDislexia();

        const ativadoAgora = document.documentElement.classList.contains("fonte-dislexia");

        botaoDemoDislexia.textContent = ativadoAgora
            ? "Desativar OpenDyslexic"
            : "Ativar OpenDyslexic em todo o site";
    });

    if (botaoDemoDislexia && prefs.dislexia) {
        botaoDemoDislexia.textContent = "Desativar OpenDyslexic";
    }

    // ==============================
    // REDUZIR ANIMAÇÕES
    // ==============================

    animacoes?.addEventListener("click", () => {
        document.documentElement.classList.toggle("reduzir-animacoes");

        const ativado = document.documentElement.classList.contains("reduzir-animacoes");

        animacoes.setAttribute("aria-pressed", String(ativado));

        prefs.animacoes = ativado;
        salvarPrefs(prefs);

        mostrarMensagem(ativado ? "Animações reduzidas" : "Animações restauradas");
    });

    // ==============================
    // LEITURA DA PÁGINA
    // ==============================

    leitura?.addEventListener("click", () => {

        if (!("speechSynthesis" in window)) {
            mostrarMensagem("Seu navegador não suporta leitura automática.");
            return;
        }

        if (lendo) {
            speechSynthesis.cancel();
            lendo = false;
            leitura.setAttribute("aria-pressed", "false");
            mostrarMensagem("Leitura interrompida");
            return;
        }

        const conteudo = document.querySelector("main");
        if (!conteudo) return;

        const texto = conteudo.innerText;
        const fala = new SpeechSynthesisUtterance(texto);

        fala.lang = "pt-BR";
        fala.rate = 0.9;
        fala.pitch = 1;

        fala.onstart = () => {
            lendo = true;
            leitura.setAttribute("aria-pressed", "true");
            mostrarMensagem("Leitura iniciada");
        };

        fala.onend = () => {
            lendo = false;
            leitura.setAttribute("aria-pressed", "false");
        };

        speechSynthesis.speak(fala);
    });

    // ==============================
    // RESTAURAR PADRÃO
    // ==============================

    resetar?.addEventListener("click", () => {

        tamanhoFonte = 100;
        document.documentElement.style.fontSize = "100%";

        document.documentElement.classList.remove("alto-contraste");
        document.documentElement.classList.remove("fonte-dislexia");
        document.documentElement.classList.remove("reduzir-animacoes");

        speechSynthesis?.cancel();
        lendo = false;

        contraste?.setAttribute("aria-pressed", "false");
        fonteDislexia?.setAttribute("aria-pressed", "false");
        animacoes?.setAttribute("aria-pressed", "false");
        leitura?.setAttribute("aria-pressed", "false");

        prefs = {};
        salvarPrefs(prefs);

        if (botaoDemoDislexia) {
            botaoDemoDislexia.textContent = "Ativar OpenDyslexic em todo o site";
        }

        mostrarMensagem("Configurações restauradas");
    });


    // ==================================================================
    // FUNÇÃO AUXILIAR DE VOZ (usada na Alfabetização)
    // ==================================================================

    function falar(texto) {
        if (!("speechSynthesis" in window)) {
            mostrarMensagem("Seu navegador não suporta a leitura em voz alta.");
            return;
        }

        speechSynthesis.cancel();

        const fala = new SpeechSynthesisUtterance(texto);
        fala.lang = "pt-BR";
        fala.rate = 0.85;

        speechSynthesis.speak(fala);
    }


    // ==================================================================
    // PÁGINA DE ALFABETIZAÇÃO
    // ==================================================================

    const gradeAlfabeto = document.getElementById("grade-alfabeto");

    if (gradeAlfabeto) {

        const letras = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

        letras.forEach((letra) => {
            const botao = document.createElement("button");

            botao.type = "button";
            botao.className = "tecla-letra";
            botao.textContent = letra;
            botao.setAttribute("aria-label", `Ouvir a letra ${letra}`);

            botao.addEventListener("click", () => falar(letra));

            gradeAlfabeto.appendChild(botao);
        });
    }

    const familiasSilabasContainer = document.getElementById("familias-silabas");

    if (familiasSilabasContainer) {

        const familias = [
            { titulo: "Com A", silabas: ["BA", "CA", "DA", "FA", "MA", "PA", "TA"] },
            { titulo: "Com E", silabas: ["BE", "CE", "DE", "FE", "ME", "PE", "TE"] },
            { titulo: "Com I", silabas: ["BI", "CI", "DI", "FI", "MI", "PI", "TI"] },
            { titulo: "Com O", silabas: ["BO", "CO", "DO", "FO", "MO", "PO", "TO"] },
            { titulo: "Com U", silabas: ["BU", "CU", "DU", "FU", "MU", "PU", "TU"] },
        ];

        familias.forEach((familia) => {
            const caixa = document.createElement("div");
            caixa.className = "familia-silaba";

            const titulo = document.createElement("h3");
            titulo.textContent = familia.titulo;
            caixa.appendChild(titulo);

            const linha = document.createElement("div");
            linha.className = "silabas-linha";

            familia.silabas.forEach((silaba) => {
                const botao = document.createElement("button");

                botao.type = "button";
                botao.className = "tecla-silaba";
                botao.textContent = silaba;
                botao.setAttribute("aria-label", `Ouvir a sílaba ${silaba}`);

                botao.addEventListener("click", () => falar(silaba));

                linha.appendChild(botao);
            });

            caixa.appendChild(linha);
            familiasSilabasContainer.appendChild(caixa);
        });
    }

    const listaFrases = document.getElementById("lista-frases");

    if (listaFrases) {

        const frases = [
            "A vida é feita de pequenas conquistas.",
            "Hoje eu aprendi uma letra nova.",
            "Minha família é o meu maior apoio.",
            "Nunca é tarde para aprender algo novo.",
            "Eu sou capaz de ler e escrever.",
            "Cada dia é uma nova oportunidade.",
        ];

        frases.forEach((frase) => {
            const item = document.createElement("li");
            item.className = "item-frase";

            const texto = document.createElement("span");
            texto.textContent = frase;

            const botaoOuvir = document.createElement("button");
            botaoOuvir.type = "button";
            botaoOuvir.className = "botao-ouvir";
            botaoOuvir.textContent = "🔊 Ouvir";
            botaoOuvir.setAttribute("aria-label", `Ouvir a frase: ${frase}`);

            botaoOuvir.addEventListener("click", () => falar(frase));

            item.appendChild(texto);
            item.appendChild(botaoOuvir);

            listaFrases.appendChild(item);
        });
    }


    // ==================================================================
    // PÁGINA DE SEGURANÇA DIGITAL - QUIZ "É GOLPE OU NÃO?"
    // ==================================================================

    const quizCaixa = document.getElementById("quiz-golpes");

    if (quizCaixa) {

        const perguntas = [
            {
                texto: "Você recebe uma mensagem no WhatsApp da sua irmã pedindo Pix urgente, dizendo que perdeu o celular e está usando outro número.",
                golpe: true,
                explicacao: "Golpe clássico de clonagem de identidade. Ligue para o número que você já conhece antes de enviar qualquer valor.",
            },
            {
                texto: "Você recebe um e-mail do seu banco, enviado para o endereço que você mesmo cadastrou, avisando sobre uma fatura disponível no aplicativo oficial.",
                golpe: false,
                explicacao: "Se o aviso apenas te direciona para conferir algo dentro do aplicativo oficial do banco (sem links suspeitos ou pedidos de dados), geralmente é legítimo.",
            },
            {
                texto: "Uma ligação diz que seu CPF está \"irregular\" e pede que você confirme seus dados e senha do banco por telefone imediatamente.",
                golpe: true,
                explicacao: "Instituições sérias nunca pedem senha por telefone. Desligue e ligue você mesmo para o número oficial.",
            },
            {
                texto: "Você vê uma vaga de emprego em um site conhecido de empregos, com nome da empresa, e para se candidatar basta enviar seu currículo pelo site.",
                golpe: false,
                explicacao: "Candidatar-se enviando currículo é normal. O sinal de alerta seria pedir pagamento adiantado.",
            },
            {
                texto: "Uma mensagem de SMS diz que você ganhou um prêmio e pede que você clique em um link e informe os dados do seu cartão para \"liberar\" o prêmio.",
                golpe: true,
                explicacao: "Prêmios de verdade não pedem dados de cartão por SMS. É phishing.",
            },
            {
                texto: "Seu neto liga chorando, com a voz \"diferente\", dizendo que sofreu um acidente e precisa de dinheiro agora, pedindo sigilo.",
                golpe: true,
                explicacao: "Golpe do falso parente. Desligue e ligue para o número que você já tem salvo da pessoa.",
            },
        ];

        let indiceAtual = 0;
        let acertos = 0;

        const elProgresso = document.getElementById("quiz-progresso");
        const elPergunta = document.getElementById("quiz-pergunta");
        const elFeedback = document.getElementById("quiz-feedback");
        const botaoSim = document.getElementById("quiz-sim");
        const botaoNao = document.getElementById("quiz-nao");
        const botaoReiniciar = document.getElementById("quiz-reiniciar");

        function embaralhar(array) {
            const copia = [...array];
            for (let i = copia.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [copia[i], copia[j]] = [copia[j], copia[i]];
            }
            return copia;
        }

        let perguntasEmbaralhadas = embaralhar(perguntas);

        function mostrarPergunta() {
            elFeedback.textContent = "";
            elFeedback.className = "quiz-feedback";

            if (indiceAtual >= perguntasEmbaralhadas.length) {
                elProgresso.textContent = "Resultado final";
                elPergunta.textContent = `Você acertou ${acertos} de ${perguntasEmbaralhadas.length} situações.`;

                botaoSim.hidden = true;
                botaoNao.hidden = true;
                botaoReiniciar.hidden = false;
                return;
            }

            elProgresso.textContent = `Situação ${indiceAtual + 1} de ${perguntasEmbaralhadas.length}`;
            elPergunta.textContent = perguntasEmbaralhadas[indiceAtual].texto;

            botaoSim.hidden = false;
            botaoNao.hidden = false;
            botaoSim.disabled = false;
            botaoNao.disabled = false;
            botaoReiniciar.hidden = true;
        }

        function responder(respostaGolpe) {
            const atual = perguntasEmbaralhadas[indiceAtual];
            const correto = respostaGolpe === atual.golpe;

            if (correto) acertos++;

            elFeedback.textContent = (correto ? "✅ Certo! " : "❌ Não foi dessa vez. ") + atual.explicacao;
            elFeedback.className = "quiz-feedback " + (correto ? "correto" : "errado");

            botaoSim.disabled = true;
            botaoNao.disabled = true;

            setTimeout(() => {
                indiceAtual++;
                mostrarPergunta();
            }, 3200);
        }

        botaoSim?.addEventListener("click", () => responder(true));
        botaoNao?.addEventListener("click", () => responder(false));

        botaoReiniciar?.addEventListener("click", () => {
            indiceAtual = 0;
            acertos = 0;
            perguntasEmbaralhadas = embaralhar(perguntas);
            mostrarPergunta();
        });

        mostrarPergunta();
    }

});