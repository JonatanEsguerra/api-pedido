const Pedido = require('../models/pedido');

// GET /pedidos — devuelve todos los registros
const obtenerTodos = async (req, res) => {
  try {
    const pedidos = await Pedido.findAll();
    res.json(pedidos);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los pedidos', detalle: error.message });
  }
};

// GET /pedidos/:id — devuelve un registro por su id
const obtenerUno = async (req, res) => {
  try {
    const pedido = await Pedido.findByPk(req.params.id);
    if (!pedido) {
      return res.status(404).json({ error: `No se encontró el pedido con id ${req.params.id}` });
    }
    res.json(pedido);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener el pedido', detalle: error.message });
  }
};

// POST /pedidos — valida que el producto y el cliente existen antes de crear el registro
const crear = async (req, res) => {
  try {
    const { producto_codigo, cliente_documento, cantidad, estado } = req.body;
    if (!producto_codigo || !cliente_documento) {
      return res.status(400).json({ error: 'producto_codigo y cliente_documento son obligatorios' });
    }

    // 1. Confirmar que el producto existe
    const respuestaProducto = await fetch(`${process.env.API_PRODUCTO_URL}/${producto_codigo}`);
    if (respuestaProducto.status === 404) {
      return res.status(400).json({ error: `El producto con código ${producto_codigo} no existe.` });
    }

    // 2. Confirmar que el cliente existe
    const respuestaCliente = await fetch(`${process.env.API_CLIENTE_URL}/${cliente_documento}`);
    if (respuestaCliente.status === 404) {
      return res.status(400).json({ error: `El cliente con documento ${cliente_documento} no existe.` });
    }

    // 3. Ambos existen: crear el registro
    const nuevo = await Pedido.create({
      producto_codigo,
      cliente_documento,
      cantidad: cantidad || 1,
      estado: estado || 'pendiente',
    });
    res.status(201).json(nuevo);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear el pedido', detalle: error.message });
  }
};

// PUT /pedidos/:id — actualiza el estado/cantidad de un pedido existente
const actualizar = async (req, res) => {
  try {
    const pedido = await Pedido.findByPk(req.params.id);
    if (!pedido) {
      return res.status(404).json({ error: `No se encontró el pedido con id ${req.params.id}` });
    }
    const { cantidad, estado } = req.body;
    await pedido.update({ cantidad, estado });
    res.json(pedido);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar el pedido', detalle: error.message });
  }
};

// DELETE /pedidos/:id — elimina un registro por su id
const eliminar = async (req, res) => {
  try {
    const pedido = await Pedido.findByPk(req.params.id);
    if (!pedido) {
      return res.status(404).json({ error: `No se encontró el pedido con id ${req.params.id}` });
    }
    await pedido.destroy();
    res.json({ mensaje: 'Pedido eliminado', eliminado: pedido });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar el pedido', detalle: error.message });
  }
};

module.exports = { obtenerTodos, obtenerUno, crear, actualizar, eliminar };
