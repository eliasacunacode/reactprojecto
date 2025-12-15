import React from 'react';

function Home() {
  return (
    <>
      <div>
        {}
        <video autoPlay muted loop width="100%">
          <source src="assets/felices.mp4" type="video/mp4" />
        </video>
      </div>

      <section id="home">
        <div className="welcomehome">
          <h1>Bienvenidos a Sol de Mayo</h1>
        </div>
        <div className="contenidohome">
          <img src="assets/ancianofeliz.png" alt="Anciano feliz" />
          <div className="texto">
            <p>En la Residencia Sol de Mayo trabajamos para brindar a nuestros adultos mayores un espacio de
            cuidado integral, cálido y seguro, donde cada persona se sienta acompañada, respetada y
            valorada. Nuestra misión es promover la calidad de vida a través de la atención profesional, el
            bienestar físico y emocional, y el fortalecimiento de los lazos humanos, ofreciendo un verdadero
            hogar en esta etapa de la vida.</p> 
            <h3>Nuestra Historia</h3>
            <p className="ph3">La Residencia Sol de Mayo nació hace más de dos décadas, fruto del sueño de una
            familia que quería ofrecer un lugar donde los adultos mayores pudieran sentirse cuidados,
            acompañados y respetados.
            Todo comenzó cuando la señora Elena Rodríguez, enfermera de vocación, decidió transformar la
            antigua casa de sus abuelos en un espacio de encuentro y bienestar. Con la ayuda de su esposo y
            de un pequeño grupo de profesionales comprometidos, abrió las puertas de la residencia en mayo
            de 2001, inspirándose en el Sol de Mayo como símbolo de esperanza, calidez y vida.
            Con el tiempo, la residencia fue creciendo, sumando habitaciones, jardines y nuevas actividades,
            pero sin perder nunca el espíritu inicial: brindar un verdadero hogar. Hoy, Sol de Mayo se
            enorgullece de ser un espacio donde cada residente encuentra no solo atención profesional, sino
            también afecto, compañía y la posibilidad de seguir compartiendo historias y sonrisas.</p>
             
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;