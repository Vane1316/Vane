import React from 'react';
import { canAccess } from '../utils/auth';

const Navigation = ({ currentUser, currentView, setCurrentView }) => {
  return (
    <div className="container mx-auto px-4 py-6">
      <div className="flex space-x-2 bg-white rounded-lg shadow-md p-2">
        <button
          onClick={() => setCurrentView('productos')}
          className={`flex-1 py-3 px-4 rounded-lg font-medium transition ${
            currentView === 'productos'
              ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          🍨 Productos
        </button>
        
        {canAccess(currentUser, 'empleado') && (
          <button
            onClick={() => setCurrentView('ingredientes')}
            className={`flex-1 py-3 px-4 rounded-lg font-medium transition ${
              currentView === 'ingredientes'
                ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            🧊 Ingredientes
          </button>
        )}
        
        {canAccess(currentUser, 'admin') && (
          <button
            onClick={() => setCurrentView('estadisticas')}
            className={`flex-1 py-3 px-4 rounded-lg font-medium transition ${
              currentView === 'estadisticas'
                ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            📊 Estadísticas
          </button>
        )}
      </div>
    </div>
  );
};

export default Navigation;