# Diagrama de secuencia: crear pedido y pagar

```mermaid
sequenceDiagram
  actor Cliente
  participant UI as Frontend
  participant API as Backend Express
  participant Usuarios as Servicio Usuarios / UserRepositoryPort
  participant Pedidos as Servicio Pedidos / OrderRepositoryPort
  participant Pagos as Servicio Pagos / PaymentGatewayPort

  Cliente->>UI: Ejecutar simulacion
  UI->>API: POST /simular
  API->>Usuarios: Consultar usuario
  Usuarios-->>API: Usuario encontrado
  API->>Pedidos: Crear pedido
  Pedidos-->>API: Pedido creado
  API->>Pagos: Procesar pago
  alt Pago aprobado
    Pagos-->>API: Pago aprobado
    API-->>UI: Resultado pedido_pagado + trazas
  else Servicio de pagos caido
    Pagos-->>API: Error 503 simulado
    API-->>UI: Resultado pedido_pendiente_pago + trazas
  end
```

## Explicacion

El flujo representa el mismo caso para ambas arquitecturas. En microservicios se interpreta como llamadas entre servicios. En hexagonal se interpreta como un caso de uso que invoca puertos implementados por adaptadores.
