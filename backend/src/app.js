const express = require('express');
const cors = require('cors');
const { verificarToken, soloRol } = require('./middlewares/auth');

const app = express();
app.use(cors({ origin: process.env.FRONTEND_URL }));
app.use(express.json());

app.get('/api/estado', (req, res) => {
  res.json({ ok: true });
});

app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/formatos', require('./routes/formatos.routes'));
app.use('/api/mazos', verificarToken, require('./routes/catalogo.routes'));
app.use('/api/admin/mazos', verificarToken, soloRol('admin'), require('./routes/mazos.routes'));

app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

app.use((err, req, res, next) => {
  res.status(400).json({ error: 'El JSON enviado esta mal formado' });
});

module.exports = app;
