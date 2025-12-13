"use client";

import React, { useState, useEffect } from 'react';
import Header from '../../../components/Header'; // Ellenőrizd az elérési utat!
import Footer from '../../../components/Footer'; // Ellenőrizd az elérési utat!
import Link from 'next/link';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import { CheckCircle, Clock, Info, AlertCircle, Star, ChevronLeft, ChevronRight, Eye, HelpCircle, MapPin, Cloud } from "lucide-react";

// --- LAZY LOAD WIDGET ---
const BookingWidget = dynamic(() => import('../../../components/BookingWidget'), {
  loading: () => <div className="h-[600px] w-full bg-slate-100 rounded-2xl animate-pulse border border-slate-200"></div>,
  ssr: false
});

// --- EIFFEL KÉPEK ---
const HERO_IMAGES = [
  "https://images.pexels.com/photos/1498967/pexels-photo-1498967.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", // Eiffel Night
  "https://images.pexels.com/photos/161901/paris-sunset-france-monument-161901.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", // Eiffel Sunset
  "https://images.pexels.com/photos/1850619/pexels-photo-1850619.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", // Street view
  "https://images.pexels.com/photos/532826/pexels-photo-532826.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"  // Bottom view
];

const INSIDE_IMAGES = [
  "https://images.pexels.com/photos/161849/eiffel-tower-paris-france-tourism-161849.jpeg?auto=compress&cs=tinysrgb&w=800", // Structure
  "https://images.pexels.com/photos/338515/pexels-photo-338515.jpeg?auto=compress&cs=tinysrgb&w=800", // View from top
  "https://images.pexels.com/photos/208216/pexels-photo-208216.jpeg?auto=compress&cs=tinysrgb&w=800"  // Champagne bar
];

