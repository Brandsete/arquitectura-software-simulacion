const architecture = document.querySelector('#architecture');
const microControls = document.querySelector('#microControls');
const hexControls = document.querySelector('#hexControls');
const failPayment = document.querySelector('#failPayment');
const adapter = document.querySelector('#adapter');
const items = document.querySelector('#items');
const runSimulation = document.querySelector('#runSimulation');
const loadStructure = document.querySelector('#loadStructure');
const summary = document.querySelector('#summary');
const trace = document.querySelector('#trace');
const jsonOutput = document.querySelector('#jsonOutput');

architecture.addEventListener('change', () => {
  const isHexagonal = architecture.value === 'hexagonal';
  hexControls.hidden = !isHexagonal;
  microControls.hidden = isHexagonal;
});

runSimulation.addEventListener('click', async () => {
  const selectedItems = items.value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

  const url = architecture.value === 'hexagonal'
    ? '/api/hexagonal/simular'
    : '/api/microservicios/simular';

  const payload = architecture.value === 'hexagonal'
    ? { adapter: adapter.value, items: selectedItems }
    : { failPayment: failPayment.checked, items: selectedItems };

  await renderRequest(url, payload);
});

loadStructure.addEventListener('click', async () => {
  const response = await fetch('/api/hexagonal/estructura');
  const data = await response.json();
  renderResult(data);
});

async function renderRequest(url, payload) {
  summary.textContent = 'Ejecutando simulacion...';
  trace.innerHTML = '';

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await response.json();
  renderResult(data);
}

function renderResult(data) {
  jsonOutput.textContent = JSON.stringify(data, null, 2);

  if (data.trace) {
    summary.textContent = `${data.architecture}: ${data.result || 'estructura'} en ${data.totalLatencyMs || 0} ms`;
    trace.innerHTML = data.trace.map(renderTraceItem).join('');
    return;
  }

  summary.textContent = `${data.architecture}: capas, puertos y adaptadores disponibles.`;
  trace.innerHTML = (data.layers || []).map((layer) => `
    <article class="trace-item">
      <strong>${layer.name}</strong>
      <p>${layer.responsibility}</p>
    </article>
  `).join('');
}

function renderTraceItem(item) {
  const title = item.service || item.port || item.layer;
  const operation = item.operation || 'operacion';
  const status = item.status === 'error' ? 'error' : 'ok';
  const adapterName = item.adapter ? `<span class="tag">${item.adapter}</span>` : '';

  return `
    <article class="trace-item ${status === 'error' ? 'error' : ''}">
      <strong>${title}</strong>
      <div class="trace-meta">
        <span class="tag">${operation}</span>
        <span class="tag">${item.latencyMs} ms</span>
        <span class="tag">${status}</span>
        ${adapterName}
      </div>
    </article>
  `;
}
