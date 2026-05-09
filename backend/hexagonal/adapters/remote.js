const User = require('../domain/user');
const Payment = require('../domain/payment');
const { wait } = require('../../microservicios/utils/simulation');

const users = [
  new User({ id: 'u-100', name: 'Ana Restrepo', email: 'ana.remote@example.edu' }),
  new User({ id: 'u-200', name: 'Luis Gomez', email: 'luis.remote@example.edu' })
];

module.exports = {
  name: 'DB remota simulada',
  userRepository: {
    async findById(id) {
      await wait(310);
      return users.find((user) => user.id === id) || users[0];
    }
  },
  orderRepository: {
    async save(order) {
      await wait(430);
      order.persistedIn = 'cluster-remoto-demo';
      return order;
    }
  },
  paymentGateway: {
    async pay(order) {
      await wait(520);
      return new Payment({
        id: `remote-pay-${Date.now()}`,
        orderId: order.id,
        amount: order.total,
        provider: 'Gateway remoto fake'
      });
    }
  }
};
