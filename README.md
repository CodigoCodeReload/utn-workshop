# Backend API para Taller Mecánico

Este proyecto implementa la API backend para un taller mecánico, cubriendo funcionalidades como reserva de citas, consulta de estado de vehículos y notificaciones.

## Tecnologías

*   Node.js
*   Express.js
*   JavaScript

## Estructura del Proyecto

*   `src/`:
    *   `index.js`: Punto de entrada de la aplicación.
    *   `app.js`: Configuración principal de Express, incluyendo middlewares y rutas.
    *   `routes/`: Directorio para definir las rutas de la API (aún por implementar).
    *   `controllers/`: Lógica de manejo de las solicitudes (aún por implementar).
    *   `services/`: Lógica de negocio (aún por implementar).
    *   `models/`: Definición de modelos de datos (aún por implementar).
    *   `config/`: Archivos de configuración (ej. base de datos, variables de entorno).
*   `tests/`: Directorio para las pruebas (unitarias, integración, aceptación).
*   `.env`: Archivo para variables de entorno (no incluido en el control de versiones).
*   `.gitignore`: Especifica archivos y directorios a ignorar por Git.

## Instalación y Ejecución

1.  Clonar el repositorio.
2.  Instalar dependencias: `npm install`
3.  Configurar variables de entorno en un archivo `.env` (ver `.env.example` si se proporciona).
4.  Ejecutar la aplicación: `npm start`

## Pruebas

Ejecutar las pruebas: `npm test`
