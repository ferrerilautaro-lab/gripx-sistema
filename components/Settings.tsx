import React, { useState } from 'react';
import { UserPlus, Store, Truck, ShieldCheck, Save, Globe, Key, MapPin } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const Settings: React.FC = () => {
    const { storeSettings, updateSettings } = useShop();
    const [formData, setFormData] = useState(storeSettings);
    const [newUser, setNewUser] = useState({ name: '', email: '', role: 'STAFF' });

    const handleSaveStore = (e: React.FormEvent) => {
        e.preventDefault();
        updateSettings(formData);
        alert("Configuración de la tienda guardada correctamente.");
    };

    return (
        <div className="space-y-8 animate-fade-in pb-20">
            {/* SECCIÓN 1: IDENTIDAD Y LOGÍSTICA */}
            <section className="bg-gripx-panel border border-white/5 rounded-3xl p-8 shadow-2xl">
                <div className="flex items-center gap-4 mb-8">
                    <div className="p-3 bg-gripx-green/10 rounded-2xl text-gripx-green">
                        <Store size={24} />
                    </div>
                    <div>
                        <h2 className="text-xl font-black text-white uppercase tracking-tighter">Configuración General</h2>
                        <p className="text-xs text-gray-500 font-medium">Identidad del local y credenciales de Andreani.</p>
                    </div>
                </div>

                <form onSubmit={handleSaveStore} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2 md:col-span-2">
                        <label className="text-[10px] text-gray-500 font-black uppercase tracking-widest ml-1">Nombre del Local</label>
                        <input
                            type="text"
                            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-gripx-green outline-none transition-all"
                            placeholder="GripX Olavarría"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] text-gray-500 font-black uppercase tracking-widest ml-1 text-blue-400">Andreani Usuario</label>
                        <input
                            type="text"
                            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-blue-500 outline-none transition-all"
                            value={formData.andreaniUser || ''}
                            onChange={(e) => setFormData({ ...formData, andreaniUser: e.target.value })}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] text-gray-500 font-black uppercase tracking-widest ml-1 text-blue-400">Andreani Password</label>
                        <input
                            type="password"
                            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-blue-500 outline-none transition-all"
                            value={formData.andreaniPass || ''}
                            onChange={(e) => setFormData({ ...formData, andreaniPass: e.target.value })}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] text-gray-500 font-black uppercase tracking-widest ml-1 text-blue-400">Nro de Contrato (Andreani)</label>
                        <input
                            type="text"
                            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-blue-500 outline-none transition-all"
                            placeholder="400006709"
                            value={formData.andreaniClientCode || ''}
                            onChange={(e) => setFormData({ ...formData, andreaniClientCode: e.target.value })}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] text-gray-500 font-black uppercase tracking-widest ml-1 text-blue-400">Sucursal de Origen</label>
                        <input
                            type="text"
                            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-blue-500 outline-none transition-all"
                            placeholder="OLA"
                            value={formData.sucursalOrigen || ''}
                            onChange={(e) => setFormData({ ...formData, sucursalOrigen: e.target.value })}
                        />
                    </div>

                    <button className="md:col-span-2 bg-gripx-green text-black font-black py-4 rounded-xl hover:scale-[1.02] transition-transform flex items-center justify-center gap-2 text-xs uppercase shadow-[0_0_20px_rgba(0,255,102,0.2)]">
                        <Save size={16} /> Guardar Configuración Maestro
                    </button>
                </form>
            </section>

            {/* SECCIÓN 2: GESTIÓN DE EQUIPO */}
            <section className="bg-gripx-panel border border-white/5 rounded-3xl p-8 shadow-2xl">
                <div className="flex items-center gap-4 mb-8">
                    <div className="p-3 bg-blue-500/10 rounded-2xl text-blue-500">
                        <UserPlus size={24} />
                    </div>
                    <div>
                        <h2 className="text-xl font-black text-white uppercase tracking-tighter">Equipo y Accesos</h2>
                        <p className="text-xs text-gray-500 font-medium">Gestiona quién tiene acceso a los costos de envío.</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-1 space-y-4 bg-black/30 p-6 rounded-2xl border border-white/5">
                        <h3 className="text-[10px] font-black text-white uppercase tracking-widest mb-4">Nuevo Usuario</h3>
                        <input type="text" placeholder="Nombre completo" className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-xs text-white outline-none focus:border-blue-500" />
                        <select className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-xs outline-none text-gray-400">
                            <option value="STAFF">STAFF (Solo envíos)</option>
                            <option value="ADMIN">ADMIN (Acceso total)</option>
                        </select>
                        <button className="w-full bg-white text-black font-bold py-2 rounded-lg text-[10px] uppercase hover:bg-gray-200 transition-colors">
                            Crear Acceso
                        </button>
                    </div>

                    <div className="lg:col-span-2">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="text-[10px] text-gray-600 uppercase tracking-widest border-b border-white/5">
                                        <th className="pb-4 font-black">Usuario</th>
                                        <th className="pb-4 font-black">Rol</th>
                                        <th className="pb-4 font-black text-right">Estado</th>
                                    </tr>
                                </thead>
                                <tbody className="text-xs">
                                    <tr className="border-b border-white/5">
                                        <td className="py-4 text-white font-medium">Lautaro (Owner)</td>
                                        <td className="py-4"><span className="px-2 py-0.5 bg-gripx-green/10 text-gripx-green rounded text-[9px] font-bold">ADMIN</span></td>
                                        <td className="py-4 text-right text-gray-500">Activo</td>
                                    </tr>
                                    <tr className="border-b border-white/5">
                                        <td className="py-4 text-white font-medium">Operador Logístico</td>
                                        <td className="py-4"><span className="px-2 py-0.5 bg-white/10 text-white rounded text-[9px] font-bold">STAFF</span></td>
                                        <td className="py-4 text-right text-gray-500">Activo</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};