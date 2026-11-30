const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// Middlewares
app.use(express.json()); // Para parsear cuerpos de solicitud JSON

// Importar rutas
const appointmentsRouter = require('./routes/appointments');

// Montar rutas
app.use('/api/appointments', appointmentsRouter);

// Ruta de prueba
app.get('/', (req, res) => {
  res.send('API de Citas funcionando!');
});

// Manejo de errores básico (opcional, pero recomendado)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Algo salió mal!');
});

app.listen(port, () => {
  console.log(`Servidor escuchando en http://localhost:${port}`);
});

module.exports = app; // Exportar para testing
