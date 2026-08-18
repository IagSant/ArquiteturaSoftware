const express = require('express');

const app = express();

app.use(express.json());

const pedidosRoutes = require('./routes/pedidos');

app.use(pedidosRoutes);

const PORTA = 3001;

app.listen(PORTA, () => {
    console.log(`pedidos em camadas rodando na porta ${PORTA}`);
});

module.exports = app;