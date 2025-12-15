import React from 'react';
import '../css/card.css';

const Services = () => {
 
  const serviciosData = [
    {
      id: 1,
      titulo: "Kinesiologia",
      img: "assets/kinesio.png",
      alt: "kinesio",
      claseCss: "card-kinesio", 
      descripcion: "Un espacio de cuidado integral y seguro, para que cada residente pueda ejercitarse."
    },
    {
      id: 2,
      titulo: "Nutricionista",
      img: "assets/nutri.png",
      alt: "nutri",
      claseCss: "card-nutri",
      descripcion: "Dietas personalizadas según las necesidades individuales de cada uno."
    },
    {
      id: 3,
      titulo: "Enfermeria",
      img: "assets/enfermeria.png",
      alt: "enfermera",
      claseCss: "card-enfermeria",
      descripcion: "Guardia de enfermeria 24h del dia, los siete dias de la semana."
    },
    {
      id: 4,
      titulo: "Medicos",
      img: "assets/medico.png",
      alt: "medicos",
      claseCss: "card-medicos",
      descripcion: "Clinicos, Traumatologos, Gerontologos y Psiquiatras todos los dias."
    },
    {
      id: 5,
      titulo: "Terapeuta ocupacional",
      img: "assets/terap.png",
      alt: "terapeuta",
      claseCss: "card-terap",
      descripcion: "Terapistas ocupacionales todos los dias."
    }
  ];

  return (
    <section id="servicios">
      <h1>Nuestros Servicios</h1>
      <div className="cardsection">
        
        {/* una tarjeta por cada servicio */}
        {serviciosData.map((servicio) => (
          <div className="card" key={servicio.id}>
            <img src={servicio.img} alt={servicio.alt} />
            
            {/* clase variable */}
            <div className={servicio.claseCss}>
              <h3>{servicio.titulo}</h3>
              <p>{servicio.descripcion}</p>
            </div>
          </div>
        ))}

      </div>
    </section>
  );
};

export default Services;