import React from 'react';
import { motion } from 'motion/react';

export const LogoCloud: React.FC = () => {
  const logos = ['Linear', 'Vercel', 'Figma', 'Stripe', 'Ramp', 'Notion', 'Loom', 'Arc'];

  return (
    <section className="max-w-6xl mx-auto px-6 py-16 md:py-20 relative z-10">
      <div className="text-center">
        <span className="text-xs uppercase tracking-widest text-white/40 font-mono">
          Trusted by the world's most thoughtful teams
        </span>
      </div>

      <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-6 text-center">
        {logos.map((logo, i) => (
          <motion.div
            key={logo}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="flex items-center justify-center p-3 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.06] hover:border-white/20 transition-all cursor-pointer group"
          >
            <span className="text-sm font-semibold tracking-tight text-white/50 group-hover:text-white transition-colors font-display">
              {logo}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
