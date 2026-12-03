"""Rotas (páginas) do site."""

from flask import Blueprint, render_template

from app import content

blueprint_principal = Blueprint("main", __name__)


@blueprint_principal.route("/")
def inicio():
    return render_template(
        "paginas/inicio.html",
        destaques=content.DESTAQUES_INICIO,
    )


@blueprint_principal.route("/acessibilidade")
def acessibilidade():
    return render_template(
        "paginas/acessibilidade.html",
        conceitos=content.CONCEITOS_ACESSIBILIDADE,
        boas_praticas=content.BOAS_PRATICAS_ACESSIBILIDADE,
        texto_demo=content.TEXTO_DEMO_DISLEXIA,
    )


@blueprint_principal.route("/alfabetizacao")
def alfabetizacao():
    return render_template(
        "paginas/alfabetizacao.html",
        alfabeto=content.ALFABETO,
        familias_silabas=content.montar_familias_silabas(),
        frases=content.FRASES_PRATICA,
        dicas=content.DICAS_ALFABETIZACAO,
    )


@blueprint_principal.route("/seguranca")
def seguranca():
    return render_template(
        "paginas/seguranca.html",
        golpes=content.GOLPES_COMUNS,
        protecoes=content.COMO_SE_PROTEGER,
        perguntas_quiz=content.PERGUNTAS_QUIZ,
    )


@blueprint_principal.route("/sobre")
def sobre():
    return render_template("paginas/sobre.html")
