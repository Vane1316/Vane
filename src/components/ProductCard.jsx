import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { canAccess } from '../utils/auth';

const ProductCard = ({ producto, currentUser, onVender }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition">
      <div className="bg-gradient-to-r from-pink-400 to-purple-500 h-32 flex items-center justify-center text-white text-6xl">
        {producto.tipo === 'copa' ? '🍨' : '🥤'}
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{producto.nombre}</h3>
        
        <div className="space-y-2 mb-4">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Precio:</span>
            <span className="font-semibold text-green-600">${producto.precio_publico}</span>
          </div>
          
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Calorías:</span>
            <span className="font-semibold">{producto.calorias} kcal</span>
          </div>
          
          {canAccess(currentUser, 'empleado') && (
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Costo:</span>
              <span className="font-semibold">${producto.costo}</span>
            </div>
          )}
          
          {canAccess(currentUser, 'admin') && (
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Rentabilidad:</span>
              <span className="font-semibold text-purple-600">${producto.rentabilidad}</span>
            </div>
          )}
        </div>

        <div className="mb-4">
          <p className="text-xs font-semibold text-gray-500 mb-2">Ingredientes:</p>
          <div className="flex flex-wrap gap-1">
            {producto.ingredientes.map(ing => (
              <span key={ing.id} className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs">
                {ing.nombre}
              </span>
            ))}
          </div>
        </div>

        {producto.tipo === 'copa' && producto.vaso && (
          <p className="text-xs text-gray-500 mb-2">
            Vaso: <span className="font-semibold">{producto.vaso}</span>
          </p>
        )}

        {producto.tipo === 'malteada' && producto.volumen_onzas && (
          <p className="text-xs text-gray-500 mb-2">
            Volumen: <span className="font-semibold">{producto.volumen_onzas} oz</span>
          </p>
        )}

        {canAccess(currentUser, 'cliente') && (
          <button
            onClick={() => onVender(producto.id)}
            className="w-full bg-gradient-to-r from-green-400 to-blue-500 text-white py-3 rounded-lg font-semibold hover:from-green-500 hover:to-blue-600 transition flex items-center justify-center space-x-2"
          >
            <ShoppingCart size={20} />
            <span>Vender</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default ProductCard;