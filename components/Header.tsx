'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Navigációs elemek
  const navItems = [
    { name: 'HOME', href: '/' },
    { name: 'Tickets', href: '/#tickets', submenu: [
        { name: 'Eiffel Tower Tickets', href: '/tickets/eiffel-tower-tickets' },
        { name: 'Louvre Museum Tickets', href: '/tickets/louvre-museum-tickets' },
        { name: 'Seine River Cruise Tickets', href: '/tickets/seine-river-cruise-tickets' },
    ]},
    { name: 'FAQ', href: '/#faq' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-[1000] bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100 transition-all duration-300">
      
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="flex justify-between items-center h-20">

          {/* 1. Logó */}
          <Link href="/" className="flex-shrink-0 hover:opacity-90 transition-opacity">
            <Image
              src="https://i.imgur.com/2zLxsK8.png" 
              alt="Access To Paris Logo"
              width={180}
              height={54}
              className="h-10 w-auto object-contain"
              priority
            />
          </Link>

          {/* 2. Desktop Navigáció */}
          <div className="hidden lg:flex items-center space-x-8">
            
            <nav>
              <ul className="flex space-x-8">
                {navItems.map((item) => (
                  <li key={item.name} className="relative group">
                    <Link 
                      href={item.href} 
                      className="flex items-center text-slate-800 hover:text-[#003399] font-bold uppercase text-sm tracking-wide transition-colors duration-200 py-2"
                    >
                      {item.name}
                      {/* Nyíl ikon, ha van almenü */}
                      {item.submenu && (
                        <svg className="ml-1 w-3 h-3 fill-current opacity-50 group-hover:opacity-100 transition-transform group-hover:rotate-180" viewBox="0 0 20 20">
                          <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"/>
                        </svg>
                      )}
                    </Link>

                    {/* Almenü (Dropdown) */}
                    {item.submenu && (
                      <ul className="absolute left-0 mt-2 w-64 bg-white shadow-xl rounded-xl border border-gray-100 py-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform group-hover:translate-y-0 translate-y-2">
                        {item.submenu.map((subItem) => (
                          <li key={subItem.name}>
                            <Link href={subItem.href} className="block px-5 py-3 text-sm font-medium text-gray-600 hover:text-[#003399] hover:bg-slate-50 transition-colors">
                              {subItem.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </nav>

            {/* Jegy Gomb */}
            <Link 
              href="/tickets" 
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#003399] hover:bg-[#002a80] text-white text-sm font-bold rounded-full shadow-md hover:shadow-lg transition-all duration-200 transform hover:-translate-y-0.5"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 576 512"><path d="M128 160h320v192H128V160zm400 96c0 26.51 21.49 48 48 48v96c0 26.51-21.49 48-48 48H48c-26.51 0-48-21.49-48-48v-96c26.51 0 48-21.49 48-48s-21.49-48-48-48v-96c0-26.51 21.49-48 48-48h480c26.51 0 48 21.49 48 48v96c-26.51 0-48 21.49-48 48zm-48-104c0-13.255-10.745-24-24-24H120c-13.255 0-24 10.745-24 24v208c0 13.255 10.745 24 24 24h336c13.255 0 24-10.745 24-24V152z"></path></svg>
              <span>TICKETS</span>
            </Link>

            {/* Nyelvválasztó */}
            <div className="cursor-pointer hover:opacity-80 transition">
              <Image src="/en_US.png" alt="English" width={20} height={14} className="rounded-sm shadow-sm" />
            </div>

          </div>

          {/* 3. Mobil Menü Gomb (Hamburger) */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-slate-800 hover:text-[#003399] focus:outline-none transition-colors"
            >
              {isMenuOpen ? (
                // Bezárás ikon (X)
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
              ) : (
                // Hamburger ikon
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* 4. Mobil Menü (Lenyíló) */}
      <div 
        className={`lg:hidden bg-white border-t border-gray-100 overflow-hidden transition-all duration-300 ease-in-out ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <div className="px-4 py-4 space-y-2">
          {navItems.map((item) => (
            <div key={item.name}>
              <Link
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="block px-4 py-2 text-base font-bold text-slate-800 hover:text-[#003399] hover:bg-slate-50 rounded-lg uppercase"
              >
                {item.name}
              </Link>
              {/* Mobil Almenü */}
              {item.submenu?.map((subItem) => (
                <Link
                  key={subItem.name}
                  href={subItem.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="block pl-8 py-2 text-sm font-medium text-gray-500 hover:text-[#003399]"
                >
                  — {subItem.name}
                </Link>
              ))}
            </div>
          ))}
          {/* Mobil Jegy Gomb */}
          <div className="pt-4">
             <Link 
              href="/tickets" 
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-3 bg-[#003399] text-white font-bold rounded-lg"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 576 512"><path d="M128 160h320v192H128V160zm400 96c0 26.51 21.49 48 48 48v96c0 26.51-21.49 48-48 48H48c-26.51 0-48-21.49-48-48v-96c26.51 0 48-21.49 48-48s-21.49-48-48-48v-96c0-26.51 21.49-48 48-48h480c26.51 0 48 21.49 48 48v96c-26.51 0-48 21.49-48 48zm-48-104c0-13.255-10.745-24-24-24H120c-13.255 0-24 10.745-24 24v208c0 13.255 10.745 24 24 24h336c13.255 0 24-10.745 24-24V152z"></path></svg>
              TICKETS
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}