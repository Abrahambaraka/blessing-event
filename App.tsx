
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import MethodologyPage from './pages/MethodologyPage';
import ContactPage from './pages/ContactPage';
import PwaInstallBanner from './src/components/PwaInstallBanner';
import { useNativeAppInit } from './src/lib/nativeApp';
import { useScrollReveal } from './src/hooks/useScrollReveal';

const PAGES = ['home', 'about', 'services', 'methodology', 'contact'] as const;
type Page = (typeof PAGES)[number];

function parseHash(hash: string): Page {
  const path = hash.replace(/^#\/?/, '').split('?')[0];
  return PAGES.find((page) => page === path) ?? 'home';
}

const App: React.FC = () => {
  const [page, setPage] = useState<Page>(() => parseHash(window.location.hash));

  useNativeAppInit();

  useEffect(() => {
    const handleHashChange = () => {
    setPage(parseHash(window.location.hash));
    window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useScrollReveal(page);

  const renderPage = () => {
    switch (page) {
      case 'about':
        return <AboutPage />;
      case 'services':
      return <ServicesPage />;
      case 'methodology':
        return <MethodologyPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="app-shell flex min-h-screen flex-col overflow-x-hidden bg-white">
    <Navbar currentPage={page} />
      <main className="safe-area-main min-w-0 flex-grow">
        {renderPage()}
      </main>
    <Footer />
      <PwaInstallBanner />
    </div>
  );
};

export default App;
