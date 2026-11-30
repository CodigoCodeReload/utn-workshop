class UserRepository {
  constructor(UserModel) {
    this.UserModel = UserModel;
  }

  async findAll() {
    // Simulación de acceso a base de datos
    return await this.UserModel.find();
  }

  async findById(id) {
    // Simulación de acceso a base de datos
    return await this.UserModel.findById(id);
  }

  async create(userData) {
    // Simulación de acceso a base de datos
    const newUser = new this.UserModel(userData);
    return await newUser.save();
  }

  async update(id, userData) {
    // Simulación de acceso a base de datos
    return await this.UserModel.findByIdAndUpdate(id, userData, { new: true });
  }

  async delete(id) {
    // Simulación de acceso a base de datos
    return await this.UserModel.findByIdAndDelete(id);
  }
}

module.exports = UserRepository;
