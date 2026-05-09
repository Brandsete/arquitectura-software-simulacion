let sequence = 1;

module.exports = {
  latencyMs: 510,
  pay(payload = {}) {
    return {
      id: `p-${String(sequence++).padStart(3, '0')}`,
      orderId: payload.orderId || 'o-001',
      amount: payload.amount || 49000,
      status: 'APROBADO',
      provider: 'Pasarela REST simulada'
    };
  }
};
