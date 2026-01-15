import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { Testimonials } from './components/Testimonials';
import { LeadForm } from './components/LeadForm';
import { Footer } from './components/Footer';
import { GeminiConsultant } from './components/GeminiConsultant';

function App() {
  return (
    <div className="font-sans antialiased text-dark bg-secondary min-h-screen selection:bg-primary/30 selection:text-primary-dark">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <Testimonials />
        <LeadForm />
      </main>
      <Footer />
      <GeminiConsultant />
    </div>
  );
}

export default App;