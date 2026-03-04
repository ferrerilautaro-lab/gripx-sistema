import React, { useState } from 'react';
import { Package, Plus, Edit2, Trash2, Check, X } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { Product } from '../../types';

export default function Inventory() {
  const { products, addProduct, updateProduct } = useShop();
  const [isAdding, setIsAdding] = useState(false);
  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    name: '', price: 0, cost: 0, category: 'PACK MAYORISTA', stock: true
  });

  const handleSave = async () => {
    if (newProduct.name && newProduct.price) {
      await addProduct(newProduct as Product);
      setIsAdding(false);
      setNewProduct({ name: '', price: 0, cost: 0, category: 'PACK MAYORISTA', stock: true });
    }
  };

  return (
    <div className="bg-gripx-panel border border-white/5 rounded-3xl p-8 animate-fade-in">
      <div className="flex justify-between items-center mb-8">
        <h3 className="text-xl font-black italic text-white uppercase tracking-tighter flex items-center gap-2">
          <Package className="text-gripx-green" /> Inventario <span className="text-gripx-green">GripX</span>
        </h3>
        <button
          onClick={() => setIsAdding(true)}
          className="bg-gripx-green text-black p-2 rounded-lg hover:scale-105 transition-transform"
        >
          <Plus size={20} />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {isAdding && (
          <div className="bg-white/5 border border-gripx-green/30 rounded-xl p-4 flex flex-col gap-3 animate-slide-up">
            <input
              placeholder="Nombre del Producto"
              className="bg-black/20 border border-white/10 rounded px-3 py-2 text-white"
              onChange={e => setNewProduct({ ...newProduct, name: e.target.value })}
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number" placeholder="Precio Venta"
                className="bg-black/20 border border-white/10 rounded px-3 py-2 text-white"
                onChange={e => setNewProduct({ ...newProduct, price: Number(e.target.value) })}
              />
              <input
                type="number" placeholder="Costo"
                className="bg-black/20 border border-white/10 rounded px-3 py-2 text-white"
                onChange={e => setNewProduct({ ...newProduct, cost: Number(e.target.value) })}
              />
            </div>
            <div className="flex gap-2">
              <button onClick={handleSave} className="flex-1 bg-gripx-green text-black font-bold py-2 rounded">Guardar</button>
              <button onClick={() => setIsAdding(false)} className="flex-1 bg-white/10 text-white py-2 rounded">Cancelar</button>
            </div>
          </div>
        )}

        {products.map(product => (
          <div key={product.id} className="bg-white/5 border border-white/5 rounded-2xl p-4 flex justify-between items-center">
            <div>
              <p className="text-white font-bold">{product.name}</p>
              <p className="text-xs text-gray-500 uppercase tracking-widest">{product.category} • Costo: ${product.cost}</p>
            </div>
            <p className="text-gripx-green font-mono font-bold">${product.price.toLocaleString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
