import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Cargar productos destacados
  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        const response = await axios.get('https://fakestoreapi.com/products?limit=5');
        setFeaturedProducts(response.data);
      } catch (error) {
        console.error('Error loading featured products:', error);
      }
    };

    fetchFeaturedProducts();
  }, []);

  // Cambiar slide automáticamente
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % featuredProducts.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [featuredProducts.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % featuredProducts.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + featuredProducts.length) % featuredProducts.length);
  };

  return (
    <div className="home">
      {/* Hero Section con Carrusel */}
      <div className="hero-section">
        <div className="hero-content">
          <h1>Bienvenido a <span className="brand">MiTienda</span></h1>
          <p className="hero-subtitle">Descubre productos exclusivos con envío rápido y garantía de calidad</p>
          
          {/* Carrusel */}
          <div className="carousel">
            <div className="carousel-container">
              {featuredProducts.map((product, index) => (
                <div 
                  key={product.id} 
                  className={`carousel-slide ${index === currentSlide ? 'active' : ''}`}
                >
                  <div className="carousel-product">
                    <img src={product.image} alt={product.title} className="carousel-image" />
                    <div className="carousel-info">
                      <h3>{product.title.split(' ').slice(0, 4).join(' ')}...</h3>
                      <p className="carousel-price">${product.price}</p>
                      <Link to={`/producto/${product.id}`}>
                        <button className="carousel-btn">Ver Producto</button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Controles del carrusel */}
            <button className="carousel-control prev" onClick={prevSlide}>‹</button>
            <button className="carousel-control next" onClick={nextSlide}>›</button>
            
            {/* Indicadores */}
            <div className="carousel-indicators">
              {featuredProducts.map((_, index) => (
                <button
                  key={index}
                  className={`indicator ${index === currentSlide ? 'active' : ''}`}
                  onClick={() => setCurrentSlide(index)}
                />
              ))}
            </div>
          </div>

          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">500+</span>
              <span className="stat-label">Productos</span>
            </div>
            <div className="stat">
              <span className="stat-number">10K+</span>
              <span className="stat-label">Clientes</span>
            </div>
            <div className="stat">
              <span className="stat-number">99%</span>
              <span className="stat-label">Satisfacción</span>
            </div>
          </div>
          
          <Link to="/productos">
            <button className="cta-button">🎁 Ver Todos los Productos</button>
          </Link>
        </div>
      </div>

      {/* Featured Categories */}
      <section className="featured-categories">
        <h2>✨ Categorías Destacadas</h2>
        <div className="categories-grid">
          <Link to="/productos?category=electronics" className="category-card">
            <div className="category-icon">📱</div>
            <h3>Electrónica</h3>
            <p>Los últimos gadgets y tecnología</p>
          </Link>
          <Link to="/productos?category=men's clothing" className="category-card">
            <div className="category-icon">👕</div>
            <h3>Ropa Hombre</h3>
            <p>Moda masculina para toda ocasión</p>
          </Link>
          <Link to="/productos?category=women's clothing" className="category-card">
            <div className="category-icon">👚</div>
            <h3>Ropa Mujer</h3>
            <p>Moda femenina elegante</p>
          </Link>
          <Link to="/productos?category=jewelery" className="category-card">
            <div className="category-icon">💎</div>
            <h3>Joyería</h3>
            <p>Accesorios elegantes y brillantes</p>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <div className="features">
        <div className="feature-card">
          <div className="feature-icon">🚚</div>
          <h3>Envío Gratis</h3>
          <p>En compras mayores a $50.000</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">💳</div>
          <h3>Pagá Seguro</h3>
          <p>Múltiples métodos de pago</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🔄</div>
          <h3>Devoluciones</h3>
          <p>30 días para cambiar tu producto</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🛡️</div>
          <h3>Garantía</h3>
          <p>Todos nuestros productos tienen garantía</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
