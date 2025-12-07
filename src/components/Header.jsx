import React from 'react';
import { LogOut, User } from 'lucide-react';

const Header = ({ currentUser, onLogout }) => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
              🍦
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                FrostyDelight
              </h1>
              <p className="text-xs text-gray-500">Sabor que enamora</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {currentUser ? (
              <>
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-700">{currentUser.nombre}</p>
                  <p className="text-xs text-gray-500 capitalize">{currentUser.rol}</p>
                </div>
                <button
                  onClick={onLogout}
                  className="flex items-center space-x-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                >
                  <LogOut size={16} />
                  <span>Salir</span>
                </button>
              </>
            ) : (
              <div className="flex items-center space-x-2 text-gray-600">
                <User size={16} />
                <span className="text-sm">Modo público</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;