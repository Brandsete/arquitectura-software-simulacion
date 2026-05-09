let sequence = 1;

module.exports = {
  latencyMs: 340,
  createOrder(payload = {}) {
    const items = payload.items && payload.items.length ? payload.items : ['Producto demo'];
    return {
      id: `o-${String(sequence++).padStart(3, '0')}`,
      userId: payload.userId || 'u-100',
      items,
      total: items.length * 49000,
      status: 'CREADO'
    };
  }
};
