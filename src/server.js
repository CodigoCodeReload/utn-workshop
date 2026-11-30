const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// Middlewares (ejemplo, se pueden añadir más según las necesidades)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas (ejemplo, se deben definir las rutas de la API)
app.get('/', (req, res) => {
  res.send('¡Servidor de Citas Backend en funcionamiento!');
});

// Iniciar el servidor
const server = app.listen(port, () => {
  console.log(`Servidor escuchando en http://localhost:${port}`);
});

module.exports = server; // Exportar para pruebas
