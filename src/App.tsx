/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Search, Menu, Star, ChevronRight, ArrowRight, X, Facebook } from 'lucide-react';

type Shoe = {
  id: number;
  name: string;
  brand: string;
  price: number;
  image: string;
  badge?: string;
};

const SNEAKERS: Shoe[] = [
  {
    id: 1,
    name: "Travis Scott x Air Jordan 1 High 'Mocha'",
    brand: "Jordan",
    price: 2999,
    image: "https://images.stockx.com/360/Air-Jordan-1-Retro-High-Travis-Scott/Images/Air-Jordan-1-Retro-High-Travis-Scott/Lv2/img01.jpg?auto=format,compress&q=90&w=800",
    badge: "Most Wanted"
  },
  {
    id: 2,
    name: "Travis Scott x Air Jordan 1 Low 'Reverse Mocha'",
    brand: "Jordan",
    price: 2850,
    image: "https://images.stockx.com/360/Air-Jordan-1-Retro-Low-OG-SP-Travis-Scott-Reverse-Mocha/Images/Air-Jordan-1-Retro-Low-OG-SP-Travis-Scott-Reverse-Mocha/Lv2/img01.jpg?auto=format,compress&q=90&w=800",
    badge: "Trending"
  },
  {
    id: 3,
    name: "Nike Dunk Low 'Panda'",
    brand: "Nike",
    price: 1200,
    image: "https://images.stockx.com/360/Nike-Dunk-Low-Retro-White-Black/Images/Nike-Dunk-Low-Retro-White-Black/Lv2/img01.jpg?auto=format,compress&q=90&w=800"
  },
  {
    id: 4,
    name: "Air Jordan 4 Retro 'White Oreo'",
    brand: "Jordan",
    price: 2500,
    image: "https://images.stockx.com/360/Air-Jordan-4-Retro-White-Oreo/Images/Air-Jordan-4-Retro-White-Oreo/Lv2/img01.jpg?auto=format,compress&q=90&w=800"
  },
  {
    id: 5,
    name: "Air Jordan 4 Retro 'Military Black'",
    brand: "Jordan",
    price: 2200,
    image: "https://images.stockx.com/360/Air-Jordan-4-Retro-Military-Black/Images/Air-Jordan-4-Retro-Military-Black/Lv2/img01.jpg?auto=format,compress&q=90&w=800"
  },
  {
    id: 6,
    name: "Off-White x Air Jordan 1 'Chicago'",
    brand: "Jordan",
    price: 3000,
    image: "https://images.stockx.com/360/Air-Jordan-1-Retro-High-Off-White-Chicago/Images/Air-Jordan-1-Retro-High-Off-White-Chicago/Lv2/img01.jpg?auto=format,compress&q=90&w=800",
    badge: "Grail"
  },
  {
    id: 7,
    name: "Air Jordan 4 Retro 'Military Blue'",
    brand: "Jordan",
    price: 2100,
    image: "https://images.stockx.com/360/Air-Jordan-4-Retro-Military-Blue-2024/Images/Air-Jordan-4-Retro-Military-Blue-2024/Lv2/img01.jpg?auto=format,compress&q=90&w=800",
  },
  {
    id: 8,
    name: "Nike Air Force 1 Low 'University Blue'",
    brand: "Nike",
    price: 1000,
    image: "https://images.stockx.com/360/Nike-Air-Force-1-Low-Off-White-University-Blue/Images/Nike-Air-Force-1-Low-Off-White-University-Blue/Lv2/img01.jpg?auto=format,compress&q=90&w=800",
  },
  {
    id: 9,
    name: "Air Jordan 4 Retro 'Oreo'",
    brand: "Jordan",
    price: 2400,
    image: "https://images.stockx.com/360/Air-Jordan-4-Retro-Oreo-2015/Images/Air-Jordan-4-Retro-Oreo-2015/Lv2/img01.jpg?auto=format,compress&q=90&w=800",
  }
];

