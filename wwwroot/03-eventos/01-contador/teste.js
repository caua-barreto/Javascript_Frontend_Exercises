const v = (d) => pegar(d, "#valor").textContent.trim();
teste("soma e subtrai", (j, d) => {
    pegar(d, "#mais").click(); pegar(d, "#mais").click(); pegar(d, "#menos").click();
    igual(v(d), "1");
});
teste("zerar", (j, d) => {
    pegar(d, "#mais").click();
    igual(v(d), "1");
    pegar(d, "#zerar").click();
    igual(v(d), "0");
});
teste("menos começa desabilitado", (j, d) => igual(pegar(d, "#menos").disabled, true));
teste("menos habilita e desabilita", (j, d) => {
    pegar(d, "#mais").click();
    igual(pegar(d, "#menos").disabled, false);
    pegar(d, "#menos").click();
    igual(pegar(d, "#menos").disabled, true);
});
