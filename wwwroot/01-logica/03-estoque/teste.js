const estoque = () => [
    { nome: "Teclado", preco: 200, quantidade: 2 },
    { nome: "Mouse", preco: 100, quantidade: 0 },
    { nome: "Headset", preco: 150, quantidade: 1 },
];
teste("valor total", (j) => igual(funcao(j, "valorTotal")(estoque()), 550));
teste("valor total de lista vazia", (j) => igual(funcao(j, "valorTotal")([]), 0));
teste("produtos esgotados", (j) => igual(funcao(j, "esgotados")(estoque()), ["Mouse"]));
teste("reajuste de 10%", (j) => igual(funcao(j, "reajustar")(estoque(), 10).map((p) => Math.round(p.preco)), [220, 110, 165]));
teste("reajuste não altera os originais", (j) => {
    const lista = estoque();
    const novos = funcao(j, "reajustar")(lista, 10);
    verdade(Array.isArray(novos), "reajustar precisa retornar um array");
    igual(lista, estoque());
});
