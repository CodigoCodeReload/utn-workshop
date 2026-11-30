class UserModel {
  constructor({ id, username, email, createdAt = new Date() }) {
    this.id = id;
    this.username = username;
    this.email = email;
    this.createdAt = createdAt;
  }
}

module.exports = UserModel;
