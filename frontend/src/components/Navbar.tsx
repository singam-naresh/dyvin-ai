import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { LogoMark, AppleButton } from './primitives';

interface NavbarProps {
  onOpenAuth: (domain?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAuth }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navItems = ['Product', 'AI Visibility', 'Insights', 'Resources', 'Pricing'];

  const scrollToSection = (item: string) => {
    setMobileMenuOpen(false);
    const idMap: Record<string, string> = {
      'Product': 'dashboard-mockup',
      'AI Visibility': 'ai-visibility',
      'Insights': 'public-audit',
      'Resources': 'features',
      'Pricing': 'pricing'
    };
    const targetId = idMap[item];
    if (targetId) {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <motion.nav
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="sticky top-0 z-40 w-full backdrop-blur-xl bg-[#0c0c0c]/70 border-b border-white/10"
    >
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Left: Brand LogoMark */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <img
            src="/dyvin-logo-white.png"
            alt="Dyvin AI"
            className="w-8 h-8 object-contain transition-transform hover:scale-105 duration-200"
          />
          <span className="font-semibold text-lg tracking-tight font-display text-white flex items-center gap-1.5">
            Dyvin AI
          </span>
        </div>

        {/* Center: Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item, i) => (
            <motion.button
              key={item}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 + i * 0.05 }}
              onClick={() => scrollToSection(item)}
              className="text-white/70 text-sm font-medium hover:text-white transition-colors cursor-pointer"
            >
              {item}
            </motion.button>
          ))}
        </div>

        {/* Right Desktop Actions */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={() => onOpenAuth()}
            className="text-white/80 hover:text-white text-sm font-medium px-3 py-2 transition-colors cursor-pointer"
          >
            Log in
          </button>
          <AppleButton
            label="Analyze your brand →"
            onClick={() => onOpenAuth()}
          />
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={() => onOpenAuth()}
            className="text-xs font-semibold px-3 py-2 rounded-full bg-white/10 border border-white/20 text-white hover:bg-white/20"
          >
            Analyze
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="w-10 h-10 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-all"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden border-b border-white/10 bg-[#0c0c0c]/95 backdrop-blur-2xl px-6 py-6"
          >
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="text-left text-white/80 hover:text-white text-base font-medium py-2 border-b border-white/5"
                >
                  {item}
                </button>
              ))}
              <div className="flex flex-col gap-3 pt-4">
                <button
                  onClick={() => { setMobileMenuOpen(false); onOpenAuth(); }}
                  className="w-full py-3 rounded-full border border-white/20 text-white font-medium text-sm text-center"
                >
                  Log in
                </button>
                <AppleButton
                  label="Analyze your brand →"
                  full
                  onClick={() => { setMobileMenuOpen(false); onOpenAuth(); }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};
