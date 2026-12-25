# Conta bancária

**O que você treina:** objetos com métodos, closures e `this`

## Enunciado

1. `criarConta(saldoInicial)` retorna um objeto com os métodos `depositar(valor)`, `sacar(valor)`, `saldo()` e `extrato()`.
2. `depositar` e `sacar` retornam `true` se deu certo e `false` se o valor for inválido (≤ 0) ou faltar saldo.
3. `extrato()` retorna um array como `[{ tipo: "deposito", valor: 50 }, { tipo: "saque", valor: 20 }]`, só com as operações que deram certo.
4. O saldo não pode ser alterado por fora (ex.: `conta.saldo = 999` não deve existir como forma de ganhar dinheiro).

Edite o `script.js`. Os testes aparecem no fim da página.
