function renderizar(nomes)
{
    const lista = document.querySelector('#lista');
    lista.textContent = ""; // limpa a lista para não acumular

    if(nomes.length != 0)
    {
        nomes.forEach(item => {

            const topico = document.createElement('li');
            topico.textContent = item;
            lista.append(topico);
        });
    }

    else
    {
        const topico = document.createElement('li');
        topico.textContent = "Lista vazia";
        lista.append(topico);
    }
}

renderizar(["Ana", "Bruno", "Carla"]);
