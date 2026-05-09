class User {
  constructor({ id, name, email }) {
    if (!id || !email) {
      throw new Error('Un usuario requiere id y email.');
    }
    this.id = id;
    this.name = name;
    this.email = email;
  }
}

module.exports = User;
