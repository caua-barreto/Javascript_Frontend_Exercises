// TODO: seu código aqui

let botao = document.querySelector('#botao-tema');
 // criando o container

var contador = 0;


function mudar_cor()
{

    contador++;

    if(contador%2 ==1)
    {
    document.body.classList.toggle('escuro');
    
    botao.textContent="Modo dia";

    }

    else
    {
    document.body.classList.toggle('escuro');
    
    botao.textContent="Modo noite";

    }


    
}

botao.addEventListener('click',mudar_cor)