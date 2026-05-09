class Order {
  constructor({ id, userId, items }) {
    if (!userId) {
      throw new Error('El pedido requiere un usuario.');
    }
    if (!items || items.length === 0) {
      throw new Error('El pedido requiere al menos un item.');
    }

    this.id = id;
    this.userId = userId;
    this.items = items;
    this.total = items.length * 49000;
    this.status = 'CREADO';
  }

  markAsPaid(paymentId) {
    this.status = 'PAGADO';
    this.paymentId = paymentId;
  }
}

module.exports = Order;
