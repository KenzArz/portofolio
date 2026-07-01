import './App.css';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import SectionDivider from './components/SectionDivider';

function App() {
  return (
    <div className="bg-navy min-h-screen relative" style={{ background: '#0a192f' }}>
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <SectionDivider />
        <About />
        <SectionDivider flip />
        <Education />
        <SectionDivider />
        <Experience />
        <SectionDivider flip />
        <Projects />
        <SectionDivider />
        <Skills />
        <SectionDivider flip />
        <Contact />
      </main>
    </div>
  );
}

export default App;
