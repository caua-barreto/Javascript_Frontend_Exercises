teste("conta palavras", (j) => igual(funcao(j, "contarPalavras")("um dois um"), { um: 2, dois: 1 }));
teste("ignora maiúsculas e pontuação", (j) => igual(funcao(j, "contarPalavras")("Oi, oi! OI?"), { oi: 3 }));
teste("texto vazio", (j) => igual(funcao(j, "contarPalavras")(""), {}));
teste("mais frequente", (j) => igual(funcao(j, "maisFrequente")("sol lua sol mar. Lua, sol"), "sol"));
