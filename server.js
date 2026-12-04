const express = require('express');
const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Pathines Cupons funcionando!');
});

app.get('/install', (req, res) => {
  res.send('Instalacao do Pathines Cupons');
});

app.post('/webhooks/store/redact', (req, res) => {
  console.log('LGPD store redact recebido');
  res.status(200).send('ok');
});

app.post('/webhooks/customers/redact', (req, res) => {
  console.log('LGPD customers redact recebido');
  res.status(200).send('ok');
});

app.post('/webhooks/customers/data_request', (req, res) => {
  console.log('LGPD customers data_request recebido');
  res.status(200).send('ok');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log('Servidor rodando na porta ' + PORT);
});