# Diagrama de componentes

```mermaid
flowchart TB
  UI[Frontend HTML CSS JS]
  API[Backend Express]

  subgraph Microservicios
    U[Servicio Usuarios]
    O[Servicio Pedidos]
    P[Servicio Pagos]
  end

  subgraph Hexagonal
    APP[Caso de uso Crear Pedido]
    DOM[Dominio Usuario Pedido Pago]
    PORTS[Puertos Repositorios y Gateway]
    ADL[Adaptador Local]
    ADR[Adaptador Remoto]
  end

  UI --> API
  API --> U
  API --> O
  API --> P
  API --> APP
  APP --> DOM
  APP --> PORTS
  PORTS --> ADL
  PORTS --> ADR
```

## Explicacion

La simulacion usa un unico backend Express para facilitar ejecucion local. Dentro del backend se separan dos modelos: microservicios simulados con endpoints y arquitectura hexagonal con dominio, puertos y adaptadores.
