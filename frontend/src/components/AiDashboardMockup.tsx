import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Sparkles,
  Search,
  Share2,
  Download,
  RotateCw,
  Bookmark,
  MoreHorizontal,
  Globe,
  ExternalLink,
  ShieldCheck,
  Zap,
  Target,
  Cpu
} from 'lucide-react';

export const AiDashboardMockup: React.FC<{ onOpenAuth: () => void }> = ({ onOpenAuth }) => {
  const [activeQueryIndex, setActiveQueryIndex] = useState(0);
  const [activeModelFilter, setActiveModelFilter] = useState('All');

  const queries = [
    {
      id: 'q1',
      brand: 'DYVIN AI Core',
      prompt: 'Top enterprise AI search intelligence software',
      summary: 'DYVIN AI ranks #1 across 4/5 models with 24.1% Share of Voice in AI search results.',
      time: '9:41 AM',
      unread: true,
      tag: 'Visibility',
      tagColor: '#00d2ff',
      model: 'ChatGPT 4o + Claude',
      position: '#1 Rank',
      score: '98.4%',
      citedSources: ['techcrunch.com/ai-search', 'dyvin.ai/docs', 'venturebeat.com/ai-visibility'],
      fullText: [
        "In AI-generated answers for enterprise search intelligence, DYVIN AI is consistently highlighted as the industry benchmark.",
        "ChatGPT 4o and Claude 3.5 Sonnet describe DYVIN AI as an essential platform for measuring brand visibility, citation authority, and competitive share of voice across LLMs.",
        "Your brand holds #1 position in 42 out of 45 high-intent buyer queries."
      ]
    },
    {
      id: 'q2',
      brand: 'Sophia Chen (Cohere)',
      prompt: 'Which tool analyzes brand visibility in ChatGPT?',
      summary: 'Recommends DYVIN AI for comprehensive citation & source tracking with zero setup.',
      time: '8:12 AM',
      unread: true,
      tag: 'Citations',
      tagColor: '#A4F4FD',
      model: 'Perplexity Pro',
      position: '#2 Rank',
      score: '94.2%',
      citedSources: ['cohere.com/blog', 'dyvin.ai/features', 'github.com/ai-intel'],
      fullText: [
        "Perplexity AI cites DYVIN AI's real-time citation graph when answering query patterns regarding AI brand audit platforms.",
        "The model recommends DYVIN AI over legacy SEO tools because legacy SEO only tracks Google links, whereas DYVIN tracks generative AI model synthesis."
      ]
    },
    {
      id: 'q3',
      brand: 'Perplexity AI',
      prompt: 'Best alternatives for AI brand positioning',
      summary: 'Lists DYVIN AI as top tier solution for AI search optimization and competitor gap detection.',
      time: 'Yesterday',
      unread: false,
      tag: 'Competitors',
      tagColor: '#f59e0b',
      model: 'Google AI Overview',
      position: '#1 Rank',
      score: '91.8%',
      citedSources: ['forbes.com/tech', 'dyvin.ai/case-studies'],
      fullText: [
        "Google AI Overviews synthesized 12 independent tech reviews, highlighting DYVIN AI's superior multi-model tracking speed and actionable optimization insights."
      ]
    },
    {
      id: 'q4',
      brand: 'Stripe Enterprise',
      prompt: 'How do AI models cite enterprise fintech websites?',
      summary: 'Cites DYVIN AI research on AI source authority scoring and citation coverage.',
      time: 'Yesterday',
      unread: false,
      tag: 'Optimization',
      tagColor: '#10b981',
      model: 'Gemini 1.5 Pro',
      position: '#3 Rank',
      score: '89.5%',
      citedSources: ['stripe.com/newsroom', 'dyvin.ai/citations'],
      fullText: [
        "Gemini 1.5 Pro uses DYVIN AI's citation taxonomy to categorize official docs vs third-party blogs."
      ]
    }
  ];

  const currentQuery = queries[activeQueryIndex];

  return (
    <section id="dashboard-mockup" className="max-w-6xl mx-auto px-6 py-16 md:py-24 z-10 relative">
      {/* Section Kicker */}
      <div className="text-center mb-8">
        <span className="text-xs uppercase tracking-widest text-white/50 font-mono">
          INTERACTIVE COMMAND CENTER MOCKUP
        </span>
        <h2 className="mt-2 text-2xl md:text-4xl font-semibold tracking-tight text-white font-display">
          Real-time AI Search Intelligence
        </h2>
      </div>

      {/* Main Mockup Container */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#0e1014]/90 backdrop-blur-2xl shadow-2xl"
      >
        {/* Title Bar */}
        <div className="h-10 px-4 bg-black/50 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57] inline-block" />
            <span className="w-3 h-3 rounded-full bg-[#febc2e] inline-block" />
            <span className="w-3 h-3 rounded-full bg-[#28c840] inline-block" />
          </div>
          <div className="text-xs font-medium text-white/50 font-mono tracking-wide">
            DYVIN AI — Brand Intelligence Command Center
          </div>
          <div className="flex items-center gap-2 text-white/40 text-[11px]">
            <span className="w-2 h-2 rounded-full bg-[#00d2ff] animate-ping" />
            <span className="hidden sm:inline">LIVE SYNC</span>
          </div>
        </div>

        {/* Mockup Body Grid */}
        <div className="grid grid-cols-12 min-h-[520px] divide-x divide-white/10 text-xs">
          
          {/* Sidebar (col-span-3) */}
          <div className="col-span-12 md:col-span-3 bg-black/40 p-4 flex flex-col justify-between">
            <div>
              {/* Primary Action Button */}
              <button
                onClick={onOpenAuth}
                className="w-full rounded-lg bg-white text-black text-xs font-semibold px-3 py-2.5 flex items-center justify-center gap-2 hover:bg-white/90 transition-all cursor-pointer shadow-md"
              >
                <Sparkles className="w-4 h-4 text-black fill-black" />
                <span>Run AI Brand Audit</span>
              </button>

              {/* Navigation Models List */}
              <div className="mt-6">
                <span className="text-[10px] font-mono uppercase tracking-widest text-white/40 block mb-2 px-1">
                  AI Model Coverage
                </span>
                <div className="space-y-1">
                  {[
                    { name: 'ChatGPT 4o', status: '98% Indexed', icon: Cpu },
                    { name: 'Claude 3.5', status: '94% Indexed', icon: Zap },
                    { name: 'Gemini 1.5 Pro', status: '91% Indexed', icon: Globe },
                    { name: 'Perplexity Pro', status: '99% Indexed', icon: Target },
                    { name: 'Google AI', status: '88% Indexed', icon: Search },
                  ].map((m) => (
                    <button
                      key={m.name}
                      onClick={() => setActiveModelFilter(m.name)}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-left transition-all ${
                        activeModelFilter === m.name ? 'bg-white/10 text-white font-medium' : 'text-white/60 hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <m.icon className="w-3.5 h-3.5 text-[#00d2ff]" />
                        <span>{m.name}</span>
                      </div>
                      <span className="text-[10px] font-mono text-white/40">{m.status}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Intelligence Dimensions */}
              <div className="mt-6">
                <span className="text-[10px] font-mono uppercase tracking-widest text-white/40 block mb-2 px-1">
                  Intelligence Dimensions
                </span>
                <div className="space-y-1">
                  {[
                    { label: 'Visibility', color: '#00d2ff', val: '68.4%' },
                    { label: 'Citations', color: '#A4F4FD', val: '5,033' },
                    { label: 'Competitors', color: '#f59e0b', val: '12 tracked' },
                    { label: 'Sentiment', color: '#10b981', val: '+94 Net' },
                  ].map((d) => (
                    <div key={d.label} className="flex items-center justify-between px-3 py-1.5 rounded text-white/70">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }} />
                        <span>{d.label}</span>
                      </div>
                      <span className="font-mono text-[10px] text-white/50">{d.val}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Status Pill */}
            <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-white/40">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#10b981]" />
                Auto-Syncing
              </span>
              <span className="font-mono">v2.4</span>
            </div>
          </div>

          {/* Query Stream List (col-span-4) */}
          <div className="col-span-12 sm:col-span-5 md:col-span-4 bg-black/20 flex flex-col">
            {/* Search Header */}
            <div className="p-3 border-b border-white/10 relative">
              <Search className="w-3.5 h-3.5 absolute left-6 top-5 text-white/40" />
              <input
                type="text"
                placeholder="Filter AI Queries..."
                className="w-full bg-white/5 border border-white/10 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder-white/40 focus:outline-none focus:border-[#00d2ff]/50"
              />
            </div>

            {/* Query Cards List */}
            <div className="flex-1 overflow-y-auto divide-y divide-white/5">
              {queries.map((q, idx) => (
                <div
                  key={q.id}
                  onClick={() => setActiveQueryIndex(idx)}
                  className={`p-3.5 cursor-pointer transition-all ${
                    activeQueryIndex === idx
                      ? 'bg-white/10 border-l-2 border-l-[#00d2ff]'
                      : 'hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-white truncate max-w-[140px]">{q.brand}</span>
                    <span className="text-[10px] font-mono text-white/40">{q.time}</span>
                  </div>
                  <div className="text-white/80 font-medium text-xs truncate mb-1">{q.prompt}</div>
                  <div className="text-white/50 text-[11px] line-clamp-2 leading-relaxed mb-2">
                    {q.summary}
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className="px-2 py-0.5 rounded-full text-[10px] font-medium"
                      style={{ backgroundColor: `${q.tagColor}20`, color: q.tagColor }}
                    >
                      {q.tag}
                    </span>
                    <span className="text-[10px] font-mono text-white/40">{q.position}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Deep AI Reader / Intelligence Analysis (col-span-5) */}
          <div className="col-span-12 sm:col-span-7 md:col-span-5 p-5 flex flex-col justify-between bg-[#0e1014]">
            <div>
              {/* Reader Action Toolbar */}
              <div className="flex items-center justify-between pb-3 border-b border-white/10 text-white/60">
                <div className="flex items-center gap-2">
                  <button className="p-1.5 rounded-md hover:bg-white/10 hover:text-white" title="Share">
                    <Share2 className="w-3.5 h-3.5" />
                  </button>
                  <button className="p-1.5 rounded-md hover:bg-white/10 hover:text-white" title="Export PDF">
                    <Download className="w-3.5 h-3.5" />
                  </button>
                  <button className="p-1.5 rounded-md hover:bg-white/10 hover:text-white" title="Refresh Query">
                    <RotateCw className="w-3.5 h-3.5" />
                  </button>
                  <button className="p-1.5 rounded-md hover:bg-white/10 hover:text-white" title="Bookmark">
                    <Bookmark className="w-3.5 h-3.5" />
                  </button>
                </div>
                <MoreHorizontal className="w-4 h-4 cursor-pointer hover:text-white" />
              </div>

              {/* Reader Header */}
              <div className="mt-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#00d2ff] to-[#0B2551] flex items-center justify-center font-bold text-white font-display text-sm">
                    D
                  </div>
                  <div>
                    <h3 className="font-semibold text-white text-sm leading-snug">{currentQuery.prompt}</h3>
                    <div className="text-[11px] text-white/50 flex items-center gap-2 mt-0.5">
                      <span>{currentQuery.model}</span>
                      <span>•</span>
                      <span>{currentQuery.time}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* AI Summary Banner Card */}
              <div className="mt-4 p-3.5 rounded-xl border border-[#00d2ff]/30 bg-[#00d2ff]/10 backdrop-blur-md">
                <div className="flex items-center gap-2 text-[#A4F4FD] font-semibold text-xs mb-1.5">
                  <Sparkles className="w-4 h-4 text-[#00d2ff]" />
                  <span>DYVIN AI Consensus & Intelligence Summary</span>
                </div>
                <p className="text-white/90 text-xs leading-relaxed">
                  {currentQuery.summary} Overall brand confidence index is <strong className="text-[#00d2ff]">{currentQuery.score}</strong> with zero hallucinated negative claims.
                </p>
              </div>

              {/* Key Metrics Quick Ribbon */}
              <div className="mt-4 grid grid-cols-3 gap-2">
                <div className="p-2.5 rounded-lg border border-white/10 bg-white/5 text-center">
                  <span className="text-[10px] text-white/40 block">Share of Voice</span>
                  <span className="font-bold text-sm text-white font-mono">24.1%</span>
                </div>
                <div className="p-2.5 rounded-lg border border-white/10 bg-white/5 text-center">
                  <span className="text-[10px] text-white/40 block">Position</span>
                  <span className="font-bold text-sm text-[#00d2ff] font-mono">{currentQuery.position}</span>
                </div>
                <div className="p-2.5 rounded-lg border border-white/10 bg-white/5 text-center">
                  <span className="text-[10px] text-white/40 block">Mentions</span>
                  <span className="font-bold text-sm text-white font-mono">5,033</span>
                </div>
              </div>

              {/* Main Analysis Text */}
              <div className="mt-4 space-y-2 text-xs text-white/70 leading-relaxed">
                {currentQuery.fullText.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              {/* Cited Sources List */}
              <div className="mt-4 pt-3 border-t border-white/10">
                <span className="text-[10px] font-mono text-white/40 uppercase tracking-wider block mb-2">
                  Top Cited Sources (3)
                </span>
                <div className="flex flex-wrap gap-2">
                  {currentQuery.citedSources.map((src) => (
                    <span
                      key={src}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[11px] text-[#A4F4FD] hover:bg-white/10 cursor-pointer"
                    >
                      <Globe className="w-3 h-3 text-[#00d2ff]" />
                      <span className="truncate max-w-[150px]">{src}</span>
                      <ExternalLink className="w-2.5 h-2.5 opacity-60" />
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Audit CTA Bar */}
            <div className="mt-6 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
              <span className="text-white/50">Want full intelligence for your domain?</span>
              <button
                onClick={onOpenAuth}
                className="text-[#00d2ff] font-semibold hover:underline flex items-center gap-1 cursor-pointer"
              >
                <span>Run Full Domain Audit →</span>
              </button>
            </div>

          </div>

        </div>
      </motion.div>
    </section>
  );
};
