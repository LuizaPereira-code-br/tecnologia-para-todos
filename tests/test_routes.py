"""Testes automatizados das páginas e do conteúdo do site."""

import pytest

from app import create_app
from app import content


@pytest.fixture
def cliente():
    aplicacao = create_app()
    aplicacao.config["TESTING"] = True
    return aplicacao.test_client()


ROTAS = ["/", "/acessibilidade", "/alfabetizacao", "/seguranca", "/sobre"]


@pytest.mark.parametrize("rota", ROTAS)
def test_pagina_responde_com_sucesso(cliente, rota):
    assert cliente.get(rota).status_code == 200


def test_rota_inexistente_retorna_404(cliente):
    assert cliente.get("/pagina-que-nao-existe").status_code == 404


@pytest.mark.parametrize("rota", ROTAS)
def test_pagina_tem_menu_e_painel_de_acessibilidade(cliente, rota):
    html = cliente.get(rota).get_data(as_text=True)

    assert 'id="painel-acessibilidade"' in html
    assert 'id="fonte-dislexia"' in html
    assert "Pular para o conteúdo principal" in html


def test_alfabetizacao_exibe_todas_as_letras(cliente):
    html = cliente.get("/alfabetizacao").get_data(as_text=True)

    for letra in content.ALFABETO:
        assert f'data-falar="{letra}"' in html


def test_fonte_opendyslexic_esta_disponivel(cliente):
    resposta = cliente.get("/static/fonts/OpenDyslexic-Regular.woff2")
    assert resposta.status_code == 200


def test_familias_silabas_geradas_corretamente():
    familias = content.montar_familias_silabas()

    assert len(familias) == len(content.VOGAIS)
    assert familias[0]["silabas"][0] == "BA"


def test_perguntas_do_quiz_estao_completas():
    for pergunta in content.PERGUNTAS_QUIZ:
        assert pergunta["texto"]
        assert isinstance(pergunta["golpe"], bool)
        assert pergunta["explicacao"]
