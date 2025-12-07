import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseKey);

/**
 * Obtiene todos los productos con sus detalles
 */
export const fetchProductos = async () => {
  try {
    // Obtener productos
    const { data: productos, error: prodError } = await supabase
      .from('productos')
      .select('*')
    
    if (prodError) throw prodError

    // Obtener detalles de cada producto
    const productosConDetalles = await Promise.all(productos.map(async (prod) => {
      // Obtener ingredientes del producto
      const { data: relaciones } = await supabase
        .from('producto_ingrediente')
        .select('ingrediente_id')
        .eq('producto_id', prod.id)
      
      const ingredientesIds = relaciones?.map(r => r.ingrediente_id) || []
      
      const { data: ingredientes } = await supabase
        .from('ingredientes')
        .select('*')
        .in('id', ingredientesIds)
      
      // Obtener calorías, costo y rentabilidad desde las vistas
      const { data: calorias } = await supabase
        .from('v_calorias_producto')
        .select('*')
        .eq('producto_id', prod.id)
        .single()
      
      const { data: costo } = await supabase
        .from('v_costo_producto')
        .select('*')
        .eq('producto_id', prod.id)
        .single()
      
      const { data: rentabilidad } = await supabase
        .from('v_rentabilidad_producto')
        .select('*')
        .eq('producto_id', prod.id)
        .single()

      return {
        ...prod,
        ingredientes: ingredientes || [],
        calorias: calorias?.total_calorias || 0,
        costo: parseFloat(costo?.costo || 0),
        rentabilidad: parseFloat(rentabilidad?.rentabilidad || 0)
      }
    }))

    return productosConDetalles
  } catch (error) {
    console.error('Error fetching productos:', error)
    throw error
  }
}

/**
 * Obtiene todos los ingredientes
 */
export const fetchIngredientes = async () => {
  const { data, error } = await supabase
    .from('ingredientes')
    .select('*')
  
  if (error) throw error
  return data
}

/**
 * Realiza el login de un usuario
 */
export const login = async (email, password) => {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('correo', email)
    .eq('password', password)
    .single()
  
  if (error || !data) throw new Error('Credenciales incorrectas')
  return data
}

/**
 * Vende un producto (descuenta inventario y registra venta)
 */
export const venderProducto = async (producto) => {
  // Verificar inventario
  for (const ing of producto.ingredientes) {
    if (ing.inventario < 1) {
      throw new Error(`Sin inventario suficiente de ${ing.nombre}`)
    }
  }

  // Descontar inventario
  for (const ing of producto.ingredientes) {
    const { error } = await supabase
      .from('ingredientes')
      .update({ inventario: ing.inventario - 1 })
      .eq('id', ing.id)
    
    if (error) throw error
  }

  // Registrar venta
  const { error: ventaError } = await supabase
    .from('ventas')
    .insert({
      producto_id: producto.id,
      cantidad: 1,
      total: producto.precio_publico
    })
  
  if (ventaError) throw ventaError
}

/**
 * Crea un nuevo ingrediente
 */
export const createIngrediente = async (ingrediente) => {
  const { data, error } = await supabase
    .from('ingredientes')
    .insert(ingrediente)
    .select()
  
  if (error) throw error
  return data
}

/**
 * Actualiza un ingrediente existente
 */
export const updateIngrediente = async (id, ingrediente) => {
  const { data, error } = await supabase
    .from('ingredientes')
    .update(ingrediente)
    .eq('id', id)
    .select()
  
  if (error) throw error
  return data
}

/**
 * Elimina un ingrediente
 */
export const deleteIngrediente = async (id) => {
  const { error } = await supabase
    .from('ingredientes')
    .delete()
    .eq('id', id)
  
  if (error) throw error
}

/**
 * Reabastece el inventario de un ingrediente
 */
export const reabastecer = async (id, cantidad) => {
  const { data: ing } = await supabase
    .from('ingredientes')
    .select('inventario')
    .eq('id', id)
    .single()
  
  if (ing) {
    const { error } = await supabase
      .from('ingredientes')
      .update({ inventario: ing.inventario + cantidad })
      .eq('id', id)
    
    if (error) throw error
  }
}

/**
 * Renueva el inventario de un complemento (pone a 0)
 */
export const renovarInventario = async (id) => {
  const { error } = await supabase
    .from('ingredientes')
    .update({ inventario: 0 })
    .eq('id', id)
  
  if (error) throw error
}

/**
 * Calcula las ventas totales del día
 */
export const calcularVentasHoy = async () => {
  const hoy = new Date().toISOString().split('T')[0]
  const { data, error } = await supabase
    .from('ventas')
    .select('total')
    .gte('fecha', `${hoy}T00:00:00`)
  
  if (error) throw error
  return data.reduce((sum, venta) => sum + parseFloat(venta.total), 0)
}