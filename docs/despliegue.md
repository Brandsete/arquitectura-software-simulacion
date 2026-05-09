# Diagrama de despliegue

```mermaid
flowchart TB
  Dev[Equipo local / GitHub Codespace]
  Browser[Navegador]
  Node[Node.js Express :3000]
  Static[Archivos frontend]
  API[API JSON]
  CI[GitHub Actions]
  Pages[GitHub Pages opcional]

  Dev --> Node
  Browser --> Node
  Node --> Static
  Node --> API
  Dev --> CI
  CI --> Pages
```

## Explicacion

Localmente Express sirve frontend y API en el puerto 3000. En CI se instalan dependencias, se ejecutan pruebas y se deja preparada la publicacion opcional del frontend en GitHub Pages.
