# Tecnologia para Todos

Site educativo sobre **acessibilidade digital**, feito em Python (Flask).

## Recursos

- **Painel de acessibilidade**: aumentar/diminuir fonte, alto contraste, reduzir animações e leitura da página em voz alta. As escolhas ficam salvas entre as páginas.
- **Modo Dislexia**: troca a fonte do site inteiro por [OpenDyslexic](https://opendyslexic.org).
- **Alfabetização**: alfabeto, sílabas e frases com áudio, para idosos e quem não teve oportunidade de estudar.
- **Segurança Digital**: guia de golpes comuns e quiz "É golpe ou não é?".

## Como rodar

```bash
python -m venv .venv
.venv\Scripts\activate        # Windows  (Mac/Linux: source .venv/bin/activate)
pip install -r requirements.txt
python run.py
```

Acesse http://127.0.0.1:5000

## Testes

```bash
pip install -r requirements-dev.txt
pytest
```

## Estrutura do projeto

```
run.py                  # ponto de entrada
app/
  __init__.py           # create_app (application factory)
  routes.py             # rotas (Blueprint)
  content.py            # textos, listas e perguntas do quiz
  templates/
    base.html           # layout comum (menu, painel, rodapé)
    componentes.html    # macros reutilizáveis (cards, botões)
    paginas/            # uma página por arquivo
  static/
    css/                # base, preferencias, layout, componentes, paginas, responsivo
    js/                 # um módulo por responsabilidade (main.js é a entrada)
    fonts/              # OpenDyslexic
tests/                  # testes automatizados (pytest)
```

Feito por alunos da faculdade Uninassau.


Alunos: M. Luiza Pereira-01808591,

M. Eduarda Gomes-01905966,

Ana Luísa Rodrigues-01903962,

Rebeca Souza-01907103.

