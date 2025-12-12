import React, { createContext, useState, useContext, useEffect } from 'react';

// Crear el contexto
const AuthContext = createContext();

// Hook personalizado para usar el contexto
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe usarse dentro de un AuthProvider');
  }
  return context;
};

// Datos iniciales de usuarios (simulados)
const usuariosIniciales = [
  {
    id: 1,
    username: 'admin',
    password: '1234',
    nombre: 'Administrador',
    email: 'admin@mitienda.com',
    rol: 'admin',
    fechaRegistro: '2024-01-01'
  },
  {
    id: 2,
    username: 'cliente1',
    password: 'cliente123',
    nombre: 'Juan Pérez',
    email: 'juan@email.com',
    rol: 'cliente',
    fechaRegistro: '2024-01-15'
  }
];

// Provider del contexto
export const AuthProvider = ({ children }) => {
  const [usuario, setUsuario] = useState(null);
  const [usuariosRegistrados, setUsuariosRegistrados] = useState([]);
  const [cargando, setCargando] = useState(true);

  // Cargar usuario y usuarios registrados desde localStorage al iniciar
  useEffect(() => {
    const cargarDatos = () => {
      try {
        // Cargar usuario autenticado
        const usuarioGuardado = localStorage.getItem('usuario_autenticado');
        if (usuarioGuardado) {
          setUsuario(JSON.parse(usuarioGuardado));
        }

        // Cargar usuarios registrados
        const usuariosGuardados = localStorage.getItem('usuarios_registrados');
        if (usuariosGuardados) {
          setUsuariosRegistrados(JSON.parse(usuariosGuardados));
        } else {
          // Si no hay usuarios guardados, usar los iniciales
          localStorage.setItem('usuarios_registrados', JSON.stringify(usuariosIniciales));
          setUsuariosRegistrados(usuariosIniciales);
        }
      } catch (error) {
        console.error('Error al cargar datos de autenticación:', error);
        localStorage.removeItem('usuario_autenticado');
      } finally {
        setCargando(false);
      }
    };

    cargarDatos();
  }, []);

  // Verificar credenciales
  const verificarCredenciales = (username, password) => {
    const usuarioEncontrado = usuariosRegistrados.find(
      user => user.username === username && user.password === password
    );
    return usuarioEncontrado;
  };

  // Registrar nuevo usuario
  const registrarUsuario = (usuarioData) => {
    try {
      const nuevoUsuario = {
        ...usuarioData,
        id: Date.now(),
        rol: 'cliente',
        fechaRegistro: new Date().toISOString()
      };

      const nuevosUsuarios = [...usuariosRegistrados, nuevoUsuario];
      setUsuariosRegistrados(nuevosUsuarios);
      localStorage.setItem('usuarios_registrados', JSON.stringify(nuevosUsuarios));
      
      return { exito: true, usuario: nuevoUsuario };
    } catch (error) {
      console.error('Error al registrar usuario:', error);
      return { exito: false, error: 'Error al registrar usuario' };
    }
  };

  // Iniciar sesión
  const iniciarSesion = (username, password) => {
    try {
      const usuarioEncontrado = verificarCredenciales(username, password);
      
      if (usuarioEncontrado) {
        // Eliminar password del objeto antes de guardar
        const { password: _, ...usuarioSinPassword } = usuarioEncontrado;
        localStorage.setItem('usuario_autenticado', JSON.stringify(usuarioSinPassword));
        setUsuario(usuarioSinPassword);
        return { exito: true, usuario: usuarioSinPassword };
      }
      
      return { exito: false, error: 'Usuario o contraseña incorrectos' };
    } catch (error) {
      console.error('Error al iniciar sesión:', error);
      return { exito: false, error: 'Error al iniciar sesión' };
    }
  };

  // Cerrar sesión
  const cerrarSesion = () => {
    try {
      localStorage.removeItem('usuario_autenticado');
      setUsuario(null);
      return true;
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
      return false;
    }
  };

  // Verificar si el usuario está autenticado
  const estaAutenticado = !!usuario;

  // Verificar si es administrador
  const esAdmin = usuario?.rol === 'admin';

  // Valor que proveerá el contexto
  const valorContexto = {
    usuario,
    cargando,
    usuariosRegistrados,
    iniciarSesion,
    registrarUsuario,
    cerrarSesion,
    estaAutenticado,
    esAdmin
  };

  return (
    <AuthContext.Provider value={valorContexto}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;