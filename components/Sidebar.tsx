import React from 'react';
import { LogOut, Mic, ShoppingBag } from 'lucide-react'; // Agregamos ShoppingBag
import { AdminTab, TabConfig } from '../types';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  activeTab: AdminTab;
  setActiveTab: (tab: AdminTab) => void;
  tabs: TabConfig[];
  onLogout: () => void;
  onGoToStore: () => void; // NUEVA PROP
  isListening?: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  isOpen, 
  activeTab, 
  setActiveTab, 
  tabs, 
  onLogout,
  onGoToStore, // Recibimos la función
  isListening = false 
}) => {
  return (
    <aside className={`fixed left-0 top-0 h-full bg-gripx-panel border-r border-white/5 transition-all duration-500 z-[60] ${isOpen ? 'w-72' : 'w-20'}`}>
      <div className="flex flex-col h-full py-8">
        {/* Logo Section */}
        <div className="px-6 mb-12 flex items-center gap-3">
          <div className="min-w-[32px] w-8 h-8 bg-gripx-green rounded flex items-center justify-center font-black text-black shadow-[0_0_15px_#00ff66]">
            G
          </div>
          {isOpen && (
            <span className="text-white font-black italic tracking-tighter text-xl animate-fade-in">
              GRIPX ADMIN
            </span>
          )}
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-4 space-y-1">
          {tabs.map((item) => (
            <button 
              key={item.id} 
              onClick={() => setActiveTab(item.id)} 
              title={!isOpen ? item.label : ''}
              className={`w-full flex items-center gap-4 px-4 py-4 rounded-xl transition-all duration-300 group relative ${
                activeTab === item.id 
                  ? 'bg-gripx-green text-black font-bold shadow-[0_10px_20px_-10px_rgba(0,255,102,0.4)]' 
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <item.icon size={20} strokeWidth={activeTab === item.id ? 2.5 : 2} />
              {isOpen && <span className="text-[11px] uppercase tracking-widest truncate">{item.label}</span>}
              {!isOpen && (
                <div className="absolute left-full ml-4 px-2 py-1 bg-white text-black text-[10px] font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none uppercase whitespace-nowrap z-50">
                  {item.label}
                </div>
              )}
            </button>
          ))}
        </nav>

        {/* Bottom Section */}
        <div className="px-4 mt-auto space-y-2">
          {/* Widget de Transcripción */}
          {isOpen && (
            <div className="mx-2 mb-4 p-4 bg-black/40 border border-white/5 rounded-2xl animate-fade-in">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest">Voice Transcriber</span>
                <Mic size={12} className={isListening ? 'text-gripx-green animate-pulse' : 'text-gray-700'} />
              </div>
              <p className="text-[10px] text-gripx-green font-mono italic">Waiting for dictate...</p>
            </div>
          )}
          
          {/* NUEVO BOTÓN: Ir a la Tienda */}
          <button 
            onClick={onGoToStore} 
            className={`w-full flex items-center gap-4 px-4 py-4 rounded-xl text-gripx-green hover:bg-gripx-green/10 transition-all ${!isOpen && 'justify-center'}`}
            title={!isOpen ? "Ir a la Tienda" : ""}
          >
            <ShoppingBag size={20} />
            {isOpen && <span className="text-xs font-bold uppercase tracking-widest">Ver Tienda</span>}
          </button>

          {/* Botón Logout */}
          <button 
            onClick={onLogout} 
            className={`w-full flex items-center gap-4 px-4 py-4 rounded-xl text-red-500 hover:bg-red-500/10 transition-all ${!isOpen && 'justify-center'}`}
            title={!isOpen ? "Cerrar Sesión" : ""}
          >
            <LogOut size={20} />
            {isOpen && <span className="text-xs font-bold uppercase tracking-widest">Logout</span>}
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;