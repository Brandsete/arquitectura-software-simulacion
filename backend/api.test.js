const request = require('supertest');
const app = require('./server');

describe('API de simulacion', () => {
  test('health responde ok', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  test('microservicios simula pedido pagado', async () => {
    const res = await request(app)
      .post('/api/microservicios/simular')
      .send({ failPayment: false });

    expect(res.status).toBe(200);
    expect(res.body.result).toBe('pedido_pagado');
    expect(res.body.trace).toHaveLength(3);
  });

  test('microservicios reporta fallo de pagos', async () => {
    const res = await request(app)
      .post('/api/microservicios/simular')
      .send({ failPayment: true });

    expect(res.status).toBe(207);
    expect(res.body.result).toBe('pedido_pendiente_pago');
  });

  test('hexagonal permite cambiar adaptador', async () => {
    const res = await request(app)
      .post('/api/hexagonal/simular')
      .send({ adapter: 'remote' });

    expect(res.status).toBe(200);
    expect(res.body.selectedAdapter).toBe('remote');
    expect(res.body.trace).toHaveLength(3);
  });
});
