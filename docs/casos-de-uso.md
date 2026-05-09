# Diagrama de casos de uso

```mermaid
flowchart LR
  Actor[Cliente / Estudiante evaluador]
  Admin[Arquitecto de software]
  UC1((Ejecutar simulacion microservicios))
  UC2((Simular fallo de pagos))
  UC3((Ejecutar simulacion hexagonal))
  UC4((Cambiar adaptador))
  UC5((Consultar documentacion))
  UC6((Ejecutar pruebas))

  Actor --> UC1
  Actor --> UC2
  Actor --> UC3
  Actor --> UC4
  Actor --> UC5
  Admin --> UC6
```

## Explicacion

El usuario principal ejecuta escenarios para comparar arquitecturas. El arquitecto o evaluador puede revisar documentacion y ejecutar pruebas automatizadas para validar calidad.
