"use client";

import React, { useState } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { Mail, MessageSquare, Clock, Send, CheckCircle2, AlertCircle, ChevronDown, HelpCircle } from "lucide-react";

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");

    const form = e.currentTarget;
    const data = new FormData(form);

    // --- FORMSPREE BEKÖTÉS ---
    // Ide másold vissza a SAJÁT kódodat!
    const FORMSPREE_ENDPOINT = "https://formspree.io/f/KODOD_HELYE";

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: data,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  }

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 font-sans text-slate-900">
      <Header />

      {/* --- HERO HEADER (MOBIL OPTIMALIZÁLVA) --- */}
      {/* pt-28 mobilon (kisebb), pt-40 desktopon */}
      <div className="bg-[#0f172a] text-white pt-28 pb-12 md:pt-40 md:pb-24 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#003399]/20 to-transparent pointer-events-none"></div>
        
        <div className="container mx-auto px-4 max-w-4xl text-center relative z-10">
           <div className="inline-flex items-center gap-2 text-[10px] md:text-xs font-bold text-blue-200 uppercase tracking-wider mb-3 bg-white/10 px-3 py-1 rounded-full border border-white/10 backdrop-blur-sm">
            <MessageSquare size={14} />
            Support Center
          </div>
          {/* Kisebb cím mobilon (text-3xl) */}
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-3 leading-tight">
            How can we help?
          </h1>
          <p className="text-slate-300 font-medium max-w-xl mx-auto text-sm md:text-base leading-relaxed px-2">
            Have questions about your tickets? We are here to help. <br className="hidden md:block"/>
            Fill out the form below or send us an email.
          </p>
        </div>
      </div>

      {/* --- CONTENT (FELHÚZVA) --- */}
      {/* -mt-8 mobilon (kevésbé lóg bele), -mt-16 desktopon */}
      <main className="flex-grow container mx-auto px-4 pb-12 -mt-8 md:-mt-16 relative z-20 max-w-6xl">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
            
            {/* BAL OSZLOP: Infók */}
            <div className="lg:col-span-5 space-y-5 md:space-y-6">
                
                {/* INFO CARD - Mobilon p-5 padding */}
                <div className="bg-white rounded-2xl p-5 md:p-8 shadow-xl shadow-slate-200/50 border border-slate-100">
                    <h3 className="font-serif font-bold text-lg md:text-xl text-slate-900 mb-5 flex items-center gap-2">
                        Get in touch
                    </h3>
                    
                    <div className="space-y-5 md:space-y-6">
                        <div className="flex gap-4 group">
                            <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-50 rounded-xl flex items-center justify-center text-[#003399] group-hover:bg-[#003399] group-hover:text-white transition-colors duration-300 shrink-0">
                                <Mail size={20} className="md:w-[22px] md:h-[22px]" />
                            </div>
                            <div>
                                <p className="text-sm font-bold text-slate-900">Email Us</p>
                                <a href="mailto:info@accesstoparis.com" className="text-slate-600 hover:text-[#003399] transition text-sm font-medium break-all">
                                    info@accesstoparis.com
                                </a>
                                <p className="text-xs text-slate-400 mt-0.5">Best for specific ticket inquiries.</p>
                            </div>
                        </div>

                        <div className="flex gap-4 group">
                            <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-50 rounded-xl flex items-center justify-center text-[#003399] group-hover:bg-[#003399] group-hover:text-white transition-colors duration-300 shrink-0">
                                <Clock size={20} className="md:w-[22px] md:h-[22px]" />
                            </div>
                            <div>
                                <p className="text-sm font-bold text-slate-900">Response Time</p>
                                <p className="text-slate-600 text-sm font-medium">Usually within 2-4 hours</p>
                                <p className="text-xs text-slate-400 mt-0.5">9:00 AM - 6:00 PM (CET)</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* FAQ Snippet */}
                <div className="space-y-3">
                     <div className="flex items-center gap-2 text-slate-500 text-[10px] md:text-xs font-bold uppercase tracking-wider px-2">
                        <HelpCircle size={14} /> Common Questions
                     </div>
                     {[
                         { q: "Where are my tickets?", a: "Tickets are sent automatically via email. Please check your Spam/Junk folder." },
                         { q: "Can I cancel my booking?", a: "You can cancel for a full refund up to 24 hours before your scheduled time slot." }
                     ].map((item, i) => (
                        <details key={i} className="group bg-white border border-slate-100 rounded-xl overflow-hidden cursor-pointer shadow-sm hover:shadow-md transition-all">
                            <summary className="flex items-center justify-between p-4 font-bold text-xs md:text-sm text-slate-800 hover:bg-slate-50 transition">
                                {item.q}
                                <ChevronDown size={16} className="text-slate-400 transition-transform group-open:rotate-180 shrink-0 ml-2" />
                            </summary>
                            <div className="px-4 pb-4 text-xs text-slate-600 leading-relaxed bg-slate-50/50">
                                {item.a}
                            </div>
                        </details>
                     ))}
                </div>

            </div>

            {/* JOBB OSZLOP: Form */}
            <div className="lg:col-span-7">
                {/* Mobilon p-5 padding */}
                <div className="bg-white rounded-3xl p-5 md:p-10 shadow-xl shadow-slate-200/50 border border-slate-100 h-full">
                    
                    {status === "success" ? (
                        <div className="text-center py-20 flex flex-col items-center justify-center h-full">
                            <div className="w-16 h-16 md:w-20 md:h-20 bg-green-50 text-green-600 rounded-full flex items-center justify-center mb-6 animate-in zoom-in duration-300">
                                <CheckCircle2 size={32} className="md:w-10 md:h-10" />
                            </div>
                            <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-2">Message Sent!</h3>
                            <p className="text-slate-500 mb-8 max-w-xs mx-auto text-sm md:text-base">We have received your message and will get back to you shortly.</p>
                            <button onClick={() => setStatus("idle")} className="text-[#003399] font-bold hover:underline bg-blue-50 px-6 py-2 rounded-full text-sm">
                                Send another message
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6">
                            <h3 className="font-serif font-bold text-lg md:text-xl text-slate-900 mb-1">Send a Message</h3>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
                                <div>
                                    <label htmlFor="name" className="block text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">Your Name</label>
                                    <input 
                                        type="text" 
                                        name="name" 
                                        id="name"
                                        required
                                        // text-base a mobilon (iOS zoom ellen), text-sm desktopon
                                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-base md:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#003399]/20 focus:border-[#003399] transition font-medium"
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">Email Address</label>
                                    <input 
                                        type="email" 
                                        name="email" 
                                        id="email"
                                        required
                                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-base md:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#003399]/20 focus:border-[#003399] transition font-medium"
                                        placeholder="john@example.com"
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="orderId" className="block text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">Order ID <span className="text-slate-300 font-normal normal-case">(Optional)</span></label>
                                <input 
                                    type="text" 
                                    name="orderId" 
                                    id="orderId"
                                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-base md:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#003399]/20 focus:border-[#003399] transition font-medium"
                                    placeholder="e.g. LVR-12345"
                                />
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">Message</label>
                                <textarea 
                                    name="message" 
                                    id="message"
                                    rows={5}
                                    required
                                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-base md:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#003399]/20 focus:border-[#003399] transition resize-none font-medium"
                                    placeholder="How can we help you?"
                                ></textarea>
                            </div>

                            {status === "error" && (
                                <div className="flex items-center gap-3 text-red-600 bg-red-50 p-3 md:p-4 rounded-xl text-xs md:text-sm border border-red-100">
                                    <AlertCircle size={20} className="shrink-0" />
                                    <span>Something went wrong. Please check your connection or try again later.</span>
                                </div>
                            )}

                            <button 
                                type="submit" 
                                disabled={status === "submitting"}
                                className="w-full bg-[#003399] text-white font-bold py-3 md:py-4 rounded-xl shadow-lg shadow-blue-900/10 hover:shadow-blue-900/20 hover:bg-[#002a80] hover:-translate-y-0.5 transition-all active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm md:text-base"
                            >
                                {status === "submitting" ? (
                                    <>Processing...</>
                                ) : (
                                    <>Send Message <Send size={18} /></>
                                )}
                            </button>
                        </form>
                    )}
                </div>
            </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}