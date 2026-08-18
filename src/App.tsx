import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductPreview from './components/ProductPreview';
import Features from './components/Features';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden">
      <Navbar />
      <main className="flex-grow flex flex-col items-center">
        <Hero />
        <ProductPreview />
        <Features />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}

export default App;
