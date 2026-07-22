import React from 'react';
import { Sparkles, Layers, Cpu, Search, ShieldCheck, Terminal, FileCode2, PlusCircle, Coins, TrendingUp, Globe } from 'lucide-react';

interface HeaderProps {
  activeTab: 'landing' | 'ecosystem' | 'canvas' | 'symbiosis' | 'query' | 'staking' | 'trading' | 'api' | 'saas' | 'architecture';
  setActiveTab: (tab: 'landing' | 'ecosystem' | 'canvas' | 'symbiosis' | 'query' | 'staking' | 'trading' | 'api' | 'saas' | 'architecture') => void;
  userCredits: number;
  onPlantSeed: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  userCredits,
  onPlantSeed
}) => {
  return (
    <header className="h-16 flex items-center justify-between px-6 border-b border-white/10 bg-[#020408]/90 backdrop-blur-md sticky top-0 z-40 select-none">
      {/* Logo */}
      <div 
        className="flex items-center gap-3 cursor-pointer group"
        onClick={() => setActiveTab('landing')}
      >
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-400 to-violet-500 flex items-center justify-center p-[2px] shadow-[0_0_15px_rgba(34,211,238,0.3)] group-hover:scale-105 transition-transform">
          <div className="w-full h-full bg-[#020408] rounded-full flex items-center justify-center">
            <div className="w-2.5 h-2.5 bg-cyan-400 rounded-full animate-ping opacity-75"></div>
          </div>
        </div>
        <div className="flex flex-col">
          <span className="text-lg font-semibold tracking-tight uppercase flex items-center gap-1.5 text-white">
            Symbio<span className="font-light text-cyan-400">Memory</span>
          </span>
          <span className="text-[9px] mono text-slate-400 uppercase tracking-widest -mt-1">
            Living Organisms & AI Symbiosis
          </span>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="hidden lg:flex items-center gap-1 bg-white/[0.02] border border-white/5 p-1 rounded-full text-xs font-semibold tracking-wider uppercase">
        <button
          onClick={() => setActiveTab('landing')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all ${
            activeTab === 'landing'
              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-[0_0_10px_rgba(34,211,238,0.2)]'
              : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
          }`}
        >
          <Globe className="w-3.5 h-3.5" />
          Landing
        </button>

        <button
          onClick={() => setActiveTab('ecosystem')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all ${
            activeTab === 'ecosystem'
              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-[0_0_10px_rgba(34,211,238,0.2)]'
              : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          Ecosystem
        </button>

        <button
          onClick={() => setActiveTab('canvas')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all ${
            activeTab === 'canvas'
              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-[0_0_10px_rgba(34,211,238,0.2)]'
              : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          Seed Canvas
        </button>

        <button
          onClick={() => setActiveTab('symbiosis')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all ${
            activeTab === 'symbiosis'
              ? 'bg-violet-500/20 text-violet-300 border border-violet-500/40 shadow-[0_0_10px_rgba(167,139,250,0.2)]'
              : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
          }`}
        >
          <Cpu className="w-3.5 h-3.5" />
          Symbiosis Loop
        </button>

        <button
          onClick={() => setActiveTab('query')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all ${
            activeTab === 'query'
              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-[0_0_10px_rgba(34,211,238,0.2)]'
              : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
          }`}
        >
          <Search className="w-3.5 h-3.5" />
          Query Brain
        </button>

        <button
          onClick={() => setActiveTab('staking')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all ${
            activeTab === 'staking'
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-[0_0_10px_rgba(52,211,153,0.2)]'
              : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          Staking & Signals
        </button>

        <button
          onClick={() => setActiveTab('trading')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all ${
            activeTab === 'trading'
              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-[0_0_10px_rgba(34,211,238,0.2)]'
              : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
          }`}
        >
          <TrendingUp className="w-3.5 h-3.5 text-cyan-400" />
          Market Brain
        </button>

        <button
          onClick={() => setActiveTab('api')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all ${
            activeTab === 'api'
              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-[0_0_10px_rgba(34,211,238,0.2)]'
              : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
          }`}
        >
          <Terminal className="w-3.5 h-3.5" />
          API SDK
        </button>

        <button
          onClick={() => setActiveTab('saas')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all ${
            activeTab === 'saas'
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-[0_0_10px_rgba(52,211,153,0.2)]'
              : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
          }`}
        >
          <Coins className="w-3.5 h-3.5 text-emerald-400" />
          SaaS & Plans
        </button>

        <button
          onClick={() => setActiveTab('architecture')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all ${
            activeTab === 'architecture'
              ? 'bg-gradient-to-r from-cyan-500/30 to-violet-500/30 text-white border border-cyan-400/50 shadow-[0_0_12px_rgba(34,211,238,0.25)]'
              : 'text-cyan-400/80 hover:text-cyan-300 hover:bg-cyan-500/10'
          }`}
        >
          <FileCode2 className="w-3.5 h-3.5 text-cyan-400" />
          Architect Spec
        </button>
      </nav>

      {/* Right Action Items */}
      <div className="flex items-center gap-4">
        {/* Base44 Network Status Pill */}
        <div className="hidden sm:flex items-center gap-2.5 px-3 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/5">
          <div className="w-2 h-2 bg-cyan-400 rounded-full shadow-[0_0_8px_#22d3ee] animate-pulse"></div>
          <span className="text-[10px] mono text-cyan-400 tracking-wider font-semibold">
            BASE44::PROXIMA_7
          </span>
        </div>

        {/* User SYM Token Credit Balance */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-xs mono font-semibold">
          <Coins className="w-3.5 h-3.5 text-violet-400" />
          <span>{userCredits.toLocaleString()} SYM</span>
        </div>

        {/* Plant Seed Primary CTA */}
        <button
          onClick={onPlantSeed}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-white font-semibold text-xs uppercase tracking-widest shadow-lg shadow-cyan-900/30 transition-all active:scale-95 cursor-pointer"
        >
          <PlusCircle className="w-4 h-4" />
          <span className="hidden md:inline">Plant Seed</span>
        </button>
      </div>
    </header>
  );
};
