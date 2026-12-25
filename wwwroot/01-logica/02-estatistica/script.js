function media(precos) {
    let soma = 0;

    let quantidade = precos.length

    for(let i =0; i<quantidade; i++)
    {
        soma+=precos[i];
    }

    let media = Number(soma/quantidade);

    return(media)
}

const array = ['JavaScript', 'Clone', 'Array', 'Example'];

const newArray = [].concat(array);


function mediana(precos) {
    

    let copia = [].concat(precos);
    copia.sort((a,b)=>a-b);

    let quantidade = copia.length

    if(quantidade%2==0)
    {
       let x1 = copia[(quantidade/2) -1];

        let x2 = copia[(quantidade/2)];

        return (x1+x2)/2;
    }
    

    else
    {
        let x = copia[(quantidade-1)/2];

        return(x);
    }

}

function acimaDaMedia(precos) 
{
    let lista = [];

    let valorMedio = media(precos); 

    precos.forEach((valor) => {
        if(valor > valorMedio)
        {
            lista.push(valor);
        }
    });

    return lista;
}
