let resources = [];
let nextId = 1;

class ResourceRepository {
  getAll() {
    return [...resources];
  }

  getById(id) {
    return resources.find(r => r.id === parseInt(id));
  }

  create(data) {
    const newResource = {
      id: nextId++,
      ...data
    };
    resources.push(newResource);
    return newResource;
  }

  update(id, data) {
    const index = resources.findIndex(r => r.id === parseInt(id));
    if (index === -1) {
      return null;
    }
    resources[index] = { ...resources[index], ...data };
    return resources[index];
  }

  delete(id) {
    const initialLength = resources.length;
    resources = resources.filter(r => r.id !== parseInt(id));
    return resources.length < initialLength;
  }
}

export default new ResourceRepository();
