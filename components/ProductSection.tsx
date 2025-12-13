import React from 'react';
import Link from 'next/link';

// Frissített adatok: Több infó, címkék, értékelés számok
const products = [
  {
    id: 1,
    title: "Eiffel Tower Summit Access",
    badge: "Best Seller", // <--- Címke
    image: "https://images.pexels.com/photos/338515/pexels-photo-338515.jpeg",
    rating: 4.8,
    reviews: "12.5k", // <--- Élettel teli adat
    price: 25.00,
    originalPrice: 32.00,
    description: "Don't just look at it, go up! Skip the notorious lines and ascend to the summit for the ultimate panoramic view of the City of Lights.",
    link: "/tickets/eiffel-tower-tickets",
  },
  {
    id: 2,
    title: "Louvre Museum Priority",
    badge: "Must See",
    image: "https://api-www.louvre.fr/sites/default/files/2021-02/vue-de-la-pyramide-du-louvre-1.jpg",
    rating: 4.9,
    reviews: "28.3k",
    price: 35.00,
    originalPrice: 45.00,
    description: "Home to the Mona Lisa. Get priority access to the world's largest art museum and lose yourself in thousands of masterpieces.",
    link: "/tickets/louvre-museum-tickets",
  },
  {
    id: 3,
    title: "Seine River Sunset Cruise",
    badge: "Top Rated",
    image: "https://res.cloudinary.com/dtljonz0f/image/upload/gc-v1/paris-pass/attractions/240.jpg",
    rating: 4.7,
    reviews: "8.1k",
    price: 19.99,
    originalPrice: 26.00,
    description: "See Paris from its best angle. Glide past the illuminated monuments with a glass of champagne or audio guide in hand.",
    link: "/tickets/seine-river-cruise-tickets",
  }
];

const ProductSection = () => {
  return (
    <section className="py-12 md:py-24 bg-white relative z-10">
      <div className="container mx-auto px-4">
        
        {/* Cím */}
        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-3 md:mb-4 tracking-tight">
            Choose Your Attraction Tickets
          </h2>
          <div className="w-20 h-1.5 bg-[#003399] mx-auto rounded-full opacity-80"></div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          
          {products.map((product) => (
            <div 
              key={product.id} 
              className="
                group bg-white rounded-3xl overflow-hidden 
                shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)] /* Finomabb, modernebb árnyék */
                hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] 
                border border-gray-100
                hover:-translate-y-2 transition-all duration-300 
                flex flex-col
              "
            >
              
              {/* KÉP + CÍMKE */}
              <div className="relative h-60 overflow-hidden">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url('${product.image}')` }}
                ></div>
                
                {/* Dinamikus Címke (Badge) */}
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-lg text-xs font-bold text-[#003399] shadow-sm uppercase tracking-wide border border-gray-100 flex items-center gap-1">
                  <svg className="w-3 h-3 text-[#1BAA5A]" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                  {product.badge}
                </div>
              </div>

              {/* TARTALOM */}
              <div className="p-6 md:p-8 flex flex-col flex-grow relative">
                
                {/* Cím és Értékelés */}
                <div className="mb-4">
                  <div className="flex items-center gap-1.5 mb-2">
                    <div className="flex text-[#FFB800]">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      ))}
                    </div>
                    {/* Itt a review szám, ami "életet" ad */}
                    <span className="text-xs font-bold text-gray-500 mt-0.5">{product.rating} <span className="font-normal text-gray-400">({product.reviews} reviews)</span></span>
                  </div>
                  
                  <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 leading-tight group-hover:text-[#003399] transition-colors">
                    {product.title}
                  </h3>
                </div>

                {/* Ár */}
                <div className="flex items-baseline gap-2 mb-5 pb-5 border-b border-gray-100">
                  <span className="text-3xl font-black text-[#003399]">€{product.price.toFixed(2)}</span>
                  <span className="text-base text-gray-400 line-through decoration-red-400 decoration-2">€{product.originalPrice.toFixed(2)}</span>
                  <span className="ml-auto text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded">SAVE 20%</span>
                </div>

                {/* Leírás */}
                <p className="text-slate-600 text-sm mb-6 leading-relaxed flex-grow font-medium">
                  {product.description}
                </p>

                {/* Ikonok - ZÖLD Színnel (#1BAA5A) */}
                <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-xs text-gray-600 font-semibold mb-8">
                  <FeatureIcon text="Free cancellation" />
                  <FeatureIcon text="Instant confirm" />
                  <FeatureIcon text="Mobile ticket" />
                  <FeatureIcon text="Flexible hours" />
                </div>

                {/* Gomb */}
                <div className="mt-auto">
                  <Link 
                    href={product.link}
                    className="
                      w-full flex items-center justify-center gap-2
                      py-4 rounded-xl 
                      bg-[#003399] hover:bg-[#002a80] 
                      text-white font-bold uppercase tracking-wider text-sm
                      shadow-md hover:shadow-xl hover:-translate-y-1
                      transition-all duration-200
                    "
                  >
                    <span>Book Ticket</span>
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 576 512"><path d="M128 160h320v192H128V160zm400 96c0 26.51 21.49 48 48 48v96c0 26.51-21.49 48-48 48H48c-26.51 0-48-21.49-48-48v-96c26.51 0 48-21.49 48-48s-21.49-48-48-48v-96c0-26.51 21.49-48 48-48h480c26.51 0 48 21.49 48 48v96c-26.51 0-48 21.49-48 48zm-48-104c0-13.255-10.745-24-24-24H120c-13.255 0-24 10.745-24 24v208c0 13.255 10.745 24 24 24h336c13.255 0 24-10.745 24-24V152z"></path></svg>
                  </Link>
                </div>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

// ZÖLD IKONOK KOMPONENS
const FeatureIcon = ({ text }: { text: string }) => (
  <div className="flex items-center gap-2">
    {/* A háttér halvány zöld, az ikon pedig az erős márka-zöld */}
    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-50 flex items-center justify-center text-[#1BAA5A]">
      <svg className="w-3 h-3 fill-current" viewBox="0 0 512 512"><path d="M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z"/></svg>
    </div>
    <span className="text-gray-500">{text}</span>
  </div>
);

export default ProductSection;