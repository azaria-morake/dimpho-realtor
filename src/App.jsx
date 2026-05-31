import { useState, useEffect, useCallback } from 'react';
import { listingsData } from './data/listingsData';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ListingsGrid from './components/ListingsGrid';
import Footer from './components/Footer';
import SharedModalContainer from './components/SharedModalContainer';

export default function App() {
  const [activeProperty, setActiveProperty] = useState(null);
  const [isGenericContactOpen, setIsGenericContactOpen] = useState(false);

  // Background Scroll Locking Mechanism
  useEffect(() => {
    const isModalOpen = !!activeProperty || isGenericContactOpen;
    document.body.style.overflow = isModalOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeProperty, isGenericContactOpen]);

  // Unified close handler — memoized for stability
  const handleCloseModal = useCallback(() => {
    setActiveProperty(null);
    setIsGenericContactOpen(false);
  }, []);

  const handleSelectProperty = useCallback((property) => {
    setActiveProperty(property);
    setIsGenericContactOpen(false);
  }, []);

  const handleOpenContact = useCallback(() => {
    setIsGenericContactOpen(true);
    setActiveProperty(null);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 font-sans antialiased select-none">
      {/* <Navbar onContactOpen={handleOpenContact} /> */}

      <main id="main-content" role="main">
        <Hero onContactOpen={handleOpenContact} />
        <ListingsGrid listings={listingsData} onSelectProperty={handleSelectProperty} />
      </main>

      <Footer onContactOpen={handleOpenContact} />

      <SharedModalContainer
        activeProperty={activeProperty}
        isGenericContactOpen={isGenericContactOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
}
