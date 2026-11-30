class BaseRepository {
  constructor() {
    if (this.constructor === BaseRepository) {
      throw new Error("Abstract classes can't be directly instantiated");
    }
  }
}

module.exports = BaseRepository;
