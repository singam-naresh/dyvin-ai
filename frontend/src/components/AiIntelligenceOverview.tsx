import React, { useState } from 'react';
import { motion } from 'motion/react';
import { SectionEyebrow } from './primitives';
import { ArrowUpRight } from 'lucide-react';

export const AiIntelligenceOverview: React.FC = () => {
  const [selectedDimension, setSelectedDimension] = useState('Visibility');

  const models = [
    { name: 'ChatGPT', provider: 'OpenAI', visibility: '98%', position: '#1 Rank', citations: '1,840', sentiment: 'Positive (96%)' },
    { name: 'Claude', provider: 'Anthropic', visibility: '94%', position: '#1 Rank', citations: '1,210', sentiment: 'Positive (98%)' },
    { name: 'Gemini', provider: 'Google', visibility: '91%', position: '#2 Rank', citations: '940', sentiment: 'Neutral-Positive' },
    { name: 'Perplexity', provider: 'Perplexity AI', visibility: '99%', position: '#1 Rank', citations: '2,100', sentiment: 'Positive (99%)' },
    { name: 'Google AI', provider: 'Google Overviews', visibility: '88%', position: '#2 Rank', citations: '780', sentiment: 'Positive (92%)' },
  ];

  const dimensions = ['Visibility', 'Position', 'Mentions', 'Sentiment', 'Citations', 'Competitors', 'Sources'];

  return (
    <section className="max-w-6xl mx-auto px-6 py-20 md:py-28 relative z-10">
      <div className="text-center max-w-3xl mx-auto">
        <SectionEyebrow label="AI INTELLIGENCE" tag="Cross-Model Matrix" />
        
        <h2 className="mt-5 text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.05] font-display text-white">
          One view of your brand across AI.
        </h2>
        
        <p className="mt-6 text-white/60 text-base md:text-lg leading-[1.6]">
          Track how different AI systems understand your business and compare the answers they generate about your brand.
        </p>

        {/* Dimension selector pills */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {dimensions.map((dim) => (
            <button
              key={dim}
              onClick={() => setSelectedDimension(dim)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                selectedDimension === dim
                  ? 'bg-white text-black shadow-lg'
                  : 'bg-white/5 border border-white/10 text-white/70 hover:bg-white/10 hover:text-white'
              }`}
            >
              {dim}
            </button>
          ))}
        </div>
      </div>

      {/* Model Matrix Cards Grid */}
      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {models.map((m, i) => (
          <motion.div
            key={m.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="liquid-glass rounded-2xl p-5 border border-white/10 flex flex-col justify-between hover:border-[#00d2ff]/40 transition-all"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono text-[#00d2ff] uppercase">{m.provider}</span>
                <span className="w-2 h-2 rounded-full bg-[#10b981]" />
              </div>

              <h3 className="font-semibold text-white text-base font-display">{m.name}</h3>

              <div className="mt-4 space-y-2 font-mono text-xs">
                <div className="flex justify-between border-b border-white/5 pb-1">
                  <span className="text-white/40 font-sans">Visibility:</span>
                  <span className="text-white font-bold">{m.visibility}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-1">
                  <span className="text-white/40 font-sans">Avg Rank:</span>
                  <span className="text-[#00d2ff] font-bold">{m.position}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-1">
                  <span className="text-white/40 font-sans">Citations:</span>
                  <span className="text-white">{m.citations}</span>
                </div>
                <div className="flex justify-between pb-1">
                  <span className="text-white/40 font-sans">Sentiment:</span>
                  <span className="text-[#A4F4FD] text-[11px] truncate max-w-[90px]">{m.sentiment}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-white/50">
              <span>{selectedDimension} Matrix</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#00d2ff]" />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
