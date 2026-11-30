function getProtectedData(user) {
  // Simula la obtención de datos protegidos basados en el usuario.
  // En una implementación real, esto podría implicar consultas a bases de datos,
  // validación de permisos, etc.
  return {
    message: `Bienvenido ${user.username}, estos son los datos protegidos del sistema.`, 
    timestamp: new Date().toISOString(),
    userData: {
      id: user.id,
      roles: user.roles || ['user'] // Asume roles básicos si no se proporcionan
    }
  };
}

module.exports = {
  getProtectedData
};
