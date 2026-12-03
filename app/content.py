"""Conteúdo estático do site (textos, listas e perguntas do quiz).

Mantido separado das rotas e dos templates: para mudar um texto ou
adicionar uma pergunta ao quiz, basta editar este arquivo.
"""

NAVEGACAO = [
    {"endpoint": "main.inicio", "rotulo": "Início"},
    {"endpoint": "main.acessibilidade", "rotulo": "Acessibilidade"},
    {"endpoint": "main.alfabetizacao", "rotulo": "Alfabetização"},
    {"endpoint": "main.seguranca", "rotulo": "Segurança Digital"},
    {"endpoint": "main.sobre", "rotulo": "Sobre"},
]

# ---------------------------------------------------------------- Início

DESTAQUES_INICIO = [
    {
        "icone": "&#x267F;",
        "titulo": "Acessibilidade",
        "texto": "Aumente a fonte, ative alto contraste ou peça para o site ler o "
                 "conteúdo em voz alta. Tudo funciona de verdade, em qualquer página.",
        "link": {"endpoint": "main.acessibilidade", "rotulo": "Ver recursos →"},
    },
    {
        "icone": "🔤",
        "titulo": "Modo Dislexia",
        "texto": "Ative a fonte OpenDyslexic pelo painel de acessibilidade e leia "
                 "qualquer texto do site com uma tipografia pensada para dislexia.",
        "link": {"endpoint": "main.acessibilidade", "rotulo": "Ativar agora →"},
    },
    {
        "icone": "📖",
        "titulo": "Alfabetização",
        "texto": "Aulas simples de leitura e escrita para idosos e pessoas que não "
                 "tiveram a oportunidade de estudar antes.",
        "link": {"endpoint": "main.alfabetizacao", "rotulo": "Começar a aprender →"},
    },
    {
        "icone": "🛡️",
        "titulo": "Segurança Digital",
        "texto": "Aprenda a reconhecer golpes comuns — Pix, WhatsApp clonado, links "
                 "falsos — com exemplos reais e um teste rápido.",
        "link": {"endpoint": "main.seguranca", "rotulo": "Aprender a se proteger →"},
    },
]

# ---------------------------------------------------------- Acessibilidade

CONCEITOS_ACESSIBILIDADE = [
    {
        "icone": "&#x267F;",
        "titulo": "Acessibilidade",
        "texto": "Recursos que permitem que pessoas com deficiência tenham acesso "
                 "aos conteúdos e serviços digitais.",
    },
    {
        "icone": "&#x1F441;&#xFE0F;",
        "titulo": "Inclusão",
        "texto": "Um ambiente digital inclusivo considera diferentes formas de "
                 "enxergar, ouvir, compreender e interagir.",
    },
    {
        "icone": "&#x2328;&#xFE0F;",
        "titulo": "Facilidade de uso",
        "texto": "Interfaces bem planejadas tornam a navegação mais simples, "
                 "clara e acessível para todos.",
    },
]

BOAS_PRATICAS_ACESSIBILIDADE = [
    {
        "icone": "&#x1F3A8;",
        "titulo": "Contraste adequado",
        "texto": "Utilize cores com contraste suficiente para facilitar a leitura do conteúdo.",
    },
    {
        "icone": "&#x1F5BC;&#xFE0F;",
        "titulo": "Textos alternativos",
        "texto": "Imagens importantes devem possuir descrições alternativas para "
                 "usuários de leitores de tela.",
    },
    {
        "icone": "&#x2328;&#xFE0F;",
        "titulo": "Navegação pelo teclado",
        "texto": "Todas as funções importantes devem poder ser utilizadas sem "
                 "depender exclusivamente do mouse.",
    },
    {
        "icone": "&#x1F9E9;",
        "titulo": "Estrutura semântica",
        "texto": "Elementos HTML semânticos ajudam tecnologias assistivas a "
                 "compreenderem a estrutura da página.",
    },
]

TEXTO_DEMO_DISLEXIA = (
    "A leitura pode ser desafiadora para quem tem dislexia, mas com os "
    "recursos certos ela se torna muito mais acessível."
)

# ---------------------------------------------------------- Alfabetização

ALFABETO = list("ABCDEFGHIJKLMNOPQRSTUVWXYZ")

CONSOANTES_SILABAS = ["B", "C", "D", "F", "M", "P", "T"]
VOGAIS = ["A", "E", "I", "O", "U"]

FRASES_PRATICA = [
    "A vida é feita de pequenas conquistas.",
    "Hoje eu aprendi uma letra nova.",
    "Minha família é o meu maior apoio.",
    "Nunca é tarde para aprender algo novo.",
    "Eu sou capaz de ler e escrever.",
    "Cada dia é uma nova oportunidade.",
]

DICAS_ALFABETIZACAO = [
    {"icone": "⏱️", "titulo": "Vá com calma",
     "texto": "Pratique 10 a 15 minutos por dia. É melhor um pouco todo dia do que muito de uma vez."},
    {"icone": "🔊", "titulo": "Use o som",
     "texto": "Ouça cada letra e sílaba quantas vezes precisar antes de tentar ler sozinho."},
    {"icone": "✍️", "titulo": "Escreva também",
     "texto": "Tente copiar as letras e frases num papel. Escrever ajuda a fixar a leitura."},
    {"icone": "🤝", "titulo": "Peça ajuda",
     "texto": "Chame um familiar ou amigo para praticar junto. Aprender acompanhado é mais leve."},
]


