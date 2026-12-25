function apertar(j, d, tecla, vezes = 1) {
    for (let i = 0; i < vezes; i++) d.body.dispatchEvent(new j.KeyboardEvent("keydown", { key: tecla, bubbles: true }));
    const q = pegar(d, "#quadrado");
    return [q.style.left, q.style.top];
}
teste("direita e baixo", (j, d) => { apertar(j, d, "ArrowRight", 2); igual(apertar(j, d, "ArrowDown"), ["40px", "20px"]); });
teste("esquerda e cima", (j, d) => { apertar(j, d, "ArrowRight", 2); apertar(j, d, "ArrowDown", 2); apertar(j, d, "ArrowLeft"); igual(apertar(j, d, "ArrowUp"), ["20px", "20px"]); });
teste("não sai pela esquerda", (j, d) => igual(apertar(j, d, "ArrowLeft", 3)[0], "0px"));
teste("não sai pela direita", (j, d) => igual(apertar(j, d, "ArrowRight", 30)[0], "180px"));
