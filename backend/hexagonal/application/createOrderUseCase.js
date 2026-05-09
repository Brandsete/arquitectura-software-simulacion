const Order = require('../domain/order');

let sequence = 1;

async function createOrderUseCase({ userId, items, adapters }) {
  const trace = [];
  const startedAt = Date.now();

  const userStartedAt = Date.now();
  const user = await adapters.userRepository.findById(userId);
  trace.push({
    layer: 'Adaptador secundario',
    port: 'UserRepositoryPort',
    adapter: adapters.name,
    operation: 'findById',
    latencyMs: Date.now() - userStartedAt,
    status: 'ok',
    payload: user
  });

  const order = new Order({
    id: `hx-${String(sequence++).padStart(3, '0')}`,
    userId: user.id,
    items
  });

  const orderStartedAt = Date.now();
  const savedOrder = await adapters.orderRepository.save(order);
  trace.push({
    layer: 'Dominio + Adaptador secundario',
    port: 'OrderRepositoryPort',
    adapter: adapters.name,
    operation: 'save',
    latencyMs: Date.now() - orderStartedAt,
    status: 'ok',
    payload: savedOrder
  });

  const paymentStartedAt = Date.now();
  const payment = await adapters.paymentGateway.pay(savedOrder);
  savedOrder.markAsPaid(payment.id);
  trace.push({
    layer: 'Adaptador secundario',
    port: 'PaymentGatewayPort',
    adapter: adapters.name,
    operation: 'pay',
    latencyMs: Date.now() - paymentStartedAt,
    status: 'ok',
    payload: payment
  });

  return {
    totalLatencyMs: Date.now() - startedAt,
    result: 'pedido_pagado',
    order: savedOrder,
    payment,
    trace
  };
}

module.exports = createOrderUseCase;
