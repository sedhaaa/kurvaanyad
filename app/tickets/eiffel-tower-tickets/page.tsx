"use client";

import React, { useState, useEffect } from 'react';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import Link from 'next/link';
import Image from 'next/image';
import dynamic from 'next/dynamic';

import { CheckCircle, Clock, Info, AlertCircle, Star, ChevronLeft, ChevronRight, Eye, HelpCircle, Ticket, ShieldCheck, Cloud } from "lucide-react";

// --- LAZY LOAD WIDGET (CLS JAVÍTVA) ---
// Fontos: A loading komponens magassága (min-h) egyezzen meg a widgettel, hogy ne ugráljon az oldal
const BookingWidget = dynamic(() => import('../../../components/BookingWidget'), {
  loading: () => (
    <div className="w-full h-[500px] bg-slate-50 rounded-3xl border border-slate-200 animate-pulse flex items-center justify-center">
        <span className="text-slate-400 font-bold">Loading availability...</span>
    </div>
  ),
  ssr: false
});

// Képek (Maradtak a régiek)
const HERO_IMAGES = [
  "https://images.pexels.com/photos/1498967/pexels-photo-1498967.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", 
  "https://images.pexels.com/photos/161901/paris-sunset-france-monument-161901.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", 
  "https://images.pexels.com/photos/1850619/pexels-photo-1850619.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", 
  "https://images.pexels.com/photos/532826/pexels-photo-532826.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
];

const INSIDE_IMAGES = [
  "https://images.pexels.com/photos/161849/eiffel-tower-paris-france-tourism-161849.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/338515/pexels-photo-338515.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/208216/pexels-photo-208216.jpeg?auto=compress&cs=tinysrgb&w=800"
];

const GOOGLE_REVIEWS = [
  { name: "Sarah J.", date: "1 day ago", text: "The summit view is breathtaking! Booking online saved us huge time.", rating: 5 },
  { name: "Michael C.", date: "3 days ago", text: "Worth every penny. The elevator ride is an experience in itself.", rating: 5 },
  { name: "Lars J.", date: "1 week ago", text: "Very organized access. Unforgettable views.", rating: 5 },
  { name: "Maria G.", date: "2 weeks ago", text: "Beautiful. Make sure to arrive on time!", rating: 4 },
];

const GoogleLogo = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" xmlns="http://www.w3.org/2000/svg">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
  </svg>
);

