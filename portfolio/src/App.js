
import './App.css';
import { About } from './components/About';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Resume } from './components/Resume';
import { Marque } from './components/Marque';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { FloatingButtons } from './components/FloatingButtons';

function App() {
  return (
    <div className="App">
   <Navbar />
    <Marque />
   <Hero />
   <About />
   <Projects />
   <Resume />
   <Contact />
   <Footer />
    <FloatingButtons />
    </div>
  );
}

export default App;
