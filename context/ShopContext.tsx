import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { Product, Order, StoreSettings } from '../types';
import { supabase, supabaseUrl } from '../components/admin/lib/supabase';
import { logisticsHub } from '../services/logistics';

interface ShopContextType {
  products: Product[];
  cart: Product[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  orders: Order[];
  completeOrder: (
    checkoutCart: Product[],
    customerName: string,
    notes: string,
    shippingAddress: { province: string; city: string; zipCode: string; street: string },
    courier: 'ANDREANI' | 'CORREO_ARGENTINO'
  ) => Promise<Order>;
  getDailySummary: () => {
    count: number;
    grossSales: number;
    netProfit: number;
    pendingShipments: number;
  };
  storeSettings: StoreSettings;
  updateSettings: (settings: StoreSettings) => void;
  updateOrderStatus: (orderId: string, status: Order['status'], trackingNumber?: string) => Promise<void>;
  loading: boolean; // Añadido para feedback visual
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [storeSettings, setStoreSettings] = useState<StoreSettings>({
    name: "GripX Official",
    phone: "5492284000000",
    logo: ""
  });

  // Efecto para cargar datos iniciales desde LocalStorage (Cache rápida)
  useEffect(() => {
    const savedOrders = localStorage.getItem('gripx_orders');
    const savedProducts = localStorage.getItem('gripx_store_data');
    const savedSettings = localStorage.getItem('gripx_settings');

    if (savedOrders) setOrders(JSON.parse(savedOrders));
    if (savedProducts) setProducts(JSON.parse(savedProducts));
    if (savedSettings) setStoreSettings(JSON.parse(savedSettings));
  }, []);

  // Sincronización con Supabase (La "Verdad" de la nube)
  useEffect(() => {
    const loadData = async () => {
      const isConfigured = !supabaseUrl.includes('TU_PROYECTO');
      if (!isConfigured) return;

      try {
        setLoading(true);

        // 1. Cargar Productos
        const { data: prodData } = await supabase.from('products').select('*');
        if (prodData) {
          const mapped = prodData.map(p => ({
            ...p,
            storeId: p.store_id,
            storePhone: p.store_phone
          }));
          setProducts(mapped);
          localStorage.setItem('gripx_store_data', JSON.stringify(mapped));
        }

        // 2. Cargar Órdenes con sus Items (EL JOIN CRÍTICO)
        const { data: ordData, error: ordError } = await supabase
          .from('orders')
          .select(`
            *,
            order_items (
              price_at_sale,
              products (*)
            )
          `)
          .order('date', { ascending: false });

        if (ordData) {
          const mappedOrders: Order[] = ordData.map((o: any) => ({
            id: o.id,
            total: o.total,
            profit: o.profit,
            status: o.status,
            date: o.date,
            customerName: o.customer_name,
            notes: o.notes,
            courier: o.courier,
            trackingNumber: o.tracking_number,
            labelUrl: o.label_url,
            shippingAddress: {
              province: o.province,
              city: o.city,
              zipCode: o.zip_code,
              street: o.street
            },
            // Transformamos order_items en el array 'items' que espera tu interfaz
            items: (o.order_items || []).map((oi: any) => ({
              ...oi.products,
              price: oi.price_at_sale // Usamos el precio histórico de la venta
            }))
          }));

          setOrders(mappedOrders);
          localStorage.setItem('gripx_orders', JSON.stringify(mappedOrders));
        }
      } catch (err) {
        console.error("Error de sincronización:", err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  // --- MÉTODOS DE ACCIÓN ---

  const addToCart = (product: Product) => {
    const newCart = [...cart, product];
    setCart(newCart);
    localStorage.setItem('gripx_cart', JSON.stringify(newCart));
  };

  const removeFromCart = (productId: number) => {
    const newCart = cart.filter(p => p.id !== productId);
    setCart(newCart);
    localStorage.setItem('gripx_cart', JSON.stringify(newCart));
  };

  const addProduct = async (newProduct: Product) => {
    const { data, error } = await supabase
      .from('products')
      .insert([{
        name: newProduct.name,
        price: newProduct.price,
        cost: newProduct.cost,
        description: newProduct.description,
        image: newProduct.image,
        category: newProduct.category,
        stock: newProduct.stock,
        store_id: 'gripx-official',
        city: newProduct.city
      }])
      .select();

    if (data && !error) {
      setProducts(prev => [...prev, { ...data[0], storeId: data[0].store_id }]);
    }
  };

  const completeOrder = async (
    checkoutCart: Product[],
    customerName: string,
    notes: string,
    shippingAddress: { province: string; city: string; zipCode: string; street: string },
    courier: 'ANDREANI' | 'CORREO_ARGENTINO'
  ) => {
    const total = checkoutCart.reduce((sum, item) => sum + item.price, 0);
    const profit = total - checkoutCart.reduce((sum, item) => sum + (item.cost || 0), 0);
    const orderId = `ORD-${Date.now()}`;
    const orderDate = new Date().toISOString();

    let trackingInfo = { number: 'PENDIENTE', label: '' };

    // Lógica Multi-Courier via LogisticsHub
    try {
      const shipment = await logisticsHub.createShipment(courier, {
        total, customerName, shippingAddress
      }, storeSettings);

      if (shipment?.trackingNumber) {
        trackingInfo = {
          number: shipment.trackingNumber,
          label: shipment.labelUrl || ''
        };
      }
    } catch (e) {
      console.warn(`Fallo en logística (${courier}):`, e);
    }

    const dbOrder = {
      id: orderId,
      total,
      profit,
      status: trackingInfo.number !== 'PENDIENTE' ? 'processing' : 'pending',
      date: orderDate,
      customer_name: customerName,
      notes,
      province: shippingAddress.province,
      city: shippingAddress.city,
      zip_code: shippingAddress.zipCode,
      street: shippingAddress.street,
      courier,
      tracking_number: trackingInfo.number,
      label_url: trackingInfo.label
    };

    // 1. Guardar Cabecera de Orden
    await supabase.from('orders').insert([dbOrder]);

    // 2. Guardar Items de la Orden
    const itemsToInsert = checkoutCart.map(item => ({
      order_id: orderId,
      product_id: item.id,
      price_at_sale: item.price
    }));
    await supabase.from('order_items').insert(itemsToInsert);

    // 3. Sincronizar Inventario (Marcar como agotado si es booleano o descontar cantidad)
    const stockUpdates = checkoutCart.map(item =>
      supabase.from('products').update({ stock: false }).eq('id', item.id)
    );
    await Promise.all(stockUpdates);


    const newOrder: Order = {
      ...dbOrder,
      customerName,
      shippingAddress,
      items: checkoutCart,
      trackingNumber: trackingInfo.number,
      labelUrl: trackingInfo.label
    } as any;

    setOrders(prev => [newOrder, ...prev]);
    setCart([]);
    return newOrder;
  };

  const updateOrderStatus = async (orderId: string, status: Order['status'], trackingNumber?: string) => {
    const { error } = await supabase
      .from('orders')
      .update({ status, tracking_number: trackingNumber })
      .eq('id', orderId);

    if (!error) {
      setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status, trackingNumber: trackingNumber || o.trackingNumber } : o));
    }
  };

  const getDailySummary = () => {
    const today = new Date().toISOString().split('T')[0];
    const todaysOrders = orders.filter(o => o.date.startsWith(today));
    return {
      count: todaysOrders.length,
      grossSales: todaysOrders.reduce((sum, o) => sum + o.total, 0),
      netProfit: todaysOrders.reduce((sum, o) => sum + (o.profit || 0), 0),
      pendingShipments: todaysOrders.filter(o => o.status === 'pending').length
    };
  };

  const updateSettings = (newS: StoreSettings) => {
    setStoreSettings(newS);
    localStorage.setItem('gripx_settings', JSON.stringify(newS));
  };

  return (
    <ShopContext.Provider value={{
      products, cart, addToCart, removeFromCart, addProduct,
      updateProduct: (p) => setProducts(prev => prev.map(old => old.id === p.id ? p : old)),
      orders, completeOrder, getDailySummary, storeSettings,
      updateSettings, updateOrderStatus, loading
    }}>
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) throw new Error("useShop debe usarse dentro de un ShopProvider");
  return context;
};
