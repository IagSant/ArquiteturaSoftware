const express = require('express');
const router = express.Router();

const pedidosService = require('../services/pedidosService');

router.post('/pedidos', (req, res) => {
    const { clienteId, itens } = req.body;

    try {
        const pedido = pedidosService.criarPedido(clienteId, itens);

        return res.status(201).json(pedido);
    } catch (erro) {
        return res.status(erro.status || 500).json({
            erro: erro.message
        });
    }
});

router.get('/pedidos/:id', (req, res) => {
    const pedido = pedidosService.buscarPedido(
        Number(req.params.id)
    );

    if (!pedido) {
        return res.status(404).json({
            erro: 'Pedido não encontrado.'
        });
    }

    return res.json(pedido);
});

module.exports = router;