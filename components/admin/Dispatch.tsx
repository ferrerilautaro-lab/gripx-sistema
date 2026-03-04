import React from 'react';
import { Truck, Clock, CheckCircle2, Printer } from 'lucide-react';
import { useShop } from '../../context/ShopContext';

export default function Dispatch() {
  const { orders, updateOrderStatus } = useShop();

  const pendingShipments = orders.filter(o => ['pending', 'processing', 'shipped'].includes(o.status));

  const getNextStatus = (current: string) => {
    if (current === 'pending') return 'processing';
    if (current === 'processing') return 'shipped';
    if (current === 'shipped') return 'delivered';
    return current;
  };

  const handleAdvance = (order: any) => {
    const next = getNextStatus(order.status);
    let tracking: string | undefined = undefined;

    if (order.status === 'processing') {
      const input = prompt("Ingrese número de seguimiento (Guía):");
      if (input) {
        tracking = input;
      }
    }

    updateOrderStatus(order.id, next as any, tracking);
  };

  return (
    <div className="bg-gripx-panel border border-white/5 rounded-3xl p-8 animate-fade-in text-white">
      <h3 className="text-xl font-black italic text-white uppercase mb-8 tracking-tighter flex items-center gap-2">
        <Truck className="text-gripx-green" /> Logística de <span className="text-gripx-green">Despacho</span>
      </h3>

      <div className="space-y-4">
        {pendingShipments.length === 0 ? (
          <div className="text-center py-20 opacity-20">
            <Clock size={48} className="mx-auto mb-4" />
            <p className="uppercase font-bold text-xs tracking-widest">No hay envíos pendientes</p>
          </div>
        ) : (
          pendingShipments.map((order) => (
            <div key={order.id} className="bg-white/5 border border-white/5 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gripx-green/10 rounded-full flex items-center justify-center">
                  <Clock className="text-gripx-green" size={20} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-white font-bold uppercase text-sm tracking-tighter">{order.id}</p>
                    <span className="text-[8px] bg-white/10 text-gray-400 px-2 rounded-full uppercase">{order.status}</span>
                  </div>
                  <p className="text-xs text-gripx-green font-bold">{order.customerName || 'Cliente Mayorista'}</p>
                  {order.trackingNumber && (
                    <p className="text-[9px] text-blue-400 font-mono">Guía: {order.trackingNumber} ({order.courier})</p>
                  )}
                  <p className="text-[10px] text-gray-500 italic">{new Date(order.date).toLocaleString()}</p>
                </div>
              </div>

              <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
                <div className="text-right">
                  <p className="text-white font-mono font-bold">${order.total.toLocaleString()}</p>
                  <p className="text-[9px] text-gray-500 uppercase tracking-widest">{order.items.length} Items</p>
                </div>

                <div className="flex gap-2">
                  {order.labelUrl && (
                    <button
                      onClick={() => window.open(order.labelUrl, '_blank')}
                      className="flex items-center gap-2 bg-gripx-green text-black text-[10px] font-black px-4 py-2 rounded-xl hover:bg-white transition-all shadow-[0_0_15px_rgba(0,255,102,0.2)] uppercase"
                    >
                      <Printer size={14} /> Etiqueta
                    </button>
                  )}

                  <button
                    onClick={() => handleAdvance(order)}
                    className="px-6 py-2 bg-white/5 text-white text-[10px] font-black uppercase tracking-widest rounded-xl border border-white/10 hover:border-gripx-green transition-all"
                  >
                    {order.status === 'processing' ? 'Asignar Guía' : 'Avanzar'}
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}