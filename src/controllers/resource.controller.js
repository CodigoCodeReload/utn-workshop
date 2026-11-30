import ResourceService from '../services/resource.service.js';

class ResourceController {
  getAll(req, res) {
    try {
      const resources = ResourceService.findAll();
      res.status(200).json(resources);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  getById(req, res) {
    try {
      const { id } = req.params;
      const resource = ResourceService.findById(id);
      if (!resource) {
        return res.status(404).json({ message: 'Resource not found' });
      }
      res.status(200).json(resource);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  create(req, res) {
    try {
      const newResource = ResourceService.create(req.body);
      res.status(201).json(newResource);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  update(req, res) {
    try {
      const { id } = req.params;
      const updatedResource = ResourceService.update(id, req.body);
      if (!updatedResource) {
        return res.status(404).json({ message: 'Resource not found' });
      }
      res.status(200).json(updatedResource);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  remove(req, res) {
    try {
      const { id } = req.params;
      const deleted = ResourceService.delete(id);
      if (!deleted) {
        return res.status(404).json({ message: 'Resource not found' });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
}

export default new ResourceController();
