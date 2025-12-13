"use client";

import React, { useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import Link from 'next/link';
import { 
  CheckCircle, 
  Mail, 
  Calendar, 
  Users, 
  ShieldCheck, 
  Clock, 
  Smartphone, 
  MapPin, 
  HelpCircle,
  ChevronRight
} from "lucide-react";

// TARTALOM KOMPONENS
function SuccessContent() {
  const searchParams = useSearchParams();
  
  const productName = searchParams.get('productName') || "Ticket Booking";
  const date = searchParams.get('date');
  const time = searchParams.get('time');
  const guests = searchParams.get('guests') || "1";
  const email = searchParams.get('email') || "your email";
  const total = searchParams.get('total') || "0";
  const orderId = searchParams.get('orderId') || `ORD-${Math.floor(Math.random() * 100000)}`; 

  // --- GOOGLE ADS TRACKING ---
  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'conversion', {
          'send_to': 'AW-XXXXXXXX/YYYYYYYY', // <--- IDE A KÓDOD
          'value': parseFloat(total),        
          'currency': 'EUR',                 
          'transaction_id': orderId          
      });
    }
  }, [total, orderId]);

  const formattedDate = date ? new Date(date).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' }) : "Selected Date";

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 font-sans">
      <Header />

      <main className="flex-grow py-12 px-4 md:py-20 mt-16">
        <div className="container mx-auto max-w-3xl">
          
          {/* 1. SIKER KÁRTYA */}
          <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden mb-8">
            
            {/* Zöld Fejléc */}
            <div className="bg-[#1BAA5A] p-8 text-center text-white relative overflow-hidden">
               <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
               <div className="relative z-10">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg animate-[bounce_1s_ease-in-out_1]">
                    <CheckCircle className="w-8 h-8 text-[#1BAA5A]" strokeWidth={3} />
                  </div>
                  <h1 className="text-2xl md:text-3xl font-serif font-bold mb-2">Booking Confirmed!</h1>
                  <p className="text-white/90 font-medium">Your order has been processed successfully.</p>
               </div>
            </div>

            <div className="p-6 md:p-8">
              
              {/* ORDER SUMMARY */}
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 mb-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4 border-b border-slate-200 pb-4">
                   <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Product</p>
                      <h3 className="text-slate-900 font-bold text-lg flex items-center gap-2">
                        {productName}
                        <ShieldCheck size={18} className="text-[#1BAA5A]" />
                      </h3>
                   </div>
                   <div className="text-left md:text-right">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Order ID</p>
                      <p className="text-slate-700 font-mono text-sm">{orderId}</p>
                   </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                   <div>
                      <p className="text-slate-400 text-xs mb-1">Date</p>
                      <div className="flex items-center gap-2 font-medium text-slate-700">
                         <Calendar size={16} className="text-[#003399]" /> {formattedDate}
                      </div>
                   </div>
                   {time && (
                   <div>
                      <p className="text-slate-400 text-xs mb-1">Entry Time</p>
                      <div className="flex items-center gap-2 font-medium text-slate-700">
                         <Clock size={16} className="text-[#003399]" /> {time}
                      </div>
                   </div>
                   )}
                   <div>
                      <p className="text-slate-400 text-xs mb-1">Guests</p>
                      <div className="flex items-center gap-2 font-medium text-slate-700">
                         <Users size={16} className="text-[#003399]" /> {guests} People
                      </div>
                   </div>
                </div>
              </div>

              {/* 2. "WHAT HAPPENS NEXT" (BIZALOMÉPÍTÉS) */}
              <div className="mb-8">
                <h3 className="font-bold text-slate-900 mb-4 text-center">What happens next?</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                   {/* Step 1 */}
                   <div className="bg-blue-50 p-4 rounded-xl text-center border border-blue-100">
                      <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mx-auto mb-3 shadow-sm text-[#003399]">
                         <Mail size={20} />
                      </div>
                      <h4 className="font-bold text-sm text-slate-900 mb-1">Check Email</h4>
                      <p className="text-xs text-slate-500">Tickets sent to <span className="font-bold text-[#003399]">{email}</span></p>
                   </div>
                   {/* Step 2 */}
                   <div className="bg-blue-50 p-4 rounded-xl text-center border border-blue-100">
                      <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mx-auto mb-3 shadow-sm text-[#003399]">
                         <Smartphone size={20} />
                      </div>
                      <h4 className="font-bold text-sm text-slate-900 mb-1">No Printing</h4>
                      <p className="text-xs text-slate-500">Just download the PDF to your phone.</p>
                   </div>
                   {/* Step 3 */}
                   <div className="bg-blue-50 p-4 rounded-xl text-center border border-blue-100">
                      <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mx-auto mb-3 shadow-sm text-[#003399]">
                         <MapPin size={20} />
                      </div>
                      <h4 className="font-bold text-sm text-slate-900 mb-1">Go to Entry</h4>
                      <p className="text-xs text-slate-500">Scan code directly at the monument entrance.</p>
                   </div>
                </div>
              </div>

              {/* Gombok */}
              <Link href="/" className="block w-full bg-[#003399] hover:bg-[#002a80] text-white text-center font-bold py-4 rounded-xl transition shadow-md hover:shadow-lg flex items-center justify-center gap-2 mb-6">
                 Book Another Activity <ChevronRight size={18} />
              </Link>

              {/* 3. CONTACT / SUPPORT BOX */}
              <div className="bg-slate-900 rounded-xl p-6 text-white flex flex-col md:flex-row items-center justify-between gap-4">
                 <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                       <HelpCircle className="w-6 h-6 text-[#1BAA5A]" />
                    </div>
                    <div>
                       <h4 className="font-bold text-lg">Need help?</h4>
                       <p className="text-white/60 text-sm">We are here to assist you 24/7.</p>
                    </div>
                 </div>
                 <div className="text-center md:text-right">
                    <p className="text-xs text-white/40 uppercase font-bold tracking-wider mb-1">Customer Support Email</p>
                    <a href="mailto:info@accesstoparis.com" className="text-lg md:text-xl font-bold hover:text-[#1BAA5A] transition underline decoration-[#1BAA5A] underline-offset-4">
                       info@accesstoparis.com
                    </a>
                 </div>
              </div>

            </div>
          </div>

          {/* 4. FAQ SECTION (Post-Purchase kérdések) */}
          <div className="max-w-2xl mx-auto">
             <h3 className="font-serif font-bold text-xl text-slate-900 mb-4 text-center">Frequently Asked Questions</h3>
             <div className="space-y-3">
                
                {/* Q1 */}
                <details className="group bg-white border border-slate-200 rounded-xl overflow-hidden cursor-pointer open:ring-2 open:ring-blue-100">
                   <summary className="flex items-center justify-between p-4 font-bold text-slate-800">
                      I haven't received my email yet.
                      <ChevronRight size={16} className="text-slate-400 transition-transform group-open:rotate-90" />
                   </summary>
                   <div className="px-4 pb-4 text-sm text-slate-600 leading-relaxed">
                      Please check your <strong>Spam or Junk folder</strong>. Sometimes automated emails end up there. If you still can't find it after 10 minutes, please contact us at info@accesstoparis.com with your Order ID.
                   </div>
                </details>

                {/* Q2 */}
                <details className="group bg-white border border-slate-200 rounded-xl overflow-hidden cursor-pointer open:ring-2 open:ring-blue-100">
                   <summary className="flex items-center justify-between p-4 font-bold text-slate-800">
                      Do I need to print my tickets?
                      <ChevronRight size={16} className="text-slate-400 transition-transform group-open:rotate-90" />
                   </summary>
                   <div className="px-4 pb-4 text-sm text-slate-600 leading-relaxed">
                      <strong>No, you don't.</strong> We are eco-friendly! Simply show the PDF ticket on your smartphone at the entrance. Just make sure your battery is charged.
                   </div>
                </details>

                {/* Q3 */}
                <details className="group bg-white border border-slate-200 rounded-xl overflow-hidden cursor-pointer open:ring-2 open:ring-blue-100">
                   <summary className="flex items-center justify-between p-4 font-bold text-slate-800">
                      Where do I go now?
                      <ChevronRight size={16} className="text-slate-400 transition-transform group-open:rotate-90" />
                   </summary>
                   <div className="px-4 pb-4 text-sm text-slate-600 leading-relaxed">
                      Since this is a self-guided digital ticket, you can go directly to the monument's security entrance at your selected time. The specific entrance details are included in your ticket email.
                   </div>
                </details>

             </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}

// SUSPENSE WRAPPER
export default function SuccessPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-screen bg-white">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#003399]"></div>
      </div>
    }>
      <SuccessContent />
    </Suspense>
  );
}