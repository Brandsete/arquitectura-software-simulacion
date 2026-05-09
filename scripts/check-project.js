const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const required = [
  'README.md',
  'INVESTIGACION.md',
  'CALIDAD.md',
  'LICENSE',
  'frontend/index.html',
  'frontend/simulacion.html',
  'backend/server.js',
  'backend/microservicios/index.js',
  'backend/hexagonal/index.js',
  'docs/casos-de-uso.md',
  'docs/componentes.md',
  'docs/despliegue.md',
  'docs/secuencia.md',
  '.github/workflows/ci.yml'
];

const missing = required.filter((file) => !fs.existsSync(path.join(root, file)));

if (missing.length > 0) {
  console.error('Archivos faltantes:');
  missing.forEach((file) => console.error(`- ${file}`));
  process.exit(1);
}

console.log('Estructura minima verificada correctamente.');
