const vida = (d, q) => Number(pegar(d, "#vida-" + q).textContent);
teste("dano inteiro e dentro do intervalo", (j) => {
    const vistos = new Set();
    for (let i = 0; i < 500; i++) vistos.add(funcao(j, "calcularDano")(3, 6));
    igual([...vistos].sort(), [3, 4, 5, 6]);
});
teste("um ataque fere os dois", (j, d) => {
    pegar(d, "#atacar").click();
    const h = vida(d, "heroi"), m = vida(d, "monstro");
    verdade(m >= 80 && m <= 90, "dano no monstro fora de 10 a 20");
    verdade(h >= 85 && h <= 95, "dano no herói fora de 5 a 15");
});
teste("a batalha termina", (j, d) => {
    const b = pegar(d, "#atacar");
    for (let i = 0; i < 30; i++) b.click();
    igual(b.disabled, true);
    verdade(["Vitória", "Derrota"].includes(pegar(d, "#resultado").textContent.trim()), "sem resultado");
    verdade(vida(d, "heroi") >= 0 && vida(d, "monstro") >= 0, "vida negativa");
});
teste("reiniciar", (j, d) => {
    for (let i = 0; i < 30; i++) pegar(d, "#atacar").click();
    verdade(pegar(d, "#atacar").disabled, "a batalha precisa terminar antes");
    pegar(d, "#reiniciar").click();
    igual([vida(d, "heroi"), vida(d, "monstro")], [100, 100]);
    igual(pegar(d, "#atacar").disabled, false);
    igual(pegar(d, "#resultado").textContent.trim(), "");
});
