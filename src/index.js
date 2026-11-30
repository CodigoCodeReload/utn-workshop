const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// Middlewares
app.use(express.json());

// Rutas (placeholder)
app.get('/', (req, res) => {
  res.send('API del taller automotriz funcionando!');
});

// Iniciar servidor
const server = app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});

module.exports = server;
