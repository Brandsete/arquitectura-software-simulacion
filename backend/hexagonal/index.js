const express = require('express');
const createOrderUseCase = require('./application/createOrderUseCase');
const localAdapters = require('./adapters/local');
const remoteAdapters = require('./adapters/remote');

const router = express.Router();

function selectAdapters(adapterName) {
  return adapterName === 'remote' ? remoteAdapters : localAdapters;
}

router.get('/estructura', (_req, res) => {
  res.json({
    architecture: 'Hexagonal',
    layers: [
      { name: 'Dominio', responsibility: 'Reglas de negocio puras: Usuario, Pedido, Pago.' },
      { name: 'Puertos', responsibility: 'Contratos que la aplicacion necesita para persistencia, usuarios y pagos.' },
      { name: 'Adaptadores', responsibility: 'Implementaciones intercambiables: API, DB local, DB remota simulada.' }
    ],
    ports: ['UserRepositoryPort', 'OrderRepositoryPort', 'PaymentGatewayPort'],
    adapters: ['local', 'remote']
  });
});

router.post('/simular', async (req, res) => {
  const adapterName = req.body.adapter === 'remote' ? 'remote' : 'local';
  const adapters = selectAdapters(adapterName);

  try {
    const result = await createOrderUseCase({
      userId: req.body.userId || 'u-100',
      items: req.body.items || ['Libro Arquitectura', 'Licencia IDE'],
      adapters
    });

    res.json({
      architecture: 'Hexagonal',
      selectedAdapter: adapterName,
      separation: 'El caso de uso depende de puertos; los adaptadores se inyectan desde afuera.',
      ...result
    });
  } catch (error) {
    res.status(400).json({
      architecture: 'Hexagonal',
      selectedAdapter: adapterName,
      error: error.message
    });
  }
});

module.exports = router;
