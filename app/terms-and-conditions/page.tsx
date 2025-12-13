"use client";

import React from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { ScrollText, CalendarClock, AlertTriangle, CreditCard, Mail, Scale, Info, CheckCircle2, FileX, Truck } from "lucide-react";

export default function TermsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white font-sans text-slate-900">
      <Header />

      {/* --- HERO HEADER (Mobil: kisebb padding és betűk) --- */}
      <div className="bg-white pt-24 pb-8 md:pt-40 md:pb-12">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 text-[10px] md:text-xs font-bold text-[#003399] uppercase tracking-wider mb-3 shadow-sm bg-slate-50 px-3 py-1 rounded-full">
            <ScrollText size={14} />
            Legal Agreement
          </div>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-slate-900 mb-3">
            Terms and Conditions
          </h1>
          <p className="text-slate-500 font-medium text-sm md:text-base">
            Last updated: <span className="text-slate-900">23 August 2025</span>
          </p>
        </div>
      </div>

      {/* --- MAIN CONTENT (Mobil: kisebb gap) --- */}
      <main className="flex-grow container mx-auto px-4 py-6 md:py-12 max-w-3xl">
        
        {/* space-y-10 mobilon, 16 desktopon */}
        <div className="space-y-10 md:space-y-16">

            {/* 1. INTRODUCTION */}
            <section>
                <div className="flex items-center gap-3 mb-3 md:mb-4">
                    <span className="flex items-center justify-center w-7 h-7 md:w-8 md:h-8 rounded-full bg-slate-100 text-xs md:text-sm font-bold text-slate-500 shrink-0">1</span>
                    <h2 className="text-xl md:text-2xl font-serif font-bold text-slate-900">Introduction</h2>
                </div>
                <p className="text-slate-600 leading-relaxed text-base md:text-lg">
                    These Terms and Conditions (“T&C”) govern the use of services and the purchase of products offered by <strong>Andras Toth (individual entrepreneur)</strong>. By using our services or purchasing from us, you (“Customer”) agree to be bound by these terms.
                </p>
            </section>

            {/* 2. BOOKINGS & CANCELLATIONS */}
            <section>
                <div className="flex items-center gap-3 mb-4 md:mb-6">
                    <span className="flex items-center justify-center w-7 h-7 md:w-8 md:h-8 rounded-full bg-slate-100 text-xs md:text-sm font-bold text-slate-500 shrink-0">2</span>
                    <h2 className="text-xl md:text-2xl font-serif font-bold text-slate-900">Bookings & Cancellations</h2>
                </div>
                
                {/* Mobilon p-5, Desktopon p-8 */}
                <div className="bg-slate-50 rounded-2xl p-5 md:p-8 space-y-4">
                    <div className="flex gap-3 md:gap-4 items-start">
                        <CheckCircle2 className="text-green-600 shrink-0 mt-0.5" size={18} />
                        <p className="text-slate-700 text-sm leading-relaxed"><strong>Advance Booking:</strong> All bookings must be made in advance and are subject to availability.</p>
                    </div>
                    <div className="flex gap-3 md:gap-4 items-start">
                        <CalendarClock className="text-[#003399] shrink-0 mt-0.5" size={18} />
                        <p className="text-slate-700 text-sm leading-relaxed"><strong>24-Hour Rule:</strong> Cancellations are accepted only if requested at least <strong>24 hours</strong> before the scheduled arrival or service time. Rescheduling is also subject to this 24-hour notice.</p>
                    </div>
                    <div className="flex gap-3 md:gap-4 items-start">
                        <AlertTriangle className="text-amber-500 shrink-0 mt-0.5" size={18} />
                        <p className="text-slate-700 text-sm leading-relaxed"><strong>Late Cancellation:</strong> For cancellations made less than 24 hours in advance, the full fee may be charged.</p>
                    </div>
                </div>
            </section>

            {/* 3. EXTERNAL EVENTS */}
            <section>
                <div className="flex items-center gap-3 mb-3 md:mb-4">
                    <span className="flex items-center justify-center w-7 h-7 md:w-8 md:h-8 rounded-full bg-slate-100 text-xs md:text-sm font-bold text-slate-500 shrink-0">3</span>
                    <h2 className="text-xl md:text-2xl font-serif font-bold text-slate-900">External Events Disclaimer</h2>
                </div>
                <p className="text-slate-600 leading-relaxed mb-3 text-sm md:text-base">
                    We are not responsible for issues beyond our control, including but not limited to: road closures, attraction shutdowns, weather conditions, third-party restrictions or changes.
                </p>
                <div className="flex items-center gap-2 text-xs md:text-sm text-slate-500 italic bg-blue-50/50 p-2 rounded-lg">
                    <Info size={16} className="shrink-0"/>
                    <span>Such events do not qualify for automatic refunds.</span>
                </div>
            </section>

            {/* 4. REFUND POLICY */}
            <section>
                <div className="flex items-center gap-3 mb-4 md:mb-6">
                    <span className="flex items-center justify-center w-7 h-7 md:w-8 md:h-8 rounded-full bg-slate-100 text-xs md:text-sm font-bold text-slate-500 shrink-0">4</span>
                    <h2 className="text-xl md:text-2xl font-serif font-bold text-slate-900">Refund Policy</h2>
                </div>

                <div className="space-y-5 md:space-y-6">
                    {/* EU Law Notice */}
                    <div className="pl-4 border-l-4 border-amber-400">
                        <h3 className="font-bold text-slate-900 mb-1 text-xs md:text-sm uppercase tracking-wide">Right of Withdrawal Exception</h3>
                        <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
                            Tickets for leisure services provided on a specific date/time are <strong>not subject to the 14-day right of withdrawal</strong> under Directive 2011/83/EU, Article 16(l).
                        </p>
                    </div>

                    <ul className="space-y-3 text-slate-600 list-disc pl-5 leading-relaxed text-sm md:text-base">
                        <li>We offer <strong>free cancellation up to 24 hours</strong> before the scheduled time (unless otherwise stated on the product page).</li>
                        <li>After this period, tickets are <strong>non-refundable</strong>.</li>
                        <li>Refunds are only considered in justified and exceptional cases (e.g., defective items, mistakes caused by us).</li>
                        <li>Refund requests must be made within <strong>7 days</strong> of purchase at <a href="mailto:info@accesstoparis.com" className="text-[#003399] font-bold hover:underline break-all">info@accesstoparis.com</a>.</li>
                    </ul>
                </div>
            </section>

            {/* 5. PAYMENTS */}
            <section>
                <div className="flex items-center gap-3 mb-3 md:mb-4">
                    <span className="flex items-center justify-center w-7 h-7 md:w-8 md:h-8 rounded-full bg-slate-100 text-xs md:text-sm font-bold text-slate-500 shrink-0">5</span>
                    <h2 className="text-xl md:text-2xl font-serif font-bold text-slate-900">Payments</h2>
                </div>
                <div className="flex gap-3 md:gap-4 items-start text-slate-600 leading-relaxed text-sm md:text-base">
                    <CreditCard className="shrink-0 mt-1 text-slate-400" size={20} />
                    <div>
                        <p className="mb-2">All prices are listed in EUR and include applicable taxes unless otherwise stated.</p>
                        <p>Payments must be completed prior to receiving the product or service. We reserve the right to refuse service if payment has not been received or is disputed.</p>
                    </div>
                </div>
            </section>

            {/* 6. LIABILITY */}
            <section>
                <div className="flex items-center gap-3 mb-3 md:mb-4">
                    <span className="flex items-center justify-center w-7 h-7 md:w-8 md:h-8 rounded-full bg-slate-100 text-xs md:text-sm font-bold text-slate-500 shrink-0">6</span>
                    <h2 className="text-xl md:text-2xl font-serif font-bold text-slate-900">Liability</h2>
                </div>
                <p className="text-slate-600 leading-relaxed mb-2 text-sm md:text-base">
                    We are not liable for indirect, incidental, or consequential damages that may result from the use of our services. Our maximum liability is limited to the total amount paid by the customer for the specific service.
                </p>
                <p className="text-slate-600 leading-relaxed text-sm md:text-base">
                    Our liability does not extend to any loss or inconvenience resulting from the closure or unavailability of third-party venues.
                </p>
            </section>

            {/* 7. CHANGES */}
            <section>
                <div className="flex items-center gap-3 mb-3 md:mb-4">
                    <span className="flex items-center justify-center w-7 h-7 md:w-8 md:h-8 rounded-full bg-slate-100 text-xs md:text-sm font-bold text-slate-500 shrink-0">7</span>
                    <h2 className="text-xl md:text-2xl font-serif font-bold text-slate-900">Changes to These Terms</h2>
                </div>
                <p className="text-slate-600 leading-relaxed text-sm md:text-base">
                    We reserve the right to modify or update these Terms and Conditions at any time. Changes will take effect immediately upon posting on our website.
                </p>
            </section>

            {/* 8. DELIVERY */}
            <section>
                <div className="flex items-center gap-3 mb-4 md:mb-6">
                    <span className="flex items-center justify-center w-7 h-7 md:w-8 md:h-8 rounded-full bg-slate-100 text-xs md:text-sm font-bold text-slate-500 shrink-0">8</span>
                    <h2 className="text-xl md:text-2xl font-serif font-bold text-slate-900">Delivery of Tickets</h2>
                </div>
                
                <div className="bg-slate-50 rounded-2xl p-5 md:p-6 flex flex-col sm:flex-row gap-4 items-start">
                    <Truck className="text-[#003399] shrink-0 mt-1" size={24} />
                    <div className="space-y-2 md:space-y-3">
                        <p className="text-slate-700 text-sm leading-relaxed">
                            Tickets are delivered digitally as PDF files via email. Delivery is deemed completed when our system confirms successful email dispatch.
                        </p>
                        <p className="text-slate-700 text-sm font-bold">
                            Not received your tickets?
                        </p>
                        <p className="text-slate-600 text-xs">
                            Please allow up to 2 hours and check your <strong>spam folder</strong>. If still missing, contact us immediately.
                        </p>
                    </div>
                </div>
            </section>

            {/* 9. CUSTOMER SERVICE */}
            <section>
                <div className="flex items-center gap-3 mb-3 md:mb-4">
                    <span className="flex items-center justify-center w-7 h-7 md:w-8 md:h-8 rounded-full bg-slate-100 text-xs md:text-sm font-bold text-slate-500 shrink-0">9</span>
                    <h2 className="text-xl md:text-2xl font-serif font-bold text-slate-900">Customer Service</h2>
                </div>
                <p className="text-slate-600 leading-relaxed mb-4 text-sm md:text-base">
                    You can contact us at <a href="mailto:info@accesstoparis.com" className="text-[#003399] font-bold">info@accesstoparis.com</a>. We aim to respond within 2 business days.
                </p>
                <div className="flex gap-3 bg-red-50 p-4 rounded-xl items-start">
                    <FileX className="text-red-500 shrink-0 mt-0.5" size={18} />
                    <p className="text-red-800 text-xs md:text-sm">
                        <strong>Chargebacks:</strong> If you intend to dispute a card charge, please contact us first. Unwarranted chargebacks may lead to suspension of services.
                    </p>
                </div>
            </section>

            {/* 10. GOVERNING LAW */}
            <section>
                <div className="flex items-center gap-3 mb-3 md:mb-4">
                    <span className="flex items-center justify-center w-7 h-7 md:w-8 md:h-8 rounded-full bg-slate-100 text-xs md:text-sm font-bold text-slate-500 shrink-0">10</span>
                    <h2 className="text-xl md:text-2xl font-serif font-bold text-slate-900">Governing Law</h2>
                </div>
                <div className="flex gap-3 md:gap-4 items-start text-slate-600 leading-relaxed text-sm md:text-base">
                    <Scale className="shrink-0 mt-1 text-slate-400" size={20} />
                    <p>
                        These T&C are governed by the laws of <strong>Hungary</strong>. Courts of Hungary shall have jurisdiction, without prejudice to mandatory consumer rights in your country of residence. Consumers may use the <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener noreferrer" className="text-[#003399] underline">EU Online Dispute Resolution (ODR) platform</a>.
                    </p>
                </div>
            </section>

            {/* 11. CONTACT */}
            <section className="mt-10 md:mt-16 text-center border-t border-slate-100 pt-8 md:pt-12">
                <h3 className="font-serif font-bold text-slate-900 text-lg md:text-xl mb-3 md:mb-4">11. Contact</h3>
                <p className="text-slate-600 mb-6 text-sm md:text-base">
                    If you have any questions about these terms, please contact us. In case of discrepancies between language versions, the English version prevails.
                </p>
                
                <div className="inline-flex items-center gap-2 md:gap-3 px-5 py-3 md:px-6 md:py-3 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition text-sm md:text-base">
                    <Mail size={18} />
                    <a href="mailto:info@accesstoparis.com" className="font-bold">info@accesstoparis.com</a>
                </div>
            </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}