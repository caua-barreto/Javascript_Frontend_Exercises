teste("média", (j) => igual(funcao(j, "media")([10, 20, 60]), 30));
teste("mediana com quantidade ímpar", (j) => igual(funcao(j, "mediana")([100, 9, 20]), 20));
teste("mediana com quantidade par", (j) => igual(funcao(j, "mediana")([40, 10, 30, 20]), 25));
teste("acima da média", (j) => igual(funcao(j, "acimaDaMedia")([10, 50, 20, 60]), [50, 60]));
teste("não altera o array original", (j) => {
    const lista = [3, 1, 2];
    igual(funcao(j, "mediana")(lista), 2);
    igual(lista, [3, 1, 2]);
});
