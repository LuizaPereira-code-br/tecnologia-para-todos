"""Pacote principal da aplicação Tecnologia para Todos."""

from flask import Flask

from app.content import NAVEGACAO
from app.routes import blueprint_principal


def create_app():
    """Cria e configura a aplicação Flask (padrão application factory)."""
    aplicacao = Flask(__name__)
    aplicacao.register_blueprint(blueprint_principal)

    @aplicacao.context_processor
    def injetar_navegacao():
        # Disponibiliza o menu em todos os templates sem repassar em cada rota
        return {"navegacao": NAVEGACAO}

    return aplicacao
