import React from 'react';
import '../css/galeria.css';

const Facilities = () => {
  const instalacionesData = [
    { id: 'sala', img: 'assets/sala.png', alt: 'Sala de estar' },
    { id: 'comedor', img: 'assets/comedor.png', alt: 'Comedor' },
    { id: 'dormitorio', img: 'assets/dormitorio.png', alt: 'Dormitorio' },
    { id: 'bano', img: 'assets/baño.png', alt: 'Baño' },
    { id: 'salater', img: 'assets/salater.png', alt: 'Sala de terapia' },
    { id: 'cocina', img: 'assets/cocina.png', alt: 'Cocina' },
    { id: 'gim', img: 'assets/gim.png', alt: 'Gimnasio' },
    { id: 'lav', img: 'assets/lav.png', alt: 'Lavadero' },
    { id: 'patio', img: 'assets/patio.png', alt: 'Patio' },
    { id: 'consultorio', img: 'assets/consultorio.png', alt: 'Consultorio' },
  ];

  return (
    <section id="Instalaciones">
      <h1>Nuestras Instalaciones</h1>

      {/* miniaturas */}
      <div className="galeria">
        {instalacionesData.map((item) => (
          <a href={`#${item.id}`} key={item.id}>
            <img src={item.img} alt={item.alt} />
          </a>
        ))}
      </div>

      {/* lightboxes para cada imagen */}
      {}
      {instalacionesData.map((item, index) => {
        
        // encontrar el ID anterior y siguiente
        // el primero (index 0), el anterior es el último del array.
        const prevIndex = index === 0 ? instalacionesData.length - 1 : index - 1;
        // si es el último, el siguiente es el primero (index 0).
        const nextIndex = index === instalacionesData.length - 1 ? 0 : index + 1;

        const prevItem = instalacionesData[prevIndex];
        const nextItem = instalacionesData[nextIndex];

        return (
          <div className="lightbox" id={item.id} key={item.id}>
            {}
            <a href="#Instalaciones" className="close">✖</a>
            
            {}
            <a href={`#${prevItem.id}`} className="prev">⟨</a>
            
            {}
            <a href={`#${nextItem.id}`} className="next">⟩</a>
            
            {}
            <img src={item.img} alt={`${item.alt} ampliada`} />
          </div>
        );
      })}

    </section>
  );
};

export default Facilities;