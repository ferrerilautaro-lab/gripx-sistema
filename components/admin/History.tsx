import React from 'react';
import { CheckCircle2, Calendar, Printer } from 'lucide-react';
import { useShop } from '../../context/ShopContext';

export default function History() {
  const { orders } = useShop();
  return (
    <div className="bg-gripx-panel border border-white/5 rounded-3xl p-8 animate-fade-in">
      <h3 className="text-xl font-black italic text-white uppercase mb-6 tracking-tighter flex items-center gap-2">
        <CheckCircle2 className="text-gripx-green" /> Historial de <span className="text-gripx-green">Pedidos</span>
      </h3>

      <div className="space-y-4">
        {orders.filter(o => ['completed', 'delivered'].includes(o.status)).length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-600">
            <Calendar size={48} className="mb-4 opacity-20" />
            <p className="text-xs uppercase tracking-widest">No hay historial de órdenes completadas.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs uppercase tracking-widest text-gray-400">
              <thead className="border-b border-white/10">
                <tr>
                  <th className="pb-4 pl-4">ID</th>
                  <th className="pb-4">Cliente</th>
                  <th className="pb-4">Fecha</th>
                  <th className="pb-4">Total</th>
                  <th className="pb-4">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {orders.filter(o => ['completed', 'delivered'].includes(o.status)).map(order => (
                  <tr key={order.id} className="hover:bg-white/5 transition-colors">
                    <td className="py-4 pl-4 font-bold text-white">{order.id}</td>
                    <td className="text-gray-300">{order.customerName || 'Venta Web'}</td>
                    <td>{new Date(order.date).toLocaleDateString()}</td>
                    <td className="font-mono text-gripx-green">${order.total.toLocaleString()}</td>
                    <td>
                      <div className="flex items-center gap-3">
                        <span className="px-2 py-1 bg-gripx-green/10 text-gripx-green rounded border border-gripx-green/20 text-[9px]">
                          {order.status}
                        </span>
                        {order.labelUrl && (
                          <button
                            onClick={() => window.open(order.labelUrl, '_blank')}
                            className="flex items-center gap-1.5 text-gripx-green hover:text-white transition-colors"
                            title="Imprimir Etiqueta"
                          >
                            <Printer size={14} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}