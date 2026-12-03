/** Ponto de entrada do JavaScript: liga cada módulo à página atual. */

import { iniciarPainel } from "./painel.js";
import { iniciarAjustes } from "./ajustes.js";
import { iniciarLeituraDaPagina } from "./leitura.js";
import { iniciarDemoDislexia } from "./demo-dislexia.js";
import { iniciarAlfabetizacao } from "./alfabetizacao.js";
import { iniciarQuiz } from "./quiz.js";

// Cada função verifica sozinha se os elementos da sua página existem.
iniciarPainel();
iniciarAjustes();
iniciarLeituraDaPagina();
iniciarDemoDislexia();
iniciarAlfabetizacao();
iniciarQuiz();
