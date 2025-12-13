"use client";

import React, { useState, useEffect } from 'react';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import Link from 'next/link';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import { CheckCircle, Clock, Info, AlertCircle, Star, ChevronLeft, ChevronRight, Eye, HelpCircle, BookOpen } from "lucide-react";

// --- DYNAMIC IMPORT (Lazy Loading) ---
const BookingWidget = dynamic(() => import('../../../components/BookingWidget'), {
  loading: () => <div className="h-[600px] w-full bg-slate-50 rounded-2xl animate-pulse border border-slate-100"></div>, // Finomítottam a loading skeleton színét
  ssr: false
});

// --- HERO KÉPEK ---
const HERO_IMAGES = [
  "/images/louvre-hero.jpg", 
  "https://holeinthedonut.com/wp-content/uploads/2013/02/France-Paris-Louvre-Mona-Lisa-by-Leonardo-de-Vinci.jpg",
  "https://api-www.louvre.fr/sites/default/files/2021-01/cour-napoleon-et-pyramide_1.jpg",
  "https://img.goodfon.com/wallpaper/big/1/56/parizh-franciya-luvr-muzey.webp",
  "https://images.locationscout.net/2020/05/the-louvre-lamps-france.webp?h=1400&q=80",
  "https://cdn-imgix.headout.com/media/images/4e046cbbb41cdc05ee443ea4e86a4cb3-25058-BestofParis-EiffelTower-Cruise-Louvre-007.jpg?auto=format&w=702.4499999999999&h=401.4&q=90&ar=7%3A4&crop=faces&fit=crop"
];

// --- INSIDE IMAGES ---
const INSIDE_IMAGES = [
  "https://cdn-imgix.headout.com/media/images/d690f772fb1741dfb49ec6a9b4985907-25141-paris-direct-entry-tickets-to-louvre-museum-with-optional-audio-guide---disneyland--paris-1-day-tickets-05.jpg", 
  "https://media.tacdn.com/media/attractions-splice-spp-674x446/13/ce/b7/6c.jpg", 
  "https://www.marble-sculpture.com/cdn/shop/products/IMG_0816.jpg?v=1754841261", 
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSA1PBcBXbwQgcrdQ82bWfITqnlQZMGQayFQ&s" 
];

// --- REVIEWS ---
const GOOGLE_REVIEWS = [
  { name: "Emily Watson", date: "2 days ago", text: "Seeing the Mona Lisa was a dream come true! Getting the digital ticket in advance saved us hours of waiting.", rating: 5 },
  { name: "James Carter", date: "4 days ago", text: "Massive museum. The priority entry works at the Pyramid. Just scanned my phone and walked in.", rating: 5 },
  { name: "Sophia Li", date: "1 week ago", text: "So convenient. I didn't have to print anything. We spent 5 hours inside and still didn't see everything!", rating: 5 },
  { name: "Marco Rossi", date: "2 weeks ago", text: "Bellissimo! The digital delivery was instant. Highly recommend booking the morning slot to avoid crowds.", rating: 4 },
  { name: "Chloe Dubois", date: "3 weeks ago", text: "Must visit in Paris. The booking process was super simple and secure. Loved the Napoleon apartments.", rating: 5 },
  { name: "Lukas Müller", date: "1 month ago", text: "Efficient service. Received tickets via email immediately. The museum is a masterpiece itself.", rating: 5 },
];

const GoogleLogo = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" xmlns="http://www.w3.org/2000/svg">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
  </svg>
);

