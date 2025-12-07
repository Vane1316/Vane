import React from 'react';
import { DollarSign, Package, Activity, TrendingUp } from 'lucide-react';
import { getProductoMasRentable } from '../utils/auth';

const Statistics = ({ productos, ingredientes, ventasHoy }) => {
  const productoMasRentable = getProductoMasRentable(productos);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Panel de Control Administrativo</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-gray-600 font-medium">Ventas Hoy</h3>
            <DollarSign className="text-green-500" size={24} />
          </div>
          <p className="text-3xl font-bold text-gray-800">${ventasHoy.toFixed(0)}</p>
          <p className="text-sm text-gray-500 mt-2">Total acumulado del día</p>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-gray-600 font-medium">Total Productos</h3>
            <Package className="text-blue-500" size={24} />
          </div>
          <p className="text-3xl font-bold text-gray-800">{productos.length}</p>
          <p className="text-sm text-gray-500 mt-2">Productos en el menú</p>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-gray-600 font-medium">Total Ingredientes</h3>
            <Activity className="text-purple-500" size={24} />
          </div>
          <p className="text-3xl font-bold text-gray-800">{ingredientes.length}</p>
          <p className="text-sm text-gray-500 mt-2">Ingredientes disponibles</p>
        </div>
      </div>

      {productoMasRentable && (
        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl shadow-lg p-8 text-white">
          <div className="flex items-center space-x-3 mb-4">
            <TrendingUp size={32} />
            <h3 className="text-2xl font-bold">Producto Más Rentable</h3>
          </div>
          <p className="text-3xl font-bold mb-2">{productoMasRentable.nombre}</p>
          <div className="grid grid-cols-3 gap-4 mt-4">
            <div>
              <p className="text-sm opacity-90">Precio Venta</p>
              <p className="text-xl font-bold">${productoMasRentable.precio_publico}</p>
            </div>
            <div>
              <p className="text-sm opacity-90">Costo</p>
              <p className="text-xl font-bold">${productoMasRentable.costo}</p>
            </div>
            <div>
              <p className="text-sm opacity-90">Rentabilidad</p>
              <p className="text-xl font-bold">${productoMasRentable.rentabilidad}</p>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Análisis de Inventario</h3>
        <div className="space-y-3">
          {ingredientes
            .filter(ing => ing.inventario < 15)
            .sort((a, b) => a.inventario - b.inventario)
            .map(ing => (
              <div key={ing.id} className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                <div>
                  <p className="font-semibold text-gray-800">{ing.nombre}</p>
                  <p className="text-sm text-gray-600">Tipo: {ing.tipo}</p>
                </div>
                <div className="text-right">
                  <p className="text-red-600 font-bold">{ing.inventario} unidades</p>
                  <p className="text-xs text-red-500">⚠️ Bajo inventario</p>
                </div>
              </div>
            ))}
          {ingredientes.filter(ing => ing.inventario < 15).length === 0 && (
            <p className="text-center text-gray-500 py-4">✓ Todos los ingredientes tienen inventario suficiente</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Statistics;