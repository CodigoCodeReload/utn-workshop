const getData = (req, res) => {
  // Lógica para obtener datos. En un escenario real, esto interactuaría con la capa de servicio/modelo.
  // Por ahora, devolvemos datos de ejemplo.
  const sampleData = [
    { id: 1, name: 'Servicio A', description: 'Descripción del servicio A' },
    { id: 2, name: 'Servicio B', description: 'Descripción del servicio B' },
  ];
  res.json(sampleData);
};

module.exports = {
  getData,
};
