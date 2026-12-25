const itens = (d) => [...d.querySelectorAll("#lista li")].map((li) => li.textContent.trim());
teste("cria um li por nome", (j, d) => { funcao(j, "renderizar")(["A", "B"]); igual(itens(d), ["A", "B"]); });
teste("não acumula", (j, d) => { const r = funcao(j, "renderizar"); r(["A", "B"]); r(["C"]); igual(itens(d), ["C"]); });
teste("lista vazia", (j, d) => { funcao(j, "renderizar")([]); igual(itens(d), ["Lista vazia"]); });
teste("não interpreta HTML", (j, d) => { funcao(j, "renderizar")(["<b>x</b>"]); igual(itens(d), ["<b>x</b>"]); });
