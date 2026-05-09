const User = require('../domain/user');
const Payment = require('../domain/payment');
const { wait } = require('../../microservicios/utils/simulation');

const users = [
  new User({ id: 'u-100', name: 'Ana Restrepo', email: 'ana@example.edu' }),
  new User({ id: 'u-200', name: 'Luis Gomez', email: 'luis@example.edu' })
];

const orders = [];

module.exports = {
  name: 'DB local en memoria',
  userRepository: {
    async findById(id) {
      await wait(90);
      return users.find((user) => user.id === id) || users[0];
    }
  },
  orderRepository: {
    async save(order) {
      await wait(120);
      orders.push(order);
      return order;
    }
  },
  paymentGateway: {
    async pay(order) {
      await wait(160);
      return new Payment({
        id: `local-pay-${orders.length}`,
        orderId: order.id,
        amount: order.total,
        provider: 'Gateway local fake'
      });
    }
  }
};
