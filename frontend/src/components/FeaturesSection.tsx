import React from 'react';
import { motion } from 'motion/react';
import { SectionEyebrow, AppleButton, AiVisibilityRadarIcon, AiCitationGraphIcon } from './primitives';
import { Sparkles } from 'lucide-react';

interface FeaturesSectionProps {
  onOpenAuth: () => void;
}

export const FeaturesSection: React.FC<FeaturesSectionProps> = ({ onOpenAuth }) => {
  return (
    <section id="features" className="max-w-6xl mx-auto px-6 py-20 md:py-28 relative z-10 space-y-24">
      
      {/* FEATURE 01 — VISIBILITY */}
      <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
        {/* Left Column Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <SectionEyebrow label="FEATURE 01 — VISIBILITY" tag="AI-Native" />
          
          <h2 className="mt-5 text-3xl md:text-5xl font-semibold tracking-tight leading-[1.02] font-display text-white">
            See your brand <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#A4F4FD] to-[#00d2ff]">
              through AI.
            </span>
          </h2>
          
          <p className="mt-6 text-white/60 text-base md:text-lg leading-[1.6] max-w-md">
            Measure how frequently your brand appears across AI answers, understand where you appear, and see how prominently AI systems position you.
          </p>

          <div className="mt-8 flex flex-wrap gap-2 text-xs text-white/70">
            {[
              'AI visibility tracking',
              'Share of voice',
              'Average position',
              'Brand mentions',
              'Model-by-model visibility',
              'Visibility trends'
            ].map((chip) => (
              <span
                key={chip}
                className="px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-sm hover:border-[#00d2ff]/40 transition-colors"
              >
                {chip}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Right Column Liquid-Glass Card Mockup */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="liquid-glass rounded-2xl p-6 border border-white/10"
        >
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div className="flex items-center gap-2">
              <AiVisibilityRadarIcon className="w-5 h-5" />
              <span className="font-semibold text-white text-sm font-display">Today · 42 queries triaged</span>
            </div>
            <span className="text-[10px] font-mono text-[#00d2ff] bg-[#00d2ff]/10 px-2 py-0.5 rounded-full border border-[#00d2ff]/30">
              Live Feed
            </span>
          </div>

          <div className="mt-4 space-y-3">
            {/* Sub-cards */}
            <div className="liquid-glass rounded-xl p-3.5 border border-white/10">
              <div className="flex items-center justify-between text-xs font-semibold text-white mb-1.5">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-white" />
                  Priority Recommendations (4)
                </span>
                <span className="font-mono text-white/60">Top Rank</span>
              </div>
              <div className="text-[11px] text-white/60 space-y-1 pl-4 border-l border-white/10">
                <p>• Sophia Chen — Q3 review in ChatGPT 4o (#1 Position)</p>
                <p>• David Lim — Contract signoff cited in Claude 3.5</p>
              </div>
            </div>

            <div className="liquid-glass rounded-xl p-3.5 border border-white/10">
              <div className="flex items-center justify-between text-xs font-semibold text-white/90 mb-1.5">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#e5e5e5]" />
                  Follow-up Inquiries (7)
                </span>
                <span className="font-mono text-white/40">24.1% SoV</span>
              </div>
              <div className="text-[11px] text-white/60 space-y-1 pl-4 border-l border-white/10">
                <p>• Marcus — design review query synthesis</p>
                <p>• Figma — comment thread citation authority</p>
              </div>
            </div>

            <div className="liquid-glass rounded-xl p-3.5 border border-white/10">
              <div className="flex items-center justify-between text-xs font-semibold text-white/70 mb-1.5">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#a3a3a3]" />
                  System Updates (18)
                </span>
                <span className="font-mono text-white/40">Active Sync</span>
              </div>
              <div className="text-[11px] text-white/50 space-y-1 pl-4 border-l border-white/10">
                <p>• Vercel — deploy ready for aura-web</p>
                <p>• GitHub — PR #482 merged & indexed by Perplexity</p>
              </div>
            </div>

            <div className="liquid-glass rounded-xl p-3.5 border border-white/10">
              <div className="flex items-center justify-between text-xs font-semibold text-white/50 mb-1">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#525252]" />
                  Archived References (13)
                </span>
                <span className="font-mono text-white/30">Synced</span>
              </div>
              <p className="text-[11px] text-white/40 pl-4">
                Stripe payout · Weekly newsletter · Customer receipt logs
              </p>
            </div>
          </div>
        </motion.div>
      </div>


      {/* FEATURE 02 — CITATIONS */}
      <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
        {/* Right Column Liquid-Glass Graphic */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="order-2 md:order-1 liquid-glass rounded-2xl p-6 border border-white/10"
        >
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div className="flex items-center gap-2">
              <AiCitationGraphIcon className="w-5 h-5" />
              <span className="font-semibold text-white text-sm font-display">Source Authority Index</span>
            </div>
            <span className="text-xs font-mono text-[#A4F4FD]">14 Sources</span>
          </div>

          <div className="mt-4 space-y-3">
            {[
              { domain: 'docs.dyvin.ai', authority: '98/100', impact: 'Primary Source', hits: '1,840 citations' },
              { domain: 'techcrunch.com/ai-search', authority: '94/100', impact: 'High Impact', hits: '1,210 citations' },
              { domain: 'github.com/dyvin-core', authority: '91/100', impact: 'Developer Ref', hits: '890 citations' },
              { domain: 'venturebeat.com/ai-report', authority: '88/100', impact: 'Press Citation', hits: '640 citations' },
            ].map((src) => (
              <div key={src.domain} className="p-3 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-between">
                <div>
                  <span className="font-semibold text-white text-xs block">{src.domain}</span>
                  <span className="text-[10px] text-white/50">{src.impact} • {src.hits}</span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-mono text-[#00d2ff] font-bold block">{src.authority}</span>
                  <span className="text-[9px] text-[#10b981]">Verified</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Left Column Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="order-1 md:order-2"
        >
          <SectionEyebrow label="FEATURE 02 — CITATIONS" tag="Source Mapping" />
          
          <h2 className="mt-5 text-3xl md:text-5xl font-semibold tracking-tight leading-[1.02] font-display text-white">
            Know what AI <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#A4F4FD] to-[#00d2ff]">
              is citing.
            </span>
          </h2>
          
          <p className="mt-6 text-white/60 text-base md:text-lg leading-[1.6] max-w-md">
            Discover the sources shaping AI's understanding of your brand and identify the websites, publications, pages, and references influencing your visibility.
          </p>

          <div className="mt-8 flex flex-wrap gap-2 text-xs text-white/70">
            {[
              'Citation tracking',
              'Source discovery',
              'Citation frequency',
              'Source authority',
              'Citation trends',
              'Missing source opportunities'
            ].map((chip) => (
              <span
                key={chip}
                className="px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-sm hover:border-[#00d2ff]/40 transition-colors"
              >
                {chip}
              </span>
            ))}
          </div>
        </motion.div>
      </div>


      {/* FEATURE 03 — COMPETITION */}
      <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
        {/* Left Column Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <SectionEyebrow label="FEATURE 03 — COMPETITION" tag="Market Share" />
          
          <h2 className="mt-5 text-3xl md:text-5xl font-semibold tracking-tight leading-[1.02] font-display text-white">
            See who AI puts <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#A4F4FD] to-[#00d2ff]">
              beside you.
            </span>
          </h2>
          
          <p className="mt-6 text-white/60 text-base md:text-lg leading-[1.6] max-w-md">
            Understand which competitors appear alongside your brand, how they are positioned, and where they outperform you inside AI-generated answers.
          </p>

          <div className="mt-8 flex flex-wrap gap-2 text-xs text-white/70">
            {[
              'Competitor visibility',
              'Competitive share of voice',
              'Position comparison',
              'Competitor mentions',
              'Category comparisons',
              'Competitive trends'
            ].map((chip) => (
              <span
                key={chip}
                className="px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-sm hover:border-[#00d2ff]/40 transition-colors"
              >
                {chip}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Right Column Liquid-Glass Competitive Matrix */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="liquid-glass rounded-2xl p-6 border border-white/10"
        >
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <span className="font-semibold text-white text-sm font-display">Category Share of Voice</span>
            <span className="text-xs font-mono text-[#00d2ff]">AI Synthesis</span>
          </div>

          <div className="mt-4 space-y-4">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-semibold text-white">DYVIN AI (Your Brand)</span>
                <span className="font-mono text-[#00d2ff] font-bold">24.1% SoV</span>
              </div>
              <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                <div className="bg-gradient-to-r from-[#00d2ff] to-[#A4F4FD] h-full rounded-full" style={{ width: '65%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-white/70">Competitor Alpha</span>
                <span className="font-mono text-white/40">18.4% SoV</span>
              </div>
              <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                <div className="bg-[#f59e0b] h-full rounded-full" style={{ width: '48%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-white/70">Competitor Beta</span>
                <span className="font-mono text-white/40">12.8% SoV</span>
              </div>
              <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                <div className="bg-white/30 h-full rounded-full" style={{ width: '32%' }} />
              </div>
            </div>

            <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-white/50">
              <span>Category Leader in 4/5 Models</span>
              <span className="text-[#10b981] font-semibold">+6.2% vs last week</span>
            </div>
          </div>
        </motion.div>
      </div>


      {/* FEATURE 04 — OPTIMIZATION */}
      <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
        {/* Right Column Liquid-Glass Action Plan */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="order-2 md:order-1 liquid-glass rounded-2xl p-6 border border-white/10"
        >
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <span className="font-semibold text-white text-sm font-display">AI Optimization Action Plan</span>
            <Sparkles className="w-4 h-4 text-[#00d2ff]" />
          </div>

          <div className="mt-4 space-y-3 text-xs">
            <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10 flex items-start gap-3">
              <span className="w-5 h-5 rounded-full bg-[#00d2ff]/20 text-[#00d2ff] font-bold flex items-center justify-center text-[10px] shrink-0">1</span>
              <div>
                <span className="font-semibold text-white block">Fix Citation Gap on Claude 3.5</span>
                <span className="text-white/50 text-[11px]">Publish API documentation to increase developer reference citations.</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10 flex items-start gap-3">
              <span className="w-5 h-5 rounded-full bg-[#00d2ff]/20 text-[#00d2ff] font-bold flex items-center justify-center text-[10px] shrink-0">2</span>
              <div>
                <span className="font-semibold text-white block">Strengthen Category Comparison</span>
                <span className="text-white/50 text-[11px]">Highlight security & compliance to outperform Competitor Alpha in Enterprise queries.</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10 flex items-start gap-3">
              <span className="w-5 h-5 rounded-full bg-[#00d2ff]/20 text-[#00d2ff] font-bold flex items-center justify-center text-[10px] shrink-0">3</span>
              <div>
                <span className="font-semibold text-white block">Track Weekly Improvement</span>
                <span className="text-white/50 text-[11px]">Automated AI model re-indexing every 24 hours.</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Left Column Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="order-1 md:order-2"
        >
          <SectionEyebrow label="FEATURE 04 — OPTIMIZATION" tag="Action Engine" />
          
          <h2 className="mt-5 text-3xl md:text-5xl font-semibold tracking-tight leading-[1.02] font-display text-white">
            Turn visibility <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#A4F4FD] to-[#00d2ff]">
              into action.
            </span>
          </h2>
          
          <p className="mt-6 text-white/60 text-base md:text-lg leading-[1.6] max-w-md">
            DYVIN turns AI search intelligence into actionable opportunities so you can improve how AI systems understand and represent your brand.
          </p>

          <div className="mt-8 flex flex-wrap gap-2 text-xs text-white/70">
            {[
              'Identify visibility gaps',
              'Discover content opportunities',
              'Improve citation coverage',
              'Strengthen brand positioning',
              'Prioritize optimization opportunities',
              'Track improvement over time'
            ].map((chip) => (
              <span
                key={chip}
                className="px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-sm hover:border-[#00d2ff]/40 transition-colors"
              >
                {chip}
              </span>
            ))}
          </div>

          <div className="mt-8">
            <AppleButton
              label="Optimize with DYVIN →"
              onClick={onOpenAuth}
            />
          </div>
        </motion.div>
      </div>

    </section>
  );
};
