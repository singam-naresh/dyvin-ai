import React from 'react';
import { motion } from 'motion/react';
import { ChevronDown, Play, Sparkles } from 'lucide-react';
import { AppleButton, headlineGradientStyle } from './primitives';

interface HeroSectionProps {
  onOpenAuth: () => void;
  onExplore: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenAuth, onExplore }) => {
  return (
    <section className="relative pt-16 md:pt-28 pb-20 text-center flex flex-col items-center px-6 max-w-5xl mx-auto z-10">
      {/* Eyebrow Pill */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#00d2ff]/30 bg-[#00d2ff]/10 backdrop-blur-md text-[#A4F4FD] text-xs font-semibold uppercase tracking-widest mb-8"
      >
        <Sparkles className="w-3.5 h-3.5 text-[#00d2ff] animate-spin" style={{ animationDuration: '8s' }} />
        <span>AI PRESENCE INTELLIGENCE</span>
      </motion.div>

      {/* Main Shiny Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="text-4xl sm:text-6xl md:text-7xl font-semibold tracking-tight leading-[1.0] max-w-4xl font-display"
      >
        <span className="block text-white">Be visible</span>
        <span
          className="block animate-shiny pb-2"
          style={headlineGradientStyle}
        >
          where AI makes decisions.
        </span>
      </motion.h1>

      {/* Supporting Paragraph */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="mt-8 text-white/60 max-w-xl text-base md:text-lg leading-[1.6] font-normal"
      >
        Understand, measure, and improve how AI sees your brand. Track visibility, share of voice, mentions, citations, competitors, sentiment, and the sources shaping AI-generated answers across leading AI models.
      </motion.p>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
      >
        <AppleButton
          label="Analyze your brand →"
          onClick={onOpenAuth}
          className="shadow-lg shadow-[#00d2ff]/20"
        />
        
        <button
          onClick={onExplore}
          className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 backdrop-blur-md text-white font-medium text-sm px-6 py-3 transition-all hover:bg-white/10 active:scale-[0.98] cursor-pointer"
        >
          <Play className="w-4 h-4 fill-white/80 text-white/80 group-hover:fill-white" />
          <span>See how Dyvin AI works</span>
        </button>
      </motion.div>

      {/* Supporting detail note */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.9 }}
        className="mt-6 text-xs text-white/50 font-mono tracking-wide"
      >
        6 AI models monitored • 5,000+ answers analyzed • 148 citation sources • 14 competitors tracked
      </motion.div>

      {/* Scroll to Explore Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.1 }}
        onClick={onExplore}
        className="mt-16 flex flex-col items-center gap-2 text-xs text-white/40 tracking-widest uppercase cursor-pointer hover:text-white/80 transition-colors"
      >
        <span>SCROLL TO EXPLORE</span>
        <ChevronDown className="w-4 h-4 animate-bounce text-[#00d2ff]" />
      </motion.div>
    </section>
  );
};
