let carrinho = [];
let totalGeral = 0;

function adicionar() {
    const produtoSelecionado = document.querySelector('input[name="produto"]:checked');
    const quantidade = document.getElementById("quantidade").value;

    limparMensagens();

    if (!produtoSelecionado || quantidade === "") {
        mostrarMensagem("Preencha todos os campos!", "erro");
        return;
    }

    let nomeProduto, preco;
    switch (produtoSelecionado.value) {
        case "1": nomeProduto = "Camiseta"; preco = 50; break;
        case "2": nomeProduto = "Calça"; preco = 100; break;
        case "3": nomeProduto = "Tênis"; preco = 200; break;
    }

    const subtotal = preco * quantidade;
    totalGeral += subtotal;
    carrinho.push(`${nomeProduto} x${quantidade} = R$ ${subtotal}`);

    atualizarCarrinho();
}

function atualizarCarrinho() {
    document.getElementById("lista").innerHTML = carrinho.join("<br>");
    document.getElementById("total").innerText = `Total: R$ ${totalGeral}`;
}

function mostrarParcelas() {
    const pagamento = document.getElementById("pagamento").value;
    const area = document.getElementById("areaParcelas");
    area.style.display = pagamento === "Cartão" ? "block" : "none";
}

function finalizar() {
    const pagamento = document.getElementById("pagamento").value;
    limparMensagens();

    if (pagamento === "") {
        mostrarMensagem("Escolha a forma de pagamento!", "erro");
        return;
    }

    if (pagamento === "Cartão") {
        let parcelas = document.getElementById("parcelas").value;
        if (parcelas === "" || parcelas <= 0) {
            mostrarMensagem("Digite o número de parcelas!", "erro");
            return;
        }
        let valorParcelas = totalGeral / parcelas;
        mostrarMensagem(
            `Compra finalizada! Total: R$ ${totalGeral.toFixed(2)} | Pagamento: ${pagamento} | ${parcelas.toFixed(2)} parcelas de R$ ${valorParcelas.toFixed(2)}`,
            "sucesso"
        );
    } else {
        mostrarMensagem(
            `Compra finalizada! Total: R$ ${totalGeral.toFixed(2)} | Pagamento: ${pagamento}`,
            "sucesso"
        );
    }

    carrinho = [];
    totalGeral = 0;
    atualizarCarrinho();

document.getElementById("quantidade").value = "";
document.getElementById("pagamento").value = "";
document.getElementById("parcelas").value = "";
document.getElementById("areaParcelas").style.display = "none";

const produtos = document.querySelectorAll('input[name="produto"]');
produtos.forEach(p => p.checked = false);
}

function mostrarMensagem(texto, tipo) {
    const mensagens = document.getElementById("mensagens");
    const div = document.createElement("div");
    div.className = `mensagem ${tipo}`;
    div.innerText = texto;
    mensagens.appendChild(div);
}

function limparMensagens() {
    document.getElementById("mensagens").innerHTML = "";
}
function mostrarMensagem(texto, tipo) {
    const mensagens = document.getElementById('mensagens');
    mensagens.innerText = texto;
    mensagens.className = tipo; 
    mensagens.style.display = 'block';
}