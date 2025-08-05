import React, { useState, useEffect } from 'react';
import { FaWhatsapp, FaArrowUp } from 'react-icons/fa';

export const FloatingButtons = () => {
  const [showScroll, setShowScroll] = useState(false);

  // Show arrow only after scrolling 200px
  useEffect(() => {
    const handleScroll = () => {
      setShowScroll(window.scrollY > 200);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll to top
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* WhatsApp Icon - Left */}
      <a
        href="https://wa.me/7639384577" // Replace with your number
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 left-5 bg-green-500 text-white p-3 rounded-full shadow-lg hover:bg-green-600 z-50"
      >
        <FaWhatsapp size={24} />
      </a>

      {/* Scroll to Top Arrow - Right */}
      {showScroll && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-5 right-5 bg-[#BF587A] text-white p-3 rounded-full shadow-lg hover:bg-pink-700 z-50"
        >
          <FaArrowUp size={20} />
        </button>
      )}
    </>
  );
};
