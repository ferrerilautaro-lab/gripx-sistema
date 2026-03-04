import React from 'react';

export enum ViewState {
  HOME = 'HOME',
  STORE = 'STORE',
  TRACKING = 'TRACKING',
  LOGIN = 'LOGIN',
  ADMIN_PANEL = 'ADMIN_PANEL'
}

export interface Product {
  id: number;
  name: string;
  price: number;
  cost?: number;
  description: string;
  image: string;
  category: string;
  stock: boolean;
  storeId: string;
  city: string;
  storePhone?: string;
}

export interface StoreSettings {
  name: string;
  phone: string;
  logo: string;
  andreaniUser?: string;
  andreaniPass?: string;
  andreaniClientCode?: string;
  sucursalOrigen?: string;
}

export interface Order {
  id: string;
  items: Product[];
  total: number;
  profit?: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'completed' | 'cancelled';
  date: string;
  customerName?: string;
  notes?: string;
  shippingAddress?: {
    province: string;
    city: string;
    zipCode: string;
    street: string;
  };
  courier?: 'ANDREANI' | 'CORREO_ARGENTINO';
  trackingNumber?: string;
  labelUrl?: string;
}

export interface TrackingStep {
  status: string;
  date: string;
  location: string;
  completed: boolean;
}

export interface TrackingData {
  orderId: string;
  customer: string;
  steps: TrackingStep[];
}

export type AdminTab = 'DASHBOARD' | 'NUEVO_PEDIDO' | 'INVENTARIO' | 'DESPACHO' | 'COMPLETADOS' | 'CONFIG';

export interface TabConfig {
  id: AdminTab;
  label: string;
  icon: React.ElementType;
  component: React.FC<any>;
  description: string;
}