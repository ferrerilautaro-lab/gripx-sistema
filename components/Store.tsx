import React, { useState, useRef } from 'react';
import { ShoppingCart, Star, Check, MessageCircle, Store as StoreIcon, FileText, X, MapPin, Truck, ChevronRight } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { Product } from '../types';
import InvoiceGenerator, { InvoiceGeneratorRef } from './InvoiceGenerator';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const Store: React.FC = () => {
  const { products, addToCart, cart, completeOrder, storeSettings, removeFromCart } = useShop();
  const [addedId, setAddedId] = useState<number | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const invoiceRef = useRef<InvoiceGeneratorRef>(null);

  // Checkout Form State
  const [customerName, setCustomerName] = useState('');
  const [notes, setNotes] = useState('');
  const [shippingAddress, setShippingAddress] = useState({
    province: '',
    city: '',
    zipCode: '',
    street: ''
  });
  const [courier, setCourier] = useState<'ANDREANI' | 'CORREO_ARGENTINO'>('ANDREANI');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleConsultation = (product: Product) => {
    const message = `Hola GripX! Me interesa personalizar accesorios con mi marca (Ref: ${product.name}). Quisiera más info.`;
    const phone = storeSettings?.phone || product.storePhone || "5491112345678";
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const handleBuy = (product: Product) => {
    addToCart(product);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1500);
  };

  const handleFinalCheckout = async () => {
    if (cart.length === 0 || !customerName || !shippingAddress.street) {
      alert("Por favor completa los datos obligatorios.");
      return;
    }

    setIsProcessing(true);
    try {
      // 1. Complete Order in context
      const order = await completeOrder(
        cart,
        customerName,
        notes,
        shippingAddress,
        courier
      );

      // 2. Generate PDF
      if (invoiceRef.current) {
        await invoiceRef.current.generateInvoice(order);
      }

      // 3. WhatsApp Message
      const itemsSummary = order.items.map(i => i.name).join(', ');
      const message = `¡Hola! Acabo de generar mi pedido #${order.id}. Ya descargué mi factura digital.\n\nCliente: ${customerName}\nResumen: [${itemsSummary}]\nTotal: $${order.total.toLocaleString()}`;

      const phone = storeSettings?.phone || "5491112345678";
      const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
      window.open(url, '_blank');

      setIsCheckoutOpen(false);
      setCustomerName('');
      setNotes('');
      setShippingAddress({ province: '', city: '', zipCode: '', street: '' });
    } catch (error) {
      console.error(error);
      alert("Ocurrió un error al procesar el pedido.");
    } finally {
      setIsProcessing(false);
    }
  };

  const totalAmount = cart.reduce((acc, p) => acc + p.price, 0);

  return (
    <div className="min-h-screen bg-black pt-32 pb-20 px-6 animate-fade-in relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-white/10 pb-8">
          <div className="animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-black italic text-white mb-2 uppercase tracking-tighter">
              Catálogo <span className="text-gripx-green">Mayorista</span>
            </h2>
            <p className="text-gray-400">Seleccioná tu pack o cotizá tu línea propia con GripX.</p>
          </div>
          <div className="mt-6 md:mt-0 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            <span className="text-xs font-bold text-gripx-green border border-gripx-green/30 bg-gripx-green/5 px-4 py-2 rounded-full uppercase tracking-wider shadow-[0_0_20px_rgba(0,255,102,0.1)]">
              Envío Gratis +$100.000
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product, index) => {
            const isService = product.category === 'SERVICIO';

            return (
              <div
                key={product.id}
                className="group relative bg-[#111] border border-white/5 overflow-hidden hover:border-gripx-green/40 transition-all duration-500 rounded-2xl flex flex-col animate-scale-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Image Container */}
                <div className="aspect-[4/5] relative overflow-hidden bg-neutral-900">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className={cn(
                    "absolute top-4 left-4 backdrop-blur-md px-3 py-1 text-[10px] font-bold tracking-widest border shadow-lg rounded-sm",
                    isService ? 'bg-gripx-green/90 text-black border-gripx-green' : 'bg-black/80 text-white border-white/10'
                  )}>
                    {product.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold text-white italic tracking-tighter leading-tight group-hover:text-gripx-green transition-colors">
                      {product.name}
                    </h3>
                  </div>

                  <p className="text-gray-400 text-sm mb-6 leading-relaxed line-clamp-2 h-10">
                    {product.description}
                  </p>

                  <div className="mt-auto">
                    <div className="flex items-center gap-2 mb-4 opacity-60 group-hover:opacity-100 transition-opacity">
                      <StoreIcon size={12} className="text-gripx-green" />
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                        Ref: <span className="text-white">{product.storeId}</span>
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-white/5">
                      <div>
                        {isService ? (
                          <span className="text-xs font-bold text-gripx-green uppercase tracking-widest">A COTIZAR</span>
                        ) : (
                          <div className="flex flex-col">
                            <span className="text-2xl font-black text-white tracking-tight">${product.price.toLocaleString()}</span>
                            <span className="text-[10px] text-gray-500 font-bold uppercase">IVA Incluido</span>
                          </div>
                        )}
                      </div>

                      {isService ? (
                        <button
                          onClick={() => handleConsultation(product)}
                          className="flex items-center gap-2 px-5 py-2.5 bg-white text-black text-[10px] font-black uppercase tracking-widest rounded-full hover:bg-gripx-green transition-all transform hover:-translate-y-1 active:scale-95"
                        >
                          <MessageCircle size={14} /> Consultar
                        </button>
                      ) : (
                        <button
                          onClick={() => handleBuy(product)}
                          className={cn(
                            "w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 transform active:scale-90",
                            addedId === product.id
                              ? 'bg-gripx-green text-black scale-110 shadow-[0_0_20px_#00ff66]'
                              : 'bg-white text-black hover:bg-gripx-green hover:scale-105 shadow-xl'
                          )}
                        >
                          {addedId === product.id ? <Check size={22} /> : <ShoppingCart size={20} />}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Floating Cart Trigger */}
      {cart.length > 0 && (
        <div className="fixed bottom-8 right-8 z-40 animate-bounce-in">
          <button
            onClick={() => setIsCheckoutOpen(true)}
            className="group flex items-center gap-4 px-8 py-5 bg-gripx-green text-black font-black text-lg uppercase tracking-widest rounded-2xl shadow-[0_20px_50px_rgba(0,255,102,0.3)] hover:scale-105 transition-all active:scale-95 border-b-4 border-black/20"
          >
            <div className="relative">
              <ShoppingCart size={24} />
              <span className="absolute -top-3 -right-3 bg-black text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-gripx-green">
                {cart.length}
              </span>
            </div>
            <span>Finalizar Compra</span>
            <span className="bg-black/10 px-3 py-1 rounded-lg ml-2 font-black">${totalAmount.toLocaleString()}</span>
          </button>
        </div>
      )}

      {/* Checkout Sidebar/Modal Overlay */}
      <div className={cn(
        "fixed inset-0 z-[60] transition-all duration-500",
        isCheckoutOpen ? "visible" : "invisible"
      )}>
        {/* Backdrop */}
        <div
          className={cn(
            "absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity duration-500",
            isCheckoutOpen ? "opacity-100" : "opacity-0"
          )}
          onClick={() => !isProcessing && setIsCheckoutOpen(false)}
        />

        {/* Sidebar */}
        <div className={cn(
          "absolute top-0 right-0 h-full w-full max-w-xl bg-gripx-dark border-l border-white/10 shadow-2xl transition-transform duration-500 flex flex-col",
          isCheckoutOpen ? "translate-x-0" : "translate-x-full"
        )}>
          {/* Header */}
          <div className="p-8 border-b border-white/10 flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-black italic text-white uppercase tracking-tighter">Mi Pedido</h2>
              <p className="text-xs text-gray-500 mt-1 uppercase tracking-widest font-bold">Resumen y Datos de Envío</p>
            </div>
            <button
              onClick={() => setIsCheckoutOpen(false)}
              className="p-2 hover:bg-white/5 rounded-full transition-colors text-gray-400 hover:text-white"
            >
              <X size={24} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-8 space-y-10 custom-scrollbar">
            {/* Cart Items Summary */}
            <section>
              <h3 className="text-xs font-black text-gripx-green uppercase tracking-widest mb-4 flex items-center gap-2">
                <ShoppingCart size={14} /> Productos en el carrito
              </h3>
              <div className="space-y-4">
                {cart.map((item, idx) => (
                  <div key={`${item.id}-${idx}`} className="flex gap-4 bg-white/5 p-4 rounded-xl border border-white/5">
                    <img src={item.image} className="w-16 h-16 rounded-lg object-cover grayscale" alt="" />
                    <div className="flex-1">
                      <h4 className="font-bold text-white text-sm">{item.name}</h4>
                      <p className="text-xs text-gray-500 mt-1">${item.price.toLocaleString()}</p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-gray-600 hover:text-red-500 transition-colors p-1"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </section>

            {/* Customer Data */}
            <section className="space-y-6">
              <h3 className="text-xs font-black text-gripx-green uppercase tracking-widest mb-4 flex items-center gap-2">
                <FileText size={14} /> Información del Cliente
              </h3>
              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Nombre y Apellido / Razón Social</label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-gripx-green/50 outline-none transition-all"
                    placeholder="Ej: Juan Perez o Tienda GripX"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Notas del Pedido (Opcional)</label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-gripx-green/50 outline-none transition-all resize-none h-24"
                    placeholder="Algo que debamos saber..."
                  />
                </div>
              </div>
            </section>

            {/* Shipping Data */}
            <section className="space-y-6">
              <h3 className="text-xs font-black text-gripx-green uppercase tracking-widest mb-4 flex items-center gap-2">
                <MapPin size={14} /> Dirección de Envío
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2 col-span-2">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Calle y número</label>
                  <input
                    type="text"
                    value={shippingAddress.street}
                    onChange={(e) => setShippingAddress({ ...shippingAddress, street: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-gripx-green/50 outline-none transition-all"
                    placeholder="Ej: Av. Rivadavia 1234"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Ciudad</label>
                  <input
                    type="text"
                    value={shippingAddress.city}
                    onChange={(e) => setShippingAddress({ ...shippingAddress, city: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-gripx-green/50 outline-none transition-all"
                    placeholder="Olavarría"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Provincia</label>
                  <input
                    type="text"
                    value={shippingAddress.province}
                    onChange={(e) => setShippingAddress({ ...shippingAddress, province: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-gripx-green/50 outline-none transition-all"
                    placeholder="Buenos Aires"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Código Postal</label>
                  <input
                    type="text"
                    value={shippingAddress.zipCode}
                    onChange={(e) => setShippingAddress({ ...shippingAddress, zipCode: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-gripx-green/50 outline-none transition-all"
                    placeholder="7400"
                  />
                </div>
              </div>
            </section>

            {/* Courier Selection */}
            <section className="space-y-6">
              <h3 className="text-xs font-black text-gripx-green uppercase tracking-widest mb-4 flex items-center gap-2">
                <Truck size={14} /> Método de Envío
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setCourier('ANDREANI')}
                  className={cn(
                    "flex flex-col items-center gap-3 p-6 rounded-2xl border transition-all duration-300",
                    courier === 'ANDREANI'
                      ? "bg-gripx-green/10 border-gripx-green text-gripx-green"
                      : "bg-white/5 border-white/10 text-gray-500 hover:border-white/20"
                  )}
                >
                  <img src="https://logodownload.org/wp-content/uploads/2018/10/andreani-logo.png" className={cn("h-6 object-contain invert grayscale", courier === 'ANDREANI' && "grayscale-0 invert-0")} alt="Andreani" />
                  <span className="text-[10px] font-black uppercase tracking-widest">Andreani</span>
                </button>
                <button
                  onClick={() => setCourier('CORREO_ARGENTINO')}
                  className={cn(
                    "flex flex-col items-center gap-3 p-6 rounded-2xl border transition-all duration-300",
                    courier === 'CORREO_ARGENTINO'
                      ? "bg-gripx-green/10 border-gripx-green text-gripx-green"
                      : "bg-white/5 border-white/10 text-gray-500 hover:border-white/20"
                  )}
                >
                  <div className="h-6 flex items-center justify-center font-black italic text-xs">CORREO ARG</div>
                  <span className="text-[10px] font-black uppercase tracking-widest">C. Argentino</span>
                </button>
              </div>
            </section>
          </div>

          {/* Footer Checkoput */}
          <div className="p-8 border-t border-white/10 bg-black/50 backdrop-blur-xl">
            <div className="flex justify-between items-end mb-6">
              <span className="text-gray-500 text-xs font-bold uppercase tracking-widest">Total a pagar</span>
              <span className="text-4xl font-black text-white italic tracking-tighter">${totalAmount.toLocaleString()}</span>
            </div>
            <button
              onClick={handleFinalCheckout}
              disabled={isProcessing || cart.length === 0}
              className={cn(
                "w-full py-5 bg-gripx-green text-black font-black text-xl uppercase tracking-[0.2em] rounded-2xl shadow-[0_10px_40px_rgba(0,255,102,0.2)] flex items-center justify-center gap-3 transition-all transform active:scale-95",
                (isProcessing || cart.length === 0) ? "opacity-50 cursor-not-allowed grayscale" : "hover:scale-102 hover:-translate-y-1"
              )}
            >
              {isProcessing ? (
                <div className="w-6 h-6 border-4 border-black/30 border-t-black rounded-full animate-spin" />
              ) : (
                <>
                  Confirmar Pedido <ChevronRight size={20} />
                </>
              )}
            </button>
            <p className="text-[9px] text-gray-600 text-center mt-6 font-bold uppercase tracking-widest">
              Al confirmar, se generará tu factura PDF y se abrirá WhatsApp para coordinar el pago.
            </p>
          </div>
        </div>
      </div>

      {/* Hidden Invoice Generator */}
      <InvoiceGenerator ref={invoiceRef} />
    </div>
  );
};

export default Store;