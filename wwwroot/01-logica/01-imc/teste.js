teste("peso normal", (j) => igual(funcao(j, "classificarIMC")(70, 175), { imc: 22.86, faixa: "Peso normal" }));
teste("abaixo do peso", (j) => igual(funcao(j, "classificarIMC")(50, 180).faixa, "Abaixo do peso"));
teste("sobrepeso", (j) => igual(funcao(j, "classificarIMC")(85, 175).faixa, "Sobrepeso"));
teste("obesidade", (j) => igual(funcao(j, "classificarIMC")(110, 170).faixa, "Obesidade"));
teste("entrada inválida", (j) => igual(funcao(j, "classificarIMC")(0, 170), null));
