# nextjs-app-test-3

NextJS APP TEST 3

| | |
|---|---|
| **Propietario** | `user:default/jfstar` |
| **Ciclo de vida** | `experimental` |
| **Repositorio** | [unir-idp-tfm/svc-nextjs-app-test-3](https://github.com/unir-idp-tfm/svc-nextjs-app-test-3) |
| **Imagen** | `ghcr.io/unir-idp-tfm/svc-nextjs-app-test-3` |
| **URL** | <http://nextjs-app-test-3.idp.local> |

Aplicación web en **Next.js** (App Router y TypeScript) generada desde el
*golden path* del portal. Incluye desde el primer commit:

- Código de partida con un endpoint de salud en `/api/health`.
- `Dockerfile` multietapa con salida *standalone* y usuario sin privilegios.
- Integración continua en GitHub Actions: lint, tipos, build, imagen en GHCR
  y actualización del repositorio GitOps.
- Manifiestos de Kubernetes y *Application* de Argo CD en
  [`idp-gitops`](https://github.com/unir-idp-tfm/idp-gitops/tree/main/apps/nextjs-app-test-3).
- Registro en el catálogo y esta documentación en TechDocs.
