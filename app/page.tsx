// app/page.tsx

import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import ProductSection from '../components/ProductSection';
import FAQSection from '../components/FAQSection';
import Footer from '../components/Footer';

export default function HomePage() {
  return (
    <>
      <Header />
      
      <main className="min-h-screen bg-white">
        
        {/* Hero: Parallax, Animáció, Disclaimer, Dupla Hullám */}
        <HeroSection />
        
        {/* Termékek: Modern kártyák, Zöld pipák */}
        <ProductSection />
        
        {/* FAQ: Harmonika, Kék címek */}
        <FAQSection />
        
      </main>

      {/* Footer: Kék "Customer First" doboz, Jogi szöveg */}
      <Footer />
    </>
  );
}