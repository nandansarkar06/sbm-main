import TopBar from './components/TopBar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Stats from './components/Stats';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Features from './components/Features';
import Blogs from './components/Blogs';
import FrequentlyAskedQuestions from './components/FrequentlyAskedQuestions';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <TopBar />
      <Navbar />
      <Hero />
      <About />
      <Stats />
      <Services />
      <Testimonials />
      <Features />
      <Blogs />
      <FrequentlyAskedQuestions />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
