// Este es un modelo de ejemplo. Debería ser adaptado según la base de datos utilizada (ej. Mongoose para MongoDB).

// Simulación de un modelo Mongoose para fines de ejemplo
class MockUserModel {
  constructor(data) {
    this.data = data;
    this.data._id = this.data._id || Math.random().toString(36).substring(7);
  }

  static async find() {
    // Simula la obtención de todos los usuarios
    return [new MockUserModel({ _id: 'user1', name: 'John Doe', email: 'john@example.com' })];
  }

  static async findById(id) {
    // Simula la obtención de un usuario por ID
    if (id === 'user1') {
      return new MockUserModel({ _id: 'user1', name: 'John Doe', email: 'john@example.com' });
    }
    return null;
  }

  async save() {
    // Simula el guardado de un nuevo usuario
    console.log('Saving user:', this.data);
    return this.data;
  }

  static async findByIdAndUpdate(id, updateData, options) {
    // Simula la actualización de un usuario
    if (id === 'user1') {
      const updatedData = { ...this.data, ...updateData };
      if (options.new) {
        return new MockUserModel(updatedData);
      }
      return updatedData;
    }
    return null;
  }

  static async findByIdAndDelete(id) {
    // Simula la eliminación de un usuario
    if (id === 'user1') {
      return { _id: 'user1', name: 'John Doe', email: 'john@example.com' };
    }
    return null;
  }
}

module.exports = MockUserModel;
