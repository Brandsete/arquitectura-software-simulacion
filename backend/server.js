const path = require('path');
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const microservicesRouter = require('./microservicios');
const hexagonalRouter = require('./hexagonal');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.use('/api/microservicios', microservicesRouter);
app.use('/api/hexagonal', hexagonalRouter);

app.use(express.static(path.join(__dirname, '..', 'frontend')));

app.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    project: 'arquitectura-software-simulacion',
    architectures: ['microservicios', 'hexagonal']
  });
});

app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, '..', 'frontend', 'index.html'));
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Servidor disponible en http://localhost:${PORT}`);
  });
}

module.exports = app;
