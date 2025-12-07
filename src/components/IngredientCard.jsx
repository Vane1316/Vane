import React from 'react';
import { Edit2, Trash2 } from 'lucide-react';
import { canAccess } from '../utils/auth';

const IngredientCard = ({ ingrediente, currentUser, onEdit, onDelete, onReabastecer, onRenovar }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-lg font-bold text-gray-800">{ingrediente.nombre}</h3>
        {canAccess(currentUser, 'admin') && (
          <div className="flex space-x-2">
            <button
              onClick={() => onEdit(ingrediente)}
              className="text-blue-500 hover:text-blue-700 transition"
            >
              <Edit2 size={16} />
            </button>
            <button
              onClick={() => onDelete(ingrediente.id)}
              className="text-red-500 hover:text-red-700 transition"
            >
              <Trash2 size={16} />
            </button>
          </div>
        )}
      </div>

      <div className="space-y-2 text-sm mb-4">
        <div className="flex justify-between">
          <span className="text-gray-600">Precio:</span>
          <span className="font-semibold">${ingrediente.precio}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Calorías:</span>
          <span className="font-semibold">{ingrediente.calorias} kcal</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Inventario:</span>
          <span className={`font-semibold ${ingrediente.inventario < 10 ? 'text-red-600' : 'text-green-600'}`}>
            {ingrediente.inventario} unidades
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Tipo:</span>
          <span className="font-semibold capitalize">{ingrediente.tipo}</span>
        </div>
        {ingrediente.sabor && (
          <div className="flex justify-between">
            <span className="text-gray-600">Sabor:</span>
            <span className="font-semibold capitalize">{ingrediente.sabor}</span>
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {ingrediente.es_vegetariano && (
          <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">
            🌱 Vegetariano
          </span>
        )}
        {ingrediente.es_sano && (
          <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
            ✓ Saludable
          </span>
        )}
      </div>

      <div className="flex space-x-2">
        <button
          onClick={() => onReabastecer(ingrediente.id, 10)}
          className="flex-1 bg-blue-500 text-white py-2 rounded-lg text-sm hover:bg-blue-600 transition"
        >
          +10
        </button>
        <button
          onClick={() => onReabastecer(ingrediente.id, 50)}
          className="flex-1 bg-blue-600 text-white py-2 rounded-lg text-sm hover:bg-blue-700 transition"
        >
          +50
        </button>
        {ingrediente.tipo === 'complemento' && (
          <button
            onClick={() => onRenovar(ingrediente.id)}
            className="flex-1 bg-orange-500 text-white py-2 rounded-lg text-sm hover:bg-orange-600 transition"
          >
            Renovar (0)
          </button>
        )}
      </div>
    </div>
  );
};

export default IngredientCard;