# web-exeal

La web de Exeal (Hugo). **`master` es producción**: cada merge publica `www.exeal.com`. Cómo arrancarla, compilarla y añadir contenido: `README.md`.

## Pull requests

Los agentes usan GitHub como la App `exeal-agent`, nunca con la sesión de `gh` de Pedro (ni con una herramienta que la use, como `pull_request_create` de T3): donde una skill diga `git push` o `gh`, pon delante `exeal-agent`. Instalación: README de `exeal-es/infra`.

1. En una rama: `exeal-agent git push -u origin HEAD` y `exeal-agent gh pr create`. La PR deja un comentario con su preview.
2. Pedro la aprueba en GitHub. Un commit posterior necesita otra aprobación.
3. Quien abrió la PR la vigila (`watch_pull_request` en T3) y, una vez aprobada, ejecuta `exeal-agent merge web-exeal <número>`, que se niega si falta algo.

`master` está protegida: exige esa aprobación y el check `build-and-deploy` en verde, también a los administradores. Nunca apruebes, fusiones ni toques la protección con la cuenta de Pedro, ni pidas un bypass.
