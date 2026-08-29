'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'HOME', href: '#home' },
  { label: 'ABOUT', href: '#about' },
  { label: 'PRODUCTS', href: '#products' },
  { label: 'ADVANTAGES', href: '#advantages' },
  { label: 'TEAM', href: '#team' },
  { label: 'CONTACT', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('#home');

  useEffect(() => {
    // Prevent scroll restoration by browser
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    // Force scroll to top on mount
    window.scrollTo(0, 0);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setActiveLink(href);
    setMenuOpen(false);
  };

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        isScrolled 
          ? 'py-4 bg-white/98 backdrop-blur-md border-border-line' 
          : 'py-6 bg-white border-transparent'
      }`}
    >
      <div className="max-w-[1200px] w-full mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="#home" onClick={() => handleNavClick('#home')} className="no-underline">
          <div className="flex items-center gap-2.5">
            <span className="text-[20px] font-extrabold text-secondary font-jakarta tracking-tight uppercase">
              PT Karya Utara Bersama
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = activeLink === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`text-[13px] font-bold no-underline transition-all duration-300 border-b-2 pb-1 tracking-wider ${
                  isActive 
                    ? 'text-primary border-primary' 
                    : 'text-[#555555] border-transparent hover:text-secondary'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* CTA Button */}
        <div className="flex items-center gap-4">
          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden bg-transparent border-none cursor-pointer flex flex-col justify-center items-center w-8 h-8 space-y-1.5 focus:outline-none z-50 relative"
            aria-label="Toggle menu"
          >
            <motion.span
              animate={menuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="w-6 h-0.5 bg-secondary block rounded-full"
            />
            <motion.span
              animate={menuOpen ? { opacity: 0, scale: 0.5 } : { opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="w-6 h-0.5 bg-secondary block rounded-full"
            />
            <motion.span
              animate={menuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="w-6 h-0.5 bg-secondary block rounded-full"
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div 
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={{
              visible: { 
                opacity: 1, 
                y: 0, 
                height: 'auto',
                transition: { duration: 0.3, ease: 'easeInOut', staggerChildren: 0.05, delayChildren: 0.1 }
              },
              hidden: { opacity: 0, y: -10, height: 0, transition: { duration: 0.2 } },
              exit: { opacity: 0, y: -10, height: 0, transition: { duration: 0.2, staggerChildren: 0.05, staggerDirection: -1 } }
            }}
            className="md:hidden px-6 pb-6 pt-4 border-t border-border-line bg-white flex flex-col gap-4 shadow-[0_10px_20px_rgba(0,0,0,0.05)] overflow-hidden origin-top"
          >
            {navLinks.map((link) => {
              const isActive = activeLink === link.href;
              return (
                <motion.div 
                  key={link.href}
                  variants={{
                    visible: { opacity: 1, x: 0 },
                    hidden: { opacity: 0, x: -15 },
                    exit: { opacity: 0, x: -15 }
                  }}
                >
                  <Link
                    href={link.href}
                    onClick={() => handleNavClick(link.href)}
                    className={`block text-sm font-semibold no-underline pl-3 border-l-3 ${
                      isActive ? 'text-primary border-primary' : 'text-secondary border-transparent'
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
