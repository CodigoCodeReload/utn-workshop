# Backend Baseline

Proyecto base para la API backend utilizando Node.js y Express.

## Estructura del Proyecto

- `src/`:
  - `app.js`: Configuración principal de la aplicación Express.
  - `server.js`: Punto de entrada para iniciar el servidor.
  - `routes/`: Contendrá las definiciones de las rutas de la API (a implementar).
  - `controllers/`: Lógica de manejo de solicitudes para cada ruta.
  - `services/`: Lógica de negocio principal.
  - `middlewares/`: Middlewares personalizados (ej. autenticación, validación).
- `tests/`:
  - `integration/`: Pruebas de integración para la aplicación.

## Instalación

1. Clonar el repositorio.
2. Ejecutar `npm install`.

## Ejecución

- **Desarrollo:** `npm run dev` (inicia el servidor con nodemon para reinicios automáticos).
- **Producción:** `npm start`.

## Pruebas

- Ejecutar `npm test` para correr las pruebas de integración.
