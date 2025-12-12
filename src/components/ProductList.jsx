import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { useCarrito } from '../context/CarritoContext';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchParams, setSearchParams] = useSearchParams();
  
  const { agregarAlCarrito } = useCarrito();

  // MOCKAPI REAL
  const MOCKAPI_URL = 'https://6931130611a8738467cd22e0.mockapi.io/products';

  // Leer parámetros de la URL al cargar
  useEffect(() => {
    const categoryFromURL = searchParams.get('category');
    if (categoryFromURL) {
      setSelectedCategory(categoryFromURL);
    }
  }, [searchParams]);

  // Cargar productos desde mi MockAPI
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        // C.2: Manejar estados de carga y error
        const response = await axios.get(MOCKAPI_URL);
        
        // Transformar datos de MockAPI al formato que espera la app
        const transformedProducts = response.data.map(product => ({
          id: product.id,
          title: product.name || 'Producto sin nombre',
          price: parseFloat(product.price) || 0,
          description: product.description || 'Sin descripción',
          category: product.category || 'other',
          image: product.image || 'https://via.placeholder.com/300x300?text=Sin+Imagen',
          // Mantener compatibilidad con nombres originales
          name: product.name || 'Producto sin nombre'
        }));
        
        setProducts(transformedProducts);
        setError(null);
      } catch (err) {
        // C.1: Mostrar mensajes de error en pantalla
        console.error('Error al cargar productos:', err);
        setError(`Error al cargar productos: ${err.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Filtrar productos cuando cambia searchTerm o selectedCategory
  useEffect(() => {
    let filtered = products;

    // Filtrar por búsqueda
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filtrar por categoría
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product =>
        product.category === selectedCategory
      );
    }

    setFilteredProducts(filtered);
  }, [searchTerm, selectedCategory, products]);

  // Actualizar URL cuando cambia la categoría
  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    if (category === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  // Obtener categorías únicas de los productos
  const categories = ['all', ...new Set(products.map(product => product.category))];

  // Traducir categorías para mostrar
  const getCategoryDisplayName = (category) => {
    const categoryNames = {
      'all': 'Todas las categorías',
      'electronics': 'Electrónicos',
      'men\'s clothing': 'Ropa Hombre',
      'women\'s clothing': 'Ropa Mujer',
      'jewelery': 'Joyería',
      'other': 'Otros'
    };
    return categoryNames[category] || category;
  };

  // Mostrar estado de carga
  if (loading) {
    return (
      <div>
        <h1>Productos Disponibles</h1>
        <div className="loading">🔄 Cargando productos desde tu catálogo...</div>
      </div>
    );
  }

  // Mostrar error
  if (error) {
    return (
      <div>
        <h1>Productos Disponibles</h1>
        <div className="error">❌ {error}</div>
        <div style={{ 
          textAlign: 'center', 
          marginTop: '20px',
          padding: '20px',
          backgroundColor: '#f8f9fa',
          borderRadius: '8px'
        }}>
          <p>¿Quieres volver a usar los productos de ejemplo?</p>
          <button 
            onClick={() => window.location.reload()}
            style={{
              padding: '10px 20px',
              backgroundColor: '#3498db',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer'
            }}
          >
            Recargar página
          </button>
        </div>
      </div>
    );
  }

  // Mostrar productos
  return (
    <div>
      <h1>
        {selectedCategory !== 'all' 
          ? `Productos de ${getCategoryDisplayName(selectedCategory)}` 
          : 'Catálogo de Productos'
        } ({filteredProducts.length})
      </h1>
      
      {/* Filtros y búsqueda */}
      <div className="filters-container">
        <div className="search-box">
          <input
            type="text"
            placeholder="🔍 Buscar productos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        
        <div className="category-filters">
          <label>Filtrar por categoría:</label>
          <select 
            value={selectedCategory} 
            onChange={(e) => handleCategoryChange(e.target.value)}
            className="category-select"
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {getCategoryDisplayName(category)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="products-grid">
        {filteredProducts.length === 0 ? (
          <div className="no-products">
            {products.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px' }}>
                <div style={{ fontSize: '4rem', marginBottom: '20px' }}>📦</div>
                <h3 style={{ color: '#2c3e50', marginBottom: '15px' }}>
                  El catálogo está vacío
                </h3>
                <p style={{ color: '#7f8c8d', marginBottom: '25px' }}>
                  Agrega productos desde el panel de administración
                </p>
                <Link to="/admin">
                  <button className="add-to-cart-btn" style={{ maxWidth: '250px', margin: '0 auto' }}>
                    👑 Ir al Panel de Admin
                  </button>
                </Link>
              </div>
            ) : (
              'No se encontraron productos con los filtros aplicados.'
            )}
          </div>
        ) : (
          filteredProducts.map(product => (
            <div key={product.id} className="product-card">
              <div className="product-image">
                <img 
                  src={product.image} 
                  alt={product.title}
                  className="product-img"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/300x300?text=Imagen+No+Disponible';
                  }}
                />
              </div>
              <Link to={`/producto/${product.id}`} className="product-name">
                {product.title}
              </Link>
              <div className="product-price">${product.price.toFixed(2)}</div>
              <div className="product-category">{getCategoryDisplayName(product.category)}</div>
              <button 
                className="add-to-cart-btn"
                onClick={() => agregarAlCarrito({
                  id: product.id,
                  name: product.title,
                  price: product.price,
                  image: product.image
                })}
              >
                Agregar al Carrito
              </button>
            </div>
          ))
        )}
      </div>

      {/* Información sobre el origen de los datos */}
      {products.length > 0 && (
        <div style={{
          marginTop: '30px',
          padding: '15px',
          backgroundColor: '#f8f9fa',
          borderRadius: '8px',
          textAlign: 'center',
          fontSize: '0.9rem',
          color: '#7f8c8d',
          borderTop: '2px solid #ecf0f1'
        }}>
          <p>
            <strong>📡 Origen de datos:</strong> Productos cargados desde tu MockAPI personal.
            {products.length === 1 ? ' (1 producto)' : ` (${products.length} productos)`}
          </p>
        </div>
      )}
    </div>
  );
};

export default ProductList;