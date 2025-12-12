import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { iniciarSesion } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validación básica
    if (!username.trim() || !password.trim()) {
      setError('Por favor completa todos los campos');
      return;
    }
    
    // Intentar iniciar sesión
    const resultado = iniciarSesion(username, password);
    
    if (resultado.exito) {
      // Redirigir según tipo de usuario
      if (resultado.usuario.rol === 'admin') {
        navigate('/admin');
      } else {
        navigate('/'); // Clientes van al inicio
      }
      setError('');
    } else {
      setError(resultado.error || 'Error al iniciar sesión');
    }
  };

  return (
    <div className="login-container">
      <div className="login-form">
        <h2>🔐 Iniciar Sesión</h2>
        <p>Accede a tu cuenta para ver tu carrito y realizar compras</p>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Usuario:</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Ingresa tu nombre de usuario"
              required
            />
          </div>
          
          <div className="form-group">
            <label>Contraseña:</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Ingresa tu contraseña"
              required
            />
          </div>
          
          {error && <div className="error-message">{error}</div>}
          
          <button type="submit" className="login-submit-btn">
            Ingresar a Mi Cuenta
          </button>
        </form>
        
        <div className="login-hint">
          <p><strong>Credenciales de prueba:</strong></p>
          <p><strong>Administrador:</strong></p>
          <p>Usuario: <code>admin</code> | Contraseña: <code>1234</code></p>
          <p><strong>Cliente existente:</strong></p>
          <p>Usuario: <code>cliente1</code> | Contraseña: <code>cliente123</code></p>
          
          <div style={{ marginTop: '20px', paddingTop: '15px', borderTop: '1px solid #ecf0f1' }}>
            <p>¿No tienes cuenta? <Link to="/registro" style={{ color: '#3498db', fontWeight: 'bold' }}>Regístrate aquí</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;