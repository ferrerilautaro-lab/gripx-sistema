import React from 'react';
import { Hexagon, Instagram, Twitter, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-white/10 py-16 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        
        {/* Brand */}
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-2 mb-6">
            <Hexagon className="w-6 h-6 text-white" />
            <span className="text-white font-black italic tracking-tighter">OFFICIAL GRIPX</span>
          </div>
          <p className="text-gray-500 text-sm max-w-sm leading-relaxed">
            Líderes en logística y distribución de accesorios móviles premium. 
            Potenciando marcas desde 2015 con tecnología, diseño y eficiencia.
          </p>
        </div>

        {/* Links */}
        <div>
          <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Compañía</h4>
          <ul className="space-y-4 text-sm text-gray-500">
            <li className="hover:text-gripx-green cursor-pointer transition-colors">Sobre Nosotros</li>
            <li className="hover:text-gripx-green cursor-pointer transition-colors">Logística</li>
            <li className="hover:text-gripx-green cursor-pointer transition-colors">Programa Mayorista</li>
            <li className="hover:text-gripx-green cursor-pointer transition-colors">Contacto</li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Conectar</h4>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all">
              <Instagram size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all">
              <Twitter size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all">
              <Linkedin size={18} />
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600">
        <p>© 2024 GRIPX LOGISTICS. Todos los derechos reservados.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <span>Términos y Condiciones</span>
          <span>Privacidad</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;