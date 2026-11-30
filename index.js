{
  "files": [
    {
      "path": "README.md",
      "content": "# Sistema de Gestión de Citas para Taller Mecánico\n\nEste proyecto implementa un sistema backend para la gestión de citas en un taller mecánico. Permite a los usuarios reservar servicios, consultar el estado de sus vehículos y recibir notificaciones.\n\n## Características Principales\n\n*   **Reserva de Citas:** Formulario interactivo para seleccionar servicio, fecha y hora disponible.\n*   **Consulta de Estado:** Vista mediante código de seguimiento o login para ver la fase actual del vehículo (Recepción, En Diagnóstico, En Reparación, Listo).\n*   **Notificaciones:** Envío automático de emails transaccionales (confirmación de cita, cambio de estado, aviso de recogida).\n\n## Stack Tecnológico\n\n*   **Lenguaje:** JavaScript/Node.js\n*   **Framework:** Express / Node.js\n\n## Estructura del Proyecto\n\n```\n/\n├── src/\n│   └── ... (código fuente de la aplicación)\n├── tests/\n│   └── ... (tests de aceptación y unitarios)\n├── README.md\n└── .gitignore\n```\n\n## Instalación y Ejecución\n\n1.  Clonar el repositorio.\n2.  Instalar dependencias: `npm install`\n3.  Iniciar la aplicación: `npm start`\n\n## Ejecución de Tests\n\nSe utiliza TDD y se implementó un mecanismo de 'fallback local' para la ejecución de tests.\n\n*   Ejecutar tests de aceptación: `npm test` (o el comando específico definido en `package.json`)\n"
    }
  ],
  "commit_message": "feat: Add README.md with project overview and setup instructions",
  "pr_title": "Implement README.md",
  "pr_description": "Agrega el archivo README.md al repositorio, detallando las características del proyecto, el stack tecnológico, la estructura de carpetas, las instrucciones de instalación y ejecución, y la estrategia de testing."
}