// Motor dos testes. Você não precisa mexer aqui.
// Cada teste roda numa cópia escondida e limpa da página, para não bagunçar a que você vê.
const testes = [];
const errosDoScript = [];
const ehCopia = location.search.includes("copia");

addEventListener("error", (e) => errosDoScript.push(e.message));

// nas cópias, o localStorage é falso, para os testes não apagarem os seus dados
if (ehCopia) {
    const dados = parent.armazemDeTeste;
    Object.defineProperty(window, "localStorage", {
        value: {
            getItem: (c) => (c in dados ? dados[c] : null),
            setItem: (c, v) => { dados[c] = String(v); },
            removeItem: (c) => { delete dados[c]; },
            clear: () => { for (const c in dados) delete dados[c]; },
        },
    });
}

function teste(nome, fn) { testes.push({ nome, fn }); }

function iguais(a, b) {
    if (Object.is(a, b)) return true;
    if (typeof a !== "object" || typeof b !== "object" || !a || !b) return false;
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    const chaves = Object.keys(a);
    return chaves.length === Object.keys(b).length && chaves.every((c) => c in b && iguais(a[c], b[c]));
}

function igual(recebido, esperado, rotulo) {
    if (!iguais(recebido, esperado)) {
        throw new Error(`${rotulo ? rotulo + ": " : ""}esperado ${JSON.stringify(esperado)}, veio ${JSON.stringify(recebido)}`);
    }
}

function verdade(condicao, mensagem) { if (!condicao) throw new Error(mensagem); }

function pegar(doc, seletor) {
    const el = doc.querySelector(seletor);
    verdade(el, `não achei o elemento ${seletor}`);
    return el;
}

function funcao(janela, nome) {
    verdade(typeof janela[nome] === "function", `a função ${nome} não existe (confira o nome e o console, F12)`);
    return janela[nome];
}

const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

function abrirCopia() {
    return new Promise((resolve) => {
        const quadro = document.createElement("iframe");
        quadro.className = "copia-de-teste";
        quadro.tabIndex = -1;
        quadro.onload = () => resolve(quadro);
        quadro.src = location.pathname + "?copia";
        document.body.append(quadro);
    });
}

async function rodarTestes() {
    const secao = document.createElement("section");
    secao.innerHTML = '<h2 id="placar">Testando...</h2><ul id="resultados"></ul>';
    document.body.append(secao);
    const lista = secao.querySelector("#resultados");
    let passou = 0;

    for (const { nome, fn } of testes) {
        window.armazemDeTeste = {};
        const quadros = [await abrirCopia()];
        const recarregar = async () => {
            quadros.push(await abrirCopia());
            return quadros.at(-1).contentWindow;
        };
        const item = document.createElement("li");
        let limite;
        try {
            const janela = quadros[0].contentWindow;
            await Promise.race([
                fn(janela, janela.document, recarregar),
                new Promise((_, rejeitar) => { limite = setTimeout(() => rejeitar(new Error("demorou demais (a Promise resolveu?)")), 3000); }),
            ]);
            item.textContent = `✅ ${nome}`;
            passou++;
        } catch (erro) {
            item.textContent = `❌ ${nome}`;
            const detalhe = document.createElement("small");
            const erros = quadros[0].contentWindow.eval("errosDoScript");
            detalhe.textContent = erros.length ? `${erro.message} | erro no script.js: ${erros[0]}` : erro.message;
            item.append(detalhe);
        }
        clearTimeout(limite);
        quadros.forEach((q) => q.remove());
        lista.append(item);
    }

    const placar = secao.querySelector("#placar");
    placar.textContent = `Testes: ${passou} de ${testes.length}`;
    placar.dataset.falhas = testes.length - passou;
}

if (!ehCopia) addEventListener("load", rodarTestes);
