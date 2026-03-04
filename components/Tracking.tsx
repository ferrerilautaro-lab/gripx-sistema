import React, { useState } from 'react';
import { Search, MapPin, CheckCircle, Clock } from 'lucide-react';
import { TrackingData } from '../types';
import { getTrackingStatus } from '../services/logistics';
import { useShop } from '../context/ShopContext';

const Tracking: React.FC = () => {
  const [orderId, setOrderId] = useState('');
  const [result, setResult] = useState<TrackingData | null>(null);
  const [loading, setLoading] = useState(false);
  const { orders } = useShop();

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const searchId = orderId.trim().toUpperCase();
    if (!searchId) return;

    setLoading(true);
    setResult(null);

    // 1. Buscar en órdenes locales primero
    const localOrder = orders.find(o => o.id.toUpperCase() === searchId);

    try {
      let currentStatus = "En proceso";
      let location = "Oficina Central";

      if (localOrder && localOrder.trackingNumber && localOrder.courier) {
        // Si tiene número de seguimiento, consultar al courier
        const tracking = await getTrackingStatus(localOrder.courier, localOrder.trackingNumber);
        currentStatus = tracking.status;
        location = `Logística ${localOrder.courier}: ${tracking.location}`;
      } else if (localOrder) {
        // Si es una orden local sin tracking aún
        currentStatus = localOrder.status.toUpperCase();
      } else {
        // Si no existe localmente, probar como código de seguimiento directo (Andreani por defecto)
        const tracking = await getTrackingStatus('andreani', searchId);
        currentStatus = tracking.status;
        location = `Logística Andreani: ${tracking.location}`;
      }

      setLoading(false);
      setResult({
        orderId: searchId,
        customer: localOrder?.customerName || "Cliente GripX",
        steps: [
          { status: "Orden Confirmada", date: localOrder ? new Date(localOrder.date).toLocaleDateString() : "Reciente", location: "Oficina Central", completed: true },
          { status: localOrder?.status === 'pending' ? "Preparando" : "Empaquetado", date: "Procesado", location: "Depósito A1", completed: localOrder ? localOrder.status !== 'pending' : true },
          { status: currentStatus, date: "Hoy", location: location, completed: true },
          { status: "Entrega Final", date: "Pendiente", location: "-", completed: false },
        ]
      });
    } catch (error) {
      console.error("Tracking error:", error);
      setLoading(false);
      alert("No se encontró información para ese código.");
    }
  };

  return (
    <div className="min-h-screen bg-black pt-32 pb-20 px-6 animate-fade-in flex flex-col items-center">
      <div className="max-w-3xl w-full">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black italic text-white mb-4 uppercase tracking-tighter">
            Seguimiento de <span className="text-gripx-green">Envío</span>
          </h2>
          <p className="text-gray-400">Ingresá tu código de seguimiento para ver el estado de tu pedido en tiempo real.</p>
        </div>

        <form onSubmit={handleSearch} className="relative mb-16">
          <input
            type="text"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            placeholder="EJ: GX-8821-AR"
            className="w-full bg-gripx-panel border border-white/20 text-white text-center py-6 px-8 rounded-2xl text-xl font-mono tracking-widest focus:outline-none focus:border-gripx-green transition-colors uppercase placeholder:normal-case"
          />
          <button
            type="submit"
            className="absolute right-3 top-3 bottom-3 bg-white text-black font-bold px-6 rounded-xl hover:bg-gripx-green transition-colors flex items-center gap-2 uppercase tracking-wider text-sm"
          >
            {loading ? 'Buscando...' : <><Search size={16} /> Rastrear</>}
          </button>
        </form>

        {result && (
          <div className="bg-gripx-panel border border-white/10 rounded-2xl p-8 animate-fade-in">
            <div className="flex justify-between items-center mb-8 border-b border-white/10 pb-4">
              <div>
                <span className="text-xs text-gray-500 uppercase tracking-widest">Orden ID</span>
                <div className="text-2xl font-mono text-white">{result.orderId}</div>
              </div>
              <div className="text-right">
                <span className="text-xs text-gray-500 uppercase tracking-widest">Estado</span>
                <div className="text-gripx-green font-bold">EN CAMINO</div>
              </div>
            </div>

            <div className="space-y-8 relative before:absolute before:left-[19px] before:top-2 before:bottom-2 before:w-0.5 before:bg-white/10">
              {result.steps.map((step, index) => (
                <div key={index} className="relative flex items-start gap-6">
                  <div className={`
                    relative z-10 w-10 h-10 rounded-full flex items-center justify-center border-2 
                    ${step.completed ? 'bg-black border-gripx-green text-gripx-green' : 'bg-black border-gray-700 text-gray-700'}
                  `}>
                    {step.completed ? <CheckCircle size={18} /> : <Clock size={18} />}
                  </div>
                  <div className={`flex-1 ${!step.completed && 'opacity-50'}`}>
                    <h4 className="text-lg font-bold text-white">{step.status}</h4>
                    <div className="flex items-center gap-4 mt-1 text-sm text-gray-400">
                      <span>{step.date}</span>
                      <span className="w-1 h-1 rounded-full bg-gray-600"></span>
                      <span className="flex items-center gap-1"><MapPin size={12} /> {step.location}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Tracking;