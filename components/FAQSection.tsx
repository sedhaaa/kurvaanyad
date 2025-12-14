"use client";

import React, { useState } from 'react';
import Link from 'next/link';

// Az adatokat kívül tartjuk, hogy ne renderelje újra őket feleslegesen
const faqs = [
  {
    question: "How will I receive my tickets?",
    answer: "Your tickets will be sent directly to your email address immediately after booking. They are sent as PDF attachments which you can download to your smartphone."
  },
  {
    question: "Do I need to print my tickets?",
    answer: "No, printing is not necessary! All our tickets are mobile-friendly. You can simply show the QR code on your smartphone at the entrance of the attraction."
  },
  {
    question: "Are these skip-the-line tickets?",
    answer: "Yes, most of our tickets (like the Louvre and Eiffel Tower) provide priority access, allowing you to skip the long ticket-purchasing lines. However, please note that security checks are mandatory for all visitors."
  },
  {
    question: "Can I cancel or modify my booking?",
    answer: "We offer free cancellation for most tickets up to 24 hours before your scheduled visit time. Please check the specific details on the ticket page for the exact cancellation policy of each attraction."
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit and debit cards (Visa, MasterCard, Amex) as well as Apple Pay and Google Pay through our secure payment processor."
  },
  {
    question: "Is there a specific time I need to enter?",
    answer: "Yes, for the Louvre and Eiffel Tower, you must select a specific time slot. Please arrive at least 15-30 minutes before your scheduled time to clear security checks comfortably."
  }
];

// JSON-LD Schema generálása SEO-hoz
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqs.map(faq => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer
    }
  }))
};

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-12 md:py-24 bg-slate-50 relative z-10 scroll-mt-20">
      
      {/* SEO Schema Script beillesztése */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="container mx-auto px-4 max-w-4xl">
        
        {/* Cím */}
        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3 md:mb-4 tracking-tight">
            Frequently Asked Questions
          </h2>
          <div className="w-16 h-1 bg-[#003399] mx-auto rounded-full opacity-80"></div>
        </div>

        {/* FAQ Lista */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index} 
                className={`
                  bg-white rounded-xl md:rounded-2xl overflow-hidden border transition-all duration-300
                  ${isOpen ? 'border-[#003399]/30 shadow-md' : 'border-gray-200 shadow-sm hover:border-gray-300'}
                `}
              >
                {/* Kérdés Gomb */}
                <button
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  className="w-full flex items-center justify-between p-5 md:p-6 text-left focus:outline-none group cursor-pointer"
                >
                  <span className={`text-base md:text-lg font-bold transition-colors duration-300 pr-4 ${isOpen ? 'text-[#003399]' : 'text-slate-800 group-hover:text-[#003399]'}`}>
                    {faq.question}
                  </span>
                  
                  {/* Nyíl Ikon */}
                  <div className={`
                    flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300
                    ${isOpen ? 'rotate-180 bg-blue-50 text-[#003399]' : 'bg-slate-100 text-slate-500 group-hover:bg-blue-50 group-hover:text-[#003399]'}
                  `}>
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 512 512">
                      <path d="M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"/>
                    </svg>
                  </div>
                </button>

                {/* Válasz (Animált - Grid trükk) */}
                <div 
                  id={`faq-answer-${index}`}
                  role="region"
                  className={`
                    grid transition-[grid-template-rows,padding] duration-300 ease-in-out
                    ${isOpen ? 'grid-rows-[1fr] opacity-100 pb-6' : 'grid-rows-[0fr] opacity-0 pb-0'}
                  `}
                >
                  <div className="overflow-hidden px-5 md:px-6 min-h-0">
                    <p className="text-sm md:text-base text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Support Link */}
        <div className="text-center mt-10 md:mt-12">
          <p className="text-sm md:text-base text-gray-500">
            Still have questions?{" "}
            <Link href="/contact" className="text-[#003399] font-bold hover:underline decoration-2 underline-offset-2 hover:text-[#002a80] transition-colors">
              Contact our support team
            </Link>
          </p>
        </div>

      </div>
    </section>
  );
};

export default FAQSection;