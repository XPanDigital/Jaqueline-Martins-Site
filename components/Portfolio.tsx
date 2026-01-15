import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';

interface PortfolioItem {
  id: number;
  type: 'image' | 'video';
  src: string;
  title: string;
  category: string;
}

const items: PortfolioItem[] = [
  {
    id: 1,
    type: 'image',
    src: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80&w=800',
    title: 'Nail Art Minimalista',
    category: 'Unhas'
  },
  {
    id: 2,
    type: 'image',
    src: 'https://images.unsplash.com/photo-1519014816548-bf5fe059e98b?auto=format&fit=crop&q=80&w=800',
    title: 'Spa dos Pés',
    category: 'Relaxamento'
  },
  {
    id: 3,
    type: 'image',
    src: 'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?auto=format&fit=crop&q=80&w=800',
    title: 'Acabamento em Gel',
    category: 'Unhas'
  },
  {
    id: 4,
    type: 'image',
    src: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&q=80&w=800',
    title: 'Pele Radiante',
    category: 'Depilação'
  },
];

export const Portfolio: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  return (
    <section id="portfolio" className="py-24 bg-[#fcfcfc]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-xl">
             <h2 className="text-4xl md:text-5xl font-serif text-dark mb-4">Trabalhos Realizados</h2>
             <p className="text-gray-500 text-lg">
               Cada detalhe importa. Veja algumas das transformações e momentos de autocuidado que proporcionamos às nossas clientes.
             </p>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={prevSlide}
              className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-all duration-300"
            >
              <ChevronLeft size={20} />
            </button>
            <button 
              onClick={nextSlide}
              className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-all duration-300"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Carousel Content */}
        <div className="relative overflow-hidden">
          <div 
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {items.map((item) => (
              <div key={item.id} className="w-full md:w-1/2 lg:w-1/3 flex-shrink-0 px-3">
                <div className="group relative h-[450px] rounded-2xl overflow-hidden cursor-pointer shadow-sm">
                  <div className="absolute inset-0 bg-dark/20 group-hover:bg-dark/10 transition-colors z-10" />
                  <img 
                    src={item.src} 
                    alt={item.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  {item.type === 'video' && (
                    <div className="absolute inset-0 flex items-center justify-center z-20">
                      <div className="w-16 h-16 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center text-white">
                        <Play fill="currentColor" size={24} />
                      </div>
                    </div>
                  )}

                  <div className="absolute bottom-0 left-0 w-full p-8 z-20 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="text-white/80 text-sm font-medium tracking-wider uppercase mb-1 block">
                      {item.category}
                    </span>
                    <h3 className="text-white text-2xl font-serif">{item.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Mobile Indicator Dots */}
        <div className="flex justify-center gap-2 mt-8 md:hidden">
          {items.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`w-2 h-2 rounded-full transition-all ${
                activeIndex === idx ? 'bg-primary w-6' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};