document.addEventListener("DOMContentLoaded", () => {

    const painel = document.getElementById("painel-acessibilidade");
    const abrir = document.getElementById("abrir-acessibilidade");
    const fechar = document.getElementById("fechar-acessibilidade");

    const aumentar = document.getElementById("aumentar-fonte");
    const diminuir = document.getElementById("diminuir-fonte");
    const contraste = document.getElementById("contraste");
    const leitura = document.getElementById("leitura");
    const resetar = document.getElementById("resetar");

    const mensagem = document.getElementById("mensagem-leitura");

    let tamanhoFonte = 16;


    /* =========================
       PAINEL DE ACESSIBILIDADE
    ========================= */

    function abrirPainel() {

        painel.classList.add("aberto");

        painel.setAttribute("aria-hidden", "false");

        fechar.focus();
    }

    function fecharPainel() {

        painel.classList.remove("aberto");

        painel.setAttribute("aria-hidden", "true");

        abrir.focus();
    }

    abrir.addEventListener("click", abrirPainel);

    fechar.addEventListener("click", fecharPainel);


    /* =========================
       ESC FECHA O PAINEL
    ========================= */

    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {

            if (painel.classList.contains("aberto")) {
                fecharPainel();
            }

        }

    });


    /* =========================
       AUMENTAR FONTE
    ========================= */

    aumentar.addEventListener("click", () => {

        if (tamanhoFonte < 22) {

            tamanhoFonte += 2;

            document.documentElement.style.setProperty(
                "--tamanho-base",
                `${tamanhoFonte}px`
            );

        }

    });


    /* =========================
       DIMINUIR FONTE
    ========================= */

    diminuir.addEventListener("click", () => {

        if (tamanhoFonte > 12) {

            tamanhoFonte -= 2;

            document.documentElement.style.setProperty(
                "--tamanho-base",
                `${tamanhoFonte}px`
            );

        }

    });


    /* =========================
       ALTO CONTRASTE
    ========================= */

    contraste.addEventListener("click", () => {

        document.body.classList.toggle("alto-contraste");

    });


    /* =========================
       MODO DE LEITURA
    ========================= */

    leitura.addEventListener("click", () => {

        const texto = `
            ${document.getElementById("titulo-principal").innerText}.
            ${document.querySelector(".hero-texto").innerText}.
            ${document.getElementById("titulo-acessibilidade").innerText}.
            ${document.querySelector("#acessibilidade .secao-cabecalho p").innerText}.
        `;

        if (!("speechSynthesis" in window)) {

            mostrarMensagem(
                "Seu navegador não possui suporte à leitura de texto."
            );

            return;
        }

        window.speechSynthesis.cancel();

        const fala = new SpeechSynthesisUtterance(texto);

        fala.lang = "pt-BR";
        fala.rate = 0.9;
        fala.pitch = 1;

        window.speechSynthesis.speak(fala);

        mostrarMensagem("Leitura iniciada.");

    });


    /* =========================
       RESTAURAR
    ========================= */

    resetar.addEventListener("click", () => {

        tamanhoFonte = 16;

        document.documentElement.style.setProperty(
            "--tamanho-base",
            "16px"
        );

        document.body.classList.remove("alto-contraste");

        window.speechSynthesis.cancel();

        mostrarMensagem("Configurações restauradas.");

    });


    /* =========================
       MENSAGEM
    ========================= */

    function mostrarMensagem(texto) {

        mensagem.textContent = texto;

        mensagem.classList.add("mostrar");

        setTimeout(() => {

            mensagem.classList.remove("mostrar");

        }, 2500);

    }


    /* =========================
       FECHAR PAINEL AO CLICAR FORA
    ========================= */

    document.addEventListener("click", (event) => {

        if (
            painel.classList.contains("aberto") &&
            !painel.contains(event.target) &&
            !abrir.contains(event.target)
        ) {

            fecharPainel();

        }

    });

});