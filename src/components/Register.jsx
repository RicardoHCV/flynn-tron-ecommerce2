import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    confirmPassword: '',
    nombre: '',
    email: ''
  });
  
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { registrarUsuario, usuariosRegistrados } = useAuth();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Limpiar errores al escribir
    if (error) setError('');
    if (success) setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    // Validaciones
    if (!formData.username.trim() || !formData.password.trim() || 
        !formData.confirmPassword.trim() || !formData.nombre.trim() || 
        !formData.email.trim()) {
      setError('Todos los campos son obligatorios');
      setLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres');
      setLoading(false);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Las contraseñas no coinciden');
      setLoading(false);
      return;
    }

    if (!formData.email.includes('@')) {
      setError('Ingresa un email válido');
      setLoading(false);
      return;
    }

    // Verificar si el usuario ya existe
    const usuarioExistente = usuariosRegistrados.find(
      user => user.username === formData.username
    );
    
    if (usuarioExistente) {
      setError('El nombre de usuario ya está en uso');
      setLoading(false);
      return;
    }

    // Verificar si el email ya existe
    const emailExistente = usuariosRegistrados.find(
      user => user.email === formData.email
    );
    
    if (emailExistente) {
      setError('El email ya está registrado');
      setLoading(false);
      return;
    }

    // Registrar usuario
    const resultado = registrarUsuario({
      username: formData.username,
      password: formData.password,
      nombre: formData.nombre,
      email: formData.email
    });

    setLoading(false);

    if (resultado.exito) {
      setSuccess('¡Registro exitoso! Ahora puedes iniciar sesión');
      setFormData({
        username: '',
        password: '',
        confirmPassword: '',
        nombre: '',
        email: ''
      });
      
      // Redirigir al login después de 2 segundos
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } else {
      setError(resultado.error || 'Error al registrar usuario');
    }
  };

  return (
    <div className="login-container">
      <div className="login-form" style={{ maxWidth: '450px' }}>
        <h2>📝 Crear Cuenta</h2>
        <p>Regístrate para guardar tu carrito y realizar compras</p>
        
        {success && (
          <div style={{ 
            backgroundColor: '#d4edda', 
            color: '#155724', 
            padding: '12px',
            borderRadius: '6px',
            marginBottom: '15px',
            border: '1px solid #c3e6cb'
          }}>
            ✅ {success}
          </div>
        )}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nombre completo:</label>
            <input
              type="text"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              placeholder="Ej: Juan Pérez"
              required
            />
          </div>
          
          <div className="form-group">
            <label>Email:</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Ej: juan@email.com"
              required
            />
          </div>
          
          <div className="form-group">
            <label>Nombre de usuario:</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Elige un nombre de usuario"
              required
            />
          </div>
          
          <div className="form-group">
            <label>Contraseña:</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Mínimo 6 caracteres"
              required
            />
            <small style={{ color: '#7f8c8d', fontSize: '0.8rem' }}>
              La contraseña debe tener al menos 6 caracteres
            </small>
          </div>
          
          <div className="form-group">
            <label>Confirmar contraseña:</label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Repite tu contraseña"
              required
            />
          </div>
          
          {error && <div className="error-message">{error}</div>}
          
          <button 
            type="submit" 
            className="login-submit-btn"
            disabled={loading}
            style={{ backgroundColor: loading ? '#95a5a6' : '#3498db' }}
          >
            {loading ? 'Registrando...' : 'Crear Cuenta'}
          </button>
        </form>
        
        <div style={{ 
          marginTop: '20px', 
          paddingTop: '15px', 
          borderTop: '1px solid #ecf0f1',
          textAlign: 'center'
        }}>
          <p>¿Ya tienes cuenta? <Link to="/login" style={{ color: '#3498db', fontWeight: 'bold' }}>Inicia sesión aquí</Link></p>
        </div>

        <div className="login-hint" style={{ marginTop: '20px' }}>
          <p><strong>Usuarios pre-registrados:</strong></p>
          <p>Admin: <code>admin</code> / <code>1234</code></p>
          <p>Cliente: <code>cliente1</code> / <code>cliente123</code></p>
        </div>
      </div>
    </div>
  );
};

export default Register;