const resourceService = require('../services/resource.service');

async function getResources(req, res) {
  try {
    const resources = await resourceService.getAllResources();
    return res.status(200).json({
      success: true,
      data: resources,
      requestedBy: req.user.id
    });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
}

async function getResourceById(req, res) {
  try {
    const { id } = req.params;
    const resource = await resourceService.getResourceById(id);

    if (!resource) {
      return res.status(404).json({ success: false, message: 'Recurso no encontrado' });
    }

    return res.status(200).json({
      success: true,
      data: resource,
      requestedBy: req.user.id
    });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
}

async function createResource(req, res) {
  try {
    const resource = await resourceService.createResource(req.body);
    return res.status(201).json({
      success: true,
      data: resource,
      createdBy: req.user.id
    });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
}

async function updateResource(req, res) {
  try {
    const { id } = req.params;
    const updatedResource = await resourceService.updateResource(id, req.body);

    if (!updatedResource) {
      return res.status(404).json({ success: false, message: 'Recurso no encontrado' });
    }

    return res.status(200).json({
      success: true,
      data: updatedResource,
      updatedBy: req.user.id
    });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
}

async function deleteResource(req, res) {
  try {
    const { id } = req.params;
    const deletedResource = await resourceService.deleteResource(id);

    if (!deletedResource) {
      return res.status(404).json({ success: false, message: 'Recurso no encontrado' });
    }

    return res.status(200).json({
      success: true,
      message: 'Recurso eliminado correctamente',
      deletedBy: req.user.id
    });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
}

module.exports = {
  getResources,
  getResourceById,
  createResource,
  updateResource,
  deleteResource
};
