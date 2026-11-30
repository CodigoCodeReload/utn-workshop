const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// Middlewares
app.use(express.json());

// Rutas (Placeholder - se implementarán en tareas posteriores)
app.get('/', (req, res) => {
  res.send('API del taller automotriz funcionando!');
});

// Iniciar servidor
const server = app.listen(port, () => {
  console.log(`Servidor escuchando en http://localhost:${port}`);
});

module.exports = server; // Exportar para pruebas
