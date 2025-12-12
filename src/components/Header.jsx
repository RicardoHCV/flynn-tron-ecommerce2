import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCarrito } from '../context/CarritoContext';
import { useAuth } from '../context/AuthContext';

const Header = ({ onToggleCart, isCartOpen }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { totalItems } = useCarrito();
  const { usuario, cerrarSesion, estaAutenticado, esAdmin } = useAuth();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const handleLogout = () => {
    cerrarSesion();
    closeMobileMenu();
  };

  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="logo">🛒 MiTienda</Link>
        
        {/* Menú Hamburguesa para móviles */}
        <button 
          className="mobile-menu-btn"
          onClick={toggleMobileMenu}
          aria-label="Abrir menú"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Navegación principal */}
        <nav className={`nav ${isMobileMenuOpen ? 'nav-open' : ''}`}>
          <Link to="/" className="nav-link" onClick={closeMobileMenu}>Inicio</Link>
          <Link to="/productos" className="nav-link" onClick={closeMobileMenu}>Productos</Link>
          <Link to="/nosotros" className="nav-link" onClick={closeMobileMenu}>Nosotros</Link>
          {/* Solo mostrar Admin si el usuario es administrador */}
          {esAdmin && (
            <Link to="/admin" className="nav-link" onClick={closeMobileMenu}>Admin</Link>
          )}
        </nav>

        {/* Acciones de usuario */}
        <div className="user-actions">
          <button className="cart-icon-btn" onClick={onToggleCart}>
            🛒 <span className="cart-text">Carrito</span> 
            {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
          </button>
          {estaAutenticado ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ 
                color: 'white', 
                fontSize: '0.9rem',
                background: esAdmin ? '#e74c3c' : '#3498db',
                padding: '4px 8px',
                borderRadius: '4px'
              }}>
                {esAdmin ? '👑 Admin' : '👤 Cliente'}
              </span>
              <button className="logout-btn" onClick={handleLogout}>
                👋 Salir
              </button>
            </div>
          ) : (
            <Link to="/login">
              <button className="login-btn">🔐 Iniciar Sesión</button>
            </Link>
          )}
        </div>
      </div>

      {/* Overlay para móviles */}
      {isMobileMenuOpen && (
        <div className="mobile-overlay" onClick={closeMobileMenu}></div>
      )}
    </header>
  );
};

export default Header;