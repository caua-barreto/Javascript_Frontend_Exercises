# Treinando JS

Exercícios de JavaScript com HTML e CSS: lógica, DOM, eventos, assíncrono e pequenos projetos.

## Como rodar

```bash
dotnet watch
```

Abra <http://localhost:5054>, escolha um exercício e edite o `script.js` da pasta dele.
Os testes rodam sozinhos no fim da página. Se não atualizar ao salvar, aperte F5.

## Estrutura

```
wwwroot/
  index.html            lista de exercícios
  01-logica/ ... 05-projetos/
    01-nome/
      README.md         enunciado
      index.html        página pronta
      style.css         estilo pronto
      script.js         VOCÊ EDITA ESTE
      teste.js          o que é conferido
  _comum/               motor dos testes e estilo base
```

## Dicas

- Faça na ordem: cada tema usa o anterior.
- Use o console do navegador (F12) para testar e ver erros.
- Não mude os `id`, classes e nomes de funções do enunciado, pois os testes dependem deles.
- Se a página travar, provavelmente há um laço infinito no `script.js`.
