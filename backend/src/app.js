const express = require('express');

const app = express();
app.use(express.json());

app.get('/api/estado', (req, res) => {
  res.json({ ok: true });
});

app.use('/api/admin/mazos', require('./routes/mazos.routes'));

app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

app.use((err, req, res, next) => {
  res.status(400).json({ error: 'El JSON enviado está mal formado' });
});

module.exports = app;
