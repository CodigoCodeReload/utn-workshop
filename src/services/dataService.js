// Simulación de un servicio que maneja la lógica de negocio y acceso a datos.
// En un escenario real, esto interactuaría con una base de datos o un ORM.

/**
 * @description Simula la obtención de datos protegidos para un usuario específico.
 * @param {string} userId - El identificador del usuario.
 * @returns {object} - Los datos protegidos del usuario.
 * @throws {Error} - Si ocurre un error al obtener los datos.
 */
function getProtectedData(userId) {
  console.log(`Fetching protected data for user: ${userId}`);
  // Simulación de datos protegidos. En un caso real, se consultarían la DB.
  if (!userId) {
    throw new Error('User ID is required.');
  }
  // Simulación de datos basados en el userId
  const mockData = {
    'user123': { id: 'user123', name: 'Alice', role: 'admin', appointments: ['appt-001', 'appt-002'] },
    'user456': { id: 'user456', name: 'Bob', role: 'user', appointments: ['appt-003'] }
  };

  const userData = mockData[userId];

  if (!userData) {
    // Podría ser un error 404 o un error específico del servicio
    throw new Error(`Data not found for user: ${userId}`);
  }

  return userData;
}

module.exports = {
  getProtectedData
};