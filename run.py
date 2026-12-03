"""Ponto de entrada: execute `python run.py` para iniciar o servidor."""

from app import create_app

aplicacao = create_app()

if __name__ == "__main__":
    aplicacao.run(debug=True)