def montar_familias_silabas():
    """Gera as famílias silábicas (BA, CA, DA... / BE, CE, DE...) a partir
    das consoantes e vogais, evitando listar cada sílaba à mão."""
    return [
        {
            "titulo": f"Com {vogal}",
            "silabas": [consoante + vogal for consoante in CONSOANTES_SILABAS],
        }
        for vogal in VOGAIS
    ]


# -------------------------------------------------------------- Segurança

GOLPES_COMUNS = [
    {"icone": "📱", "titulo": "WhatsApp clonado",
     "texto": "Um contato conhecido (ou o número de um familiar) pede um \"empréstimo\" "
              "urgente ou um código de verificação. Nunca envie códigos recebidos por "
              "SMS para ninguém, mesmo que peçam com urgência."},
    {"icone": "💸", "titulo": "Falso Pix / boleto",
     "texto": "Mensagens ou ligações avisando de uma \"dívida\" ou \"prêmio\", pedindo Pix "
              "imediato. Bancos e órgãos oficiais nunca pedem pagamento por chamada "
              "urgente ou fora do aplicativo oficial."},
    {"icone": "🔗", "titulo": "Links falsos (phishing)",
     "texto": "E-mails ou SMS com links parecidos com os de bancos e lojas reais, pedindo "
              "para você \"confirmar seus dados\". Desconfie sempre de links recebidos por "
              "mensagem — digite o endereço direto no navegador."},
    {"icone": "🎧", "titulo": "Falso suporte técnico",
     "texto": "Ligações dizendo que seu computador ou conta \"foi invadido\" e pedindo "
              "acesso remoto ou senhas. Empresas de verdade não ligam pedindo sua senha."},
    {"icone": "💼", "titulo": "Falsa proposta de emprego",
     "texto": "Vagas \"fáceis\" que pedem pagamento antecipado por \"material\" ou "
              "\"cadastro\". Empresa séria nunca cobra do candidato para contratar."},
    {"icone": "👨‍👩‍👧", "titulo": "Golpe do parente",
     "texto": "Ligação de alguém chorando ou com a voz \"diferente\" dizendo ser um filho "
              "ou neto em apuros, pedindo dinheiro na hora. Desligue e ligue de volta no "
              "número que você já conhece."},
]

COMO_SE_PROTEGER = [
    {"icone": "⏸️", "titulo": "Pare e respire",
     "texto": "Golpistas criam urgência de propósito. Se algo pede pressa, desconfie primeiro."},
    {"icone": "☎️", "titulo": "Confirme por outro canal",
     "texto": "Ligue para a pessoa ou empresa usando um número que você já conhece, não o que te mandaram."},
    {"icone": "🔒", "titulo": "Nunca compartilhe códigos",
     "texto": "Códigos de SMS, senhas e dados do cartão nunca devem ser enviados a ninguém."},
    {"icone": "🚨", "titulo": "Já caiu em um golpe?",
     "texto": "Ligue para seu banco imediatamente e registre um Boletim de Ocorrência."},
]

PERGUNTAS_QUIZ = [
    {
        "texto": "Você recebe uma mensagem no WhatsApp da sua irmã pedindo Pix urgente, "
                 "dizendo que perdeu o celular e está usando outro número.",
        "golpe": True,
        "explicacao": "Golpe clássico de clonagem de identidade. Ligue para o número "
                      "que você já conhece antes de enviar qualquer valor.",
    },
    {
        "texto": "Você recebe um e-mail do seu banco, enviado para o endereço que você "
                 "mesmo cadastrou, avisando sobre uma fatura disponível no aplicativo oficial.",
        "golpe": False,
        "explicacao": "Se o aviso apenas te direciona para conferir algo dentro do "
                      "aplicativo oficial do banco (sem links suspeitos ou pedidos de "
                      "dados), geralmente é legítimo.",
    },
    {
        "texto": "Uma ligação diz que seu CPF está \"irregular\" e pede que você confirme "
                 "seus dados e senha do banco por telefone imediatamente.",
        "golpe": True,
        "explicacao": "Instituições sérias nunca pedem senha por telefone. Desligue e "
                      "ligue você mesmo para o número oficial.",
    },
    {
        "texto": "Você vê uma vaga de emprego em um site conhecido de empregos, com nome "
                 "da empresa, e para se candidatar basta enviar seu currículo pelo site.",
        "golpe": False,
        "explicacao": "Candidatar-se enviando currículo é normal. O sinal de alerta "
                      "seria pedir pagamento adiantado.",
    },
    {
        "texto": "Uma mensagem de SMS diz que você ganhou um prêmio e pede que você "
                 "clique em um link e informe os dados do seu cartão para \"liberar\" o prêmio.",
        "golpe": True,
        "explicacao": "Prêmios de verdade não pedem dados de cartão por SMS. É phishing.",
    },
    {
        "texto": "Seu neto liga chorando, com a voz \"diferente\", dizendo que sofreu um "
                 "acidente e precisa de dinheiro agora, pedindo sigilo.",
        "golpe": True,
        "explicacao": "Golpe do falso parente. Desligue e ligue para o número que você "
                      "já tem salvo da pessoa.",
    },
]
