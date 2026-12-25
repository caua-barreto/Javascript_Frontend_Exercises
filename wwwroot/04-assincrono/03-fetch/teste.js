async function clicar(d) { pegar(d, "#carregar").click(); await esperar(300); }
const livros = (d) => [...d.querySelectorAll("#livros li")].map((li) => li.textContent.trim());
teste("mostra os livros", async (j, d) => {
    await clicar(d);
    igual(livros(d), ["Dom Casmurro - Machado de Assis", "A Hora da Estrela - Clarice Lispector", "Vidas Secas - Graciliano Ramos"]);
    igual(pegar(d, "#status").textContent.trim(), "");
});
teste("não duplica", async (j, d) => { await clicar(d); await clicar(d); igual(livros(d).length, 3); });
teste("mostra Carregando...", async (j, d) => {
    j.fetch = () => new Promise(() => {});
    await clicar(d);
    igual(pegar(d, "#status").textContent.trim(), "Carregando...");
});
teste("trata erro do servidor", async (j, d) => {
    j.fetch = async () => new Response("", { status: 500 });
    await clicar(d);
    igual(pegar(d, "#status").textContent.trim(), "Erro ao carregar");
});
teste("trata falha de rede", async (j, d) => {
    j.fetch = async () => { throw new TypeError("sem rede"); };
    await clicar(d);
    igual(pegar(d, "#status").textContent.trim(), "Erro ao carregar");
});
