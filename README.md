# Secure File Platform - Web

Aplicación web para gestionar archivos de forma segura, con acceso según rol y área.

**Stack:** React 19, TypeScript, Vite y Docker.

**Ambiente de pruebas:** https://secure-files-kv.westus3.cloudapp.azure.com

**API:** https://github.com/Kvilleda089/secure-file-platform-api

## Requisitos

- Node.js 22
- La API ejecutándose

## Instalación local

```bash
npm ci
cp .env.example .env
npm run dev
```

En `.env` se indica la URL de la API:

```
SECURE_FILE_PLATFORM_API=http://localhost:3008
```

En local, Vite redirige las peticiones `/api` a esa URL.

## Comandos

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run lint` | Revisión del código |
| `npm run build` | Compilación de producción |

## Pantallas

- Inicio de sesión.
- Archivos: subir, buscar, ver, descargar y eliminar.
- Auditoría: según el rol.
- Configuración: usuarios, áreas y roles (administrador).

## Despliegue

La imagen compila la aplicación y la sirve con Caddy. El contenedor se conecta a la red de la API, que se encarga del HTTPS, así que la API debe estar levantada primero.

```bash
docker compose -f docker-compose.prod.yml up -d --build
```

## CI/CD

- **CI:** en cada Pull Request hacia `quality-assurance` ejecuta lint y compilación.
- **CD:** al integrar en `master` despliega en el ambiente de pruebas.

Flujo de ramas: `feature/*` → `develop` → `quality-assurance` → `master`.