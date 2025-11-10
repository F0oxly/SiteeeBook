import Hero from './components/Hero';
import About from './components/About';
import Benefits from './components/Benefits';
import Testimonials from './components/Testimonials';
import FutureOffers from './components/FutureOffers';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-stone-900">
      <Hero />
      <About />
      <Benefits />
      <Testimonials />
      <FutureOffers />
      <Footer />
    </div>
  );
}

export default App;
