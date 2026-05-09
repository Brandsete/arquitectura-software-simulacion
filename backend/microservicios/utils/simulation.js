function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function buildTraceEvent(service, operation, latencyMs, status, payload) {
  return {
    service,
    operation,
    latencyMs,
    status,
    payload,
    timestamp: new Date().toISOString()
  };
}

module.exports = { wait, buildTraceEvent };
