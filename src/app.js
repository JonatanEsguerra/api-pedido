const express = require('express');
const app = express();

app.use(express.json());

// Rutas
const pedidoRoutes = require('./routes/pedidoRoutes');
app.use('/pedidos', pedidoRoutes);

module.exports = app;
