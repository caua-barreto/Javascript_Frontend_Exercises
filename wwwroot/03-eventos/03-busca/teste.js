function buscar(j, d, texto) {
    const campo = pegar(d, "#busca");
    campo.value = texto;
    campo.dispatchEvent(new j.Event("input", { bubbles: true }));
    return [...d.querySelectorAll("#lista li")].filter((li) => !li.hidden).map((li) => li.textContent.trim());
}
teste("filtra ao digitar", (j, d) => igual(buscar(j, d, "MAR"), ["Maria"]));
teste("ignora acentos", (j, d) => igual(buscar(j, d, "joao"), ["João"]));
teste("apagar mostra tudo", (j, d) => { igual(buscar(j, d, "ana"), ["Ana"]); igual(buscar(j, d, "").length, 4); });
teste("sem resultado", (j, d) => { igual(buscar(j, d, "zzz"), []); igual(pegar(d, "#nada").hidden, false); buscar(j, d, "a"); igual(pegar(d, "#nada").hidden, true); });
