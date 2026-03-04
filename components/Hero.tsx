import React from 'react';
import { ViewState } from '../types';
import { ArrowDown, ChevronRight } from 'lucide-react';

interface HeroProps {
  setView: (view: ViewState) => void;
}

const Hero: React.FC<HeroProps> = ({ setView }) => {
  return (
    <div className="relative min-h-screen flex flex-col justify-center items-center bg-black overflow-hidden pt-20">
      
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 opacity-40">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gripx-panel via-black to-black"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-5xl px-4 animate-fade-in">
        
        {/* Pill Badge */}
        <div className="mb-8 px-4 py-1.5 rounded-full border border-gripx-green/30 bg-gripx-green/5 flex items-center gap-2 shadow-[0_0_15px_-3px_rgba(0,255,102,0.3)]">
          <div className="w-2 h-2 rounded-full bg-gripx-green animate-pulse"></div>
          <span className="text-gripx-green text-xs font-bold tracking-[0.2em] uppercase">Official GripX Store</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-black italic tracking-tighter text-white mb-2 leading-tight">
          DOMINA TU
        </h1>
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-gripx-green to-emerald-600 leading-tight mb-8">
          MARCA
        </h1>

        {/* Subtitle */}
        <p className="max-w-2xl text-lg md:text-xl text-gray-300 font-light leading-relaxed mb-12">
          Personalizá tus accesorios móviles con la <span className="text-white font-bold">calidad líder del mercado</span>. 
          Elegí tu pack mayorista y comenzá a vender hoy mismo.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-6 w-full justify-center">
          <button 
            onClick={() => setView(ViewState.STORE)}
            className="group relative px-8 py-4 bg-white text-black font-black text-sm tracking-widest rounded-full hover:bg-gripx-green transition-colors duration-300 shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(0,255,102,0.4)]"
          >
            VER PACKS DISPONIBLES
          </button>
          
          <button 
            onClick={() => setView(ViewState.TRACKING)}
            className="px-8 py-4 border border-white/20 text-white font-bold text-sm tracking-widest rounded-full hover:border-white transition-colors duration-300 flex items-center justify-center gap-2"
          >
            ¿CÓMO FUNCIONA?
          </button>
        </div>
      </div>

      {/* Footer Indicator */}
      <div className="absolute bottom-10 animate-bounce text-white/30">
        <ArrowDown size={24} />
      </div>
    </div>
  );
};

export default Hero;