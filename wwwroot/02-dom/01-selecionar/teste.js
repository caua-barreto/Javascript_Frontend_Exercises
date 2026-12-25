teste("título alterado", (j, d) => igual(pegar(d, "#titulo").textContent.trim(), "DOM dominado"));
teste("todas as frutas destacadas", (j, d) => igual(d.querySelectorAll(".fruta.destaque").length, 3));
teste("total preenchido", (j, d) => igual(pegar(d, "#total").textContent.trim(), "3"));
