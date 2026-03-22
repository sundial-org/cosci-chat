'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const rawProgress = Math.min(window.scrollY / 100, 1);
          const easeOut = 1 - Math.pow(1 - rawProgress, 3);
          setScrollProgress(easeOut);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navOpacity = 0.02 + scrollProgress * 0.2;

  return (
    <nav
      className="fixed top-0 w-full z-50 transition-all duration-300 ease-out"
      style={{
        backgroundColor: `rgba(245, 245, 240, ${navOpacity})`,
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
      }}
    >
      <div className="py-4">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between">
              {/* Logo */}
              <Link href="/" className="flex items-center gap-3">
                <div className="border-2 border-black px-3 py-1.5">
                  <span
                    className="text-lg font-bold tracking-wide text-black"
                    style={{ fontFamily: "'Libre Baskerville', serif" }}
                  >
                    CO-SCI
                  </span>
                </div>
              </Link>

              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center space-x-3">
                <Link
                  href="/"
                  className="px-4 py-2 text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors rounded-lg hover:bg-white/20"
                  style={{ fontFamily: 'Georgia, serif' }}
                >
                  Chat
                </Link>
                <Link
                  href="/projects"
                  className="px-4 py-2 text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors rounded-lg hover:bg-white/20"
                  style={{ fontFamily: 'Georgia, serif' }}
                >
                  Projects
                </Link>
                <a
                  href="https://github.com/sundial-org/cosci-chat"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors rounded-lg hover:bg-white/20 border border-gray-900/20"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                  GitHub
                </a>
                <button
                  className="text-sm font-semibold text-white px-5 py-2 rounded-lg transition-all"
                  style={{ backgroundColor: '#183B8F' }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#14316B')}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#183B8F')}
                >
                  Get Started
                </button>
              </div>

              {/* Mobile menu button */}
              <div className="md:hidden">
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  className="text-gray-800 hover:text-gray-600 focus:outline-none p-2 rounded-lg hover:bg-white/20 transition-colors"
                  aria-label="Toggle menu"
                >
                  {isOpen ? (
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  ) : (
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu overlay */}
      <div
        className={`md:hidden fixed inset-0 z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{
          top: '72px',
          height: '90vh',
          backgroundColor: 'rgba(0, 0, 0, 0.9)',
          backdropFilter: 'blur(10px)',
        }}
      >
        <div className="container mx-auto px-4 py-8 h-full flex flex-col">
          <div className="space-y-3 text-center">
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className="block w-full text-lg font-medium text-white px-6 py-4 rounded-lg border border-white/20 hover:bg-white/10 transition-all"
              style={{ fontFamily: 'Georgia, serif' }}
            >
              Chat
            </Link>
            <Link
              href="/projects"
              onClick={() => setIsOpen(false)}
              className="block w-full text-lg font-medium text-white px-6 py-4 rounded-lg border border-white/20 hover:bg-white/10 transition-all"
              style={{ fontFamily: 'Georgia, serif' }}
            >
              Projects
            </Link>
            <button
              className="block w-full text-lg font-semibold text-white px-6 py-4 rounded-lg transition-all"
              style={{ backgroundColor: '#183B8F' }}
            >
              Get Started
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
