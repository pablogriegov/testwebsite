
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PortfolioGrid from './components/PortfolioGrid';
import Services from './components/Services';
import Contact from './components/Contact';
import AiListingGenerator from './components/AiListingGenerator';
import About from './components/About';
import { NavItem } from './types';

const App: React.FC = () => {
  const [activeItem, setActiveItem] = useState<NavItem>(NavItem.HOME);

  const renderContent = () => {
    switch (activeItem) {
      case NavItem.HOME:
        return (
          <>
            <Hero 
                onCtaClick={() => setActiveItem(NavItem.PORTFOLIO)} 
                onBookClick={() => setActiveItem(NavItem.SERVICES)}
            />
            <PortfolioGrid />
            <Services />
            <Contact />
          </>
        );
      case NavItem.PORTFOLIO:
        return (
            <div className="pt-20 animate-fade-in">
                <PortfolioGrid />
                <Contact />
            </div>
        );
      case NavItem.SERVICES:
        return (
            <div className="pt-20 animate-fade-in">
                <Services />
                <Contact />
            </div>
        );
      case NavItem.ABOUT:
        return (
            <div className="animate-fade-in">
                <About />
                <Contact />
            </div>
        );
      case NavItem.AI_TOOLS:
        return (
            <div className="pt-20 animate-fade-in">
                <AiListingGenerator />
            </div>
        );
      case NavItem.CONTACT:
        return (
            <div className="pt-20 animate-fade-in">
                <Contact />
            </div>
        );
      default:
        return (
            <Hero 
                onCtaClick={() => setActiveItem(NavItem.PORTFOLIO)} 
                onBookClick={() => setActiveItem(NavItem.SERVICES)}
            />
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 font-sans selection:bg-brand-accent selection:text-slate-900">
      <Navbar activeItem={activeItem} onNavigate={setActiveItem} />
      <main>
        {renderContent()}
      </main>
      
      <footer className="bg-black py-8 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-slate-600 text-sm font-mono">
            © {new Date().getFullYear()} PAUL GRIEGO PHOTOGRAPHY. ALL RIGHTS RESERVED.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;