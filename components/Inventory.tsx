import React from 'react';
import { useShop } from '../context/ShopContext';
import { Package, AlertCircle } from 'lucide-react';

const Inventory: React.FC = () => {
  const { products } = useShop();

  // Función auxiliar para calcular colores y estados
  const getStockStatus = (item: any) => {
    if (item.category === 'SERVICIO') {
      return { 
        label: 'SERVICIO ACTIVO', 
        colorText: 'text-blue-400', 
        bgBar: 'bg-blue-500', 
        width: '100%' 
      };
    }
    if (item.stock) {
      return { 
        label: 'EN STOCK', 
        colorText: 'text-gripx-green', 
        bgBar: 'bg-gripx-green', 
        width: '75%' // Simulado, luego será real
      };
    }
    return { 
      label: 'AGOTADO', 
      colorText: 'text-red-500', 
      bgBar: 'bg-red-500', 
      width: '5%' 
    };
  };

  return (
    <div className="bg-gripx-panel border border-white/5 rounded-3xl p-8 animate-fade-in">
      {/* Cabecera del Módulo */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h3 className="text-2xl font-black italic text-white uppercase tracking-tighter flex items-center gap-2">
            <Package className="text-gripx-green" /> 
            Stock <span className="text-gripx-green underline">Control</span>
          </h3>
          <p className="text-gray-500 text-xs mt-1">Gestión de SKUs y disponibilidad en tiempo real.</p>
        </div>
        
        <span className="text-xs text-white font-bold uppercase tracking-widest border border-white/10 bg-white/5 px-4 py-2 rounded-xl">
          Total SKUs: {products.length}
        </span>
      </div>

      {/* Lista de Productos */}
      <div className="grid grid-cols-1 gap-4">
        {products.map((item) => {
          const status = getStockStatus(item);

          return (
            <div key={item.id} className="group bg-black/40 border border-white/5 hover:border-white/10 p-4 rounded-2xl transition-all duration-300">
              <div className="flex justify-between items-start mb-3">
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-white uppercase tracking-wide">{item.name}</span>
                  <span className="text-[10px] text-gray-500 font-mono">ID: SKU-{item.id.toString().padStart(4, '0')}</span>
                </div>
                <div className={`px-2 py-1 rounded text-[10px] font-black uppercase tracking-widest border ${status.colorText} border-current bg-current/5`}>
                  {status.label}
                </div>
              </div>

              {/* Barra de Progreso Visual */}
              <div className="flex items-center gap-3">
                <div className="flex-1 h-2 bg-black rounded-full overflow-hidden border border-white/5">
                  <div 
                    className={`h-full transition-all duration-1000 ${status.bgBar} shadow-[0_0_10px_currentColor]`} 
                    style={{ width: status.width }}
                  ></div>
                </div>
                <span className="text-[10px] text-gray-400 font-mono w-8 text-right">
                  {status.width === '100%' ? '∞' : status.width}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer del Inventario (Acciones rápidas) */}
      <div className="mt-8 pt-6 border-t border-white/5 flex gap-4">
          <button className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2">
            <AlertCircle size={14} /> Reportar Faltante
          </button>
          <button className="flex-1 py-3 rounded-xl bg-gripx-green text-black text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors">
            Actualizar Stock
          </button>
      </div>
    </div>
  );
};

export default Inventory;