import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const Footer = () => {
  return (
    // Megnövelt padding (pt-12 pb-8), hogy levegősebb, profibb legyen
    <footer className="bg-slate-50 pt-12 pb-8 border-t border-gray-200 font-sans">
      
      {/* 1. FRANCIA ZÁSZLÓS SÁV 🇫🇷 */}
      <div className="container mx-auto px-4 mb-8 md:mb-10">
        
        <div className="relative rounded-2xl overflow-hidden shadow-lg group">
          
          {/* HÁTTÉR: Gradiens */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0055A4] via-white to-[#EF4135] opacity-90 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          {/* SÖTÉTÍTÉS (kicsit erősebb, hogy a fehér szöveg üssön) */}
          <div className="absolute inset-0 bg-slate-900/85 backdrop-blur-[2px]"></div>

          {/* Tartalom */}
          <div className="relative z-10 p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            
            {/* Bal oldal: Logó + Szlogen */}
            <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left w-full md:w-auto">
              <Link href="/" className="flex-shrink-0 transition-transform hover:scale-105">
                 <Image
                  src="https://i.imgur.com/2zLxsK8.png" 
                  alt="Access To Paris Logo"
                  width={140} // Nagyobb logó
                  height={45}
                  className="h-8 md:h-10 w-auto object-contain brightness-0 invert"
                />
              </Link>
              
              <div className="hidden sm:block w-px h-10 bg-white/20"></div> 
              
              <div className="max-w-md">
                <h3 className="text-sm md:text-base font-bold text-white leading-tight mb-1">
                  Customer-focused ticketing for Paris attractions
                </h3>
                <p className="text-blue-100 text-xs md:text-sm font-medium opacity-90">
                  Better prices, faster checkout, happier travelers.
                </p>
              </div>
            </div>

            {/* Jobb oldal: Ikonok (Nagyobbak és olvashatóbbak) */}
            <div className="flex flex-wrap gap-3 w-full md:w-auto justify-center">
               {["Instant", "Support", "Secure"].map((item, idx) => (
                   <div key={idx} className="flex items-center gap-2 text-white bg-white/10 px-3 py-1.5 rounded-lg text-xs md:text-sm font-semibold border border-white/10 shadow-sm backdrop-blur-sm">
                     <svg className="w-4 h-4 text-[#1BAA5A]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"></path></svg>
                     <span>{item}</span>
                   </div>
               ))}
            </div>

          </div>
        </div>
      </div>

      {/* 2. JOGI NYILATKOZAT (Important Notice) - EZT KÉRTE, HOGY LEGYEN NAGYOBB */}
      <div className="container mx-auto px-4 mb-8">
        <div className="bg-amber-50 border-l-4 border-amber-500 rounded-r-xl p-5 md:p-6 shadow-sm">
          <div className="flex items-start gap-4">
            
            {/* Figyelmeztető ikon */}
            <div className="bg-amber-100 p-2 rounded-full flex-shrink-0 mt-1 hidden sm:block">
                <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
            </div>

            <div className="space-y-2">
                <h4 className="text-amber-800 font-bold text-base uppercase tracking-wide flex items-center gap-2">
                    <svg className="w-5 h-5 sm:hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
                    Important Notice
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed text-justify md:text-left">
                  We are an independent ticket reseller and experience provider. This website is not affiliated with, sponsored by, authorized by, or operated by the Louvre Museum, the Eiffel Tower/SETE, or Bateaux Parisiens. Tickets are sourced via official or authorized channels. Prices shown may include a reseller service fee (e.g., for early availability, secure processing, customer support, and digital materials such as guides). Trademarks, logos, and official names remain the property of their respective owners and are used for identification purposes only, without any intent to imply endorsement or official status.
                </p>
            </div>
          </div>
        </div>
      </div>

      {/* 3. ALJA: Linkek */}
      <div className="container mx-auto px-4 border-t border-gray-200 pt-6 flex flex-col-reverse md:flex-row justify-between items-center gap-4 text-xs md:text-sm text-gray-500">
        
        <p className="font-medium text-center md:text-left">© 2025 AccessToParis.com. All rights reserved.</p>

        <div className="flex flex-col sm:flex-row items-center gap-4 md:gap-8">
          <div className="flex gap-4 md:gap-6 font-semibold">
            <Link href="/privacy-policy" className="hover:text-[#003399] transition-colors">Privacy Policy</Link>
            <Link href="/terms-and-conditions" className="hover:text-[#003399] transition-colors">Terms of Service</Link>
            <Link href="/cookie-policy-eu" className="hover:text-[#003399] transition-colors">Cookies</Link>
          </div>

          {/* NYELV VÁLASZTÓ (Kicsit nagyobb) */}
          <div className="flex items-center gap-2 bg-white rounded-full px-3 py-1 border border-gray-200 shadow-sm hover:border-gray-300 transition cursor-pointer">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2" className="w-4 h-auto rounded-[2px] shadow-sm">
              <rect width="1" height="2" fill="#0055A4"/>
              <rect width="1" height="2" x="1" fill="#FFFFFF"/>
              <rect width="1" height="2" x="2" fill="#EF4135"/>
            </svg>
            <span className="font-bold text-slate-700 text-xs">FR - Paris</span>
          </div>
        </div>

      </div>

    </footer>
  );
};

export default Footer;