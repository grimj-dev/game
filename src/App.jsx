import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import Featured from './components/sections/Featured';
import Collection from './components/sections/Collection';
import Stats from './components/sections/Stats';
import About from './components/sections/About';
import ScrollToTop from './components/ui/ScrollToTop';
import './App.css';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Featured />
        <Collection />
        <Stats />
        <About />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}

export default App;
