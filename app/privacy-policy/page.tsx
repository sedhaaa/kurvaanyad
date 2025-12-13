"use client";

import React from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { Shield, Lock, Eye, FileText, Server, Globe, UserCheck, Bell, Cookie, Mail, MapPin } from "lucide-react";

export default function PrivacyPolicyPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white font-sans text-slate-900">
      <Header />

      {/* --- HERO HEADER --- */}
      <div className="bg-slate-50 pt-32 pb-12 md:pt-40 md:pb-16 border-b border-slate-100">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 bg-white border border-slate-200 px-3 py-1 rounded-full text-xs font-bold text-slate-500 uppercase tracking-wider mb-4 shadow-sm">
            <Shield className="w-3 h-3 text-[#003399]" />
            GDPR Compliant
          </div>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-slate-900 mb-4">
            Privacy Policy
          </h1>
          <p className="text-slate-500 font-medium">
            Last updated: <span className="text-slate-900">23 August 2025</span>
          </p>
        </div>
      </div>

      {/* --- MAIN CONTENT --- */}
      <main className="flex-grow container mx-auto px-4 py-12 max-w-3xl">
        
        {/* Data Controller Card */}
        <div className="bg-white border border-slate-100 shadow-lg rounded-2xl p-6 md:p-8 mb-12 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-[#003399]"></div>
            <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <FileText className="text-[#003399]" size={20}/> Controller Details
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-600">
                <div>
                    <p className="font-bold text-slate-900">Website</p>
                    <p>accesstoparis.com</p>
                </div>
                <div>
                    <p className="font-bold text-slate-900">Owner / Controller</p>
                    <p>Andras Toth EV (Hungary)</p>
                </div>
                <div>
                    <p className="font-bold text-slate-900">Tax Number</p>
                    <p>57631556-1-36</p>
                </div>
                <div>
                    <p className="font-bold text-slate-900">Contact</p>
                    <a href="mailto:info@accesstoparis.com" className="text-[#003399] hover:underline">info@accesstoparis.com</a>
                </div>
            </div>
        </div>

        {/* Content Blocks */}
        <div className="space-y-12 prose prose-slate max-w-none prose-headings:font-serif prose-headings:font-bold prose-a:text-[#003399] prose-a:no-underline hover:prose-a:underline">

            {/* 1. About */}
            <section>
                <h2 className="text-2xl text-slate-900 flex items-center gap-3">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 text-sm text-slate-500 font-sans">1</span>
                    About this Policy
                </h2>
                <p className="text-slate-600 leading-relaxed">
                    This Privacy Policy explains how we collect, use, disclose, and protect personal data when you visit or buy tickets on the Website, contact us (e.g., email or live chat), or otherwise use our services (collectively, the “Services”). We process personal data as a controller under the EU General Data Protection Regulation (GDPR) and applicable Hungarian/EU laws. If you have questions about this Policy or your rights, contact us at the email above.
                </p>
            </section>

            {/* 2. What data we collect */}
            <section>
                <h2 className="text-2xl text-slate-900 flex items-center gap-3">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 text-sm text-slate-500 font-sans">2</span>
                    What data we collect
                </h2>
                <p className="text-slate-600 mb-4">We only collect data that is necessary for providing the Services and complying with legal obligations.</p>
                <ul className="space-y-3 list-none pl-0">
                    <li className="flex gap-3 text-slate-600">
                        <div className="mt-1 min-w-[6px] h-[6px] rounded-full bg-[#003399]" />
                        <span><strong>Identification & contact data</strong> – name, email address, phone number, billing country/address (if provided), company/VAT ID (if provided).</span>
                    </li>
                    <li className="flex gap-3 text-slate-600">
                        <div className="mt-1 min-w-[6px] h-[6px] rounded-full bg-[#003399]" />
                        <span><strong>Order & ticket data</strong> – product(s) purchased, booking date/time, quantity, price, currency, order ID, delivery method, refund/cancellation history.</span>
                    </li>
                    <li className="flex gap-3 text-slate-600">
                        <div className="mt-1 min-w-[6px] h-[6px] rounded-full bg-[#003399]" />
                        <span><strong>Payment data</strong> – payment method, partial card data (last 4 digits), transaction ID, fraud checks. We never store full card numbers.</span>
                    </li>
                    <li className="flex gap-3 text-slate-600">
                        <div className="mt-1 min-w-[6px] h-[6px] rounded-full bg-[#003399]" />
                        <span><strong>Communications</strong> – messages via email or live chat, metadata.</span>
                    </li>
                    <li className="flex gap-3 text-slate-600">
                        <div className="mt-1 min-w-[6px] h-[6px] rounded-full bg-[#003399]" />
                        <span><strong>Technical data</strong> – IP address, device/browser type, cookie identifiers, logs.</span>
                    </li>
                </ul>
            </section>

            {/* 3. How we collect */}
            <section>
                <h2 className="text-2xl text-slate-900 flex items-center gap-3">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 text-sm text-slate-500 font-sans">3</span>
                    How we collect data
                </h2>
                <ul className="space-y-2 list-disc pl-5 text-slate-600 marker:text-slate-300">
                    <li>Directly from you when you browse, book, or contact us.</li>
                    <li>Automatically via cookies and pixels.</li>
                    <li>From service providers (e.g., payment processors for fraud checks).</li>
                </ul>
            </section>

            {/* 4. Why we use data */}
            <section>
                <h2 className="text-2xl text-slate-900 flex items-center gap-3">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 text-sm text-slate-500 font-sans">4</span>
                    Why we use your data
                </h2>
                <div className="grid gap-4 mt-6">
                    {[
                        { title: "Provide the Services", text: "Process orders, issue PDF tickets, handle cancellations.", legal: "Contract necessity (Art. 6(1)(b))" },
                        { title: "Payments & fraud prevention", text: "Process payments, verify transactions, prevent abuse.", legal: "Contract necessity & Legitimate interests" },
                        { title: "Customer support", text: "Respond to emails/chat, resolve issues.", legal: "Contract necessity & Legitimate interests" },
                        { title: "Legal & tax compliance", text: "Invoicing, accounting, tax rules, authority requests.", legal: "Legal obligation (Art. 6(1)(c))" },
                        { title: "Analytics & improvement", text: "Measure traffic, improve UX.", legal: "Consent (Art. 6(1)(a))" },
                        { title: "Marketing", text: "Newsletters (if opted in), email performance.", legal: "Consent or soft opt-in" },
                    ].map((item, i) => (
                        <div key={i} className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                            <h3 className="text-slate-900 font-bold text-base mb-1">{item.title}</h3>
                            <p className="text-slate-600 text-sm mb-2">{item.text}</p>
                            <span className="text-xs font-bold text-[#003399] uppercase tracking-wide bg-blue-50 px-2 py-1 rounded inline-block">{item.legal}</span>
                        </div>
                    ))}
                </div>
                <p className="text-slate-500 text-sm mt-4 italic">
                    Note: Where we rely on consent, you can withdraw it at any time. Where we rely on legitimate interests, you have the right to object.
                </p>
            </section>

            {/* 5. Cookies */}
            <section>
                <h2 className="text-2xl text-slate-900 flex items-center gap-3">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 text-sm text-slate-500 font-sans">5</span>
                    Cookies & similar technologies
                </h2>
                <div className="text-slate-600 space-y-4">
                    <p>We use:</p>
                    <ul className="list-disc pl-5 space-y-1">
                        <li><strong>Strictly necessary cookies:</strong> Required for cart and security (no consent needed).</li>
                        <li><strong>Analytics cookies:</strong> Help us understand usage (consent required).</li>
                        <li><strong>Marketing cookies:</strong> For ad measurement (consent required).</li>
                    </ul>
                    <p>We use <strong>Google Analytics</strong> and <strong>Google Ads</strong> tags. You can manage preferences via our cookie banner or browser settings.</p>
                </div>
            </section>

            {/* 6. Sharing Data */}
            <section>
                <h2 className="text-2xl text-slate-900 flex items-center gap-3">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 text-sm text-slate-500 font-sans">6</span>
                    Who we share data with
                </h2>
                <p className="text-slate-600 mb-4">We share data only with trusted providers under strict contracts:</p>
                <ul className="list-disc pl-5 text-slate-600 space-y-2">
                    <li><strong>Payment processors:</strong> (e.g., Stripe) for processing and fraud prevention.</li>
                    <li><strong>Hosting & Infrastructure:</strong> Web hosting, CDN, security services.</li>
                    <li><strong>Ticket Delivery:</strong> Email service providers.</li>
                    <li><strong>Analytics:</strong> Google Ireland Limited (Analytics/Ads) — only with consent.</li>
                    <li><strong>Authorities:</strong> Accountants, regulators when required by law.</li>
                </ul>
                <p className="text-slate-900 font-bold mt-2">We do not sell your personal data.</p>
            </section>

            {/* 7-8. Transfers & Retention */}
            <section>
                <h2 className="text-2xl text-slate-900 flex items-center gap-3">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 text-sm text-slate-500 font-sans">7</span>
                    Transfers & Retention
                </h2>
                <p className="text-slate-600 mb-4">
                    <strong>International Transfers:</strong> Some providers may process data outside the EEA (e.g., US). We rely on adequacy decisions or Standard Contractual Clauses (SCCs) to protect your data.
                </p>
                <p className="text-slate-600">
                    <strong>Retention:</strong> We keep orders/invoices for <strong>8 years</strong> (tax laws). Support data is kept for 3 years. Marketing data until unsubscribe or 24 months inactivity.
                </p>
            </section>

            {/* 9. Your Rights */}
            <section className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                <h2 className="text-2xl font-serif font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <UserCheck className="text-[#003399]" /> Your Privacy Rights
                </h2>
                <p className="text-slate-600 mb-4">Subject to legal limits, you have the right to:</p>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-slate-700">
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-slate-400 rounded-full"/> Access and get a copy of data</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-slate-400 rounded-full"/> Rectify inaccurate data</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-slate-400 rounded-full"/> Erase data (right to be forgotten)</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-slate-400 rounded-full"/> Restrict processing</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-slate-400 rounded-full"/> Object to processing</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-slate-400 rounded-full"/> Data portability</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-slate-400 rounded-full"/> Withdraw consent anytime</li>
                </ul>
                <p className="text-sm text-slate-500 mt-4 pt-4 border-t border-slate-200">
                    To exercise rights, contact <span className="text-slate-900 font-bold">info@accesstoparis.com</span>. You also have the right to lodge a complaint with the Hungarian NAIH.
                </p>
            </section>

            {/* 10-14. Misc */}
            <section className="space-y-6">
                <div>
                    <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2 mb-2">
                        <Lock className="w-4 h-4 text-slate-400"/> Security
                    </h3>
                    <p className="text-slate-600">We use technical measures like TLS encryption, access controls, and monitoring to protect your data.</p>
                </div>
                <div>
                    <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2 mb-2">
                        <Globe className="w-4 h-4 text-slate-400"/> Children
                    </h3>
                    <p className="text-slate-600">Services are for adults. We do not knowingly collect data from children under 16.</p>
                </div>
                <div>
                    <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2 mb-2">
                        <Bell className="w-4 h-4 text-slate-400"/> Changes
                    </h3>
                    <p className="text-slate-600">We may update this policy. Material changes will be notified. Check the "Last updated" date at the top.</p>
                </div>
            </section>

            {/* 15. Contact */}
            <section className="bg-slate-900 text-white p-8 rounded-3xl mt-12">
                <h2 className="text-2xl font-serif font-bold mb-6 text-white">Contact Us</h2>
                <div className="space-y-4">
                    <div className="flex items-start gap-4">
                        <FileText className="text-white/60 mt-1" />
                        <div>
                            <p className="text-white/60 text-xs uppercase tracking-wider font-bold">Data Controller</p>
                            <p className="font-medium text-lg">Andras Toth EV</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <Mail className="text-white/60 mt-1" />
                        <div>
                            <p className="text-white/60 text-xs uppercase tracking-wider font-bold">Email</p>
                            <a href="mailto:info@accesstoparis.com" className="font-medium text-lg hover:text-blue-300 transition">info@accesstoparis.com</a>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <MapPin className="text-white/60 mt-1" />
                        <div>
                            <p className="text-white/60 text-xs uppercase tracking-wider font-bold">Postal Address</p>
                            <p className="font-medium">Budapest 1143, Hungária Krt. 50, Pf 122</p>
                        </div>
                    </div>
                </div>
            </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}