const GOOGLE_REVIEWS = [
  { name: "Sarah Jenkins", date: "1 day ago", text: "The summit view is breathtaking! Booking online saved us from the massive queue at the ticket office.", rating: 5 },
  { name: "Michael Chen", date: "3 days ago", text: "Worth every penny. The elevator ride to the top is an experience in itself. Go at sunset!", rating: 5 },
  { name: "Lars Jensen", date: "1 week ago", text: "Very organized access. We had the summit access and it was unforgettable. Windy but amazing.", rating: 5 },
  { name: "Maria Garcia", date: "2 weeks ago", text: "Beautiful. Just make sure to arrive on time, they are strict with slots. The guide was helpful.", rating: 4 },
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
  const reviewsPerPage = 2;
  const maxReviewIndex = Math.ceil(GOOGLE_REVIEWS.length / reviewsPerPage) - 1;
  const nextReview = () => setReviewIndex((prev) => (prev >= maxReviewIndex ? 0 : prev + 1));
  const prevReview = () => setReviewIndex((prev) => (prev <= 0 ? maxReviewIndex : prev - 1));

  return (
    <div className="flex flex-col min-h-screen bg-white font-sans">
      <Header />

      {/* HERO SECTION */}
      <div className="relative h-[55vh] md:h-[65vh] min-h-[500px] w-full mt-20 overflow-hidden group">
        {HERO_IMAGES.map((img, index) => (
          <div key={index} className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"}`}>
            <Image 
                src={img} 
                alt={`Eiffel Tower View ${index + 1}`}
                fill
                className="object-cover"
                priority={index === 0}
                quality={85}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10 z-20"></div>
          </div>
        ))}
        
        {/* Navigation Arrows */}
        <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 z-30 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white p-2 rounded-full transition-all opacity-0 group-hover:opacity-100 hover:scale-110"><ChevronLeft size={24} /></button>
        <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 z-30 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white p-2 rounded-full transition-all opacity-0 group-hover:opacity-100 hover:scale-110"><ChevronRight size={24} /></button>

        <div className="absolute bottom-32 md:bottom-12 left-0 w-full flex justify-center gap-2 z-30">
          {HERO_IMAGES.map((_, index) => (
            <button key={index} onClick={() => setCurrentSlide(index)} className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentSlide ? "bg-white w-6" : "bg-white/40 hover:bg-white/60"}`} />
          ))}
        </div>

        <div className="absolute bottom-0 left-0 w-full p-4 md:p-12 z-20 pb-8 md:pb-16 pointer-events-none">
          <div className="container mx-auto max-w-7xl pointer-events-auto">
            <div className="flex flex-wrap items-center gap-2 text-white/80 text-xs md:text-sm mb-3 font-medium tracking-wide">
              <Link href="/" className="hover:text-white transition">Home</Link> <span>/</span>
              <Link href="/tickets" className="hover:text-white transition">Tickets</Link> <span>/</span>
              <span className="text-white border-b border-white">Eiffel Tower</span>
            </div>
            
            <div className="max-w-3xl">
              <div className="inline-block bg-[#1BAA5A] text-white text-[10px] md:text-xs font-bold px-2 py-1 rounded-sm mb-2 uppercase tracking-wider animate-pulse">
                  Best Seller
              </div>
              <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-4 leading-tight drop-shadow-2xl">
                Eiffel Tower <br/><span className="text-amber-200">Summit Access</span>
              </h1>
              
              <div className="flex flex-wrap items-center gap-3 text-white">
                 <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1.5 rounded-full">
                    <Star className="w-4 h-4 text-[#FFB800] fill-[#FFB800]" />
                    <span className="font-bold text-sm md:text-base">4.8/5</span>
                    <span className="text-white/70 text-xs md:text-sm">(45k+ reviews)</span>
                 </div>
                 <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1.5 rounded-full text-xs md:text-sm font-medium">
                    <Cloud className="w-4 h-4 text-amber-200" />
                    <span>Top Floor Access</span>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <main className="flex-grow container mx-auto px-4 py-8 md:py-12 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
          
          {/* --- LEFT COLUMN (CONTENT) - Most már mindig első a DOM-ban, így mobilon felül van --- */}
          <div className="lg:col-span-8 space-y-12 md:space-y-16">
            
            {/* 1. INFO */}
            <section>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-slate-900 mb-4">
                Experience the Iron Lady
              </h2>
              <p className="text-base md:text-lg text-slate-800 leading-relaxed mb-6 font-medium">
                No trip to Paris is complete without visiting its most iconic landmark. Skip the ticket office lines and ascend to the <strong>Summit (Top Floor)</strong> for the most spectacular panoramic views of the City of Lights.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-amber-50 p-5 rounded-2xl border border-amber-100 hover:shadow-md transition-all">
                   <div className="flex items-center gap-3 mb-2">
                      <Eye className="w-6 h-6 text-amber-600" />
                      <h3 className="font-bold text-slate-900 text-lg">Unmatched Views</h3>
                   </div>
                   <p className="text-slate-700 text-sm">See the Louvre, Arc de Triomphe, and Montmartre from 276 meters high.</p>
                </div>
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 hover:shadow-md transition-all">
                   <div className="flex items-center gap-3 mb-2">
                      <Clock className="w-6 h-6 text-[#003399]" />
                      <h3 className="font-bold text-slate-900 text-lg">Timed Entry</h3>
                   </div>
                   <p className="text-slate-700 text-sm">Save time with a pre-booked slot. Go straight to the security check.</p>
                </div>
              </div>
            </section>

            {/* 2. GALLERY */}
            <section>
              <h3 className="text-xl md:text-2xl font-serif font-bold text-slate-900 mb-4">Views from the Top</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-3 h-64 md:h-80">
                 <div className="col-span-2 row-span-2 relative rounded-xl overflow-hidden group bg-gray-100">
                    <Image src={INSIDE_IMAGES[0]} alt="Eiffel Structure" fill className="object-cover transition-transform duration-700 group-hover:scale-110" sizes="(max-width: 768px) 100vw, 66vw"/>
                    <div className="absolute bottom-2 left-2 bg-black/50 text-white text-xs px-2 py-1 rounded z-10">Iconic Structure</div>
                 </div>
                 <div className="relative rounded-xl overflow-hidden group bg-gray-100">
                    <Image src={INSIDE_IMAGES[1]} alt="View from Top" fill className="object-cover transition-transform duration-700 group-hover:scale-110" sizes="(max-width: 768px) 50vw, 33vw"/>
                 </div>
                 <div className="relative rounded-xl overflow-hidden group bg-gray-100">
                    <Image src={INSIDE_IMAGES[2]} alt="Champagne Bar" fill className="object-cover transition-transform duration-700 group-hover:scale-110" sizes="(max-width: 768px) 50vw, 33vw"/>
                 </div>
              </div>
            </section>

            {/* 3. FACTS */}
            <section className="bg-slate-50 p-6 md:p-8 rounded-3xl border border-slate-200">
               <h3 className="text-xl font-serif font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Info className="text-[#003399]" /> Things to Know
               </h3>
               <ul className="space-y-3">
                    {[
                        "The Tower was built for the 1889 World's Fair and was meant to be temporary.",
                        "It has 1,665 steps, but don't worry, your ticket includes the elevator!",
                        "At the summit, you can visit Gustave Eiffel's restored office.",
                        "The sparkles at night happen for 5 minutes at the beginning of each hour."
                    ].map((fact, i) => (
                        <li key={i} className="flex items-start gap-3 text-slate-700 text-sm">
                            <div className="w-1.5 h-1.5 rounded-full bg-[#003399] mt-2 shrink-0"></div>
                            <span>{fact}</span>
                        </li>
                    ))}
               </ul>
            </section>

            {/* 4. REVIEWS */}
            <section className="bg-slate-900 text-white p-6 md:p-8 rounded-3xl relative overflow-hidden">
               <div className="mb-6 flex justify-between items-center">
                  <div>
                     <h2 className="text-2xl font-serif font-bold">Traveler Reviews</h2>
                     <div className="flex items-center gap-2 mt-1">
                        <GoogleLogo /> <span className="font-bold">4.8/5</span> <span className="text-white/50 text-xs">on Google</span>
                     </div>
                  </div>
                  <div className="flex gap-2">
                     <button onClick={prevReview} className="p-2 border border-white/20 rounded-full hover:bg-white/10"><ChevronLeft size={18}/></button>
                     <button onClick={nextReview} className="p-2 border border-white/20 rounded-full hover:bg-white/10"><ChevronRight size={18}/></button>
                  </div>
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {GOOGLE_REVIEWS.slice(reviewIndex * reviewsPerPage, (reviewIndex * reviewsPerPage) + reviewsPerPage).map((review, i) => (
                     <div key={i} className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/10 flex flex-col h-full animate-in fade-in">
                        <div className="flex items-center gap-3 mb-2">
                           <div className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center font-bold text-xs">{review.name.charAt(0)}</div>
                           <div>
                              <p className="font-bold text-sm">{review.name}</p>
                              <div className="flex text-[#FFB800] text-[10px]">★★★★★</div>
                           </div>
                        </div>
                        <p className="text-white/80 text-sm italic">"{review.text}"</p>
                     </div>
                  ))}
               </div>
            </section>

            {/* 5. FAQ */}
            <section>
               <h3 className="text-2xl font-serif font-bold text-slate-900 mb-6 flex items-center gap-2">
                  <HelpCircle className="text-[#003399]" /> Common Questions
               </h3>
               
               <div className="space-y-4">
                  <details className="group bg-slate-50 border border-slate-200 rounded-xl overflow-hidden cursor-pointer open:ring-2 open:ring-blue-100">
                     <summary className="flex items-center justify-between p-4 font-bold text-slate-800">
                        Where do I enter?
                        <ChevronRight size={16} className="text-slate-400 transition-transform group-open:rotate-90" />
                     </summary>
                     <div className="px-4 pb-4 text-sm text-slate-600 leading-relaxed bg-white/50">
                        Look for the "Entrée Visiteurs avec Billets" (Visitors with Tickets) signs at the legs of the tower. Your digital ticket grants you access to the security checkpoint.
                     </div>
                  </details>

                  <details className="group bg-slate-50 border border-slate-200 rounded-xl overflow-hidden cursor-pointer open:ring-2 open:ring-blue-100">
                     <summary className="flex items-center justify-between p-4 font-bold text-slate-800">
                        Can I bring a bag?
                        <ChevronRight size={16} className="text-slate-400 transition-transform group-open:rotate-90" />
                     </summary>
                     <div className="px-4 pb-4 text-sm text-slate-600 leading-relaxed bg-white/50">
                        Small bags are allowed, but large suitcases are strictly prohibited. There are no lockers at the tower.
                     </div>
                  </details>
               </div>
            </section>

          </div>

          {/* --- RIGHT COLUMN (WIDGET) - A DOM-ban második, így mobilon alul lesz --- */}
          <div className="lg:col-span-4 space-y-6 md:space-y-8">
              <div className="relative lg:sticky lg:top-28 z-20">
                
                {/* WIDGET EIFFEL BEÁLLÍTÁSOKKAL */}
                <BookingWidget 
                  productName="Eiffel Tower Summit" 
                  basePrice={45} 
                  cartKey="eiffel_cart" 
                  orderPrefix="EFF"
                />

                {/* Benefits */}
                <div className="mt-6 space-y-4">
                   <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-5">
                      <h4 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                         <span className="w-1.5 h-5 bg-[#1BAA5A] rounded-full"></span> Ticket Includes
                      </h4>
                      <ul className="space-y-2">
                         {["Access to Summit (Top)", "Access to 2nd Floor", "Glass Elevator Ride", "City Panorama"].map((item, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <CheckCircle className="w-4 h-4 text-[#1BAA5A] shrink-0 mt-0.5" />
                              <span className="text-slate-700 text-sm font-medium">{item}</span>
                            </li>
                         ))}
                      </ul>
                   </div>
                   
                   <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 flex gap-3 items-start animate-pulse">
                      <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                      <div>
                          <p className="text-amber-800 font-bold text-sm mb-1">Selling Fast</p>
                          <p className="text-amber-700/80 text-xs">Sunset slots are almost gone for this week.</p>
                      </div>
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