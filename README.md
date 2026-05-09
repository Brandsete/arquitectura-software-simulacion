# Arquitectura de Software: Microservicios vs Hexagonal

Proyecto academico full stack para investigar, comparar y simular dos estilos de arquitectura de software: **Microservicios** y **Arquitectura Hexagonal (Ports & Adapters)**.

## Objetivo

Demostrar, con una simulacion web funcional, como el mismo caso de negocio cambia segun el enfoque arquitectonico:

- En microservicios, el sistema se divide en Servicio Usuarios, Servicio Pedidos y Servicio Pagos, cada uno con API y latencia simulada.
- En arquitectura hexagonal, el dominio se protege mediante puertos e implementaciones intercambiables por adaptadores.

## Tecnologias

- Node.js
- Express
- HTML, CSS y JavaScript
- Jest y Supertest
- Mermaid para diagramas
- GitHub Actions para CI/CD

## Instalacion

```bash
cd arquitectura-software-simulacion
npm install
```

## Ejecucion local

```bash
npm start
```

Luego abre:

- Landing page: `http://localhost:3000`
- Simulacion: `http://localhost:3000/simulacion.html`
- Health check: `http://localhost:3000/health`

## Pruebas

```bash
npm test
```

Tambien puedes verificar la estructura minima:

```bash
npm run check
```

## Endpoints principales

### Microservicios

- `GET /api/microservicios/usuarios`
- `POST /api/microservicios/pedidos`
- `POST /api/microservicios/pagos`
- `POST /api/microservicios/simular`

Ejemplo:

```json
{
  "failPayment": true,
  "items": ["Libro Arquitectura", "Licencia IDE"]
}
```

### Hexagonal

- `GET /api/hexagonal/estructura`
- `POST /api/hexagonal/simular`

Ejemplo:

```json
{
  "adapter": "remote",
  "items": ["Libro Arquitectura", "Licencia IDE"]
}
```

## Estructura del proyecto

```text
arquitectura-software-simulacion
|-- frontend
|   |-- index.html
|   |-- simulacion.html
|   |-- styles.css
|   `-- app.js
|-- backend
|   |-- server.js
|   |-- api.test.js
|   |-- microservicios
|   `-- hexagonal
|-- docs
|-- scripts
|-- .github/workflows
|-- README.md
|-- INVESTIGACION.md
|-- CALIDAD.md
`-- LICENSE
```

## Arquitecturas comparadas

| Aspecto | Microservicios | Hexagonal |
| --- | --- | --- |
| Unidad central | Servicio independiente | Dominio y casos de uso |
| Comunicacion | REST/eventos entre servicios | Puertos internos y adaptadores externos |
| Escalabilidad | Por servicio | Segun despliegue elegido |
| Mantenibilidad | Buena con limites claros, dificil si hay acoplamiento distribuido | Alta por separacion de responsabilidades |
| Riesgo principal | Complejidad operativa | Sobreingenieria si el dominio es simple |

## Capturas

Espacio preparado para incluir capturas al subir el repositorio:

- Landing page
- Dashboard de microservicios con fallo de pagos
- Dashboard hexagonal cambiando adaptador local/remoto

## Documentacion incluida

- `INVESTIGACION.md`: marco teorico, comparacion y referencias APA.
- `CALIDAD.md`: checklist ISO 25010 y estrategia de pruebas.
- `docs/`: diagramas UML en Mermaid.

## Autor y licencia

Entrega academica de Arquitectura de Software. Licencia MIT.
