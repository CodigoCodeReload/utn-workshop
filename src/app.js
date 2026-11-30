const express = require('express');
const healthRoutes = require('./routes/health');
const resourceRoutes = require('./routes/resource');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json()); // Para parsear cuerpos de solicitud JSON

app.use('/', healthRoutes);
app.use('/api', resourceRoutes);

app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});

module.exports = app; // Exportar para pruebas