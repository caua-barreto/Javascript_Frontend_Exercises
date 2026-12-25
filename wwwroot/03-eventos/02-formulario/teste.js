function enviar(j, d, nome, email, senha) {
    pegar(d, "#nome").value = nome;
    pegar(d, "#email").value = email;
    pegar(d, "#senha").value = senha;
    const evento = new j.Event("submit", { bubbles: true, cancelable: true });
    pegar(d, "#cadastro").dispatchEvent(evento);
    verdade(evento.defaultPrevented, "faltou o preventDefault()");
    return pegar(d, "#mensagem").textContent.trim();
}
teste("nome inválido", (j, d) => igual(enviar(j, d, "  Al  ", "a@b.com", "123456"), "Nome inválido"));
teste("email inválido", (j, d) => igual(enviar(j, d, "Alex", "alex.com", "123456"), "Email inválido"));
teste("senha curta", (j, d) => igual(enviar(j, d, "Alex", "a@b.com", "123"), "Senha curta"));
teste("cadastro válido", (j, d) => igual(enviar(j, d, " Alex ", "a@b.com", "123456"), "Bem-vindo, Alex!"));
