# Gestion de calidad y pruebas

## Objetivo

Definir criterios minimos de calidad para validar la simulacion academica, usando atributos del modelo ISO/IEC 25010 y pruebas automatizadas sobre los endpoints principales.

## Estrategia de pruebas

- Pruebas unitarias y de integracion ligera con Jest y Supertest.
- Validacion del endpoint `/health`.
- Validacion del flujo de microservicios con pago exitoso.
- Validacion del flujo de microservicios con fallo de pagos.
- Validacion del flujo hexagonal usando adaptador remoto.

Comando:

```bash
npm test
```

## Checklist ISO 25010

| Atributo | Criterio aplicado | Estado |
| --- | --- | --- |
| Adecuacion funcional | La simulacion ejecuta crear pedido y pagar en ambas arquitecturas. | Cumple |
| Eficiencia de desempeno | Cada servicio/adaptador reporta latencia simulada. | Cumple |
| Compatibilidad | Frontend y backend se integran por API HTTP JSON. | Cumple |
| Usabilidad | Dashboard con controles claros y respuesta visual. | Cumple |
| Fiabilidad | El fallo de pagos se maneja sin romper toda la respuesta. | Cumple |
| Seguridad | Se limita la entrada a JSON simple y no se usan credenciales. | Parcial |
| Mantenibilidad | Carpetas separadas por arquitectura, dominio, puertos y adaptadores. | Cumple |
| Portabilidad | Puede correr localmente con Node.js y desplegar frontend en GitHub Pages. | Cumple |

## Riesgos y mejoras futuras

- Agregar validacion formal de payloads con Zod, Joi o express-validator.
- Agregar logs estructurados y correlation IDs.
- Implementar circuit breaker real para el servicio de pagos.
- Separar microservicios en procesos independientes con Docker Compose.
- Agregar pruebas de contrato para APIs.
- Agregar analisis SAST en el pipeline.

## Criterios de aceptacion academica

- El repositorio instala dependencias con `npm install`.
- El backend inicia con `npm start`.
- La landing se abre en `/`.
- La simulacion se abre en `/simulacion.html`.
- Los diagramas UML estan disponibles en `/docs`.
- La investigacion incluye comparacion y referencias APA.
