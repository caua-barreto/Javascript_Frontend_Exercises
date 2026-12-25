teste("remove o item clicado", (j, d) => {
    d.querySelectorAll(".remover")[1].click();
    const texto = pegar(d, "#lista").textContent;
    verdade(!texto.includes("Feijão") && texto.includes("Arroz"), "o item errado (ou nenhum) foi removido");
});
teste("atualiza o contador", (j, d) => { d.querySelector(".remover").click(); igual(pegar(d, "#restantes").textContent.trim(), "2"); });
teste("funciona em itens criados depois", (j, d) => {
    pegar(d, "#lista").insertAdjacentHTML("beforeend", '<li id="novo">Leite <button class="remover">×</button></li>');
    pegar(d, "#novo .remover").click();
    verdade(!d.querySelector("#novo"), "o item novo não foi removido: use delegação no #lista");
});
teste("clicar no texto não remove nada", (j, d) => {
    d.querySelector(".remover").click();
    d.querySelector("#lista li").click();
    igual(d.querySelectorAll("#lista li").length, 2);
});
