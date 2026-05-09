# Investigacion: Microservicios vs Arquitectura Hexagonal

## Que es arquitectura de software

La arquitectura de software es el conjunto de decisiones estructurales que define como se organiza un sistema: sus componentes, responsabilidades, relaciones, restricciones, estilos de comunicacion y atributos de calidad esperados. No es solo un diagrama; es una guia tecnica para tomar decisiones consistentes durante el desarrollo, evolucion, pruebas, despliegue y operacion.

Una buena arquitectura ayuda a responder preguntas como:

- Que componentes existen y que responsabilidad tiene cada uno.
- Como se comunican los modulos.
- Que partes pueden cambiar sin afectar todo el sistema.
- Como se satisfacen atributos de calidad como mantenibilidad, seguridad, rendimiento, escalabilidad y fiabilidad.

## Arquitectura de microservicios

La arquitectura de microservicios organiza una aplicacion como un conjunto de servicios pequenos, autonomos y desplegables de forma independiente. Cada servicio representa una capacidad de negocio, expone una API y puede tener su propia base de datos o mecanismo de persistencia.

En la simulacion se modelan tres servicios:

- Servicio Usuarios
- Servicio Pedidos
- Servicio Pagos

La comunicacion se simula mediante REST sincronico. Tambien se modelan latencias y fallos, por ejemplo, cuando el servicio de pagos no esta disponible.

### Ventajas

- Escalabilidad independiente por servicio.
- Despliegues autonomos.
- Equipos pueden trabajar por dominio de negocio.
- Facilita diversidad tecnologica controlada.
- Aislamiento parcial de fallos si se disena con tolerancia.

### Desventajas

- Mayor complejidad operativa.
- Requiere observabilidad, contratos, versionado y gestion de red.
- La consistencia de datos distribuida es mas dificil.
- Pruebas end-to-end mas costosas.
- Puede degradar rendimiento por llamadas remotas excesivas.

### Casos reales

- Netflix: plataforma distribuida para streaming, recomendaciones y gestion de usuarios.
- Amazon: servicios independientes para capacidades de comercio electronico.
- Uber: dominios separados para viajes, pagos, usuarios, precios y geolocalizacion.
- Spotify: servicios por capacidades de producto y equipos autonomos.

## Arquitectura hexagonal

La arquitectura hexagonal, tambien conocida como Ports & Adapters, propone que el dominio de negocio quede en el centro del sistema, protegido de detalles externos como bases de datos, frameworks, APIs, colas o interfaces graficas.

El sistema se divide en:

- Dominio: entidades y reglas de negocio.
- Puertos: interfaces o contratos que expresan lo que el dominio necesita o expone.
- Adaptadores: implementaciones concretas que conectan el sistema con tecnologias externas.

En la simulacion, el caso crear pedido y pagar depende de puertos como `UserRepositoryPort`, `OrderRepositoryPort` y `PaymentGatewayPort`. El usuario puede cambiar entre adaptador local y adaptador remoto simulado sin modificar el dominio.

### Ventajas

- Alta mantenibilidad por separacion de responsabilidades.
- Pruebas unitarias mas simples del dominio.
- Independencia frente a frameworks, bases de datos y proveedores externos.
- Facilita evolucion tecnica sin reescribir reglas de negocio.
- Reduce acoplamiento entre logica central e infraestructura.

### Desventajas

- Puede ser excesiva para sistemas muy simples.
- Requiere disciplina para no saltarse los puertos.
- Agrega mas archivos, contratos y capas.
- No resuelve por si sola escalabilidad o despliegue distribuido.

### Casos reales

- Sistemas financieros donde el dominio debe sobrevivir a cambios de proveedores de pago.
- Plataformas de comercio electronico que cambian pasarelas, inventarios o fuentes de datos.
- Sistemas empresariales con reglas complejas y larga vida util.
- Aplicaciones que requieren pruebas automatizadas fuertes sobre reglas de negocio.

