import Hero from './components/Hero';
import About from './components/About';
import ComoFunciona from './components/ComoFunciona';
import PorQueSomos from './components/PorQueSomos.jsx';
import Resultados from './components/Resultados';
import Planos from './components/Planos';
import FormLead from "./components/FormLead";
import Testimonials from './components/Testimonials';
import Perguntas from './components/Perguntas';
import CTA from './components/CTA';
import Footer from './components/Footer';
import './styles/main.css';

function App() {
  return (
    <div className="landing-page">
      <Hero />
      
      <About />
      <ComoFunciona/>
      <PorQueSomos/>
      <Resultados/>
      <Planos/>
      <FormLead />
      <Testimonials />
      <Perguntas />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;
