require('dotenv').config({ path: require('path').join(__dirname, '..', '..', '.env') });
const app = require('./app');

if (!process.env.JWT_SECRET) {
  console.log('Falta JWT_SECRET en el .env');
}

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
