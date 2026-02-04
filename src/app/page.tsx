import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Combos from '../components/Combos';
import InstaShowcase from '../components/InstaShowcase'; 
import About from '../components/About';
import Contact from '../components/Contact';
import Footer from '../components/Footer'; 
import AiBarber from '../components/AiBarber';

export default function Home() {
  return (
    <main className="bg-black min-h-screen text-white selection:bg-[#D4AF37] selection:text-black">
      {/* Navbar */}
      <Navbar />
      
      {/* Sections */}
      <Hero />
      <About />
      <Services />
      <Combos />
      
      {/* Portfolio / Reels Section */}
      <InstaShowcase /> 
      
      {/* Contact & Footer */}
      <Contact />
      <Footer />

      {/* AI Barber Chatbot */}
      <AiBarber /> 
    </main>
  );
}