export default function LouvreMuseumPage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [reviewIndex, setReviewIndex] = useState(0);

  // Hero Slider
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === HERO_IMAGES.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev === HERO_IMAGES.length - 1 ? 0 : prev + 1));
  const prevSlide = () => setCurrentSlide((prev) => (prev === 0 ? HERO_IMAGES.length - 1 : prev - 1));

  // Reviews
  const reviewsPerPage = 2;
  const maxReviewIndex = Math.ceil(GOOGLE_REVIEWS.length / reviewsPerPage) - 1;
  const nextReview = () => setReviewIndex((prev) => (prev >= maxReviewIndex ? 0 : prev + 1));
  const prevReview = () => setReviewIndex((prev) => (prev <= 0 ? maxReviewIndex : prev - 1));

  return (
    <div className="flex flex-col min-h-screen bg-white font-sans">
      <Header />

      {/* ================= HERO SLIDER ================= */}
      <div className="relative h-[55vh] md:h-[65vh] min-h-[500px] w-full mt-20 overflow-hidden group">
        {HERO_IMAGES.map((img, index) => (
          <div key={index} className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"}`}>
            <Image 
                src={img} 
                alt={`Louvre Museum View ${index + 1}`}
                fill
                className="object-cover"
                priority={index === 0} 
                quality={85}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10 z-20"></div>
          </div>
        ))}
        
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
              <span className="text-white border-b border-white">Louvre Museum</span>
            </div>
            
            <div className="max-w-3xl">
              <div className="inline-block bg-[#1BAA5A] text-white text-[10px] md:text-xs font-bold px-2 py-1 rounded-sm mb-2 uppercase tracking-wider animate-pulse">
                  Selling Out Fast
              </div>
              <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-4 leading-tight drop-shadow-2xl">
                Louvre Museum <br/><span className="text-amber-200">Priority Entrance</span>
              </h1>
              
              <div className="flex flex-wrap items-center gap-3 text-white">
                 <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1.5 rounded-full">
                   <Star className="w-4 h-4 text-[#FFB800] fill-[#FFB800]" />
                   <span className="font-bold text-sm md:text-base">4.9/5</span>
                   <span className="text-white/70 text-xs md:text-sm">(28k+ reviews)</span>
                 </div>
                 <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1.5 rounded-full text-xs md:text-sm font-medium">
                   <Clock className="w-4 h-4 text-amber-200" />
                   <span>Instant Digital Tickets</span>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= MAIN CONTENT ================= */}
      <main className="flex-grow container mx-auto px-4 py-8 md:py-12 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
          
          {/* --- LEFT COLUMN --- */}
          <div className="lg:col-span-8 space-y-12 md:space-y-16">
            
            {/* 1. URGENCY & HOOKS */}
            <section>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-slate-900 mb-4">
                Visit the World's Largest Museum
              </h2>
              <p className="text-base md:text-lg text-slate-800 leading-relaxed mb-6 font-medium">
                Don't get stuck outside. The Louvre is Paris's busiest attraction. Secure your <strong>digital priority ticket</strong> now and gain direct access to the Mona Lisa, Venus de Milo, and over 35,000 masterpieces.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* JAVÍTVA: border-amber-100 -> border-transparent vagy nagyon halvány */}
                <div className="bg-amber-50 p-5 rounded-2xl border border-amber-100/50 hover:shadow-md transition-all">
                   <div className="flex items-center gap-3 mb-2">
                      <Clock className="w-6 h-6 text-amber-600" />
                      <h3 className="font-bold text-slate-900 text-lg">Save 2+ Hours</h3>
                   </div>
                   <p className="text-slate-700 text-sm">Skip the long ticket purchase lines at the Pyramid entrance.</p>
                </div>
                {/* JAVÍTVA: border-slate-100 -> border-slate-50 */}
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 hover:shadow-md transition-all">
                   <div className="flex items-center gap-3 mb-2">
                      <Eye className="w-6 h-6 text-[#003399]" />
                      <h3 className="font-bold text-slate-900 text-lg">Mona Lisa Access</h3>
                   </div>
                   <p className="text-slate-700 text-sm">Follow the signs for the quickest route to Da Vinci's masterpiece.</p>
                </div>
              </div>
            </section>

            {/* 2. GALLERY Grid */}
            <section>
              <h3 className="text-xl md:text-2xl font-serif font-bold text-slate-900 mb-4">Inside the Louvre</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-3 h-64 md:h-80">
                 {/* Nagy kép */}
                 <div className="col-span-2 row-span-2 relative rounded-xl overflow-hidden group bg-gray-50">
                    <Image 
                        src={INSIDE_IMAGES[0]} 
                        alt="Mona Lisa Hall" 
                        fill 
                        className="object-cover transition-transform duration-700 group-hover:scale-110" 
                        sizes="(max-width: 768px) 100vw, 66vw"
                    />
                    <div className="absolute bottom-2 left-2 bg-black/50 text-white text-xs px-2 py-1 rounded z-10">Grand Gallery</div>
                 </div>
                 {/* Kisebb képek */}
                 <div className="relative rounded-xl overflow-hidden group bg-gray-50">
                    <Image 
                        src={INSIDE_IMAGES[1]} 
                        alt="Sculpture Gallery" 
                        fill 
                        className="object-cover transition-transform duration-700 group-hover:scale-110" 
                        sizes="(max-width: 768px) 50vw, 33vw"
                    />
                 </div>
                 <div className="relative rounded-xl overflow-hidden group bg-gray-50">
                    <Image 
                        src={INSIDE_IMAGES[2]} 
                        alt="Venus de Milo" 
                        fill 
                        className="object-cover transition-transform duration-700 group-hover:scale-110" 
                        sizes="(max-width: 768px) 50vw, 33vw"
                    />
                 </div>
              </div>
            </section>

            {/* 3. TIMELINE */}
            {/* JAVÍTVA: border-slate-200 -> border-slate-100 */}
            <section className="bg-slate-50 p-6 md:p-8 rounded-3xl border border-slate-100">
               <h3 className="text-xl font-serif font-bold text-slate-900 mb-6 text-center">Your Visit in 3 Steps</h3>
               <div className="flex flex-col md:flex-row gap-6 justify-between relative">
                  {/* JAVÍTVA: bg-slate-200 -> bg-slate-100 */}
                  <div className="hidden md:block absolute top-4 left-0 w-full h-0.5 bg-slate-200/50 -z-10"></div>
                  
                  <div className="flex-1 text-center bg-slate-50">
                     <div className="w-8 h-8 bg-[#003399] text-white rounded-full flex items-center justify-center font-bold mx-auto mb-3">1</div>
                     <h4 className="font-bold text-slate-900">Book Online</h4>
                     <p className="text-xs text-slate-500 mt-1">Choose your time slot. High demand!</p>
                  </div>
                  <div className="flex-1 text-center bg-slate-50">
                     <div className="w-8 h-8 bg-[#003399] text-white rounded-full flex items-center justify-center font-bold mx-auto mb-3">2</div>
                     <h4 className="font-bold text-slate-900">Instant Delivery</h4>
                     <p className="text-xs text-slate-500 mt-1">Get tickets via email instantly.</p>
                  </div>
                  <div className="flex-1 text-center bg-slate-50">
                     <div className="w-8 h-8 bg-[#1BAA5A] text-white rounded-full flex items-center justify-center font-bold mx-auto mb-3">3</div>
                     <h4 className="font-bold text-slate-900">Direct Entry</h4>
                     <p className="text-xs text-slate-500 mt-1">Scan at the Pyramid security check.</p>
                  </div>
               </div>
            </section>

            {/* 4. HISTORY & FACTS */}
            <section className="space-y-8">
               <div>
                   <h3 className="text-2xl font-serif font-bold text-slate-900 mb-4 flex items-center gap-2">
                       <BookOpen className="text-[#003399]" />
                       From Fortress to Palace
                   </h3>
                   <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed">
                       <p className="mb-4">
                           The Louvre wasn't always the home of art. It began its life in 1190 as a medieval fortress built by King Philip II to protect Paris. Over the centuries, it transformed into a royal palace, serving as the primary residence of French kings until Louis XIV moved the court to Versailles in 1682.
                       </p>
                       <p>
                           It wasn't until the French Revolution that the Louvre truly became a museum. On August 10, 1793, it opened its doors to the public with an exhibition of 537 paintings. Today, it is the world's largest art museum, showcasing over 35,000 objects across 60,600 square meters.
                       </p>
                   </div>
               </div>

               {/* JAVÍTVA: border halványítása */}
               <div className="bg-[#003399]/5 border border-[#003399]/5 rounded-2xl p-6">
                   <h4 className="font-bold text-[#003399] mb-4 text-lg">Did You Know?</h4>
                   <ul className="space-y-3">
                       {[
                           "If you spent just 30 seconds looking at each object in the Louvre, it would take you 100 days to see everything.",
                           "The Mona Lisa was stolen in 1911 by an employee who hid inside a broom closet. It was missing for two years!",
                           "The Glass Pyramid, designed by I.M. Pei, was initially controversial but is now a beloved symbol of modern Paris.",
                           "The museum stretches for almost 8 miles (13 km) of galleries."
                       ].map((fact, i) => (
                           <li key={i} className="flex items-start gap-3 text-slate-700 text-sm">
                               <Info className="w-5 h-5 text-[#003399] shrink-0 mt-0.5" />
                               <span>{fact}</span>
                           </li>
                       ))}
                   </ul>
               </div>
            </section>

            {/* 5. GOOGLE REVIEWS SLIDER */}
            <section className="bg-slate-900 text-white p-6 md:p-8 rounded-3xl relative overflow-hidden">
               <div className="mb-6 flex justify-between items-center">
                  <div>
                      <h2 className="text-2xl font-serif font-bold">What People Say</h2>
                      <div className="flex items-center gap-2 mt-1">
                         <GoogleLogo /> <span className="font-bold">4.9/5</span> <span className="text-white/50 text-xs">on Google</span>
                      </div>
                  </div>
                  <div className="flex gap-2">
                      <button onClick={prevReview} className="p-2 border border-white/20 rounded-full hover:bg-white/10"><ChevronLeft size={18}/></button>
                      <button onClick={nextReview} className="p-2 border border-white/20 rounded-full hover:bg-white/10"><ChevronRight size={18}/></button>
                  </div>
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {GOOGLE_REVIEWS.slice(reviewIndex * reviewsPerPage, (reviewIndex * reviewsPerPage) + reviewsPerPage).map((review, i) => (
                      // JAVÍTVA: border-white/10 -> border-white/5
                      <div key={i} className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/5 flex flex-col h-full animate-in fade-in">
                         <div className="flex items-center gap-3 mb-2">
                            <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center font-bold text-xs">{review.name.charAt(0)}</div>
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

            {/* 6. FAQ SECTION */}
            <section>
               <h3 className="text-2xl font-serif font-bold text-slate-900 mb-6 flex items-center gap-2">
                  <HelpCircle className="text-[#003399]" /> 
                  Common Questions
               </h3>
               
               <div className="space-y-4">
                  {/* JAVÍTVA: border-slate-200 -> border-slate-100 */}
                  <details className="group bg-slate-50 border border-slate-100 rounded-xl overflow-hidden cursor-pointer open:ring-2 open:ring-blue-50">
                      <summary className="flex items-center justify-between p-4 font-bold text-slate-800">
                         Where is the entrance?
                         <ChevronRight size={16} className="text-slate-400 transition-transform group-open:rotate-90" />
                      </summary>
                      <div className="px-4 pb-4 text-sm text-slate-600 leading-relaxed bg-white/50">
                         The main entrance is the Glass Pyramid. With your pre-booked ticket, you can look for the "Ticket Holders" line (often indicated by a yellow or green sign) to go directly to the security check.
                      </div>
                  </details>

                  <details className="group bg-slate-50 border border-slate-100 rounded-xl overflow-hidden cursor-pointer open:ring-2 open:ring-blue-50">
                      <summary className="flex items-center justify-between p-4 font-bold text-slate-800">
                         Is the Mona Lisa included?
                         <ChevronRight size={16} className="text-slate-400 transition-transform group-open:rotate-90" />
                      </summary>
                      <div className="px-4 pb-4 text-sm text-slate-600 leading-relaxed bg-white/50">
                         Yes! Your ticket gives you access to all permanent collections, including the Mona Lisa (Denon Wing, Room 711) and the Venus de Milo.
                      </div>
                  </details>

                  <details className="group bg-slate-50 border border-slate-100 rounded-xl overflow-hidden cursor-pointer open:ring-2 open:ring-blue-50">
                      <summary className="flex items-center justify-between p-4 font-bold text-slate-800">
                         Do I need to print my tickets?
                         <ChevronRight size={16} className="text-slate-400 transition-transform group-open:rotate-90" />
                      </summary>
                      <div className="px-4 pb-4 text-sm text-slate-600 leading-relaxed bg-white/50">
                         No printing is required. You can simply show the ticket PDF/QR code on your smartphone at the entrance.
                      </div>
                  </details>

                  <details className="group bg-slate-50 border border-slate-100 rounded-xl overflow-hidden cursor-pointer open:ring-2 open:ring-blue-50">
                      <summary className="flex items-center justify-between p-4 font-bold text-slate-800">
                         What if I am late?
                         <ChevronRight size={16} className="text-slate-400 transition-transform group-open:rotate-90" />
                      </summary>
                      <div className="px-4 pb-4 text-sm text-slate-600 leading-relaxed bg-white/50">
                         The Louvre is strict with time slots. Please arrive at least 15 minutes before your scheduled time. Late arrivals may be denied entry or asked to wait.
                      </div>
                  </details>
               </div>
            </section>

          </div>

          {/* --- RIGHT COLUMN (WIDGET - DYNAMIC) --- */}
          <div className="lg:col-span-4 space-y-6 md:space-y-8 order-1 lg:order-2">
              <div className="relative z-20">
                
                {/* WIDGET LOUVRE BEÁLLÍTÁSOKKAL */}
                {/* JAVÍTVA: border-slate-100 -> border-transparent (vagy border-slate-50, ha nagyon halványat akarsz) */}
                <div className="shadow-2xl rounded-2xl overflow-hidden border border-transparent bg-white">
                    <BookingWidget 
                      productName="Louvre Museum Priority" 
                      basePrice={29} 
                      cartKey="louvre_cart" 
                      orderPrefix="LVR"
                    />
                </div>

                {/* Benefits */}
                <div className="mt-6 space-y-4">
                   {/* JAVÍTVA: border-slate-100 -> border-slate-50 */}
                   <div className="bg-white border border-slate-50 rounded-2xl shadow-sm p-5">
                      <h4 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                         <span className="w-1.5 h-5 bg-[#1BAA5A] rounded-full"></span> Included
                      </h4>
                      <ul className="space-y-2">
                         {["Priority Entrance", "Permanent Collections", "Temporary Exhibitions", "Eugène Delacroix Museum"].map((item, i) => (
                           <li key={i} className="flex items-start gap-3">
                             <CheckCircle className="w-4 h-4 text-[#1BAA5A] shrink-0 mt-0.5" />
                             <span className="text-slate-700 text-sm font-medium">{item}</span>
                           </li>
                         ))}
                      </ul>
                   </div>
                   
                   {/* Urgency Box */}
                   {/* JAVÍTVA: border-amber-100 -> border-amber-50 */}
                   <div className="bg-amber-50 border border-amber-50 rounded-xl p-4 flex gap-3 items-start animate-pulse">
                      <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                      <div>
                          <p className="text-amber-800 font-bold text-sm mb-1">High Demand</p>
                          <p className="text-amber-700/80 text-xs">Tickets for tomorrow are selling out. Book now to guarantee entry.</p>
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