export default function EiffelTowerPage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [reviewIndex, setReviewIndex] = useState(0);

  // Slider Logic
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === HERO_IMAGES.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev === HERO_IMAGES.length - 1 ? 0 : prev + 1));
  const prevSlide = () => setCurrentSlide((prev) => (prev === 0 ? HERO_IMAGES.length - 1 : prev - 1));

  // Reviews Logic
  const reviewsPerPage = 2; // Mobilon lehet, hogy 1 jobb lenne, de CSS grid megoldja
  const maxReviewIndex = Math.ceil(GOOGLE_REVIEWS.length / reviewsPerPage) - 1;
  const nextReview = () => setReviewIndex((prev) => (prev >= maxReviewIndex ? 0 : prev + 1));
  const prevReview = () => setReviewIndex((prev) => (prev <= 0 ? maxReviewIndex : prev - 1));

  return (
    <div className="flex flex-col min-h-screen bg-white font-sans">
      <Header />

      {/* HERO SECTION - MOBIL OPTIMALIZÁLT MAGASSÁG */}
      {/* h-[50dvh] mobilon elég, nem kell az egész képernyőt elfoglalnia, hogy látszódjon a tartalom is */}
      <div className="relative h-[55dvh] md:h-[70vh] w-full mt-16 md:mt-20 overflow-hidden group bg-slate-900">
        {HERO_IMAGES.map((img, index) => (
          <div key={index} className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"}`}>
            <Image 
                src={img} 
                alt={`Eiffel Tower View ${index + 1}`}
                fill
                className="object-cover"
                // MOBIL SEBESSÉG OPTIMALIZÁLÁS: sizes prop!
                sizes="100vw"
                priority={index === 0}
                quality={80} // 80% minőség bőven elég mobilon, gyorsabb letöltés
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/10 z-20"></div>
          </div>
        ))}
        
        {/* Navigáció - Mobilon elrejthetjük a nyilakat a tisztább képért, vagy kisebbre vesszük */}
        <button onClick={prevSlide} className="hidden md:block absolute left-4 top-1/2 -translate-y-1/2 z-30 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white p-2 rounded-full transition-all"><ChevronLeft size={24} /></button>
        <button onClick={nextSlide} className="hidden md:block absolute right-4 top-1/2 -translate-y-1/2 z-30 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white p-2 rounded-full transition-all"><ChevronRight size={24} /></button>

        {/* Pöttyök */}
        <div className="absolute bottom-6 left-0 w-full flex justify-center gap-2 z-30">
          {HERO_IMAGES.map((_, index) => (
            <button key={index} onClick={() => setCurrentSlide(index)} className={`h-1.5 rounded-full transition-all duration-300 ${index === currentSlide ? "bg-white w-6" : "bg-white/40 w-2"}`} />
          ))}
        </div>

        {/* Hero Szöveg */}
        <div className="absolute bottom-0 left-0 w-full p-4 md:p-12 z-20 pb-16 md:pb-20 pointer-events-none">
          <div className="container mx-auto max-w-7xl pointer-events-auto">
            {/* Breadcrumb - Mobilon lehet, hogy felesleges, de ha marad, legyen kicsi */}
            <div className="hidden md:flex flex-wrap items-center gap-2 text-white/80 text-xs md:text-sm mb-3 font-medium tracking-wide">
              <Link href="/" className="hover:text-white transition">Home</Link> <span>/</span>
              <span className="text-white border-b border-white">Eiffel Tower</span>
            </div>
            
            <div className="max-w-3xl">
              <div className="inline-block bg-[#1BAA5A] text-white text-[10px] font-bold px-2 py-0.5 rounded-sm mb-2 uppercase tracking-wider animate-pulse shadow-sm">
                  Instant Confirmation
              </div>
              {/* Mobilbarát betűméret (text-3xl) */}
              <h1 className="text-3xl sm:text-4xl md:text-6xl font-serif font-bold text-white mb-3 leading-tight drop-shadow-lg">
                Eiffel Tower <br/><span className="text-amber-200">Summit Access</span>
              </h1>
              
              <div className="flex flex-wrap items-center gap-2 text-white">
                 <div className="flex items-center gap-1 bg-white/10 backdrop-blur-md border border-white/20 px-2 py-1 rounded-lg">
                    <Star className="w-3.5 h-3.5 text-[#FFB800] fill-[#FFB800]" />
                    <span className="font-bold text-xs md:text-sm">4.8</span>
                    <span className="text-white/70 text-[10px] md:text-xs ml-1">(45k+)</span>
                 </div>
                 <div className="flex items-center gap-1 bg-white/10 backdrop-blur-md border border-white/20 px-2 py-1 rounded-lg text-xs md:text-sm font-medium">
                    <Cloud className="w-3.5 h-3.5 text-amber-200" />
                    <span>Top Floor</span>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <main className="flex-grow container mx-auto px-4 py-6 md:py-12 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* --- LEFT COLUMN (CONTENT) --- */}
          <div className="lg:col-span-8 space-y-8 md:space-y-12">
            
            {/* --- GOOGLE ADS SAFETY BOX (ELEGÁNS & MOBILBARÁT) --- */}
            <div className="bg-slate-50 rounded-xl p-4 sm:p-5 border border-slate-200 flex flex-col sm:flex-row gap-3 sm:gap-4 items-start">
              <div className="bg-blue-100 p-2 rounded-full shrink-0">
                <ShieldCheck className="w-5 h-5 text-[#003399]" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm uppercase mb-1">Transparency Notice</h3>
                <p className="text-xs text-slate-600 leading-relaxed text-justify sm:text-left">
                  <strong>Access To Paris</strong> is an independent agency partnering with authorized suppliers. We are not the official venue. Prices include our service fee for 24/7 support, curation, and digital delivery.
                </p>
              </div>
            </div>

            {/* 1. INFO */}
            <section>
              <h2 className="text-xl md:text-3xl font-serif font-bold text-slate-900 mb-3">
                Experience the Iron Lady
              </h2>
              <p className="text-sm md:text-lg text-slate-800 leading-relaxed mb-6 font-medium">
                No trip to Paris is complete without visiting its most iconic landmark. Secure your <strong>advance reservation</strong> and ascend to the <strong>Summit (Top Floor)</strong> for the most spectacular panoramic views.
              </p>
              
              {/* Feature Grid - Mobilon 1 oszlop, Tableten 2 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-amber-50 p-4 rounded-xl border border-amber-100">
                   <div className="flex items-center gap-2 mb-1">
                      <Eye className="w-5 h-5 text-amber-600" />
                      <h3 className="font-bold text-slate-900 text-base">Unmatched Views</h3>
                   </div>
                   <p className="text-slate-700 text-xs leading-relaxed">See the Louvre, Arc de Triomphe, and Montmartre from 276 meters high.</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                   <div className="flex items-center gap-2 mb-1">
                      <Ticket className="w-5 h-5 text-[#003399]" />
                      <h3 className="font-bold text-slate-900 text-base">Digital Entry</h3>
                   </div>
                   <p className="text-slate-700 text-xs leading-relaxed">Receive your digital pass via email. Proceed directly to the security checkpoint.</p>
                </div>
              </div>
            </section>

            {/* 2. GALLERY - Grid optimalizálás */}
            <section>
              <h3 className="text-lg md:text-2xl font-serif font-bold text-slate-900 mb-3">Views from the Top</h3>
              <div className="grid grid-cols-2 gap-2 h-56 md:h-80">
                 <div className="col-span-2 row-span-2 relative rounded-xl overflow-hidden group bg-gray-100">
                    <Image 
                      src={INSIDE_IMAGES[0]} 
                      alt="Eiffel Structure" 
                      fill 
                      className="object-cover" 
                      sizes="(max-width: 768px) 100vw, 600px" // Optimalizált méret
                    />
                    <div className="absolute bottom-2 left-2 bg-black/50 text-white text-[10px] px-2 py-0.5 rounded backdrop-blur-sm">Iconic Structure</div>
                 </div>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-2 h-32 md:h-40">
                 <div className="relative rounded-xl overflow-hidden bg-gray-100">
                    <Image src={INSIDE_IMAGES[1]} alt="View" fill className="object-cover" sizes="(max-width: 768px) 50vw, 300px"/>
                 </div>
                 <div className="relative rounded-xl overflow-hidden bg-gray-100">
                    <Image src={INSIDE_IMAGES[2]} alt="Bar" fill className="object-cover" sizes="(max-width: 768px) 50vw, 300px"/>
                 </div>
              </div>
            </section>

            {/* 3. FACTS & FAQ */}
            <section className="space-y-6">
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200">
                   <h3 className="text-lg font-serif font-bold text-slate-900 mb-3 flex items-center gap-2">
                      <Info className="text-[#003399] w-5 h-5" /> Things to Know
                   </h3>
                   <ul className="space-y-2">
                       {[
                           "The Tower was built for the 1889 World's Fair.",
                           "Ticket includes elevator access to the top.",
                           "Security checks are mandatory for everyone."
                       ].map((fact, i) => (
                           <li key={i} className="flex items-start gap-2 text-slate-700 text-sm">
                               <div className="w-1.5 h-1.5 rounded-full bg-[#003399] mt-1.5 shrink-0"></div>
                               <span className="leading-snug">{fact}</span>
                           </li>
                       ))}
                   </ul>
                </div>

                {/* Egyszerűsített FAQ a sebességért */}
                <div>
                   <h3 className="text-lg font-serif font-bold text-slate-900 mb-3">Common Questions</h3>
                   <div className="space-y-3">
                      <details className="group bg-white border border-slate-200 rounded-lg overflow-hidden cursor-pointer">
                         <summary className="flex items-center justify-between p-3 font-bold text-slate-800 text-sm">
                            Where do I enter?
                            <ChevronRight size={16} className="text-slate-400 transition-transform group-open:rotate-90" />
                         </summary>
                         <div className="px-3 pb-3 text-xs text-slate-600 leading-relaxed">
                            Look for "Entrée Visiteurs avec Billets" signs at the legs.
                         </div>
                      </details>
                      <details className="group bg-white border border-slate-200 rounded-lg overflow-hidden cursor-pointer">
                         <summary className="flex items-center justify-between p-3 font-bold text-slate-800 text-sm">
                            Can I bring a bag?
                            <ChevronRight size={16} className="text-slate-400 transition-transform group-open:rotate-90" />
                         </summary>
                         <div className="px-3 pb-3 text-xs text-slate-600 leading-relaxed">
                            Small bags are allowed. Large suitcases are prohibited.
                         </div>
                      </details>
                   </div>
                </div>
            </section>

          </div>

          {/* --- RIGHT COLUMN (WIDGET) --- */}
          <div className="lg:col-span-4 space-y-6">
              {/* Sticky csak desktopon! Mobilon folyik a tartalommal */}
              <div className="relative lg:sticky lg:top-28 z-20">
                
                <BookingWidget 
                  productName="Eiffel Tower Summit" 
                  basePrice={45} 
                  cartKey="eiffel_cart" 
                  orderPrefix="EFF"
                />

                <div className="mt-4 space-y-3">
                   <div className="bg-white border border-slate-100 rounded-xl shadow-sm p-4">
                      <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2 text-sm">
                         <span className="w-1 h-4 bg-[#1BAA5A] rounded-full"></span> Ticket Includes
                      </h4>
                      <ul className="space-y-2">
                         {["Access to Summit", "Glass Elevator", "City Panorama"].map((item, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <CheckCircle className="w-4 h-4 text-[#1BAA5A] shrink-0 mt-0.5" />
                              <span className="text-slate-700 text-xs font-medium">{item}</span>
                            </li>
                         ))}
                      </ul>
                   </div>
                   
                   <div className="bg-white border border-slate-200 rounded-xl p-3 flex items-center justify-center gap-2 text-xs text-slate-500">
                        <ShieldCheck className="text-green-600 w-4 h-4" />
                        <span>Secure Booking via Stripe</span>
                   </div>
                </div>
              </div>
          </div>

        </div>
      </main>
      <Footer />
    </div>
  );
}