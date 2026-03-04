import React, { useState, useMemo } from 'react';
import {
  LayoutDashboard, Package, Truck,
  Settings as SettingsIcon, Menu, X, PlusCircle, CheckCircle2,
  Bell, Database
} from 'lucide-react';
import Sidebar from './Sidebar';
import { AdminTab, TabConfig } from '../types';

import Dashboard from './admin/Dashboard';
import NewOrder from './admin/NewOrder';
import Inventory from './admin/Inventory';
import Dispatch from './admin/Dispatch';
import History from './admin/History';
import { Settings } from './Settings';

interface AdminPanelProps {
  onLogout: () => void;
  onGoToStore: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ onLogout, onGoToStore }) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('DASHBOARD');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const tabRegistry: TabConfig[] = [
    { id: 'DASHBOARD', label: 'Dashboard', icon: LayoutDashboard, component: Dashboard, description: 'Resumen general.' },
    { id: 'NUEVO_PEDIDO', label: 'Nuevo Pedido', icon: PlusCircle, component: NewOrder, description: 'Creación manual.' },
    { id: 'INVENTARIO', label: 'Inventario', icon: Package, component: Inventory, description: 'Gestión de stock.' },
    { id: 'DESPACHO', label: 'Despacho', icon: Truck, component: Dispatch, description: 'Envíos pendientes.' },
    { id: 'COMPLETADOS', label: 'Historial', icon: CheckCircle2, component: History, description: 'Archivo de pedidos.' },
    { id: 'CONFIG', label: 'Configuración', icon: SettingsIcon, component: Settings, description: 'Ajustes globales.' },
  ];

  const systemMap = useMemo(() => {
    return `GRIPX OS v4.0 - MODULAR ARCHITECTURE\nActive Modules: ${tabRegistry.map(t => t.id).join(', ')}`;
  }, [tabRegistry]);

  const renderActiveComponent = () => {
    const activeEntry = tabRegistry.find(t => t.id === activeTab);
    if (!activeEntry || !activeEntry.component) return null;
    const Component = activeEntry.component;

    if (activeTab === 'NUEVO_PEDIDO') {
      return <Component onSuccess={() => setActiveTab('COMPLETADOS')} />;
    }

    return <Component />;
  };

  return (
    <div className="min-h-screen bg-black flex font-sans overflow-x-hidden">
      <Sidebar
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        tabs={tabRegistry}
        onLogout={onLogout}
        onGoToStore={onGoToStore}
      />

      <main className={`flex-1 transition-all duration-500 min-h-screen ${isSidebarOpen ? 'ml-72' : 'ml-20'}`}>
        <header className="h-20 border-b border-white/5 flex items-center justify-between px-8 sticky top-0 bg-black/80 backdrop-blur-md z-50">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 hover:bg-white/5 rounded-lg text-gray-400">
              {isSidebarOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
            <div className="hidden sm:block">
              <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest block">Admin Console</span>
              <span className="text-xs text-white font-black italic uppercase tracking-tighter">
                {tabRegistry.find(t => t.id === activeTab)?.label}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => {
                alert("System Map copiado al portapapeles");
              }}
              className="text-[10px] text-gripx-green font-bold uppercase tracking-widest bg-gripx-green/5 border border-gripx-green/20 px-4 py-2 rounded-full hover:bg-gripx-green hover:text-black transition-all flex items-center gap-2"
            >
              <Database size={12} /> System Map
            </button>
            <button className="relative text-gray-400 hover:text-white transition-colors p-2 bg-white/5 rounded-lg">
              <Bell size={18} />
            </button>
          </div>
        </header>

        <div className="p-8 max-w-7xl mx-auto">
          {renderActiveComponent()}
        </div>
      </main>
    </div>
  );
};

export default AdminPanel;