import React from 'react';
import Header from '../../components/Header';
import ProductSection from '../../components/ProductSection';
import Footer from '../../components/Footer';

export default function TicketsPage() {
  return (
    // Fő konténer: Flexbox, fehér háttérrel
    <div className="flex flex-col min-h-screen bg-white">
      
      <Header />
      
      {/* MAIN TARTALOM OPTIMALIZÁLÁS:
        - flex-grow: Kitölti a helyet.
        - pt-20 / pt-28: Hely a fix headernek.
        - pb-10: Alsó térköz, hogy ne érjen össze a Footerrel.
        - px-4 sm:px-6: EZ A LÉNYEG MOBILON -> 
             Hagy egy kis margót balra/jobbra, hogy ne tapadjon a szélére a tartalom.
      */}
      <main className="flex-grow pt-20 md:pt-28 pb-10 px-4 sm:px-6">
        
        {/* Belső konténer (opcionális, de ajánlott):
           Ha a ProductSection nem tartalmaz saját "container mx-auto"-t,
           akkor ez biztosítja, hogy szélesebb telefonon/tableten is középen maradjon 
           és ne legyen túl széles.
        */}
        <div className="w-full max-w-7xl mx-auto">
           <ProductSection />
        </div>
        
      </main>

      <Footer />
      
    </div>
  );
}