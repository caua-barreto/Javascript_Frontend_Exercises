function criarConta(saldoInicial)
{
    let saldo = saldoInicial;      // privado: só os métodos enxergam
    const operacoes = [];

    return {

        depositar(valor)
        {
            
            if (valor <= 0) return false;

            // "saldo" sem "this": é a variável da função
            saldo += valor;
            operacoes.push({ tipo: "deposito", valor: valor });
            return true;
        },

        sacar(valor)
        {
            // recusa valor inválido ou maior que o saldo
            if (valor <= 0 || valor > saldo) return false;

            saldo -= valor;
            operacoes.push({ tipo: "saque", valor: valor });
            return true;
        },

        saldo()
        {
            return saldo;
        },

        extrato()
        {
            // devolve o array em vez de só imprimir
            return operacoes;
        }

    };
}
