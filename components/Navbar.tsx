import React from 'react';
import { ShoppingBag, Truck, Lock, Hexagon, LayoutDashboard } from 'lucide-react';
import { ViewState } from '../types';

interface NavbarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
  isLoggedIn: boolean; // <--- NUEVA PROP
}

const Navbar: React.FC<NavbarProps> = ({ currentView, setView, isLoggedIn }) => {
  const navItemClass = (view: ViewState) => `
    flex items-center gap-2 px-4 py-2 text-sm font-bold tracking-widest transition-all duration-300
    ${currentView === view ? 'text-gripx-green' : 'text-gray-400 hover:text-white'}
  `;

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo Area */}
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => setView(ViewState.HOME)}
        >
          <Hexagon className="w-8 h-8 text-gripx-green fill-gripx-green/10 group-hover:rotate-90 transition-transform duration-500" strokeWidth={2} />
          <div className="flex flex-col">
            <span className="text-white font-black italic text-xl tracking-tighter leading-none">OFFICIAL GRIPX</span>
            <span className="text-[10px] text-gripx-green font-bold tracking-[0.2em] leading-none">STORE & LOGISTICS</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <button 
            onClick={() => setView(ViewState.STORE)}
            className={navItemClass(ViewState.STORE)}
          >
            <ShoppingBag size={18} />
            TIENDA
          </button>
          
          <button 
            onClick={() => setView(ViewState.TRACKING)}
            className={navItemClass(ViewState.TRACKING)}
          >
            <Truck size={18} />
            SEGUIMIENTO
          </button>

          <div className="h-4 w-px bg-white/20 mx-2"></div>

          {/* BOTÓN INTELIGENTE */}
          <button 
            onClick={() => setView(ViewState.ADMIN_PANEL)} // Siempre enviamos al Panel, App.tsx decide si muestra Dashboard o Login
            className={`
              flex items-center gap-2 px-6 py-2 border rounded-full text-xs font-bold tracking-widest transition-all duration-300
              ${currentView === ViewState.ADMIN_PANEL 
                ? 'bg-white text-black border-white' 
                : isLoggedIn 
                  ? 'border-gripx-green text-gripx-green hover:bg-gripx-green hover:text-black' 
                  : 'border-white/30 text-white hover:bg-white hover:text-black hover:border-white'
              }
            `}
          >
            {isLoggedIn ? (
              <>
                <LayoutDashboard size={14} />
                PANEL ADMIN
              </>
            ) : (
              <>
                <Lock size={14} />
                ACCESO INTERNO
              </>
            )}
          </button>
        </div>

        {/* Mobile Nav Toggle */}
        <div className="md:hidden">
          <button onClick={() => setView(ViewState.STORE)} className="text-white">
            <ShoppingBag />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;