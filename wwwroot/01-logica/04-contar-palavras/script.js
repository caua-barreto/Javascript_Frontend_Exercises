function contarPalavras(texto) 
{

    const proibidos = [',', '.', '?','!'];

    let limpo = texto.toLowerCase(); // texto no lower


    for(const sinal of proibidos)
    {
        limpo = limpo.replaceAll(sinal, '')
    }

    
    let contagem = {}; //dicionario

    const palavras = limpo.split(' ')

    for(const palavra of palavras)
    {

        if(palavra =='') continue;
        

        if(contagem[palavra])
        {
            contagem[palavra]++;
        }

        else
        {
            contagem[palavra]=1;

        }
    }



return contagem;

}

function maisFrequente(texto) 
{

    var contagem = contarPalavras(texto);

    let maior = 0;

    let campea = '';

    for( const palavra in contagem)
    {
        if( contagem[palavra] > maior)
        {
            maior = contagem[palavra];
            campea = palavra;
        }

        else
        {
            continue;
        }

    }

    return campea;
}