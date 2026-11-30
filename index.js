{
  "files": [
    {
      "path": "README.md",
      "content": "# Sistema de Gestión de Citas para Taller Mecánico\n\nEste proyecto implementa un sistema backend para la gestión de citas en un taller mecánico. Permite a los usuarios reservar citas, consultar el estado de sus vehículos y recibir notificaciones sobre el progreso de las reparaciones.\n\n## Características Principales\n\n*   **Reserva de Citas:** Formulario interactivo para seleccionar servicio, fecha y hora disponible.\n*   **Consulta de Estado:** Vista mediante código de seguimiento o login para ver la fase actual del vehículo (Recepción, En Diagnóstico, En Reparación, Listo).\n*   **Notificaciones:** Envío automático de emails transaccionales (confirmación de cita, cambio de estado, aviso de recogida).\n\n## Tecnologías Utilizadas\n\n*   **Lenguaje:** JavaScript/Node.js\n*   **Framework:** Express.js\n\n## Estructura del Proyecto\n\n```\n.\n├── src/      # Código fuente de la aplicación\n├── tests/    # Suite de tests de aceptación\n├── README.md\n└── .gitignore\n```\n\n## Instalación y Ejecución\n\n1.  **Clonar el repositorio:**\n    ```bash\n    git clone <url_del_repositorio>\n    cd <nombre_del_directorio>\n    ```\n\n2.  **Instalar dependencias:**\n    ```bash\n    npm install\n    ```\n\n3.  **Ejecutar la aplicación:**\n    ```bash\n    npm start\n    ```\n\n## Ejecución de Tests\n\nSe utiliza TDD y un mecanismo de 'fallback local' para la ejecución de tests.\n\n```bash\nnpm test\n```\n"
    }
  ],
  "commit_message": "feat: Add README.md with project overview and setup instructions",
  "pr_title": "Implement README.md",
  "pr_description": "Agrega el archivo README.md con la descripción general del proyecto, características, tecnologías, estructura, instrucciones de instalación, ejecución y tests."
}