const repository = require('../repositories/pedidosRepository');

function criarPedido(clienteId, itens) {

    // Validação
    if (!clienteId || !Array.isArray(itens) || itens.length === 0) {
        const erro = new Error('clienteId e itens são obrigatórios.');
        erro.status = 400;
        throw erro;
    }

    // Verificação de estoque
    for (const item of itens) {
        const disponivel = repository.consultarEstoque(item.sku);

        if (disponivel < item.quantidade) {
            const erro = new Error(`Estoque insuficiente para ${item.sku}.`);
            erro.status = 409;
            throw erro;
        }
    }

    // Cálculo do total
    const total = itens.reduce(
        (soma, item) =>
            soma + item.precoUnitario * item.quantidade,
        0
    );

    // Pagamento
    const pagamentoAprovado = total > 0;

    if (!pagamentoAprovado) {
        const erro = new Error('Pagamento recusado.');
        erro.status = 402;
        throw erro;
    }

    // Baixa no estoque
    repository.baixarEstoque(itens);

    const pedido = {
        id: repository.gerarId(),
        clienteId,
        itens,
        total,
        status: 'confirmado'
    };

    return repository.salvarPedido(pedido);
}

function buscarPedido(id) {
    return repository.buscarPedidoPorId(id);
}

module.exports = {
    criarPedido,
    buscarPedido
};