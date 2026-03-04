import React, { useState } from 'react';
import { Lock, ArrowRight, AlertCircle, Loader2 } from 'lucide-react';
import { ViewState } from '../types';

interface LoginProps {
  onLoginSuccess: () => void;
}

const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulación de delay de red
    setTimeout(() => {
      // Credenciales de acceso para el prototipo
      if (username.toLowerCase() === 'admin' && password === 'gripx2024') {
        onLoginSuccess();
      } else {
        setError('Usuario o contraseña incorrectos. Intenta con admin / gripx2024');
        setIsLoading(false);
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-6 animate-fade-in relative overflow-hidden">
      {/* Abstract Background */}
      <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-gripx-green/10 rounded-full blur-[120px]"></div>

      <div className="bg-gripx-panel border border-white/10 rounded-3xl p-10 max-w-md w-full relative z-10 shadow-2xl">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4 text-gripx-green">
            <Lock size={32} />
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight italic">ACCESO INTERNO</h2>
          <p className="text-gray-500 text-sm mt-2 text-center uppercase tracking-widest text-[10px] font-bold">Portal exclusivo distribuidores</p>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          {error && (
            <div className="bg-red-500/10 border border-red-500/50 text-red-500 p-3 rounded-lg text-xs flex items-center gap-2 animate-pulse">
              <AlertCircle size={14} />
              {error}
            </div>
          )}
          
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Usuario</label>
            <input 
              type="text" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-black border border-white/10 text-white rounded-lg px-4 py-3 focus:border-gripx-green focus:outline-none transition-colors"
              placeholder="admin"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Contraseña</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-black border border-white/10 text-white rounded-lg px-4 py-3 focus:border-gripx-green focus:outline-none transition-colors"
              placeholder="••••••••"
              required
            />
          </div>

          <button 
            disabled={isLoading}
            className={`
              w-full font-bold py-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 uppercase tracking-widest text-sm
              ${isLoading ? 'bg-gray-800 text-gray-500 cursor-not-allowed' : 'bg-white text-black hover:bg-gripx-green'}
            `}
          >
            {isLoading ? <Loader2 className="animate-spin" size={20} /> : <>Ingresar <ArrowRight size={16} /></>}
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-[10px] text-gray-600 uppercase tracking-widest mb-2">Soporte Técnico</p>
          <a href="#" className="text-xs text-gray-500 hover:text-white transition-colors">¿Olvidaste tus credenciales?</a>
        </div>
      </div>
    </div>
  );
};

export default Login;