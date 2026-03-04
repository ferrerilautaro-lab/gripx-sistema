import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Store from './components/Store';
import Tracking from './components/Tracking';
import Login from './components/Login';
import AdminPanel from './components/AdminPanel';
import Footer from './components/Footer';
import AIAssistant from './components/AIAssistant';
import { ViewState } from './types';
import { ShopProvider } from './context/ShopContext';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.HOME);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Maneja el inicio de sesión exitoso
  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setCurrentView(ViewState.ADMIN_PANEL);
  };

  // Maneja el cierre de sesión (vuelve al Home)
  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentView(ViewState.HOME);
  };

  // Permite ir a la tienda SIN cerrar sesión
  const handleGoToStore = () => {
    setCurrentView(ViewState.STORE);
  };

  const renderView = () => {
    switch (currentView) {
      case ViewState.HOME:
        return <Hero setView={setCurrentView} />;
      case ViewState.STORE:
        return <Store />;
      case ViewState.TRACKING:
        return <Tracking />;
      case ViewState.LOGIN:
        return <Login onLoginSuccess={handleLoginSuccess} />;
      case ViewState.ADMIN_PANEL:
        // Si está logueado muestra AdminPanel, si no, muestra Login
        return isLoggedIn ? (
          <AdminPanel 
            onLogout={handleLogout} 
            onGoToStore={handleGoToStore}
          /> 
        ) : (
          <Login onLoginSuccess={handleLoginSuccess} />
        );
      default:
        return <Hero setView={setCurrentView} />;
    }
  };

  return (
    <ShopProvider>
      <div className="bg-black text-white min-h-screen font-sans selection:bg-gripx-green selection:text-black">
        
        {/* Pasamos isLoggedIn al Navbar para que actualice el botón */}
        <Navbar 
          currentView={currentView} 
          setView={setCurrentView} 
          isLoggedIn={isLoggedIn} 
        />
        
        <main className="min-h-screen">
          {renderView()}
        </main>

        {/* Footer visible excepto en Admin Panel */}
        {currentView !== ViewState.ADMIN_PANEL && <Footer />}
        
        <AIAssistant />
      </div>
    </ShopProvider>
  );
};

export default App;