let lista = document.querySelector("#lista");

let restante = document.querySelector("#restantes");


function remover_item(evento)
{
    const botao = evento.target.closest(".remover"); // clicou no botao?

    if(!botao) return; // null ou false

    botao.closest("li").remove(); // apaga a linha do botão

    restante.textContent = lista.querySelectorAll("li").length;
}

lista.addEventListener('click', remover_item);
