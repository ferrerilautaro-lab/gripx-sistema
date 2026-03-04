import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { Product } from '../../types';
import { User, ClipboardList, MapPin, Truck, PackageCheck } from 'lucide-react';

export default function NewOrder({ onSuccess }: { onSuccess?: () => void }) {
  const { products, completeOrder } = useShop();
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Estados del Formulario
  const [customerName, setCustomerName] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | undefined>(undefined);
  const [notes, setNotes] = useState('');

  // Estados de Envío
  const [province, setProvince] = useState('');
  const [city, setCity] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [street, setStreet] = useState('');
  const [courier, setCourier] = useState<'ANDREANI' | 'CORREO_ARGENTINO'>('ANDREANI');

  const handleCreateOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProduct || !customerName.trim() || !zipCode) {
      alert("Por favor, completa los datos del cliente y el destino.");
      return;
    }

    try {
      setIsSubmitting(true);
      // Enviamos el objeto de orden completo al contexto
      await completeOrder(
        [selectedProduct],
        customerName,
        notes,
        { province, city, zipCode, street }, // shippingAddress
        courier
      );

      alert("Venta registrada. Sincronizando con " + courier + "...");
      if (onSuccess) onSuccess();
    } catch (error) {
      console.error("Error:", error);
      alert("Error al procesar la venta.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-gripx-panel rounded-2xl border border-white/5 p-8 animate-fade-in">
      <h2 className="text-2xl font-black text-white mb-8 uppercase italic flex items-center gap-3">
        <PackageCheck className="text-gripx-green" /> Gestión de Venta y Logística
      </h2>

      <form onSubmit={handleCreateOrder} className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* COLUMNA 1: CLIENTE Y PRODUCTO */}
        <div className="space-y-6">
          <div className="bg-black/40 p-5 rounded-xl border border-white/5">
            <h3 className="text-gripx-green text-[10px] font-bold uppercase mb-4 tracking-widest">Información Comercial</h3>
            <div className="space-y-4">
              <input required value={customerName} onChange={e => setCustomerName(e.target.value)}
                placeholder="Nombre del Cliente / Local" className="w-full bg-black border border-white/10 p-3 rounded-lg text-white outline-none focus:border-gripx-green" />

              <select required className="w-full bg-black border border-white/10 p-3 rounded-lg text-white outline-none focus:border-gripx-green"
                value={selectedProduct?.id || ""} onChange={e => setSelectedProduct(products.find(p => p.id === parseInt(e.target.value)))}>
                <option value="">Elegir pack de soportes...</option>
                {products.map(p => <option key={p.id} value={p.id}>{p.name} - ${p.price.toLocaleString()}</option>)}
              </select>

              <textarea value={notes} onChange={e => setNotes(e.target.value)}
                placeholder="Notas de personalización (Logo, colores...)" className="w-full bg-black border border-white/10 p-3 rounded-lg text-white outline-none h-24" />
            </div>
          </div>
        </div>

        {/* COLUMNA 2: DESTINO Y CORREO */}
        <div className="space-y-6">
          <div className="bg-black/40 p-5 rounded-xl border border-white/5">
            <h3 className="text-gripx-green text-[10px] font-bold uppercase mb-4 tracking-widest flex items-center gap-2">
              <MapPin size={14} /> Destino de Envío
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <input required placeholder="Provincia" value={province} onChange={e => setProvince(e.target.value)} className="bg-black border border-white/10 p-3 rounded-lg text-white text-sm outline-none" />
              <input required placeholder="Localidad" value={city} onChange={e => setCity(e.target.value)} className="bg-black border border-white/10 p-3 rounded-lg text-white text-sm outline-none" />
              <input required placeholder="Código Postal" value={zipCode} onChange={e => setZipCode(e.target.value)} className="bg-black border border-white/10 p-3 rounded-lg text-white text-sm outline-none" />
              <input required placeholder="Calle y Nro" value={street} onChange={e => setStreet(e.target.value)} className="bg-black border border-white/10 p-3 rounded-lg text-white text-sm outline-none" />
            </div>
          </div>

          <div className="bg-black/40 p-5 rounded-xl border border-white/5">
            <h3 className="text-gripx-green text-[10px] font-bold uppercase mb-4 tracking-widest flex items-center gap-2">
              <Truck size={14} /> Operador Logístico
            </h3>
            <select value={courier} onChange={e => setCourier(e.target.value as any)}
              className="w-full bg-black border border-white/10 p-3 rounded-lg text-white outline-none">
              <option value="ANDREANI">ANDREANI (Sincronización Automática)</option>
              <option value="CORREO_ARGENTINO">CORREO ARGENTINO</option>
            </select>
          </div>
        </div>

        <button type="submit" disabled={isSubmitting}
          className="md:col-span-2 bg-gripx-green text-black font-black py-4 rounded-xl hover:bg-white transition-all uppercase tracking-widest disabled:opacity-50">
          {isSubmitting ? 'GENERANDO ETIQUETA Y CARGANDO VENTA...' : 'CONFIRMAR VENTA Y FINALIZAR'}
        </button>
      </form>
    </div>
  );
}