import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Proyects from './components/Projects/Projects';
import Skills from './components/Skills/Skills';
import About from './components/About/About';
import Footer from './components/Footer/Footer';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Proyects />
        <Skills />
        <About />
      </main>
      <Footer />
    </>
  );
}