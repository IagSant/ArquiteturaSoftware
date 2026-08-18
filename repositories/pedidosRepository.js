const pedidos = [];

const estoque = {
    'teclado-mecanico': 42,
    'mouse-gamer': 15,
    'monitor-4k': 3
};

let proximoId = 1;

function consultarEstoque(sku) {
    return estoque[sku] ?? 0;
}

function baixarEstoque(itens) {
    for (const item of itens) {
        estoque[item.sku] -= item.quantidade;
    }
}

function salvarPedido(pedido) {
    pedidos.push(pedido);
    return pedido;
}

function buscarPedidoPorId(id) {
    return pedidos.find(p => p.id === id);
}

function gerarId() {
    return proximoId++;
}

module.exports = {
    consultarEstoque,
    baixarEstoque,
    salvarPedido,
    buscarPedidoPorId,
    gerarId
};