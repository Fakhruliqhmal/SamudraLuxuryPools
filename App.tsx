import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import AIConsultant from './components/AIConsultant';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="antialiased bg-samudra-dark min-h-screen text-white selection:bg-samudra-blue selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <AIConsultant />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;