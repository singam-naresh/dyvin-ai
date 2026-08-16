import React from 'react';
import { LogoMark } from './primitives';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-white/10 bg-black/60 backdrop-blur-xl py-16 relative z-10 text-xs">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-5 gap-8">
        
        {/* Brand Col */}
        <div className="col-span-2 md:col-span-1 space-y-4">
          <div className="flex items-center gap-2">
            <img src="/dyvin-logo-white.png" alt="Dyvin AI" className="w-6 h-6 object-contain" />
            <span className="font-bold text-white text-base font-display">Dyvin AI</span>
          </div>
          <p className="text-white/40 leading-relaxed text-[11px]">
            AI Presence Intelligence. Understand how AI sees, compares, and cites your business.
          </p>
          <div className="text-[10px] font-mono text-white/30">
            © 2026 Dyvin AI Inc. All rights reserved.
          </div>
        </div>

        {/* Product Links */}
        <div>
          <h4 className="font-semibold text-white uppercase font-mono tracking-wider mb-4 text-[11px]">Product</h4>
          <ul className="space-y-2 text-white/60">
            <li><a href="#ai-visibility" className="hover:text-white transition-colors">AI Visibility</a></li>
            <li><a href="#public-audit" className="hover:text-white transition-colors">Website Analysis</a></li>
            <li><a href="#features" className="hover:text-white transition-colors">Competitors</a></li>
            <li><a href="#features" className="hover:text-white transition-colors">Sources</a></li>
            <li><a href="#dashboard-mockup" className="hover:text-white transition-colors">Insights</a></li>
            <li><a href="#features" className="hover:text-white transition-colors">Optimization</a></li>
          </ul>
        </div>

        {/* Company Links */}
        <div>
          <h4 className="font-semibold text-white uppercase font-mono tracking-wider mb-4 text-[11px]">Company</h4>
          <ul className="space-y-2 text-white/60">
            <li><a href="#" className="hover:text-white transition-colors">About</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
          </ul>
        </div>

        {/* Resources Links */}
        <div>
          <h4 className="font-semibold text-white uppercase font-mono tracking-wider mb-4 text-[11px]">Resources</h4>
          <ul className="space-y-2 text-white/60">
            <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Guides</a></li>
          </ul>
        </div>

        {/* Legal Links */}
        <div>
          <h4 className="font-semibold text-white uppercase font-mono tracking-wider mb-4 text-[11px]">Legal</h4>
          <ul className="space-y-2 text-white/60">
            <li><a href="#" className="hover:text-white transition-colors">Privacy Notice</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Service Contract</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
          </ul>
        </div>

      </div>

      <div className="max-w-6xl mx-auto px-6 mt-12 pt-6 border-t border-white/5 text-center text-[11px] font-mono text-white/30">
        AI Search Intelligence • AI Visibility • Share of Voice • Average Position • Mentions • Citations • Sources • Competitors • Optimization
      </div>
    </footer>
  );
};
