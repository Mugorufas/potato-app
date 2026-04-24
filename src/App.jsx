import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';
import PlantingGuide from './components/PlantingGuide';
import CareGuide from './components/CareGuide';
import HarvestGuide from './components/HarvestGuide';
import PestGuide from './components/PestGuide';
import ContactPage from './components/ContactPage';
import CommunityPage from './components/CommunityPage';
import Footer from './components/Footer';

import HomePage from './components/HomePage';
import CropCalendar from './components/CropCalendar';
import GlobalAlert from './components/common/GlobalAlert';
import ScrollToTop from './components/common/ScrollToTop';

// Auth and Admin
import { AuthProvider } from './context/AuthContext';
import Login from './components/auth/Login';
import Signup from './components/auth/Signup';
import AdminDashboard from './components/admin/AdminDashboard';

import AIChatbot from './components/common/AIChatbot';
import PageReader from './components/common/PageReader';

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  const [installPrompt, setInstallPrompt] = useState(null);
  const [showInstallBanner, setShowInstallBanner] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // ─── PWA Install Logic ──────────────────────────────────────────────────
  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setInstallPrompt(e);
      setShowInstallBanner(true);
    };

    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstall = async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    const { outcome } = await installPrompt.userChoice;
    if (outcome === 'accepted') {
      console.log('User accepted the PWA install');
    }
    setInstallPrompt(null);
    setShowInstallBanner(false);
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <AuthProvider>
      <Router>
        <ScrollToTop />
        <div className="app-container">
          <GlobalAlert />
          <AIChatbot />
          <PageReader />

          {/* PWA Install Banner */}
          {showInstallBanner && (
            <div className="pwa-install-banner">
              <div className="pwa-banner-content">
                <img src="/logo.svg" alt="App Logo" className="pwa-mini-logo" />
                <div className="pwa-text">
                  <strong>Install Potato Expert</strong>
                  <p>Access expert guides offline anytime!</p>
                </div>
              </div>
              <div className="pwa-banner-actions">
                <button className="pwa-btn-install" onClick={handleInstall}>Install</button>
                <button className="pwa-btn-dismiss" onClick={() => setShowInstallBanner(false)}>✕</button>
              </div>
            </div>
          )}

          <Header theme={theme} toggleTheme={toggleTheme} />
          
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/planting" element={<PlantingGuide />} />
            <Route path="/care" element={<CareGuide />} />
            <Route path="/harvest" element={<HarvestGuide />} />
            <Route path="/pests" element={<PestGuide />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/community" element={<CommunityPage />} />
            
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/calendar" element={<CropCalendar />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
          
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
