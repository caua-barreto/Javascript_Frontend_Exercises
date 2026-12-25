function adicionar(j, d, texto) {
    pegar(d, "#texto").value = texto;
    const e = new j.Event("submit", { bubbles: true, cancelable: true });
    pegar(d, "#nova").dispatchEvent(e);
    verdade(e.defaultPrevented, "faltou o preventDefault()");
}
const tarefas = (d) => [...d.querySelectorAll("#tarefas li span")].map((s) => s.textContent.trim());
teste("adiciona e limpa o campo", (j, d) => { adicionar(j, d, "estudar"); igual(tarefas(d), ["estudar"]); igual(pegar(d, "#texto").value, ""); });
teste("ignora vazio", (j, d) => { adicionar(j, d, "ok"); adicionar(j, d, "   "); igual(tarefas(d), ["ok"]); });
teste("marca como feita", (j, d) => {
    adicionar(j, d, "a");
    const span = pegar(d, "#tarefas li span");
    span.click();
    verdade(pegar(d, "#tarefas li").classList.contains("feita"), "o li não ganhou a classe feita");
});
teste("exclui", (j, d) => { adicionar(j, d, "a"); adicionar(j, d, "b"); pegar(d, "#tarefas .excluir").click(); igual(tarefas(d), ["b"]); });
teste("continua depois de recarregar", async (j, d, recarregar) => {
    adicionar(j, d, "a"); adicionar(j, d, "b");
    pegar(d, "#tarefas li span").click();
    const nova = await recarregar();
    igual(tarefas(nova.document), ["a", "b"]);
    verdade(pegar(nova.document, "#tarefas li").classList.contains("feita"), "perdeu a marcação de feita");
});
