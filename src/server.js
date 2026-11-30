const express = require('express');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

// Rutas de la API (a implementar)
// app.use('/api/reservas', require('./routes/reservas'));
// app.use('/api/estado', require('./routes/estado'));
// app.use('/api/notificaciones', require('./routes/notificaciones'));

app.get('/', (req, res) => {
  res.send('API del Taller Mecánico');
});

const server = app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});

module.exports = server;
