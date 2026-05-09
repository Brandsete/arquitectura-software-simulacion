const express = require('express');
const usersService = require('./services/usersService');
const ordersService = require('./services/ordersService');
const paymentsService = require('./services/paymentsService');
const { wait, buildTraceEvent } = require('./utils/simulation');

const router = express.Router();

router.get('/usuarios', async (_req, res) => {
  const startedAt = Date.now();
  await wait(usersService.latencyMs);
  res.json({
    service: 'Servicio Usuarios',
    latencyMs: Date.now() - startedAt,
    data: usersService.listUsers()
  });
});

router.post('/pedidos', async (req, res) => {
  const startedAt = Date.now();
  await wait(ordersService.latencyMs);
  const order = ordersService.createOrder(req.body);
  res.status(201).json({
    service: 'Servicio Pedidos',
    latencyMs: Date.now() - startedAt,
    data: order
  });
});

router.post('/pagos', async (req, res) => {
  const fail = req.query.fail === 'true';
  const startedAt = Date.now();
  await wait(paymentsService.latencyMs);

  if (fail) {
    return res.status(503).json({
      service: 'Servicio Pagos',
      latencyMs: Date.now() - startedAt,
      error: 'Servicio de pagos no disponible'
    });
  }

  const payment = paymentsService.pay(req.body);
  return res.status(201).json({
    service: 'Servicio Pagos',
    latencyMs: Date.now() - startedAt,
    data: payment
  });
});

router.post('/simular', async (req, res) => {
  const failPayment = Boolean(req.body.failPayment);
  const trace = [];
  const startedAt = Date.now();

  await wait(usersService.latencyMs);
  const user = usersService.getUserById(req.body.userId || 'u-100');
  trace.push(buildTraceEvent('Servicio Usuarios', 'GET /usuarios/:id', usersService.latencyMs, 'ok', user));

  await wait(ordersService.latencyMs);
  const order = ordersService.createOrder({
    userId: user.id,
    items: req.body.items || ['Libro Arquitectura', 'Licencia IDE']
  });
  trace.push(buildTraceEvent('Servicio Pedidos', 'POST /pedidos', ordersService.latencyMs, 'ok', order));

  await wait(paymentsService.latencyMs);
  if (failPayment) {
    trace.push(buildTraceEvent('Servicio Pagos', 'POST /pagos', paymentsService.latencyMs, 'error', {
      message: 'El servicio de pagos esta caido. El pedido queda pendiente.'
    }));

    return res.status(207).json({
      architecture: 'Microservicios',
      communication: 'REST sincronico entre servicios simulados',
      totalLatencyMs: Date.now() - startedAt,
      result: 'pedido_pendiente_pago',
      trace
    });
  }

  const payment = paymentsService.pay({ orderId: order.id, amount: order.total });
  trace.push(buildTraceEvent('Servicio Pagos', 'POST /pagos', paymentsService.latencyMs, 'ok', payment));

  res.json({
    architecture: 'Microservicios',
    communication: 'REST sincronico entre servicios simulados',
    totalLatencyMs: Date.now() - startedAt,
    result: 'pedido_pagado',
    trace
  });
});

module.exports = router;
