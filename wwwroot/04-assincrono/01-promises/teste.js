teste("aguardar espera o tempo pedido", async (j) => {
    const inicio = performance.now();
    const p = funcao(j, "aguardar")(80);
    verdade(p?.then, "aguardar não retornou uma Promise");
    await p;
    verdade(performance.now() - inicio >= 70, "resolveu cedo demais");
});
teste("usuário existente", async (j) => igual(await funcao(j, "buscarUsuario")(1), { id: 1, nome: "Ana" }));
teste("usuário inexistente rejeita", async (j) => {
    let erro;
    try { await funcao(j, "buscarUsuario")(2); } catch (e) { erro = e; }
    igual(erro?.message, "Usuário não encontrado");
});
teste("saudação", async (j) => {
    igual(await funcao(j, "saudacao")(1), "Olá, Ana");
    igual(await funcao(j, "saudacao")(9), "Usuário não encontrado");
});
