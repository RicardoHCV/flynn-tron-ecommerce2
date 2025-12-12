import React from 'react';

const About = () => {
  return (
    <div className="about">
      <h1>Sobre Nosotros</h1>
      <div className="about-content">
        <p>
          En <strong>MiTienda</strong> nos dedicamos a ofrecerte los mejores productos 
          con la mejor calidad y al precio más competitivo del mercado.
        </p>
        <p>
          Nuestra misión es hacer que tus compras online sean simples, seguras y satisfactorias.
        </p>
        <div className="contact-info">
          <h3>📞 Contacto</h3>
          <p>Email: info@mitienda.com</p>
          <p>Teléfono: +1 234 567 890</p>
          <p>Horario: Lunes a Viernes 9:00 - 18:00</p>
        </div>
      </div>
    </div>
  );
};

export default About;
