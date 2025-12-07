/**
 * Verifica si un usuario tiene acceso a una funcionalidad según su rol
 * @param {object} currentUser - Usuario actual (puede ser null)
 * @param {string} requiredRole - Rol requerido ('admin', 'empleado', 'cliente', 'public')
 * @returns {boolean} - true si tiene acceso, false si no
 */
export const canAccess = (currentUser, requiredRole) => {
  if (!currentUser) return requiredRole === 'public';
  
  const roles = {
    admin: 3,
    empleado: 2,
    cliente: 1
  };
  
  const userLevel = roles[currentUser.rol] || 0;
  const requiredLevel = roles[requiredRole] || 0;
  
  return userLevel >= requiredLevel;
};

/**
 * Obtiene el producto más rentable de una lista
 * @param {Array} productos - Array de productos
 * @returns {object|null} - Producto más rentable o null
 */
export const getProductoMasRentable = (productos) => {
  if (!productos || productos.length === 0) return null;
  return productos.reduce((max, p) => 
    p.rentabilidad > max.rentabilidad ? p : max, 
    productos[0]
  );
};