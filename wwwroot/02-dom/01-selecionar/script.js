// TODO: seu código aqui

// criando o container e o text content

let container = document.querySelector('#titulo');

container.textContent = "DOM dominado"


// =============

class destaque
{
    fruta;

}
let itens = document.querySelectorAll('.fruta');

itens.forEach((item)=> item.classList.add("destaque"));


// =============

let container_total = document.querySelector('#total');

container_total.textContent = itens.length;
