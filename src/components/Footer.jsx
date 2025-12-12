import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>🛒 MiTienda</h3>
          <p>Tu tienda online de confianza con los mejores productos al mejor precio.</p>
          <div className="social-links">
            <span>📘 Facebook</span>
            <span>📷 Instagram</span>
            <span>🐦 Twitter</span>
          </div>
        </div>
        
        <div className="footer-section">
          <h4>Enlaces rápidos</h4>
          <Link to="/" className="footer-link">Inicio</Link>
          <Link to="/productos" className="footer-link">Productos</Link>
          <Link to="/nosotros" className="footer-link">Nosotros</Link>
          <Link to="/login" className="footer-link">Iniciar Sesión</Link>
          <Link to="/registro" className="footer-link">Registrarse</Link> {/* <-- NUEVO ENLACE */}
        </div>
        
        <div className="footer-section">
          <h4>Categorías</h4>
          <Link to="/productos?category=electronics" className="footer-link">Electrónicos</Link>
          <Link to="/productos?category=men's clothing" className="footer-link">Ropa Hombre</Link>
          <Link to="/productos?category=women's clothing" className="footer-link">Ropa Mujer</Link>
          <Link to="/productos?category=jewelery" className="footer-link">Joyería</Link>
        </div>
        
        <div className="footer-section">
          <h4>📞 Contacto</h4>
          <p>📧 info@mitienda.com</p>
          <p>📞 +1 234 567 890</p>
          <p>🕒 Lunes a Viernes 9:00 - 18:00</p>
          <p>📍 Dirección: Calle Principal 123</p>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2024 MiTienda. Todos los derechos reservados. | 
          <Link to="/privacidad" className="footer-bottom-link"> Política de Privacidad</Link> | 
          <Link to="/terminos" className="footer-bottom-link"> Términos de Servicio</Link>
        </p>
      </div>
    </footer>
  );
};

export default Footer;