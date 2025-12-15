import { useState, useEffect } from 'react';
import '../css/botonFlotante.css';

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(true);

  
  const toggleVisibility = () => {
    if (window.scrollY > 300) { // Si bajó más de 300px
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  // Función para subir suavemente
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth' // Subir suavemente
    });
  };

  
  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility);
    
    return () => {
      window.removeEventListener('scroll', toggleVisibility);
    };
  }, []);

  return (
    <button 
      onClick={scrollToTop} 
      className={`scroll-btn ${isVisible ? 'visible' : ''}`}
      title="Volver al inicio"
    >
      {}
      <span className="material-symbols-outlined">arrow_upward</span>
    </button>
  );
};

console.log("Haciendo scroll...", window.scrollY);

export default ScrollToTop;