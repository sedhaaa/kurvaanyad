import React from 'react';
import Link from 'next/link';

const HeroSection = () => {
  return (
    // 1. JAVÍTÁS: INNEN KIVETTEM AZ 'overflow-hidden'-t! 
    // Így a hullám (ami alul van) ki tud lógni a dobozból és rátakar a következő szekcióra.
    <section className="relative w-full h-[100dvh] md:h-[85vh] min-h-[500px] flex items-center justify-center">
      
      <style>{`
        @keyframes elegantPop {
          0% { opacity: 0; transform: scale(0.95) translateY(20px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        .animate-pop {
          animation: elegantPop 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

      {/* 2. JAVÍTÁS: A HÁTTÉRKÉP KAPTA MEG AZ 'overflow-hidden'-t */}
      {/* Így a kép nem folyik ki, de a hullám (ami ezen kívül van) igen. */}
      <div className="absolute inset-0 w-full h-full overflow-hidden z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-scroll md:bg-fixed"
          style={{
            backgroundImage: "url('https://gvalighting.com/media/avada_portfolio/palais-du-louvre/GVA07513-scaled.jpg')", 
          }}
        >
          {/* Sötétítés */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/90"></div>
        </div>
      </div>

      {/* 2. TARTALOM */}
      <div className="container mx-auto px-4 z-10 flex justify-center items-center pb-20 md:pb-24">
        
        <div className="
          relative w-full max-w-4xl
          bg-white/10 backdrop-blur-xl
          rounded-2xl md:rounded-3xl
          p-6 md:p-14
          text-center
          border border-white/20
          shadow-[0_8px_32px_0_rgba(0,0,0,0.5)]
          animate-pop
        ">
          
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-1/3 h-1 bg-gradient-to-r from-transparent via-white/50 to-transparent"></div>

          <h1 className="text-white text-3xl sm:text-4xl md:text-6xl font-black mb-4 md:mb-6 leading-tight drop-shadow-lg font-sans">
            Discover Paris <br /> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-white">
              Like Never Before
            </span>
          </h1>

          <p className="text-gray-100 text-sm sm:text-base md:text-xl mb-8 md:mb-10 max-w-2xl mx-auto font-medium leading-relaxed drop-shadow-md">
            Secure your entry to the Louvre, Eiffel Tower, and Seine Cruises instantly. 
            Skip the lines and embrace the beauty of Paris.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link 
              href="/tickets/" 
              className="
                w-full sm:w-auto
                group relative px-8 py-4 bg-[#003399] rounded-full text-white font-bold text-sm tracking-wider uppercase overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(0,51,153,0.6)]
              "
            >
              <span className="flex items-center justify-center gap-2 relative z-10">
                Book Tickets
                <svg className="w-4 h-4 fill-current transition-transform group-hover:translate-x-1" viewBox="0 0 576 512">
                  <path d="M128 160h320v192H128V160zm400 96c0 26.51 21.49 48 48 48v96c0 26.51-21.49 48-48 48H48c-26.51 0-48-21.49-48-48v-96c26.51 0 48-21.49 48-48s-21.49-48-48-48v-96c0-26.51 21.49-48 48-48h480c26.51 0 48 21.49 48 48v96c-26.51 0-48 21.49-48 48zm-48-104c0-13.255-10.745-24-24-24H120c-13.255 0-24 10.745-24 24v208c0 13.255 10.745 24 24 24h336c13.255 0 24-10.745 24-24V152z"></path>
                </svg>
              </span>
            </Link>

            <Link 
              href="/#faq" 
              className="w-full sm:w-auto px-8 py-4 rounded-full text-white font-semibold text-sm tracking-wider uppercase border border-white/40 hover:bg-white/10 transition-all shadow-sm"
            >
              Learn More
            </Link>
          </div>

          <div className="mt-6 md:mt-8 text-[10px] md:text-xs text-white/50 font-light max-w-lg mx-auto leading-tight">
            <p>
              Independent reseller. Not affiliated with official venues. 
              <br className="hidden sm:block" />
              Prices may include a service fee.
            </p>
          </div>

        </div>
      </div>

      {/* 3. DUPLA HULLÁM - JAVÍTVA */}
      {/* 3. JAVÍTÁS: bottom-[-5px] és z-20 */}
      {/* Mivel a section-ön nincs overflow-hidden, ez a -5px ténylegesen "rálóg" az alatta lévő ProductSection-re */}
      <div className="absolute bottom-[-5px] left-0 w-full overflow-visible leading-none z-20">
        <svg 
          className="relative block w-full h-[60px] md:h-[150px]" 
          data-name="Layer 1" 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 1200 120" 
          preserveAspectRatio="none"
        >
            <path 
              d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" 
              className="fill-gray-400 opacity-50" 
              transform="scale(1, -1.2) translate(50, -110)" 
            ></path>

            <path 
              d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" 
              className="fill-white"
              transform="scale(1, -1) translate(0, -120)" 
            ></path>
        </svg>
      </div>

    </section>
  );
};

export default HeroSection;