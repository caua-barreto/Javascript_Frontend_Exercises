function valorTotal(produtos) {
    
    let quantidade = produtos.length;

    let soma = 0;

    for(let i=0;i<quantidade;i++)
    {
        soma+= produtos[i].quantidade*produtos[i].preco;
    }

    return soma;

}

function esgotados(produtos) 
{
    let quantidade = produtos.length;

    let zerados =[];

    for(let i=0;i<quantidade;i++)
    {
        if(produtos[i].quantidade ==0)
        {
            zerados.push(produtos[i].nome)
        }
    
    }

    return zerados;
    
    
}

function reajustar(produtos, percentual) 
{

    return produtos.map(x => ({ ...x, preco: x.preco * (1 + percentual * 0.01) }))
}
