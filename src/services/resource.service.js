const Resource = require('../models/resource.model'); // Asumiendo que existe un modelo Resource

exports.getAllResources = async () => {
  return await Resource.find();
};

exports.getResourceById = async (id) => {
  return await Resource.findById(id);
};

exports.createResource = async (resourceData) => {
  const newResource = new Resource(resourceData);
  return await newResource.save();
};