export default function App() {
  const [cartCount, setCartCount] = useState(0);
  const [selectedShoe, setSelectedShoe] = useState<Shoe | null>(null);
  const [selectedSize, setSelectedSize] = useState<number | null>(null);

  const addToCart = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setCartCount(prev => prev + 1);
    if (selectedShoe) {
      setSelectedShoe(null); // close modal after adding to cart from modal
      setSelectedSize(null);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-black/80 backdrop-blur-xl border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-4">
              <button className="p-2 text-neutral-400 hover:bg-neutral-900 hover:text-neutral-50 rounded-full transition-colors lg:hidden">
                <Menu className="w-6 h-6" />
              </button>
              <a href="#" className="font-display font-bold text-2xl tracking-tighter uppercase flex items-center gap-1 text-white">
                new<span className="text-neutral-500">kicks</span>
              </a>
            </div>

            <div className="hidden lg:flex items-center gap-8">
              <a href="#" className="text-sm font-medium text-neutral-400 hover:text-white transition-colors">New Arrivals</a>
              <a href="#" className="text-sm font-medium text-neutral-400 hover:text-white transition-colors">Brands</a>
              <a href="#" className="text-sm font-medium text-red-500 hover:text-red-400 transition-colors">Sale</a>
            </div>

            <div className="flex items-center gap-2 sm:gap-4">
              <button className="p-2 text-neutral-400 hover:bg-neutral-900 hover:text-white rounded-full transition-colors hidden sm:block">
                <Search className="w-5 h-5" />
              </button>
              <button className="p-2 text-neutral-400 hover:bg-neutral-900 hover:text-white rounded-full transition-colors relative">
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-white text-black text-[10px] font-medium flex items-center justify-center rounded-full">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-black clip-path-slant pb-24 sm:pb-32 pt-16 sm:pt-24 lg:pt-32">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&q=80&w=2000" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-20 grayscale brightness-50"
          />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold text-white uppercase tracking-tighter leading-none mb-6">
              Step Into <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-neutral-500 to-neutral-200">The Hype.</span>
            </h1>
            <p className="text-lg sm:text-xl text-neutral-400 mb-8 max-w-xl font-medium">
              Cop the most exclusive kicks in Nepal. From Travis Scott to Pandas, 100% authentic sneakers at unbeatable prices.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-4 bg-white text-black font-bold uppercase tracking-wider text-sm hover:bg-neutral-200 transition-colors focus:ring-4 focus:ring-neutral-700/50 outline-none flex items-center justify-center gap-2">
                Shop Collection <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl sm:text-4xl font-display font-bold uppercase tracking-tighter mb-2 text-white">Hottest Drops</h2>
              <p className="text-neutral-400 font-medium">The most wanted kicks on the streets right now.</p>
            </div>
            <a href="#" className="hidden sm:flex items-center gap-1 font-medium text-neutral-400 hover:text-neutral-200 transition-colors">
              View All <ChevronRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
            {SNEAKERS.map((shoe, idx) => (
              <motion.div 
                key={shoe.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative cursor-pointer"
                onClick={() => setSelectedShoe(shoe)}
              >
                <div className="relative aspect-square sm:aspect-[4/3] bg-neutral-900 mb-4 overflow-hidden rounded-sm">
                  {shoe.badge && (
                    <div className="absolute top-4 left-4 z-10">
                      <span className="bg-white text-black text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-sm">
                        {shoe.badge}
                      </span>
                    </div>
                  )}
                  <img 
                    src={shoe.image} 
                    alt={shoe.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out brightness-90 group-hover:brightness-100"
                  />
                  
                  {/* Quick Add overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <button 
                      onClick={addToCart}
                      className="translate-y-4 group-hover:translate-y-0 transition-all duration-300 bg-white text-black font-bold uppercase text-xs tracking-wider px-8 py-4 shadow-xl hover:bg-neutral-200"
                    >
                      Quick Add
                    </button>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <div className="text-xs font-bold text-neutral-500 uppercase tracking-widest">{shoe.brand}</div>
                  <h3 className="font-display font-bold text-lg leading-tight text-white group-hover:text-neutral-300 transition-colors">
                    {shoe.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="font-mono text-white font-semibold">NPR {shoe.price.toLocaleString()}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-12 sm:hidden flex justify-center">
             <button className="px-8 py-4 w-full bg-white text-black font-bold uppercase tracking-wider text-sm hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2">
                View All <ArrowRight className="w-4 h-4" />
              </button>
          </div>
        </div>
      </section>

      {/* MJ Tribute Section */}
      <section className="bg-black py-24 sm:py-32 border-t border-neutral-800 relative overflow-hidden flex items-center justify-center min-h-[70vh]">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black to-transparent z-10" />
          <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-black to-transparent z-10" />
          <div className="text-[20vw] font-display font-bold text-neutral-800/20 whitespace-nowrap absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none pointer-events-none">
            LEGACY
          </div>
        </div>
        
        <div className="relative z-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
          <motion.div
            animate={{ 
              y: [0, -20, 0],
              rotate: [-1, 1, -1]
            }}
            transition={{ 
              duration: 5, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            className="mb-12 relative"
          >
             <img 
               src="https://images.unsplash.com/photo-1515523110800-9415d13b84a8?auto=format&fit=crop&q=80&w=800" 
               alt="Michael Jordan dunking in Nikes" 
               className="w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 object-cover rounded-2xl shadow-[0_0_50px_rgba(239,68,68,0.15)] border-2 border-neutral-800 brightness-110 object-top" 
             />
             <div className="absolute -inset-8 bg-red-500/10 blur-3xl rounded-full -z-10 animate-pulse"></div>
          </motion.div>

          <motion.h2 
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-5xl lg:text-5xl font-display font-bold uppercase tracking-tighter mb-6 text-white px-4"
          >
            "I've failed over and over and over again in my life. And that is why I succeed."
          </motion.h2>
          
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 justify-center"
          >
            <div className="h-px w-12 bg-neutral-700"></div>
            <p className="text-neutral-400 font-bold text-lg uppercase tracking-widest">
              Michael Jordan
            </p>
            <div className="h-px w-12 bg-neutral-700"></div>
          </motion.div>
        </div>
      </section>

      {/* Simple Footer */}
      <footer className="bg-black py-12 border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <div className="flex flex-col items-center md:items-start">
            <div className="font-display font-bold text-2xl tracking-tighter uppercase relative text-white mb-2">
               new<span className="text-neutral-500">kicks</span>
            </div>
            <p className="text-sm text-neutral-500 font-medium font-sans">
              Nepal's #1 destination for hype sneakers.
            </p>
          </div>
          
          <div className="flex justify-center">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-neutral-400 hover:text-blue-500 transition-colors font-medium">
              <Facebook className="w-5 h-5" />
              Follow our Facebook Page
            </a>
          </div>

          <div className="flex justify-center md:justify-end">
            <p className="text-sm text-neutral-500 font-medium font-sans">
              &copy; {new Date().getFullYear()} newkicks Nepal.
            </p>
          </div>
        </div>
      </footer>

      {/* Buy Page / Product Modal */}
      <AnimatePresence>
        {selectedShoe && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedShoe(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60]"
            />
            <motion.div 
              initial={{ opacity: 0, y: 100, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 100, scale: 0.95 }}
              className="fixed inset-x-4 bottom-4 top-24 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-4xl bg-neutral-900 border border-neutral-800 rounded-lg shadow-2xl z-[70] overflow-hidden flex flex-col md:flex-row"
            >
              <button 
                onClick={() => setSelectedShoe(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-black text-white rounded-full transition-colors backdrop-blur-md md:bg-neutral-800 md:hover:bg-neutral-700 md:text-neutral-400 md:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Image Side */}
              <div className="relative w-full h-1/2 md:h-auto md:w-1/2 bg-black flex items-center justify-center p-8">
                <img 
                  src={selectedShoe.image} 
                  alt={selectedShoe.name}
                  className="w-full h-full object-contain drop-shadow-2xl"
                />
              </div>

              {/* Content Side */}
              <div className="w-full h-1/2 md:h-auto md:w-1/2 p-6 md:p-10 flex flex-col overflow-y-auto">
                <div className="text-sm font-bold text-neutral-500 uppercase tracking-widest mb-2">{selectedShoe.brand}</div>
                <h2 className="font-display font-bold text-2xl md:text-3xl leading-tight text-white mb-4">
                  {selectedShoe.name}
                </h2>
                <div className="text-2xl font-mono text-white font-semibold mb-8">
                  NPR {selectedShoe.price.toLocaleString()}
                </div>

                {/* Size Selection */}
                <div className="mb-8">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-sm font-bold uppercase tracking-wider text-neutral-400">Select Size (US)</span>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {[7, 8, 8.5, 9, 9.5, 10, 10.5, 11].map(size => (
                      <button 
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`py-3 border text-sm font-bold transition-colors ${selectedSize === size ? 'border-white bg-white text-black' : 'border-neutral-700 text-neutral-400 hover:border-neutral-400'}`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-3 mt-auto">
                  <button 
                    onClick={addToCart}
                    className="w-full py-4 bg-white text-black font-bold uppercase tracking-wider text-sm hover:bg-neutral-200 transition-colors"
                  >
                    Add To Cart
                  </button>
                  <button 
                    onClick={() => {
                      alert("Opening checkout...");
                      setSelectedShoe(null);
                    }}
                    className="w-full py-4 bg-transparent border border-neutral-700 text-white font-bold uppercase tracking-wider text-sm hover:bg-neutral-800 transition-colors"
                  >
                    Buy Now
                  </button>
                  <a 
                    href="https://facebook.com"
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-4 bg-blue-600 text-white font-bold uppercase tracking-wider text-sm hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 mt-2"
                  >
                    <Facebook className="w-5 h-5" />
                    Order via Facebook
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
