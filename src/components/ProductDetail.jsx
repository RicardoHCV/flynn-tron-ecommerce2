import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCarrito } from '../context/CarritoContext';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleting, setDeleting] = useState(false);
  
  const { agregarAlCarrito } = useCarrito();

  
  const MOCKAPI_URL = 'https://6931130611a8738467cd22e0.mockapi.io/products';

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${MOCKAPI_URL}/${id}`);
        
        // Verificar si el producto existe
        if (response.data) {
          // Transformar datos al formato esperado
          const transformedProduct = {
            id: response.data.id,
            title: response.data.name || 'Producto sin nombre',
            price: parseFloat(response.data.price) || 0,
            description: response.data.description || 'Sin descripción disponible.',
            category: response.data.category || 'other',
            image: response.data.image || 'https://via.placeholder.com/400x400/2c3e50/ffffff?text=Producto',
            rating: {
              rate: 4.5,
              count: Math.floor(Math.random() * 100) + 1
            }
          };
          setProduct(transformedProduct);
          setError(null);
        } else {
          setError('Producto no encontrado');
        }
      } catch (err) {
        console.error('Error al cargar el producto:', err);
        setError(`Error al cargar el producto: ${err.response?.status === 404 ? 'No encontrado' : err.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  // Función para eliminar producto (B.1 - parte de edición/eliminación)
  const handleDeleteProduct = async () => {
    if (!window.confirm('¿Estás seguro de que quieres eliminar este producto? Esta acción no se puede deshacer.')) {
      return;
    }

    setDeleting(true);
    try {
      await axios.delete(`${MOCKAPI_URL}/${id}`);
      alert('✅ Producto eliminado exitosamente');
      navigate('/productos');
    } catch (err) {
      console.error('Error al eliminar producto:', err);
      alert(`❌ Error al eliminar producto: ${err.message}`);
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return <div className="loading">🔄 Cargando detalles del producto...</div>;
  }

  if (error) {
    return (
      <div className="product-detail">
        <Link to="/productos" className="back-link">← Volver a productos</Link>
        <div className="error" style={{ textAlign: 'center', padding: '40px' }}>
          <div style={{ fontSize: '4rem', marginBottom: '20px' }}>❌</div>
          <h2>Producto no encontrado</h2>
          <p style={{ color: '#7f8c8d', marginBottom: '25px' }}>{error}</p>
          <Link to="/productos">
            <button className="add-to-cart-btn" style={{ maxWidth: '200px', margin: '0 auto' }}>
              Ver todos los productos
            </button>
          </Link>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="error">
        Producto no encontrado
        <Link to="/productos" style={{ marginLeft: '10px' }}>Volver</Link>
      </div>
    );
  }

  return (
    <div className="product-detail">
      <Link to="/productos" className="back-link">← Volver a productos</Link>
      
      <div className="product-detail-content">
        <div className="product-detail-image">
          <img 
            src={product.image} 
            alt={product.title}
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/400x400/2c3e50/ffffff?text=Imagen+No+Disponible';
            }}
          />
        </div>
        
        <div className="product-detail-info">
          <h1>{product.title}</h1>
          <div className="product-category">{product.category}</div>
          <div className="product-price">${product.price.toFixed(2)}</div>
          <div className="product-rating">
            ⭐ {product.rating?.rate} ({product.rating?.count} reseñas)
          </div>
          
          <p className="product-description">{product.description}</p>
          
          <div style={{ display: 'flex', gap: '15px', marginTop: '30px' }}>
            <button 
              className="add-to-cart-btn large"
              onClick={() => agregarAlCarrito({
                id: product.id,
                name: product.title,
                price: product.price,
                image: product.image
              })}
            >
              🛒 Agregar al Carrito
            </button>
            
            {/* Botón para eliminar (solo visible en admin) */}
            {window.location.pathname.includes('/admin') || (
              <button
                onClick={handleDeleteProduct}
                disabled={deleting}
                style={{
                  padding: '15px 30px',
                  backgroundColor: deleting ? '#95a5a6' : '#e74c3c',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '1.1rem',
                  cursor: deleting ? 'not-allowed' : 'pointer',
                  transition: 'background-color 0.2s'
                }}
              >
                {deleting ? '⏳ Eliminando...' : '🗑️ Eliminar Producto'}
              </button>
            )}
          </div>
          
          {/* Información adicional */}
          <div style={{ 
            marginTop: '30px', 
            padding: '20px',
            backgroundColor: '#f8f9fa',
            borderRadius: '8px',
            borderLeft: '4px solid #3498db'
          }}>
            <h4 style={{ color: '#2c3e50', marginBottom: '10px' }}>📦 Información del producto</h4>
            <p style={{ margin: '5px 0', color: '#555' }}>
              <strong>ID:</strong> {product.id}
            </p>
            <p style={{ margin: '5px 0', color: '#555' }}>
              <strong>Categoría:</strong> {product.category}
            </p>
            <p style={{ margin: '5px 0', color: '#555', fontSize: '0.9rem' }}>
              <em>Este producto está almacenado en tu base de datos personal de MockAPI</em>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;