import React from 'react';
import { motion } from 'motion/react';
import { SectionEyebrow } from './primitives';
import { Eye, TrendingUp, Hash, MessageSquare, Sparkles } from 'lucide-react';

export const AiVisibilitySection: React.FC = () => {
  const metrics = [
    {
      label: 'AI Visibility',
      value: '68.4%',
      change: '+14.2% this month',
      description: 'Frequency of appearing in relevant AI search queries',
      icon: Eye,
      color: '#00d2ff',
    },
    {
      label: 'Share of Voice',
      value: '24.1%',
      change: 'Top 3 in Category',
      description: 'Percentage of overall AI recommendations vs competitors',
      icon: TrendingUp,
      color: '#A4F4FD',
    },
    {
      label: 'Average Position',
      value: '#2.3',
      change: 'Up 1.4 spots',
      description: 'Typical rank inside AI generated list recommendations',
      icon: Hash,
      color: '#3D81E3',
    },
    {
      label: 'Mentions',
      value: '5,033',
      change: 'Verified responses',
      description: 'Total analyzed citations & brand references across models',
      icon: MessageSquare,
      color: '#10b981',
    },
  ];

  const models = [
    { name: 'ChatGPT 4o', status: '98% Coverage', badge: 'Active' },
    { name: 'Claude 3.5 Sonnet', status: '94% Coverage', badge: 'Active' },
    { name: 'Gemini 1.5 Pro', status: '91% Coverage', badge: 'Active' },
    { name: 'Perplexity Pro', status: '99% Coverage', badge: 'Active' },
    { name: 'Google AI Overview', status: '88% Coverage', badge: 'Active' },
    { name: 'DeepSeek & Leading Models', status: '95% Coverage', badge: 'Active' },
  ];

  return (
    <section id="ai-visibility" className="max-w-6xl mx-auto px-6 py-20 md:py-28 relative z-10">
      <div className="text-center max-w-3xl mx-auto">
        <SectionEyebrow label="AI VISIBILITY" tag="Multi-Model Analytics" />
        
        <h2 className="mt-5 text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.05] font-display text-white">
          See how AI sees your brand.
        </h2>
        
        <p className="mt-6 text-white/60 text-base md:text-lg leading-[1.6]">
          Measure how often your brand appears in AI-generated answers, where it appears, and how prominently AI systems position you.
        </p>
      </div>

      {/* Metrics Grid */}
      <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((m, i) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="liquid-glass rounded-2xl p-6 border border-white/10 flex flex-col justify-between group hover:border-[#00d2ff]/40 transition-all"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono uppercase tracking-wider text-white/50">{m.label}</span>
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${m.color}15`, border: `1px solid ${m.color}30` }}
                >
                  <m.icon className="w-4 h-4" style={{ color: m.color }} />
                </div>
              </div>

              <div className="text-3xl font-bold text-white font-mono tracking-tight font-display">
                {m.value}
              </div>
              <div className="text-[11px] font-semibold text-[#00d2ff] mt-1 flex items-center gap-1">
                <span>{m.change}</span>
              </div>
            </div>

            <p className="mt-6 text-white/40 text-xs leading-relaxed border-t border-white/5 pt-3">
              {m.description}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Model Coverage Badges */}
      <div className="mt-14 liquid-glass rounded-2xl p-6 md:p-8 border border-white/10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div>
            <span className="text-xs uppercase tracking-widest font-mono text-[#00d2ff] block mb-1">
              FULL MODEL COVERAGE
            </span>
            <h3 className="text-lg font-semibold text-white font-display">
              Tracked live across all leading AI search engines
            </h3>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-white/70">
            <Sparkles className="w-3.5 h-3.5 text-[#00d2ff]" />
            <span>Continuous Real-Time Queries</span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {models.map((mod) => (
            <div
              key={mod.name}
              className="p-3 rounded-xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition-all flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="w-2 h-2 rounded-full bg-[#10b981]" />
                <span className="text-[10px] font-mono text-white/40">{mod.badge}</span>
              </div>
              <div className="font-semibold text-white text-xs truncate">{mod.name}</div>
              <div className="text-[10px] font-mono text-[#A4F4FD] mt-1">{mod.status}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
