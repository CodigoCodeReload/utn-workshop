const resourceService = require('../services/resource.service');

exports.getResources = async (req, res) => {
  try {
    const resources = await resourceService.getAllResources();
    res.status(200).json(resources);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching resources', error: error.message });
  }
};

exports.getResourceById = async (req, res) => {
  try {
    const { id } = req.params;
    const resource = await resourceService.getResourceById(id);
    if (resource) {
      res.status(200).json(resource);
    } else {
      res.status(404).json({ message: 'Resource not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error fetching resource', error: error.message });
  }
};

exports.createResource = async (req, res) => {
  try {
    const newResource = await resourceService.createResource(req.body);
    res.status(201).json(newResource);
  } catch (error) {
    res.status(500).json({ message: 'Error creating resource', error: error.message });
  }
};
