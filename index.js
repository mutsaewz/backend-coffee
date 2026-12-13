const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Бэкенд кофейни работает! ☕');
});

app.post('/api/booking', (req, res) => {
  const { name, phone } = req.body;
  console.log('📥 Новая заявка:', { name, phone, time: new Date() });
  res.json({ success: true, message: 'Заявка принята!' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Сервер запущен на порту ${PORT}`);
});