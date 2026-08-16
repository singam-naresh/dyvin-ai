import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { AppleButton } from './primitives';

interface FinalCtaSectionProps {
  onOpenAuth: () => void;
}

export const FinalCtaSection: React.FC<FinalCtaSectionProps> = ({ onOpenAuth }) => {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20 md:py-32 relative z-10">
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="liquid-glass relative overflow-hidden rounded-3xl px-8 py-16 md:py-24 text-center border border-white/10"
      >
        {/* Radial glow overlay */}
        <div
          className="absolute inset-0 pointer-events-none opacity-30"
          style={{
            background: 'radial-gradient(600px circle at 50% 0%, rgba(255,255,255,0.15), transparent 70%)'
          }}
        />

        <h2 className="text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight leading-[1.05] font-display text-white max-w-4xl mx-auto">
          Your brand is already being judged by AI. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#A4F4FD] to-[#00d2ff]">
            Make sure it sees you the way you want to be seen.
          </span>
        </h2>

        <p className="mt-6 text-white/60 max-w-lg mx-auto text-sm md:text-base leading-[1.6]">
          Join thousands of builders, founders, and marketing leaders who treat AI search like a core channel — not a mystery.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <AppleButton
            label="Analyze your website →"
            onClick={onOpenAuth}
          />
          <button
            onClick={onOpenAuth}
            className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/15 text-white text-sm font-medium px-6 py-3 hover:bg-white/5 transition-all cursor-pointer"
          >
            <span>Log in</span>
            <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-[1px]" />
          </button>
        </div>
      </motion.div>
    </section>
  );
};
