const express = require('express');
const router = express.Router();

// Placeholder para las rutas de recursos
// En una implementación real, aquí se importarían y usarían los controladores

router.get('/', (req, res) => {
  res.status(200).json({ message: 'GET /api/resources' });
});

router.post('/', (req, res) => {
  res.status(201).json({ message: 'POST /api/resources' });
});

router.get('/:id', (req, res) => {
  res.status(200).json({ message: `GET /api/resources/${req.params.id}` });
});

router.put('/:id', (req, res) => {
  res.status(200).json({ message: `PUT /api/resources/${req.params.id}` });
});

router.delete('/:id', (req, res) => {
  res.status(200).json({ message: `DELETE /api/resources/${req.params.id}` });
});

module.exports = router;
