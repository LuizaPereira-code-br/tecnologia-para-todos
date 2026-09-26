from flask import Flask, render_template

app = Flask(__name__, template_folder="templates")


@app.route("/")
def inicio():
    return render_template("index.html", ativo="inicio")


@app.route("/acessibilidade")
def acessibilidade():
    return render_template("acessibilidade.html", ativo="acessibilidade")


@app.route("/alfabetizacao")
def alfabetizacao():
    return render_template("alfabetizacao.html", ativo="alfabetizacao")


@app.route("/seguranca")
def seguranca():
    return render_template("seguranca.html", ativo="seguranca")


@app.route("/sobre")
def sobre():
    return render_template("sobre.html", ativo="sobre")


if __name__ == "__main__":
    app.run(debug=True)