## Comparacion directa

| Criterio | Microservicios | Arquitectura hexagonal |
| --- | --- | --- |
| Enfoque principal | Distribucion del sistema en servicios autonomos | Proteccion del dominio mediante puertos y adaptadores |
| Unidad de modularidad | Servicio desplegable | Caso de uso, dominio, puerto y adaptador |
| Despliegue | Independiente por servicio | Puede ser monolito modular o parte de un servicio |
| Escalabilidad | Alta, granular por servicio | Depende del despliegue elegido |
| Complejidad | Red, datos distribuidos, observabilidad | Diseno interno, contratos y disciplina de dependencias |
| Pruebas | Unitarias por servicio, contratos y end-to-end | Unitarias del dominio y adaptadores sustituibles |
| Fallos | Fallos parciales por dependencia remota | Fallos aislables por adaptador, no necesariamente por despliegue |
| Mejor uso | Sistemas grandes con equipos y dominios independientes | Dominios complejos que requieren independencia tecnologica |

## Relacion con ISO 25010

| Atributo ISO 25010 | Microservicios | Hexagonal |
| --- | --- | --- |
| Mantenibilidad | Alta si los limites de servicio son correctos; baja si hay acoplamiento distribuido. | Alta porque separa dominio, aplicacion e infraestructura. |
| Escalabilidad | Muy fuerte por escalado independiente. | Variable; mejora la evolucion, no garantiza escalado por si sola. |
| Seguridad | Permite controles por servicio, pero aumenta superficie de ataque. | Centraliza reglas y reduce dependencia de frameworks, pero requiere controles en adaptadores. |
| Rendimiento | Puede sufrir por llamadas de red y serializacion. | Bueno dentro de una aplicacion; depende de adaptadores externos. |
| Fiabilidad | Requiere circuit breakers, timeouts y retries. | Facilita reemplazo de adaptadores, pero el despliegue define resiliencia real. |
| Testabilidad | Requiere mocks, contratos y entornos integrados. | Muy alta para dominio y casos de uso. |
| Portabilidad | Servicios pueden migrarse por separado. | Alta portabilidad del dominio frente a tecnologia externa. |

## Conclusion tecnica: cuando elegir cada una

La arquitectura de microservicios conviene cuando el sistema tiene dominios de negocio claramente separables, equipos independientes, necesidades reales de escalado diferencial y madurez operativa para observabilidad, automatizacion, seguridad y despliegue continuo. No deberia elegirse solo por moda, porque introduce complejidad distribuida desde el primer dia.

La arquitectura hexagonal conviene cuando el valor principal esta en proteger reglas de negocio, facilitar pruebas, permitir reemplazo de bases de datos o proveedores y mantener el sistema entendible a largo plazo. Puede implementarse dentro de un monolito modular o dentro de cada microservicio.

En una solucion real ambas pueden combinarse: cada microservicio puede estar construido internamente con arquitectura hexagonal. Asi se obtiene independencia de despliegue entre servicios y bajo acoplamiento interno en cada servicio.

## Referencias bibliograficas APA

Bass, L., Clements, P., & Kazman, R. (2021). *Software architecture in practice* (4th ed.). Addison-Wesley.

Fowler, M., & Lewis, J. (2014). Microservices. *martinfowler.com*. https://martinfowler.com/articles/microservices.html

International Organization for Standardization. (2011). *ISO/IEC 25010:2011 Systems and software engineering - Systems and software Quality Requirements and Evaluation (SQuaRE) - System and software quality models*.

Newman, S. (2021). *Building microservices: Designing fine-grained systems* (2nd ed.). O'Reilly Media.

Richardson, C. (2018). *Microservices patterns: With examples in Java*. Manning Publications.

Cockburn, A. (2005). Hexagonal architecture. *Alistair Cockburn*. https://alistair.cockburn.us/hexagonal-architecture/
