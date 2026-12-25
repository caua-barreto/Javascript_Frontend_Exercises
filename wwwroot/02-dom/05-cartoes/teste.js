const dados = [{ id: 7, nome: "Cabo", preco: 10.5 }, { id: 8, nome: "TV", preco: 900 }];
const montar = (j, d) => { funcao(j, "mostrarProdutos")(dados); return [...d.querySelectorAll("#vitrine article.cartao")]; };
teste("um cartão por produto", (j, d) => igual(montar(j, d).length, 2));
teste("nome no h3", (j, d) => igual(montar(j, d).map((c) => c.querySelector("h3")?.textContent.trim()), ["Cabo", "TV"]));
teste("preço formatado", (j, d) => igual(montar(j, d).map((c) => c.querySelector("p")?.textContent.replace(/\s/g, " ").trim()), ["R$ 10,50", "R$ 900,00"]));
teste("classe caro", (j, d) => igual(montar(j, d).map((c) => c.classList.contains("caro")), [false, true]));
teste("data-id", (j, d) => igual(montar(j, d).map((c) => c.dataset.id), ["7", "8"]));
