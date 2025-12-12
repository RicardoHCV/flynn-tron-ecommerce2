import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import Footer from './components/Footer';
import Home from './components/Home';
import About from './components/About';
import ProductDetail from './components/ProductDetail';
import Login from './components/Login';
import Register from './components/Register'; // <-- NUEVA IMPORTACIÓN
import Admin from './components/Admin';
import { CarritoProvider } from './context/CarritoContext';
import { AuthProvider, useAuth } from './context/AuthContext';

// Componente para rutas protegidas (actualizado para usar contexto)
const ProtectedRoute = ({ children }) => {
  const { estaAutenticado, cargando } = useAuth();
  
  if (cargando) {
    return <div className="loading">🔄 Cargando...</div>;
  }
  
  return estaAutenticado ? children : <Navigate to="/login" />;
};

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  const toggleCart = () => {
    setIsCartOpen(!isCartOpen);
  };

  return (
    <AuthProvider>
      <CarritoProvider>
        <Router>
          <div className="App">
            <Header 
              onToggleCart={toggleCart}
              isCartOpen={isCartOpen}
            />
            
            <main className="main-content">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/productos" element={<ProductList />} />
                <Route path="/producto/:id" element={<ProductDetail />} />
                <Route path="/nosotros" element={<About />} />
                <Route path="/login" element={<Login />} />
                <Route path="/registro" element={<Register />} /> {/* <-- NUEVA RUTA */}
                <Route 
                  path="/admin" 
                  element={
                    <ProtectedRoute>
                      <Admin />
                    </ProtectedRoute>
                  } 
                />
              </Routes>
            </main>
            
            {/* Carrito desplegable */}
            <div className={`cart-sidebar ${isCartOpen ? 'open' : ''}`}>
              <Cart 
                onCloseCart={() => setIsCartOpen(false)}
              />
            </div>
            
            {/* Overlay para cerrar el carrito */}
            {isCartOpen && <div className="overlay" onClick={() => setIsCartOpen(false)}></div>}
            
            <Footer />
          </div>
        </Router>
      </CarritoProvider>
    </AuthProvider>
  );
}

export default App;