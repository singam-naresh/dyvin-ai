import React from 'react';
import { motion } from 'motion/react';
import { Brain, Cpu, ShieldCheck } from 'lucide-react';
import { SectionEyebrow } from './primitives';

export const CoreMessage: React.FC = () => {
  return (
    <section className="py-20 md:py-28 border-t border-b border-white/10 bg-black/40 backdrop-blur-xl relative z-10">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionEyebrow label="CORE PRODUCT MESSAGE" tag="Shift in Discovery" />
          
          <h2 className="mt-6 text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.1] font-display text-white">
            AI is already answering questions <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#A4F4FD] to-[#00d2ff]">
              about your brand.
            </span>
          </h2>
          
          <p className="mt-8 text-white/70 text-lg md:text-xl leading-[1.7] max-w-2xl mx-auto font-normal">
            Every day, AI models influence what people discover, compare, trust, and choose. DYVIN shows you what those systems are saying about your brand — and why.
          </p>

          {/* 3 Core pillars */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
            <div className="liquid-glass rounded-2xl p-6 border border-white/10">
              <div className="w-10 h-10 rounded-xl bg-[#00d2ff]/10 border border-[#00d2ff]/30 flex items-center justify-center mb-4 text-[#00d2ff]">
                <Brain className="w-5 h-5" />
              </div>
              <h3 className="text-white font-semibold text-base mb-1 font-display">Discover</h3>
              <p className="text-white/60 text-xs leading-relaxed">
                Track how users find your brand when asking zero-click AI models instead of Google search.
              </p>
            </div>

            <div className="liquid-glass rounded-2xl p-6 border border-white/10">
              <div className="w-10 h-10 rounded-xl bg-[#A4F4FD]/10 border border-[#A4F4FD]/30 flex items-center justify-center mb-4 text-[#A4F4FD]">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="text-white font-semibold text-base mb-1 font-display">Compare</h3>
              <p className="text-white/60 text-xs leading-relaxed">
                See direct competitor matrix comparisons synthesized by ChatGPT, Claude, and Perplexity.
              </p>
            </div>

            <div className="liquid-glass rounded-2xl p-6 border border-white/10">
              <div className="w-10 h-10 rounded-xl bg-[#3D81E3]/10 border border-[#3D81E3]/30 flex items-center justify-center mb-4 text-[#3D81E3]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-white font-semibold text-base mb-1 font-display">Optimize</h3>
              <p className="text-white/60 text-xs leading-relaxed">
                Actionable recommendations to fix citation gaps and ensure AI accurately portrays your strength.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
