import React from 'react';

function Navbar() {
  return (
    <>
      <header>
        <div>
           {}
          <img src="assets/soldemayo.png" className="image-header" alt="Sol de Mayo Logo" />
        </div>
      </header>
      <div>
        <nav>
          <div className="mainnavbar">
            <ul>
              <li><a href="#home"><span className="material-symbols-outlined">home</span>Inicio</a></li>
              <li><a href="#servicios"><span className="material-symbols-outlined">clinical_notes</span>Servicios</a></li>
              <li><a href="#Instalaciones"><span className="material-symbols-outlined">home_health</span>Instalaciones</a></li>
              <li><a href="#Contacto"><span className="material-symbols-outlined">contact_phone</span>Contacto</a></li>
            </ul>
          </div>
        </nav>
      </div>
    </>
  );
}

export default Navbar;