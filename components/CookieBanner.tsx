"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Cookie, X, Check } from "lucide-react";

export default function CookieBanner() {
  const [showBanner, setShowBanner] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie_consent");
    if (!consent) {
      // 1.5 másodperc után jelenik meg
      const timer = setTimeout(() => setShowBanner(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleChoice = (accepted: boolean) => {
    setIsClosing(true); // Bezáró animáció start
    setTimeout(() => {
        if (typeof window !== "undefined" && (window as any).gtag) {
          (window as any).gtag("consent", "update", {
            ad_storage: accepted ? "granted" : "denied",
            ad_user_data: accepted ? "granted" : "denied",
            ad_personalization: accepted ? "granted" : "denied",
            analytics_storage: accepted ? "granted" : "denied",
          });
        }
        localStorage.setItem("cookie_consent", accepted ? "granted" : "denied");
        setShowBanner(false);
    }, 500); // Megvárjuk az animáció végét
  };

  if (!showBanner) return null;

  return (
    // ITT A LÉNYEG: animate-in slide-in-from-bottom-20
    <div className={`fixed bottom-0 left-0 right-0 z-[100] p-4 md:p-6 transition-all duration-500 ease-out transform 
        ${isClosing 
            ? 'opacity-0 translate-y-10' // Kifelé (Exit)
            : 'opacity-100 translate-y-0 animate-in slide-in-from-bottom-20 duration-1000 ease-out' // Befelé (Enter)
        }`}>
      
      <div className="max-w-5xl mx-auto bg-white/95 backdrop-blur-md shadow-[0_8px_30px_rgb(0,0,0,0.12)] rounded-2xl p-5 md:p-6 flex flex-col lg:flex-row gap-5 lg:items-center justify-between border-none">
        
        <div className="flex-1">
          <div className="flex items-center gap-2.5 mb-2">
             <div className="text-[#003399]">
                <Cookie size={22} strokeWidth={2.5} />
             </div>
             <h3 className="font-serif font-bold text-slate-900 text-lg">We use cookies</h3>
          </div>
          <p className="text-slate-600 text-sm leading-relaxed">
            We use cookies to enhance your experience, analyze site traffic, and personalize content. 
            By clicking "Accept All", you allow us to provide a better experience.
            Read our <Link href="/privacy-policy" className="text-[#003399] font-bold hover:underline">Privacy Policy</Link> and <Link href="/cookie-policy-eu" className="text-[#003399] font-bold hover:underline">Cookie Policy</Link>.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto shrink-0 pt-2 lg:pt-0">
          <button
            onClick={() => handleChoice(false)}
            className="px-6 py-3.5 rounded-xl bg-slate-100 text-slate-600 font-bold text-sm hover:bg-slate-200 transition flex items-center justify-center gap-2 w-full sm:w-auto"
          >
            <X size={16} /> Decline
          </button>
          
          <button
            onClick={() => handleChoice(true)}
            className="px-8 py-3.5 rounded-xl bg-[#003399] text-white font-bold text-sm shadow-lg shadow-blue-900/20 hover:bg-[#002a80] hover:scale-[1.02] transition flex items-center justify-center gap-2 w-full sm:w-auto transform active:scale-95"
          >
            <Check size={16} strokeWidth={3} /> Accept All
          </button>
        </div>

      </div>
    </div>
  );
}