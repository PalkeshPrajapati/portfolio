import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Education from '../components/Education';
import Projects from '../components/Projects';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <main className="animate-fade-in">
      <Navbar />
      <Hero />
      <Education />
      <Projects />
      <Footer />
    </main>
  );
}
