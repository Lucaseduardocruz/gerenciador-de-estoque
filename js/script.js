const botao = document.querySelector(".botao");
const modal = document.querySelector(".modal-cadastro");
const cancelar = document.querySelector(".botao-cancelar");
const formulario = document.querySelector(".conteudo-modal form");


botao.addEventListener("click", function () {
    modal.style.display = "flex";
});

cancelar.addEventListener("click", function () {
    modal.style.display = "none";
});

modal.addEventListener("click", function (event) {
    if (event.target === modal) {
        modal.style.display = "none";
    }
});

formulario.addEventListener("submit", function (event) {
    event.preventDefault();
    const nome = document.querySelector("#nomeProduto").value;
    console.log("Nome do produto:", nome);

    const categoria = document.querySelector("#categoria").value;
    console.log("Categoria:", categoria);

    const preco = Number(document.querySelector ("#precoCompra").value);
    console.log("Preço de compra:", preco);

    const precoVenda = Number(document.querySelector("#precoVenda").value);
    console.log("Preço de venda:", precoVenda);
        if(precoVenda < preco) {
        console.log("O preço de venda não pode ser menor que o preço de compra.");
        return;
        }

    const quantidade = Number(document.querySelector("#quantidadeEstoque").value);
    console.log("Quantidade:", quantidade);

    const estoqueMinimo = Number(document.querySelector("#estoqueMinimo").value);
    console.log("Estoque mínimo:", estoqueMinimo);

    const valorTotal = preco * quantidade;
    console.log("Valor Total:", valorTotal.toFixed(2));
});

  