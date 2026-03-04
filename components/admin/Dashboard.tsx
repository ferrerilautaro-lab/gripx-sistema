import React, { useMemo } from 'react';
import { TrendingUp, ClipboardList, Package, Truck, DollarSign } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { Order } from '../../types';

// Opcional: Si quieres que al clickear las tarjetas te lleve a esa tab,
// podríamos recibir una prop "setActiveTab", pero por ahora lo dejamos visual.

export default function Dashboard() {
  const { getDailySummary } = useShop();
  const summary = getDailySummary();

  const metrics = [
    { label: 'Ventas Hoy', val: `$${summary.grossSales.toLocaleString()}`, icon: TrendingUp, color: 'gripx-green' },
    { label: 'Ganancia Hoy', val: `$${summary.netProfit.toLocaleString()}`, icon: DollarSign, color: 'emerald-400' },
    { label: 'Pendientes Hoy', val: summary.pendingShipments.toString(), icon: ClipboardList, color: 'yellow-500' },
    { label: 'Órdenes Hoy', val: summary.count.toString(), icon: Package, color: 'blue-500' },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((m, i) => (
          <div key={i} className="bg-gripx-panel border border-white/5 p-6 rounded-3xl relative overflow-hidden group hover:border-white/20 transition-all">
            <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest mb-1">{m.label}</p>
            <h4 className="text-3xl font-black text-white italic">{m.val}</h4>
            <m.icon size={40} className={`absolute bottom-4 right-4 text-${m.color} opacity-20`} />
          </div>
        ))}
      </div>
      <div className="bg-gripx-panel border border-white/5 rounded-3xl p-6 h-64 flex items-center justify-center text-gray-600 italic">
        Gráfico de flujo logístico (Placeholder - Aquí pondremos gráficos reales luego)
      </div>
    </div>
  );
}