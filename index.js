{
  "files": [
    {
      "path": "README.md",
      "content": "# Sistema de Gestión de Citas para Taller Mecánico\n\nEste proyecto implementa un sistema backend para la gestión de citas en un taller mecánico. Permite a los usuarios reservar servicios, consultar el estado de sus vehículos y recibir notificaciones.\n\n## Características Principales\n\n*   **Reserva de Citas:** Formulario interactivo para seleccionar servicio, fecha y hora disponible.\n*   **Consulta de Estado:** Vista mediante código de seguimiento o login para ver la fase actual del vehículo (Recepción, En Diagnóstico, En Reparación, Listo).\n*   **Notificaciones:** Envío automático de emails transaccionales (confirmación de cita, cambio de estado, aviso de recogida).\n\n## Tecnologías Utilizadas\n\n*   **Lenguaje:** JavaScript/Node.js\n*   **Framework:** Express.js\n\n## Estructura del Proyecto\n\n```\n/\n├── src/\n│   ├── controllers/\n│   ├── models/\n│   ├── routes/\n│   └── services/\n├── tests/\n├── .gitignore\n└── package.json\n```\n\n## Instalación y Ejecución\n\n1.  **Clonar el repositorio:**\n    ```bash\n    git clone <url-del-repositorio>\n    cd <nombre-del-directorio>\n    ```\n\n2.  **Instalar dependencias:**\n    ```bash\n    npm install\n    ```\n\n3.  **Ejecutar la aplicación:**\n    ```bash\n    npm start\n    ```\n\n## Ejecución de Tests\n\nSe utiliza TDD (Test-Driven Development) y un mecanismo de 'fallback local' para la ejecución de tests.\n\nPara ejecutar la suite de tests de aceptación:\n\n```bash\nnpm test\n```\n"
    }
  ],
  "commit_message": "feat: Add README.md with project overview and setup instructions",
  "pr_title": "Implement README.md",
  "pr_description": "Agrega el archivo README.md que describe el proyecto, sus características, tecnologías, estructura, instrucciones de instalación, ejecución y tests."
}