import React, { useState } from 'react';
import {
  TrendingUp, ShieldCheck, Zap, Cpu, Sparkles, ArrowRight, CheckCircle2,
  Lock, Database, Layers, ExternalLink, Mail, UserCheck, Star, Share2, Download
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface LandingPageViewProps {
  onLaunchApp: () => void;
}

export const LandingPageView: React.FC<LandingPageViewProps> = ({ onLaunchApp }) => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedSeed, setCopiedSeed] = useState(false);

  const handleWaitlistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    setIsSubmitted(true);
    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.6 }
    });
  };

  const shareSampleSeed = () => {
    navigator.clipboard.writeText('https://symbiomemory.ai/seed/market-btc-9901');
    setCopiedSeed(true);
    setTimeout(() => setCopiedSeed(false), 2000);
  };

  return (
    <div className="flex-1 overflow-y-auto bg-[#020408] text-white">
      {/* Top Banner Announcement */}
      <div className="bg-gradient-to-r from-cyan-900/60 via-violet-900/60 to-cyan-900/60 border-b border-cyan-500/30 py-2.5 px-4 text-center text-xs font-mono">
        <span className="inline-flex items-center gap-2 text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
          <strong>BASE44 MAINNET BETA LIVE:</strong> MarketMemory Seed v2.4 with Zero-Knowledge Proof Verification & Trading CQ.
          <button 
            onClick={onLaunchApp}
            className="underline text-white font-bold hover:text-cyan-200 ml-2 cursor-pointer"
          >
            Launch Market Brain →
          </button>
        </span>
      </div>

      {/* Hero Section */}
      <section className="relative px-6 lg:px-12 py-16 lg:py-24 max-w-7xl mx-auto text-center space-y-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-widest">
          <Sparkles className="w-3.5 h-3.5" />
          Autonomous Co-Evolutionary Memory Protocol
        </div>

        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white max-w-5xl mx-auto leading-tight">
          Where Human Cognitive Resonance Meets <span className="bg-gradient-to-r from-cyan-400 via-violet-400 to-emerald-400 bg-clip-text text-transparent">Onchain Trading Memory</span>
        </h1>

        <p className="text-base sm:text-lg text-slate-300 font-light max-w-3xl mx-auto leading-relaxed">
          SymbioMemory transforms market data, order flow delta, and trade execution logs into zero-knowledge attested Memory Organisms. Co-evolve trading strategies, earn Base44 staking yield, and build verifiably smart portfolios.
        </p>

        {/* Hero CTAs & Waitlist Form */}
        <div className="pt-4 max-w-xl mx-auto space-y-4">
          <form onSubmit={handleWaitlistSubmit} className="flex flex-col sm:flex-row gap-2">
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter your email address for Private Beta access..."
              className="flex-1 px-4 py-3 bg-[#010204] border border-cyan-500/30 rounded-xl text-xs font-mono text-white focus:border-cyan-400 outline-none"
              required
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-white font-mono text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shadow-lg shadow-cyan-900/40 shrink-0"
            >
              {isSubmitted ? 'You are on the Waitlist!' : 'Request Early Access'}
            </button>
          </form>

          {isSubmitted && (
            <div className="p-3 bg-emerald-950/40 border border-emerald-500/40 rounded-xl text-emerald-300 text-xs font-mono flex items-center justify-center gap-2 animate-fadeIn">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Confirmation sent! You are #1,842 in line for the SymbioMemory Private Beta.
            </div>
          )}

          <div className="flex items-center justify-center gap-6 pt-2">
            <button
              onClick={onLaunchApp}
              className="text-xs font-mono text-cyan-400 hover:text-cyan-300 underline flex items-center gap-1 cursor-pointer"
            >
              Explore Sandbox Environment <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={shareSampleSeed}
              className="text-xs font-mono text-slate-400 hover:text-slate-200 flex items-center gap-1 cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              {copiedSeed ? 'Link Copied!' : 'Share Seed Link'}
            </button>
          </div>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-16 text-left">
          <div className="glass p-6 rounded-2xl border border-cyan-500/20 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <TrendingUp className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-white font-mono uppercase">MarketMemory Organisms</h3>
            <p className="text-xs text-slate-300 leading-relaxed font-light">
              Autonomous memory nodes that ingest price action, order flow delta, and news sentiment, evolving custom trading strategies over time.
            </p>
          </div>

          <div className="glass p-6 rounded-2xl border border-violet-500/20 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/30 flex items-center justify-center text-violet-400">
              <Lock className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-white font-mono uppercase">Base44 ZK-Proof Engine</h3>
            <p className="text-xs text-slate-300 leading-relaxed font-light">
              Zero-Knowledge attestation ensures trade signals, backtested Sharpe ratios, and order flows are verified onchain without revealing private keys or alpha secrets.
            </p>
          </div>

          <div className="glass p-6 rounded-2xl border border-emerald-500/20 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-white font-mono uppercase">Human-AI Trading CQ Loop</h3>
            <p className="text-xs text-slate-300 leading-relaxed font-light">
              Measures Risk Discipline, Pattern Recognition, and Emotional Control in real-time, providing immediate feedback loops that optimize both trader and LLM.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Seed Showcase Section */}
      <section className="border-t border-white/10 py-16 px-6 lg:px-12 max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-semibold text-white tracking-tight">
            Featured Community Market Memory Seeds
          </h2>
          <p className="text-xs text-slate-400 font-light max-w-xl mx-auto">
            High-performing memory organisms staked by decentralized swarms on Base44 ERC-8004.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass p-6 rounded-2xl border border-cyan-500/30 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-cyan-400 font-mono">BTC/USD Alpha Quantitative</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                18.5% APY Yield
              </span>
            </div>
            <p className="text-xs text-slate-300 font-light">
              Order flow imbalance delta crossed +420 with mean reversion parameters verified across 1,890 historical executions.
            </p>
            <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[10px] font-mono text-slate-400">
              <span>Win Rate: <strong>68.4%</strong></span>
              <span>Sharpe: <strong>2.38</strong></span>
              <span>Staked: <strong>350k SYM</strong></span>
            </div>
          </div>

          <div className="glass p-6 rounded-2xl border border-violet-500/30 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-violet-400 font-mono">Macro Volatility & FOMC</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-violet-500/10 text-violet-300 border border-violet-500/30">
                15.2% APY Yield
              </span>
            </div>
            <p className="text-xs text-slate-300 font-light">
              Cross-asset yield curve inversion and Federal Reserve transcript sentiment parser using Gemini LLM triplets.
            </p>
            <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[10px] font-mono text-slate-400">
              <span>Win Rate: <strong>63.1%</strong></span>
              <span>Sharpe: <strong>1.94</strong></span>
              <span>Staked: <strong>180k SYM</strong></span>
            </div>
          </div>
        </div>

        <div className="text-center pt-6">
          <button
            onClick={onLaunchApp}
            className="px-8 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 hover:brightness-110 text-white font-mono text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
          >
            Launch Full Market Brain & Portfolio Importer →
          </button>
        </div>
      </section>

      {/* Footer Legal & Disclaimers */}
      <footer className="border-t border-white/10 py-8 px-6 lg:px-12 text-center text-xs font-mono text-slate-500 space-y-2">
        <p>© 2026 SymbioMemory Inc. Powered by Base44 ERC-8004 & Gemini LLM.</p>
        <p className="max-w-2xl mx-auto text-[10px] text-slate-600 leading-normal">
          Disclaimer: SymbioMemory is a decentralized cognitive memory protocol for research and quantitative co-evolution. Financial markets involve significant risk of loss. Nothing on this platform constitutes investment advice.
        </p>
      </footer>
    </div>
  );
};
