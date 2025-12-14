import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ShieldAlert, CheckCircle2, Mail } from "lucide-react"; // Facebook, Instagram kivéve

const Footer = () => {
  return (
    // PADDING: pt-12 pb-10, hogy ne vágja le az alját
    <footer className="bg-slate-50 pt-12 pb-10 font-sans border-t border-slate-100">
      
      {/* 1. PRÉMIUM BANNER */}
      <div className="container mx-auto px-4 mb-12">
        <div className="relative rounded-xl overflow-hidden shadow-lg group transform transition-all duration-500 hover:shadow-xl hover:-translate-y-0.5">
          
          {/* HÁTTÉR */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0055A4] via-white to-[#EF4135] opacity-90 group-hover:opacity-100 transition-opacity duration-700"></div>
          <div className="absolute inset-0 bg-slate-900/85 backdrop-blur-[2px]"></div>

          {/* TARTALOM */}
          <div className="relative z-10 p-8 md:p-10 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
            
            {/* Bal oldal: LOGÓ + Brand */}
            <div className="flex flex-col sm:flex-row items-center gap-6 w-full lg:w-auto">
              <Link href="/" className="flex-shrink-0 transition-transform hover:scale-105 block">
                 <div className="relative h-12 w-48">
                    <Image 
                        src="https://i.imgur.com/2zLxsK8.png"
                        alt="Access To Paris Logo"
                        fill
                        className="object-contain brightness-0 invert"
                        sizes="(max-width: 768px) 100vw, 33vw"
                    />
                 </div>
              </Link>
              
              <div className="hidden sm:block w-px h-12 bg-white/20"></div> 
              
              <div className="max-w-md">
                <h3 className="text-xl font-bold text-white leading-tight mb-2">
                  The Paris Experience, <span className="text-blue-300">Upgraded.</span>
                </h3>
                <p className="text-slate-300 text-sm font-medium">
                  Partner tickets without the queue.
                </p>
              </div>
            </div>

            {/* Jobb oldal: Trust Badges */}
            <div className="flex flex-wrap justify-center gap-3 w-full lg:w-auto">
               {["Instant Tickets", "24/7 Support", "Secure Payment"].map((item, idx) => (
                   <div key={idx} className="flex items-center gap-2 text-white bg-white/10 px-4 py-2.5 rounded-xl text-sm font-semibold border border-white/10 shadow-sm backdrop-blur-sm whitespace-nowrap hover:bg-white/20 transition-colors">
                     <CheckCircle2 size={16} className="text-[#1BAA5A]" strokeWidth={3} />
                     <span>{item}</span>
                   </div>
               ))}
            </div>

          </div>
        </div>
      </div>

      {/* 2. LINKEK ÉS INFÓK */}
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-10 gap-x-6 mb-12">
            
            {/* Brand Column */}
            <div className="col-span-2 md:col-span-1">
                <div className="relative h-8 w-36 mb-4">
                    <Image 
                        src="https://i.imgur.com/2zLxsK8.png"
                        alt="Access To Paris Logo"
                        fill
                        className="object-contain object-left"
                    />
                </div>
                <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
                    We connect travelers with the world's most visited monuments. Skip the line and make memories.
                </p>
                {/* Social ikonok kivéve */}
            </div>

            {/* Links Column */}
            <div>
                <h4 className="font-bold text-slate-900 mb-4 text-base">Explore</h4>
                <ul className="space-y-3 text-sm text-slate-600 font-medium">
                    <li><Link href="/" className="hover:text-[#003399] transition-colors">Home</Link></li>
                    <li><Link href="/louvre-museum-tickets" className="hover:text-[#003399] transition-colors">Louvre Museum</Link></li>
                    <li><Link href="/eiffel-tower-tickets" className="hover:text-[#003399] transition-colors">Eiffel Tower</Link></li>
                    <li><Link href="/versailles-tickets" className="hover:text-[#003399] transition-colors">Versailles Palace</Link></li>
                </ul>
            </div>

            {/* Legal Column */}
            <div>
                <h4 className="font-bold text-slate-900 mb-4 text-base">Legal</h4>
                <ul className="space-y-3 text-sm text-slate-600 font-medium">
                    <li><Link href="/privacy-policy" className="hover:text-[#003399] transition-colors">Privacy Policy</Link></li>
                    <li><Link href="/cookie-policy-eu" className="hover:text-[#003399] transition-colors">Cookie Policy</Link></li>
                    <li><Link href="/terms" className="hover:text-[#003399] transition-colors">Terms and Conditions</Link></li>
                </ul>
            </div>

            {/* Contact Column */}
            <div>
                <h4 className="font-bold text-slate-900 mb-4 text-base">Contact</h4>
                <ul className="space-y-3 text-sm text-slate-600">
                    <li className="flex gap-3 items-center">
                        <Mail size={16} className="text-[#003399] shrink-0"/> 
                        <a href="mailto:info@accesstoparis.com" className="hover:text-[#003399] transition font-medium">info@accesstoparis.com</a>
                    </li>
                </ul>
            </div>
        </div>

        {/* 3. LEGAL BOX + COPYRIGHT */}
        <div className="border-t border-slate-200 pt-8 pb-4">
            
            {/* Disclaimer Box - NAGY BETŰS */}
            <div className="bg-white border-l-4 border-amber-400 rounded-r-xl p-6 mb-8 shadow-sm flex flex-col md:flex-row gap-5 items-start">
                <ShieldAlert className="text-amber-500 shrink-0 mt-1" size={28} />
                <div className="space-y-2">
                    <p className="text-sm font-bold text-slate-900 uppercase tracking-wide">Important Notice</p>
                    <p className="text-base text-slate-700 leading-relaxed text-justify font-medium">
                        We are an independent ticket reseller and experience provider. This website is not affiliated with, sponsored by, authorized by, or operated by the Louvre Museum, the Eiffel Tower/SETE, or Bateaux Parisiens. Tickets are sourced via official or authorized channels. Prices shown may include a reseller service fee. Trademarks, logos, and official names remain the property of their respective owners and are used for identification purposes only.
                    </p>
                </div>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-bold text-slate-400 uppercase tracking-wider">
                <p>© {new Date().getFullYear()} AccessToParis.com</p>
                
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                    <span>System Operational</span>
                </div>
            </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;