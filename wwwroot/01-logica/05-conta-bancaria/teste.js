const nova = (j, s) => { const c = funcao(j, "criarConta")(s); verdade(c, "criarConta não retornou um objeto"); return c; };
teste("saldo inicial", (j) => igual(nova(j, 100).saldo(), 100));
teste("depósito e saque", (j) => {
    const c = nova(j, 100);
    igual(c.depositar(50), true);
    igual(c.sacar(30), true);
    igual(c.saldo(), 120);
});
teste("recusa operações inválidas", (j) => {
    const c = nova(j, 100);
    igual(c.sacar(500), false);
    igual(c.depositar(-5), false);
    igual(c.saldo(), 100);
});
teste("extrato", (j) => {
    const c = nova(j, 0);
    c.depositar(50); c.sacar(80); c.sacar(20);
    igual(c.extrato(), [{ tipo: "deposito", valor: 50 }, { tipo: "saque", valor: 20 }]);
});
teste("contas são independentes", (j) => {
    const a = nova(j, 10), b = nova(j, 10);
    a.depositar(5);
    igual(b.saldo(), 10);
});
