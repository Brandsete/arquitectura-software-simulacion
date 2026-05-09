const users = [
  { id: 'u-100', name: 'Ana Restrepo', email: 'ana@example.edu' },
  { id: 'u-200', name: 'Luis Gomez', email: 'luis@example.edu' }
];

module.exports = {
  latencyMs: 220,
  listUsers() {
    return users;
  },
  getUserById(id) {
    return users.find((user) => user.id === id) || users[0];
  }
};
