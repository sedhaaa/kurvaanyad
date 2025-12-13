"use client";

import React from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { Cookie, ShieldCheck, BarChart3, Megaphone, Settings, Check, Info } from "lucide-react";

export default function CookiePolicyPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white font-sans text-slate-900">
      <Header />

      {/* --- HERO HEADER --- */}
      {/* Teljesen fehér, semmi alsó vonal */}
      <div className="bg-white pt-32 pb-10 md:pt-40 md:pb-12">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#003399] uppercase tracking-wider mb-4">
            <Cookie size={16} />
            EU Cookie Policy
          </div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-4">
            Cookie Policy
          </h1>
          <p className="text-slate-500 font-medium">
            Last updated: <span className="text-slate-900">23 August 2025</span>
          </p>
        </div>
      </div>

      {/* --- MAIN CONTENT --- */}
      <main className="flex-grow container mx-auto px-4 py-8 max-w-3xl">
        
        <div className="space-y-16">

            {/* 1. Intro */}
            <section>
                <p className="text-lg text-slate-700 leading-relaxed">
                    This Cookie Policy explains how <strong>accesstoparis.com</strong> ("we", "us", or "our") uses cookies and similar technologies to recognize you when you visit our website. It explains what these technologies are and why we use them, as well as your rights to control our use of them.
                </p>
            </section>

            {/* 2. What are cookies */}
            <section>
                <h2 className="text-2xl font-serif font-bold text-slate-900 flex items-center gap-3 mb-4">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 text-sm text-slate-500 font-sans">1</span>
                    What are cookies?
                </h2>
                <p className="text-slate-600 leading-relaxed mb-6">
                    Cookies are small data files that are placed on your computer or mobile device when you visit a website. Cookies are widely used by website owners in order to make their websites work, or to work more efficiently, as well as to provide reporting information.
                </p>
                {/* Itt sincs már háttérszín, csak ikon jelzi, hogy ez info */}
                <div className="flex gap-4 text-sm text-slate-600 italic">
                    <Info className="w-5 h-5 text-[#003399] shrink-0 mt-0.5"/>
                    <p>Cookies set by the website owner are called "first-party cookies". Cookies set by parties other than the website owner are called "third-party cookies".</p>
                </div>
            </section>

            {/* 3. Types of Cookies */}
            <section>
                <h2 className="text-2xl font-serif font-bold text-slate-900 flex items-center gap-3 mb-8">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 text-sm text-slate-500 font-sans">2</span>
                    Cookies we use
                </h2>

                <div className="space-y-10">
                    {/* Essential */}
                    <div>
                        <div className="flex items-center gap-3 mb-3">
                            <ShieldCheck size={24} className="text-green-600"/>
                            <h3 className="text-lg font-bold text-slate-900 m-0">Strictly Necessary Cookies</h3>
                        </div>
                        <p className="text-sm text-slate-600 mb-3 leading-relaxed">
                            These cookies are essential for you to browse the website and use its features (checkout, cart). We do not need your consent to use these cookies.
                        </p>
                        <div className="text-xs text-slate-400 font-mono">
                            Provider: Stripe, AccessToParis • Purpose: Security, Cart
                        </div>
                    </div>

                    {/* Analytics */}
                    <div>
                        <div className="flex items-center gap-3 mb-3">
                            <BarChart3 size={24} className="text-blue-600"/>
                            <h3 className="text-lg font-bold text-slate-900 m-0">Analytics & Performance</h3>
                        </div>
                        <p className="text-sm text-slate-600 mb-3 leading-relaxed">
                            Collects anonymous data on how you use our website (pages visited, clicks) to help us improve user experience.
                        </p>
                        <div className="text-xs text-slate-400 font-mono">
                            Provider: Google Analytics (GA4) • Purpose: Statistics
                        </div>
                    </div>

                    {/* Marketing */}
                    <div>
                        <div className="flex items-center gap-3 mb-3">
                            <Megaphone size={24} className="text-purple-600"/>
                            <h3 className="text-lg font-bold text-slate-900 m-0">Marketing & Advertising</h3>
                        </div>
                        <p className="text-sm text-slate-600 mb-3 leading-relaxed">
                            Tracks activity to deliver relevant ads and measure campaign performance. Only active with your consent.
                        </p>
                        <div className="text-xs text-slate-400 font-mono">
                            Provider: Google Ads • Purpose: Remarketing
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. Managing Cookies */}
            <section>
                <h2 className="text-2xl font-serif font-bold text-slate-900 flex items-center gap-3 mb-4">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 text-sm text-slate-500 font-sans">3</span>
                    Control cookies
                </h2>
                <p className="text-slate-600 leading-relaxed mb-6">
                    You have the right to decide whether to accept or reject cookies. You can exercise your cookie rights by setting your preferences via our banner or your browser.
                </p>
                
                <button 
                    onClick={() => {
                        if(typeof window !== 'undefined') {
                            localStorage.removeItem('cookie_consent');
                            window.location.reload();
                        }
                    }}
                    className="flex items-center justify-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-slate-800 transition w-full md:w-auto"
                >
                    <Settings size={18} /> Update Cookie Preferences
                </button>
            </section>

            {/* 5. Google Consent Mode */}
            <section>
                <h2 className="text-2xl font-serif font-bold text-slate-900 flex items-center gap-3 mb-6">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 text-sm text-slate-500 font-sans">4</span>
                    Google Consent Mode v2
                </h2>
                <p className="text-slate-600 mb-6">
                    We support Google Consent Mode v2 to ensure your privacy choices are respected when sending data to Google.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex items-start gap-3">
                        <Check size={20} className="text-green-600 mt-0.5 shrink-0"/>
                        <div><strong className="text-slate-900 text-sm">analytics_storage</strong><p className="text-xs text-slate-500 mt-1">Controls whether analytics cookies can be stored.</p></div>
                    </div>
                    <div className="flex items-start gap-3">
                        <Check size={20} className="text-green-600 mt-0.5 shrink-0"/>
                        <div><strong className="text-slate-900 text-sm">ad_storage</strong><p className="text-xs text-slate-500 mt-1">Controls whether marketing cookies can be stored.</p></div>
                    </div>
                </div>
            </section>

            {/* Contact */}
            <section className="mt-16 text-center border-t border-slate-100 pt-12">
                <h3 className="font-serif font-bold text-slate-900 text-xl mb-2">Questions?</h3>
                <p className="text-slate-600 mb-4">
                    If you have any questions about our use of cookies, please email us at:
                </p>
                <a href="mailto:info@accesstoparis.com" className="text-[#003399] font-bold text-lg hover:underline">
                    info@accesstoparis.com
                </a>
            </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}