teste("um clique liga o tema escuro", (j, d) => {
    pegar(d, "#botao-tema").click();
    verdade(d.body.classList.contains("escuro"), "o body não ganhou a classe escuro");
    igual(pegar(d, "#botao-tema").textContent.trim(), "Modo dia");
});
teste("dois cliques voltam ao claro", (j, d) => {
    const b = pegar(d, "#botao-tema");
    b.click();
    verdade(d.body.classList.contains("escuro"), "o primeiro clique não ligou o tema");
    b.click();
    verdade(!d.body.classList.contains("escuro"), "o segundo clique não desligou o tema");
    igual(b.textContent.trim(), "Modo noite");
});
