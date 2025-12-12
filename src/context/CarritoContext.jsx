import React, { createContext, useState, useContext } from 'react';

// Crear el contexto
const CarritoContext = createContext();

// Hook personalizado para usar el contexto
export const useCarrito = () => {
  const context = useContext(CarritoContext);
  if (!context) {
    throw new Error('useCarrito debe usarse dentro de un CarritoProvider');
  }
  return context;
};

// Provider del contexto
export const CarritoProvider = ({ children }) => {
  const [carrito, setCarrito] = useState([]);

  // Función para agregar producto al carrito
  const agregarAlCarrito = (producto) => {
    setCarrito((carritoActual) => {
      const productoExistente = carritoActual.find(item => item.id === producto.id);
      
      if (productoExistente) {
        return carritoActual.map(item =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        );
      } else {
        return [...carritoActual, { ...producto, cantidad: 1 }];
      }
    });
  };

  // Función para eliminar producto del carrito
  const eliminarDelCarrito = (productoId) => {
    setCarrito(carritoActual => 
      carritoActual.filter(item => item.id !== productoId)
    );
  };

  // Función para vaciar el carrito
  const vaciarCarrito = () => {
    setCarrito([]);
  };

  // Aumentar cantidad de un producto
  const aumentarCantidad = (productoId) => {
    setCarrito(carritoActual =>
      carritoActual.map(item =>
        item.id === productoId
          ? { ...item, cantidad: item.cantidad + 1 }
          : item
      )
    );
  };

  // Disminuir cantidad de un producto
  const disminuirCantidad = (productoId) => {
    setCarrito(carritoActual =>
      carritoActual.map(item =>
        item.id === productoId
          ? { ...item, cantidad: item.cantidad - 1 }
          : item
      ).filter(item => item.cantidad > 0)
    );
  };

  // Calcular total de items en el carrito
  const totalItems = carrito.reduce((total, item) => total + item.cantidad, 0);

  // Calcular precio total del carrito
  const precioTotal = carrito.reduce(
    (total, item) => total + (item.price * item.cantidad), 
    0
  );

  // Valor que proveerá el contexto
  const valorContexto = {
    carrito,
    agregarAlCarrito,
    eliminarDelCarrito,
    vaciarCarrito,
    aumentarCantidad,
    disminuirCantidad,
    totalItems,
    precioTotal
  };

  return (
    <CarritoContext.Provider value={valorContexto}>
      {children}
    </CarritoContext.Provider>
  );
};

export default CarritoContext;