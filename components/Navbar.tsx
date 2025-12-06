
import React, { useState, useEffect } from 'react';
import { NavItem } from '../types';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  activeItem: NavItem;
  onNavigate: (item: NavItem) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeItem, onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 20;
      // Only update state if value changes to prevent re-renders
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };
    
    // Check initial
    handleScroll();
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrolled]);

  const navLinks = [
    { id: NavItem.HOME, label: 'Home' },
    { id: NavItem.PORTFOLIO, label: 'Work' },
    { id: NavItem.SERVICES, label: 'Services' },
    { id: NavItem.ABOUT, label: 'About' },
    { id: NavItem.AI_TOOLS, label: 'AI Tools' },
    { id: NavItem.CONTACT, label: 'Contact' },
  ];

  const handleNav = (item: NavItem) => {
    onNavigate(item);
    setIsOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-black/80 backdrop-blur-md py-4 border-b border-white/5' : 'bg-transparent py-6 lg:py-8'}`}>
      <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex-shrink-0 cursor-pointer group z-50" onClick={() => handleNav(NavItem.HOME)}>
            <div className="flex flex-col">
                <span className="font-display font-medium text-xl tracking-tighter text-white uppercase leading-none">
                    Paul Griego
                </span>
                <span className="font-sans text-[10px] text-gray-400 tracking-[0.2em] uppercase mt-1 group-hover:text-white transition-colors">
                    Photography
                </span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNav(link.id)}
                className={`relative group font-sans text-xs tracking-[0.1em] uppercase transition-colors duration-300 ${
                  activeItem === link.id
                    ? 'text-white font-medium'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {link.label}
                {activeItem === link.id && (
                    <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 h-[1px] w-4 bg-white"></span>
                )}
              </button>
            ))}
            
            {/* Book Now CTA */}
            <button
                onClick={() => handleNav(NavItem.SERVICES)}
                className="ml-4 px-6 py-2 bg-white text-black font-sans text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-gray-200 transition-colors"
            >
                Book Now
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden z-50">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-gray-300 transition-colors p-2"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 bg-black z-40 flex flex-col items-center justify-center space-y-8 animate-in fade-in zoom-in duration-300">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNav(link.id)}
                className={`text-3xl font-display font-light uppercase tracking-widest ${
                  activeItem === link.id
                    ? 'text-white'
                    : 'text-gray-500 hover:text-white'
                }`}
              >
                {link.label}
              </button>
            ))}
            
            <button 
                onClick={() => handleNav(NavItem.SERVICES)}
                className="mt-8 px-10 py-4 bg-white text-black font-sans text-xs font-bold uppercase tracking-[0.2em]"
            >
                Book Now
            </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;