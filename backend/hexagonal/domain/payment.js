class Payment {
  constructor({ id, orderId, amount, provider }) {
    if (!orderId || amount <= 0) {
      throw new Error('El pago requiere pedido y monto valido.');
    }
    this.id = id;
    this.orderId = orderId;
    this.amount = amount;
    this.provider = provider;
    this.status = 'APROBADO';
  }
}

module.exports = Payment;
