import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ProductForm from './ProductForm';
import axios from 'axios';

const Admin = () => {
  const navigate = useNavigate();
  const { usuario, cerrarSesion, estaAutenticado } = useAuth();
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [message, setMessage] = useState({ text: '', type: '' });
  const [editingProduct, setEditingProduct] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // MI MOCKAPI
  const MOCKAPI_URL = 'https://6931130611a8738467cd22e0.mockapi.io/products';

  // Cargar productos al iniciar
  useEffect(() => {
    if (estaAutenticado) {
      fetchProducts();
    }
  }, [estaAutenticado]);

  // Si no está autenticado, redirigir
  useEffect(() => {
    if (!estaAutenticado) {
      navigate('/login');
    }
  }, [estaAutenticado, navigate]);

  // Función para cargar productos
  const fetchProducts = async () => {
    try {
      setLoadingProducts(true);
      const response = await axios.get(MOCKAPI_URL);
      setProducts(response.data);
    } catch (error) {
      console.error('Error al cargar productos:', error);
      setMessage({
        text: `❌ Error al cargar productos: ${error.message}`,
        type: 'error'
      });
    } finally {
      setLoadingProducts(false);
    }
  };

  const handleLogout = () => {
    cerrarSesion();
    navigate('/');
  };

  // Función para enviar producto a MockAPI (A.3)
  const handleSubmitProduct = async (productData) => {
    setLoading(true);
    setMessage({ text: '', type: '' });

    try {
      const response = await axios.post(MOCKAPI_URL, productData);
      
      setMessage({
        text: `✅ Producto "${response.data.name}" agregado exitosamente`,
        type: 'success'
      });

      // Recargar lista de productos
      fetchProducts();

      setTimeout(() => {
        setMessage({ text: '', type: '' });
      }, 5000);

    } catch (error) {
      console.error('Error al agregar producto:', error);
      
      setMessage({
        text: `❌ Error al agregar producto: ${error.message}`,
        type: 'error'
      });
    } finally {
      setLoading(false);
    }
  };

  // Función para editar producto (B.1)
  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setShowEditModal(true);
  };

  // Función para guardar cambios de edición
  const handleUpdateProduct = async (productData) => {
    setLoading(true);
    setMessage({ text: '', type: '' });

    try {
      const response = await axios.put(
        `${MOCKAPI_URL}/${editingProduct.id}`,
        productData
      );
      
      setMessage({
        text: `✅ Producto "${response.data.name}" actualizado exitosamente`,
        type: 'success'
      });

      // Recargar lista de productos
      fetchProducts();
      setShowEditModal(false);
      setEditingProduct(null);

      setTimeout(() => {
        setMessage({ text: '', type: '' });
      }, 5000);

    } catch (error) {
      console.error('Error al actualizar producto:', error);
      
      setMessage({
        text: `❌ Error al actualizar producto: ${error.message}`,
        type: 'error'
      });
    } finally {
      setLoading(false);
    }
  };

  // Función para abrir modal de eliminación (B.3)
  const handleOpenDeleteModal = (product) => {
    setProductToDelete(product);
    setShowDeleteModal(true);
  };

  // Función para eliminar producto (B.3)
  const handleDeleteProduct = async () => {
    if (!productToDelete) return;
    
    setDeleting(true);
    try {
      await axios.delete(`${MOCKAPI_URL}/${productToDelete.id}`);
      
      setMessage({
        text: `✅ Producto "${productToDelete.name}" eliminado exitosamente`,
        type: 'success'
      });

      // Recargar lista de productos
      fetchProducts();
      setShowDeleteModal(false);
      setProductToDelete(null);

      setTimeout(() => {
        setMessage({ text: '', type: '' });
      }, 5000);

    } catch (error) {
      console.error('Error al eliminar producto:', error);
      
      setMessage({
        text: `❌ Error al eliminar producto: ${error.message}`,
        type: 'error'
      });
      setShowDeleteModal(false);
    } finally {
      setDeleting(false);
    }
  };

  if (!estaAutenticado) {
    return null;
  }

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>🛠️ Panel Administrativo</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <span style={{ color: '#3498db' }}>👤 {usuario?.nombre}</span>
          <button onClick={handleLogout} className="logout-btn">
            Cerrar Sesión
          </button>
        </div>
      </div>
      
      {/* Mensajes de éxito/error (B.2) */}
      {message.text && (
        <div style={{
          padding: '15px',
          marginBottom: '20px',
          borderRadius: '8px',
          backgroundColor: message.type === 'success' ? '#d4edda' : '#f8d7da',
          color: message.type === 'success' ? '#155724' : '#721c24',
          border: `1px solid ${message.type === 'success' ? '#c3e6cb' : '#f5c6cb'}`,
          textAlign: 'center',
          fontWeight: 'bold'
        }}>
          {message.text}
        </div>
      )}
      
      <div className="admin-stats">
        <div className="stat-card">
          <h3>📦 Total Productos</h3>
          <p>{loadingProducts ? 'Cargando...' : `${products.length} productos`}</p>
        </div>
        <div className="stat-card">
          <h3>👥 Usuarios Registrados</h3>
          <p>150 usuarios</p>
        </div>
        <div className="stat-card">
          <h3>💰 Ventas del Mes</h3>
          <p>$15,230</p>
        </div>
      </div>
      
      {/* Sección para agregar productos */}
      <div className="admin-actions" style={{ marginBottom: '40px' }}>
        <h2>➕ Agregar Nuevo Producto</h2>
        <ProductForm 
          onSubmit={handleSubmitProduct}
          loading={loading}
        />
      </div>
      
      {/* Lista de productos existentes para editar/eliminar */}
      <div className="admin-actions" style={{ marginBottom: '40px' }}>
        <h2>📝 Gestionar Productos Existentes ({products.length})</h2>
        
        {loadingProducts ? (
          <div className="loading" style={{ textAlign: 'center', padding: '40px' }}>
            🔄 Cargando productos...
          </div>
        ) : products.length === 0 ? (
          <div style={{ 
            textAlign: 'center', 
            padding: '40px',
            backgroundColor: '#f8f9fa',
            borderRadius: '8px',
            border: '2px dashed #ecf0f1'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '20px' }}>📦</div>
            <h3 style={{ color: '#2c3e50', marginBottom: '10px' }}>
              No hay productos en el catálogo
            </h3>
            <p style={{ color: '#7f8c8d' }}>
              Agrega tu primer producto usando el formulario de arriba
            </p>
          </div>
        ) : (
          <div style={{ 
            backgroundColor: 'white',
            borderRadius: '8px',
            overflow: 'hidden',
            boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)'
          }}>
            <table style={{ 
              width: '100%',
              borderCollapse: 'collapse'
            }}>
              <thead>
                <tr style={{ 
                  backgroundColor: '#2c3e50',
                  color: 'white'
                }}>
                  <th style={{ padding: '15px', textAlign: 'left' }}>Producto</th>
                  <th style={{ padding: '15px', textAlign: 'left' }}>Precio</th>
                  <th style={{ padding: '15px', textAlign: 'left' }}>Categoría</th>
                  <th style={{ padding: '15px', textAlign: 'left' }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product, index) => (
                  <tr 
                    key={product.id}
                    style={{ 
                      backgroundColor: index % 2 === 0 ? 'white' : '#f8f9fa',
                      borderBottom: '1px solid #ecf0f1'
                    }}
                  >
                    <td style={{ padding: '15px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <img 
                          src={product.image || 'https://via.placeholder.com/50x50?text=IMG'} 
                          alt={product.name}
                          style={{ 
                            width: '50px', 
                            height: '50px',
                            objectFit: 'contain',
                            borderRadius: '4px',
                            backgroundColor: '#f8f9fa'
                          }}
                        />
                        <div>
                          <strong>{product.name}</strong>
                          <div style={{ fontSize: '0.8rem', color: '#7f8c8d', marginTop: '2px' }}>
                            ID: {product.id}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '15px' }}>
                      <strong style={{ color: '#e74c3c' }}>${parseFloat(product.price).toFixed(2)}</strong>
                    </td>
                    <td style={{ padding: '15px' }}>
                      <span style={{
                        backgroundColor: '#e8f4fd',
                        color: '#3498db',
                        padding: '4px 8px',
                        borderRadius: '4px',
                        fontSize: '0.8rem',
                        textTransform: 'capitalize'
                      }}>
                        {product.category || 'Sin categoría'}
                      </span>
                    </td>
                    <td style={{ padding: '15px' }}>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                          onClick={() => handleEditProduct(product)}
                          style={{
                            padding: '8px 12px',
                            backgroundColor: '#3498db',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            fontSize: '0.9rem',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '5px'
                          }}
                        >
                          ✏️ Editar
                        </button>
                        <button
                          onClick={() => handleOpenDeleteModal(product)}
                          style={{
                            padding: '8px 12px',
                            backgroundColor: '#e74c3c',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            fontSize: '0.9rem',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '5px'
                          }}
                        >
                          🗑️ Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal para editar producto */}
      {showEditModal && editingProduct && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '30px',
            width: '90%',
            maxWidth: '600px',
            maxHeight: '90vh',
            overflowY: 'auto',
            position: 'relative'
          }}>
            <button
              onClick={() => {
                setShowEditModal(false);
                setEditingProduct(null);
              }}
              style={{
                position: 'absolute',
                top: '15px',
                right: '15px',
                background: 'none',
                border: 'none',
                fontSize: '1.5rem',
                cursor: 'pointer',
                color: '#7f8c8d'
              }}
            >
              ×
            </button>
            
            <h2 style={{ 
              color: '#2c3e50', 
              marginBottom: '25px',
              borderBottom: '2px solid #ecf0f1',
              paddingBottom: '10px'
            }}>
              ✏️ Editar Producto
            </h2>
            
            <ProductForm 
              onSubmit={handleUpdateProduct}
              loading={loading}
              initialData={{
                name: editingProduct.name,
                price: editingProduct.price.toString(),
                description: editingProduct.description,
                category: editingProduct.category || 'electronics',
                image: editingProduct.image || ''
              }}
            />
          </div>
        </div>
      )}

      {/* Modal de confirmación para eliminar (B.3) */}
      {showDeleteModal && productToDelete && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1001
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '30px',
            width: '90%',
            maxWidth: '500px',
            position: 'relative',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '4rem', marginBottom: '20px' }}>🗑️</div>
            
            <h3 style={{ color: '#2c3e50', marginBottom: '10px' }}>
              ¿Eliminar producto?
            </h3>
            
            <p style={{ color: '#7f8c8d', marginBottom: '20px' }}>
              Estás por eliminar <strong>"{productToDelete.name}"</strong>.
              Esta acción no se puede deshacer.
            </p>
            
            <div style={{ 
              backgroundColor: '#f8f9fa',
              padding: '15px',
              borderRadius: '8px',
              marginBottom: '25px',
              textAlign: 'left'
            }}>
              <p style={{ margin: '5px 0', color: '#555' }}>
                <strong>ID:</strong> {productToDelete.id}
              </p>
              <p style={{ margin: '5px 0', color: '#555' }}>
                <strong>Precio:</strong> ${parseFloat(productToDelete.price).toFixed(2)}
              </p>
              <p style={{ margin: '5px 0', color: '#555' }}>
                <strong>Categoría:</strong> {productToDelete.category || 'Sin categoría'}
              </p>
            </div>
            
            <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
              <button
                onClick={() => {
                  setShowDeleteModal(false);
                  setProductToDelete(null);
                }}
                style={{
                  padding: '12px 25px',
                  backgroundColor: '#95a5a6',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s',
                  flex: 1
                }}
                disabled={deleting}
              >
                Cancelar
              </button>
              
              <button
                onClick={handleDeleteProduct}
                style={{
                  padding: '12px 25px',
                  backgroundColor: deleting ? '#95a5a6' : '#e74c3c',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  fontWeight: 'bold',
                  cursor: deleting ? 'not-allowed' : 'pointer',
                  transition: 'background-color 0.2s',
                  flex: 1
                }}
                disabled={deleting}
              >
                {deleting ? '⏳ Eliminando...' : '🗑️ Sí, Eliminar'}
              </button>
            </div>
            
            <p style={{ 
              marginTop: '20px', 
              color: '#95a5a6', 
              fontSize: '0.8rem',
              fontStyle: 'italic'
            }}>
              El producto será eliminado permanentemente de MockAPI
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;