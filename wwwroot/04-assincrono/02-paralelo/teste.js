function falso() {
    const estado = { ativos: 0, maximo: 0 };
    estado.baixar = async (nome) => {
        estado.maximo = Math.max(estado.maximo, ++estado.ativos);
        await new Promise((r) => setTimeout(r, nome === "a" ? 60 : 20));
        estado.ativos--;
        if (nome === "erro") throw new Error("falhou");
        return nome.toUpperCase();
    };
    return estado;
}
teste("em sequência", async (j) => {
    const f = falso();
    igual(await funcao(j, "emSequencia")(["a", "b"], f.baixar), ["A", "B"]);
    igual(f.maximo, 1, "downloads simultâneos");
});
teste("em paralelo", async (j) => {
    const f = falso();
    igual(await funcao(j, "emParalelo")(["a", "b", "c"], f.baixar), ["A", "B", "C"]);
    igual(f.maximo, 3, "downloads simultâneos");
});
teste("somente sucessos", async (j) => igual(await funcao(j, "somenteSucessos")(["a", "erro", "c"], falso().baixar), ["A", "C"]));
