import React, { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';

// Componentes
import Header from './components/Header';
import LoginForm from './components/LoginForm';
import Navigation from './components/Navigation';
import ProductCard from './components/ProductCard';
import IngredientCard from './components/IngredientCard';
import IngredientModal from './components/IngredientModal';
import Statistics from './components/Statistics';

// Servicios
import {
  login,
  fetchProductos,
  fetchIngredientes,
  venderProducto,
  createIngrediente,
  updateIngrediente,
  deleteIngrediente,
  reabastecer,
  renovarInventario,
  calcularVentasHoy
} from './services/supabase';

// Utilidades
import { canAccess } from './utils/auth';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [currentView, setCurrentView] = useState('productos');
  const [productos, setProductos] = useState([]);
  const [ingredientes, setIngredientes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [ventasHoy, setVentasHoy] = useState(0);

  // Modal de ingredientes
  const [showIngredienteModal, setShowIngredienteModal] = useState(false);
  const [editingIngrediente, setEditingIngrediente] = useState(null);
  const [ingredienteForm, setIngredienteForm] = useState({
    nombre: '',
    precio: '',
    calorias: '',
    inventario: '',
    es_vegetariano: true,
    es_sano: true,
    tipo: 'base',
    sabor: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [prods, ings, ventas] = await Promise.all([
        fetchProductos(),
        fetchIngredientes(),
        calcularVentasHoy()
      ]);
      setProductos(prods);
      setIngredientes(ings);
      setVentasHoy(ventas);
    } catch (err) {
      setError('Error al cargar datos: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (email, password) => {
    setError(null);
    try {
      const user = await login(email, password);
      setCurrentUser(user);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView('productos');
  };

  const handleVenderProducto = async (productoId) => {
    try {
      const producto = productos.find(p => p.id === productoId);
      await venderProducto(producto);
      alert('¡Venta realizada con éxito! 🎉');
      loadData();
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

  const handleIngredienteSubmit = async () => {
    try {
      if (editingIngrediente) {
        await updateIngrediente(editingIngrediente.id, ingredienteForm);
      } else {
        await createIngrediente(ingredienteForm);
      }
      
      setShowIngredienteModal(false);
      setEditingIngrediente(null);
      setIngredienteForm({
        nombre: '',
        precio: '',
        calorias: '',
        inventario: '',
        es_vegetariano: true,
        es_sano: true,
        tipo: 'base',
        sabor: ''
      });
      
      const ings = await fetchIngredientes();
      setIngredientes(ings);
    } catch (err) {
      alert('Error al guardar ingrediente: ' + err.message);
    }
  };

  const handleDeleteIngrediente = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar este ingrediente?')) {
      try {
        await deleteIngrediente(id);
        const ings = await fetchIngredientes();
        setIngredientes(ings);
      } catch (err) {
        alert('Error al eliminar ingrediente: ' + err.message);
      }
    }
  };

  const handleReabastecer = async (id, cantidad) => {
    try {
      await reabastecer(id, cantidad);
      const ings = await fetchIngredientes();
      setIngredientes(ings);
    } catch (err) {
      alert('Error al reabastecer: ' + err.message);
    }
  };

  const handleRenovar = async (id) => {
    if (window.confirm('¿Renovar inventario? Esto pondrá el inventario en 0.')) {
      try {
        await renovarInventario(id);
        const ings = await fetchIngredientes();
        setIngredientes(ings);
      } catch (err) {
        alert('Error al renovar: ' + err.message);
      }
    }
  };

  const handleEditIngrediente = (ingrediente) => {
    setEditingIngrediente(ingrediente);
    setIngredienteForm(ingrediente);
    setShowIngredienteModal(true);
  };

  const handleCloseModal = () => {
    setShowIngredienteModal(false);
    setEditingIngrediente(null);
    setIngredienteForm({
      nombre: '',
      precio: '',
      calorias: '',
      inventario: '',
      es_vegetariano: true,
      es_sano: true,
      tipo: 'base',
      sabor: ''
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      <Header currentUser={currentUser} onLogout={handleLogout} />

      {!currentUser && (
        <LoginForm onLogin={handleLogin} error={error} />
      )}

      {currentUser && (
        <>
          <Navigation 
            currentUser={currentUser} 
            currentView={currentView} 
            setCurrentView={setCurrentView} 
          />

          <div className="container mx-auto px-4 pb-8">
            {loading ? (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-purple-500 border-t-transparent"></div>
                <p className="mt-4 text-gray-600">Cargando...</p>
              </div>
            ) : (
              <>
                {/* Vista de Productos */}
                {currentView === 'productos' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {productos.map(producto => (
                      <ProductCard
                        key={producto.id}
                        producto={producto}
                        currentUser={currentUser}
                        onVender={handleVenderProducto}
                      />
                    ))}
                  </div>
                )}

                {/* Vista de Ingredientes */}
                {currentView === 'ingredientes' && canAccess(currentUser, 'empleado') && (
                  <div>
                    <div className="flex justify-between items-center mb-6">
                      <h2 className="text-2xl font-bold text-gray-800">Gestión de Ingredientes</h2>
                      {canAccess(currentUser, 'admin') && (
                        <button
                          onClick={() => {
                            setShowIngredienteModal(true);
                            setEditingIngrediente(null);
                          }}
                          className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-lg hover:from-pink-600 hover:to-purple-700 transition"
                        >
                          <Plus size={20} />
                          <span>Nuevo Ingrediente</span>
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {ingredientes.map(ing => (
                        <IngredientCard
                          key={ing.id}
                          ingrediente={ing}
                          currentUser={currentUser}
                          onEdit={handleEditIngrediente}
                          onDelete={handleDeleteIngrediente}
                          onReabastecer={handleReabastecer}
                          onRenovar={handleRenovar}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Vista de Estadísticas */}
                {currentView === 'estadisticas' && canAccess(currentUser, 'admin') && (
                  <Statistics 
                    productos={productos} 
                    ingredientes={ingredientes} 
                    ventasHoy={ventasHoy} 
                  />
                )}
              </>
            )}
          </div>
        </>
      )}

      {/* Público sin login */}
      {!currentUser && (
        <div className="container mx-auto px-4 pb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Nuestro Menú</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {productos.map(producto => (
              <ProductCard
                key={producto.id}
                producto={producto}
                currentUser={null}
                onVender={() => {}}
              />
            ))}
          </div>
        </div>
      )}

      {/* Modal de Ingredientes */}
      <IngredientModal
        show={showIngredienteModal}
        ingrediente={editingIngrediente}
        form={ingredienteForm}
        setForm={setIngredienteForm}
        onSubmit={handleIngredienteSubmit}
        onClose={handleCloseModal}
      />
    </div>
  );
}

export default App;