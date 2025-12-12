import React, { useState, useEffect } from 'react';

const ProductForm = ({ onSubmit, loading, initialData }) => {
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    description: '',
    category: 'electronics',
    image: ''
  });

  const [errors, setErrors] = useState({});

  // Si hay initialData (para edición), cargarlo
  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        price: initialData.price || '',
        description: initialData.description || '',
        category: initialData.category || 'electronics',
        image: initialData.image || ''
      });
    }
  }, [initialData]);

  // Categorías disponibles
  const categorias = [
    { value: 'electronics', label: 'Electrónicos' },
    { value: 'men\'s clothing', label: 'Ropa Hombre' },
    { value: 'women\'s clothing', label: 'Ropa Mujer' },
    { value: 'jewelery', label: 'Joyería' },
    { value: 'other', label: 'Otros' }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Limpiar error del campo al escribir
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // A.2.1: Nombre obligatorio
    if (!formData.name.trim()) {
      newErrors.name = 'El nombre del producto es obligatorio';
    }

    // A.2.2: Precio mayor a 0
    const priceNum = parseFloat(formData.price);
    if (!formData.price || isNaN(priceNum) || priceNum <= 0) {
      newErrors.price = 'El precio debe ser un número mayor a 0';
    }

    // A.2.3: Descripción mínima de 10 caracteres
    if (!formData.description.trim() || formData.description.length < 10) {
      newErrors.description = 'La descripción debe tener al menos 10 caracteres';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      // Convertir precio a número
      const productToSubmit = {
        ...formData,
        price: parseFloat(formData.price)
      };
      onSubmit(productToSubmit);
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      price: '',
      description: '',
      category: 'electronics',
      image: ''
    });
    setErrors({});
  };

  return (
    <div className="product-form-container" style={{ 
      maxWidth: '600px', 
      margin: '0 auto',
      backgroundColor: 'white',
      padding: '30px',
      borderRadius: '12px',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)'
    }}>
      <h2 style={{ 
        color: '#2c3e50', 
        marginBottom: '25px',
        textAlign: 'center',
        borderBottom: '2px solid #ecf0f1',
        paddingBottom: '10px'
      }}>
        {initialData ? '✏️ Editar Producto' : '📦 Agregar Nuevo Producto'}
      </h2>

      <form onSubmit={handleSubmit}>
        {/* Nombre del producto */}
        <div className="form-group" style={{ marginBottom: '20px' }}>
          <label style={{ 
            display: 'block', 
            marginBottom: '8px', 
            fontWeight: 'bold',
            color: '#2c3e50'
          }}>
            Nombre del Producto *
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Ej: Laptop Dell XPS 13"
            style={{
              width: '100%',
              padding: '12px 15px',
              border: `2px solid ${errors.name ? '#e74c3c' : '#ecf0f1'}`,
              borderRadius: '8px',
              fontSize: '1rem',
              transition: 'border-color 0.2s'
            }}
            disabled={loading}
          />
          {errors.name && (
            <div style={{ 
              color: '#e74c3c', 
              fontSize: '0.9rem', 
              marginTop: '5px' 
            }}>
              ⚠️ {errors.name}
            </div>
          )}
        </div>

        {/* Precio */}
        <div className="form-group" style={{ marginBottom: '20px' }}>
          <label style={{ 
            display: 'block', 
            marginBottom: '8px', 
            fontWeight: 'bold',
            color: '#2c3e50'
          }}>
            Precio (USD) *
          </label>
          <div style={{ position: 'relative' }}>
            <span style={{
              position: 'absolute',
              left: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: '#7f8c8d'
            }}>$</span>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="0.00"
              step="0.01"
              min="0"
              style={{
                width: '100%',
                padding: '12px 15px 12px 30px',
                border: `2px solid ${errors.price ? '#e74c3c' : '#ecf0f1'}`,
                borderRadius: '8px',
                fontSize: '1rem'
              }}
              disabled={loading}
            />
          </div>
          {errors.price && (
            <div style={{ 
              color: '#e74c3c', 
              fontSize: '0.9rem', 
              marginTop: '5px' 
            }}>
              ⚠️ {errors.price}
            </div>
          )}
        </div>

        {/* Categoría */}
        <div className="form-group" style={{ marginBottom: '20px' }}>
          <label style={{ 
            display: 'block', 
            marginBottom: '8px', 
            fontWeight: 'bold',
            color: '#2c3e50'
          }}>
            Categoría *
          </label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            style={{
              width: '100%',
              padding: '12px 15px',
              border: '2px solid #ecf0f1',
              borderRadius: '8px',
              fontSize: '1rem',
              backgroundColor: 'white',
              cursor: 'pointer'
            }}
            disabled={loading}
          >
            {categorias.map(cat => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        {/* Descripción */}
        <div className="form-group" style={{ marginBottom: '20px' }}>
          <label style={{ 
            display: 'block', 
            marginBottom: '8px', 
            fontWeight: 'bold',
            color: '#2c3e50'
          }}>
            Descripción *
            <span style={{ 
              fontSize: '0.8rem', 
              fontWeight: 'normal',
              color: '#7f8c8d',
              marginLeft: '5px'
            }}>
              (mínimo 10 caracteres)
            </span>
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe el producto en detalle..."
            rows="4"
            style={{
              width: '100%',
              padding: '12px 15px',
              border: `2px solid ${errors.description ? '#e74c3c' : '#ecf0f1'}`,
              borderRadius: '8px',
              fontSize: '1rem',
              resize: 'vertical',
              fontFamily: 'inherit'
            }}
            disabled={loading}
          />
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between',
            marginTop: '5px'
          }}>
            {errors.description ? (
              <div style={{ color: '#e74c3c', fontSize: '0.9rem' }}>
                ⚠️ {errors.description}
              </div>
            ) : (
              <div style={{ color: '#7f8c8d', fontSize: '0.8rem' }}>
                {formData.description.length > 0 && (
                  <>
                    {formData.description.length < 10 ? (
                      <span style={{ color: '#e74c3c' }}>
                        Faltan {10 - formData.description.length} caracteres
                      </span>
                    ) : (
                      <span style={{ color: '#27ae60' }}>
                        ✓ Longitud suficiente
                      </span>
                    )}
                  </>
                )}
              </div>
            )}
            <div style={{ 
              color: '#7f8c8d', 
              fontSize: '0.8rem',
              textAlign: 'right'
            }}>
              {formData.description.length} / 10
            </div>
          </div>
        </div>

        {/* Imagen (URL) */}
        <div className="form-group" style={{ marginBottom: '25px' }}>
          <label style={{ 
            display: 'block', 
            marginBottom: '8px', 
            fontWeight: 'bold',
            color: '#2c3e50'
          }}>
            URL de la Imagen (opcional)
          </label>
          <input
            type="url"
            name="image"
            value={formData.image}
            onChange={handleChange}
            placeholder="https://ejemplo.com/imagen.jpg"
            style={{
              width: '100%',
              padding: '12px 15px',
              border: '2px solid #ecf0f1',
              borderRadius: '8px',
              fontSize: '1rem'
            }}
            disabled={loading}
          />
          <small style={{ 
            display: 'block', 
            color: '#7f8c8d', 
            fontSize: '0.8rem',
            marginTop: '5px'
          }}>
            Deja vacío para usar una imagen por defecto
          </small>
        </div>

        {/* Botones */}
        <div style={{ 
          display: 'flex', 
          gap: '15px',
          marginTop: '30px'
        }}>
          <button
            type="button"
            onClick={handleReset}
            style={{
              flex: 1,
              padding: '12px',
              backgroundColor: '#95a5a6',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '1rem',
              cursor: 'pointer',
              transition: 'background-color 0.2s'
            }}
            disabled={loading}
            onMouseOver={(e) => e.target.style.backgroundColor = '#7f8c8d'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#95a5a6'}
          >
            🔄 {initialData ? 'Restaurar' : 'Limpiar'}
          </button>
          
          <button
            type="submit"
            style={{
              flex: 2,
              padding: '12px',
              backgroundColor: loading ? '#95a5a6' : (initialData ? '#3498db' : '#2ecc71'),
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '1rem',
              fontWeight: 'bold',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'background-color 0.2s'
            }}
            disabled={loading}
            onMouseOver={(e) => !loading && (e.target.style.backgroundColor = initialData ? '#2980b9' : '#27ae60')}
            onMouseOut={(e) => !loading && (e.target.style.backgroundColor = initialData ? '#3498db' : '#2ecc71')}
          >
            {loading ? '⏳ Enviando...' : (initialData ? '💾 Guardar Cambios' : '✅ Agregar Producto')}
          </button>
        </div>

        {/* Notas */}
        <div style={{ 
          marginTop: '25px',
          padding: '15px',
          backgroundColor: '#f8f9fa',
          borderRadius: '8px',
          borderLeft: '4px solid #3498db'
        }}>
          <p style={{ 
            margin: '0', 
            color: '#2c3e50',
            fontSize: '0.9rem'
          }}>
            <strong>Nota:</strong> Los campos marcados con * son obligatorios.
            {initialData ? ' Los cambios se guardarán en MockAPI.' : ' El producto se guardará en MockAPI y estará disponible en el catálogo.'}
          </p>
        </div>
      </form>
    </div>
  );
};

export default ProductForm;