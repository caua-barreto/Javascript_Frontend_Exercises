const comprar = (d, i) => { const b = d.querySelectorAll(".comprar")[i]; verdade(b, "sem botão"); b.click(); };
const linhas = (d) => [...d.querySelectorAll("#carrinho li")].map((li) => { const c = li.cloneNode(true); c.querySelectorAll("button").forEach((b) => b.remove()); return c.textContent.trim(); });
const total = (d) => pegar(d, "#total").textContent.trim();
teste("adiciona e agrupa", (j, d) => { comprar(d, 0); comprar(d, 0); comprar(d, 1); igual(linhas(d), ["2x Café", "1x Pão"]); });
teste("calcula o total", (j, d) => { comprar(d, 0); comprar(d, 0); comprar(d, 1); igual(total(d), "27.50"); });
teste("diminui e remove", (j, d) => {
    comprar(d, 0); comprar(d, 0);
    pegar(d, "#carrinho .tirar").click();
    igual(linhas(d), ["1x Café"]);
    pegar(d, "#carrinho .tirar").click();
    igual(linhas(d), []);
    igual(total(d), "0.00");
});
