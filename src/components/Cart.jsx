import React from 'react';
import { useCarrito } from '../context/CarritoContext';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const Cart = ({ onCloseCart }) => {
  const { 
    carrito, 
    eliminarDelCarrito, 
    vaciarCarrito,
    aumentarCantidad, 
    disminuirCantidad,
    precioTotal 
  } = useCarrito();
  
  const { estaAutenticado } = useAuth();

  return (
    <div className="cart">
      <div className="cart-header">
        <h2>🛒 Tu Carrito ({carrito.reduce((sum, item) => sum + item.cantidad, 0)})</h2>
        <button className="close-cart-btn" onClick={onCloseCart}>×</button>
      </div>
      
      {/* Si no está autenticado, mostrar mensaje */}
      {!estaAutenticado ? (
        <div className="empty-cart" style={{ textAlign: 'center', padding: '40px 20px' }}>
          <div style={{ fontSize: '4rem', marginBottom: '20px' }}>🔒</div>
          <h3 style={{ color: '#2c3e50', marginBottom: '15px' }}>
            Inicia sesión para ver tu carrito
          </h3>
          <p style={{ color: '#7f8c8d', marginBottom: '25px' }}>
            Guarda tus productos favoritos y completa tu compra de forma segura
          </p>
          <Link to="/login" onClick={onCloseCart}>
            <button 
              className="add-to-cart-btn"
              style={{ 
                backgroundColor: '#3498db',
                maxWidth: '200px',
                margin: '0 auto'
              }}
            >
              🔐 Iniciar Sesión
            </button>
          </Link>
          <p style={{ marginTop: '20px', color: '#95a5a6', fontSize: '0.9rem' }}>
            ¿No tienes cuenta? Puedes iniciar sesión con:<br />
            Usuario: <strong>admin</strong> / Contraseña: <strong>1234</strong>
          </p>
        </div>
      ) : carrito.length === 0 ? (
        <div className="empty-cart">El carrito está vacío</div>
      ) : (
        <>
          <div className="cart-items">
            {carrito.map((product) => (
              <div key={product.id} className="cart-item">
                <div className="cart-item-info">
                  <div className="product-name">{product.name}</div>
                  <div className="quantity-controls">
                    <button 
                      className="quantity-btn"
                      onClick={() => disminuirCantidad(product.id)}
                    >
                      -
                    </button>
                    <span className="quantity-display">{product.cantidad}</span>
                    <button 
                      className="quantity-btn"
                      onClick={() => aumentarCantidad(product.id)}
                    >
                      +
                    </button>
                  </div>
                  <div className="product-subtotal">${(product.price * product.cantidad).toFixed(2)}</div>
                </div>
                <button 
                  className="remove-btn"
                  onClick={() => eliminarDelCarrito(product.id)}
                  title="Eliminar producto"
                >
                  ❌
                </button>
              </div>
            ))}
          </div>
          
          <div className="cart-total">
            Total: ${precioTotal.toFixed(2)}
          </div>
          
          {/* Botones mejorados */}
          <div className="cart-buttons" style={{ 
            padding: '20px', 
            display: 'flex', 
            flexDirection: 'column', 
            gap: '10px' 
          }}>
            <button 
              className="add-to-cart-btn"
              onClick={vaciarCarrito}
              style={{ 
                backgroundColor: '#e74c3c',
                width: '100%',
                margin: '0'
              }}
            >
              🗑️ Vaciar Carrito
            </button>
            <button 
              className="add-to-cart-btn"
              onClick={onCloseCart}
              style={{ 
                backgroundColor: '#2ecc71',
                width: '100%',
                margin: '0'
              }}
            >
              🛒 Continuar Comprando
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;