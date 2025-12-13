import React from 'react';
import Header from '../../components/Header';
import ProductSection from '../../components/ProductSection';
import Footer from '../../components/Footer';

export default function TicketsPage() {
  return (
    // Fő konténer: Flexbox, fehér háttérrel (így eltűnik a fekete csík)
    <div className="flex flex-col min-h-screen bg-white">
      
      <Header />
      
      {/* MAIN TARTALOM:
         - flex-grow: Kitölti a rendelkezésre álló helyet, letolja a Footert.
         - pt-20 (mobil) / pt-28 (desktop): Helyet hagy a fix Headernek.
      */}
      <main className="flex-grow pt-20 md:pt-28 pb-10">
        
        {/* Itt újrahasznosítjuk a meglévő termék szekciót */}
        {/* Mivel ez egy külön oldal, itt nem kell neki ID vagy extra padding, 
            mert a main container már kezeli a térközöket. */}
        <ProductSection />
        
      </main>

      <Footer />
      
    </div>
  );
}