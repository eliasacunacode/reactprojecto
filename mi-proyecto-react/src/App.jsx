import React from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Services from './components/Services';
import Facilities from './components/Facilities';
import Contact from './components/Contact';
import './css/index.css';
import Scrolltop from './components/Scrolltop';
 

function App() {
  return (
    <div className="App">
      <Navbar />
      <main>
        <Home />
        <Services />
        <Facilities />
        <Contact />
      </main>
      <footer>
        <h4>Residencia Sol de Mayo. 2025</h4>
      </footer>

      <Scrolltop />

    </div>
  );
}

export default App;