import React, { useState } from 'react';
import { MemorySeed, PrivacyScope } from '../types';
import { Sparkles, Shield, Cpu, Activity, Search, Filter, Plus, Lock, Globe, Building2, ArrowUpRight, Coins } from 'lucide-react';

interface EcosystemViewProps {
  seeds: MemorySeed[];
  onSelectSeed: (seed: MemorySeed) => void;
  onPlantSeed: () => void;
}

export const EcosystemView: React.FC<EcosystemViewProps> = ({
  seeds,
  onSelectSeed,
  onPlantSeed
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedPrivacy, setSelectedPrivacy] = useState<string>('all');

  const categories = ['all', 'Ethics & Philosophy', 'Cyber-Architecture', 'Quantum Biology', 'Collective Governance'];

  const filteredSeeds = seeds.filter(seed => {
    const matchesSearch = seed.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      seed.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      seed.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || seed.category === selectedCategory;
    const matchesPrivacy = selectedPrivacy === 'all' || seed.privacyScope === selectedPrivacy;
    return matchesSearch && matchesCategory && matchesPrivacy;
  });

  const totalContributionsSum = seeds.reduce((acc, s) => acc + s.totalContributions, 0);
  const totalStakedSum = seeds.reduce((acc, s) => acc + s.stakedAmount, 0);

  const getPrivacyBadge = (scope: PrivacyScope) => {
    switch (scope) {
      case 'zk-private':
        return (
          <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] mono bg-violet-500/10 text-violet-300 border border-violet-500/30">
            <Lock className="w-3 h-3 text-violet-400" /> ZK-Private Scope
          </span>
        );
      case 'enterprise-sanctum':
        return (
          <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] mono bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
            <Building2 className="w-3 h-3 text-emerald-400" /> Enterprise Sanctum
          </span>
        );
      default:
        return (
          <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] mono bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
            <Globe className="w-3 h-3 text-cyan-400" /> Onchain Public
          </span>
        );
    }
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 lg:p-10 space-y-8 bg-[#020408]">
      {/* Hero Banner Header */}
      <div className="relative glass rounded-2xl p-8 overflow-hidden border border-white/10 seed-glow">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-cyan-500/10 via-violet-500/10 to-transparent rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-[10px] mono uppercase tracking-widest text-cyan-400 bg-cyan-500/10 border border-cyan-500/30">
                LIVING MEMORY ORGANISMS
              </span>
              <span className="text-[10px] mono text-slate-500">BASE44 SYMBIONT PROTOCOL</span>
            </div>

            <h1 className="text-4xl lg:text-5xl serif-italic text-white font-light tracking-tight leading-tight">
              Collective Memory Seeds & <br />
              <span className="gradient-text not-italic font-semibold">Autonomous Symbionts</span>
            </h1>

            <p className="text-sm text-slate-400 font-light leading-relaxed">
              Every interaction contributes to versioned, persistent knowledge organisms.
              Rooted in Base44 onchain reputation signals, powered by hybrid vector graphs and real-time agent swarms.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 shrink-0">
            <button
              onClick={onPlantSeed}
              className="flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-white rounded-xl font-semibold tracking-wider text-xs uppercase shadow-xl shadow-cyan-900/30 active:scale-95 transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Plant New Memory Seed
            </button>
          </div>
        </div>

        {/* Global Live Network Ticker */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-6 border-t border-white/10 text-xs">
          <div>
            <span className="text-[10px] uppercase tracking-widest text-slate-500 block mb-1">Active Organisms</span>
            <span className="text-2xl font-light mono text-white">{seeds.length} Seeds</span>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-widest text-slate-500 block mb-1">Knowledge Ingested</span>
            <span className="text-2xl font-light mono text-cyan-400">{totalContributionsSum.toLocaleString()} Nodes</span>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-widest text-slate-500 block mb-1">Staked Reputation</span>
            <span className="text-2xl font-light mono text-violet-400">{totalStakedSum.toLocaleString()} SYM</span>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-widest text-slate-500 block mb-1">Consensus Signal</span>
            <span className="text-2xl font-light mono text-emerald-400">98.4% Trust</span>
          </div>
        </div>
      </div>

      {/* Filter and Search Toolbar */}
      <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search memory seeds, tags, or Base44 IDs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white/[0.03] border border-white/10 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 transition-colors"
          />
        </div>

        {/* Category & Privacy Filters */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 px-3 py-1 bg-white/[0.02] border border-white/5 rounded-xl">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-transparent text-xs text-slate-300 focus:outline-none cursor-pointer"
            >
              {categories.map(c => (
                <option key={c} value={c} className="bg-[#020408] text-white">
                  {c === 'all' ? 'All Categories' : c}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1 bg-white/[0.02] border border-white/5 rounded-xl">
            <Shield className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={selectedPrivacy}
              onChange={(e) => setSelectedPrivacy(e.target.value)}
              className="bg-transparent text-xs text-slate-300 focus:outline-none cursor-pointer"
            >
              <option value="all" className="bg-[#020408] text-white">All Privacy Scopes</option>
              <option value="onchain-public" className="bg-[#020408] text-white">Onchain Public</option>
              <option value="zk-private" className="bg-[#020408] text-white">ZK-Private</option>
              <option value="enterprise-sanctum" className="bg-[#020408] text-white">Enterprise Sanctum</option>
            </select>
          </div>
        </div>
      </div>

      {/* Seeds Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-6">
        {filteredSeeds.map((seed) => (
          <div
            key={seed.id}
            onClick={() => onSelectSeed(seed)}
            className="group glass rounded-2xl p-6 border border-white/10 hover:border-cyan-500/40 hover:bg-white/[0.05] transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between space-y-6"
          >
            {/* Top Row: Title & Badges */}
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] mono uppercase text-cyan-400 tracking-wider">
                      {seed.category}
                    </span>
                    <span className="text-[10px] text-slate-500">•</span>
                    <span className="text-[10px] mono text-slate-400">LVL.{seed.level}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-white group-hover:text-cyan-300 transition-colors flex items-center gap-2">
                    {seed.title}
                    <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 text-cyan-400 transition-opacity" />
                  </h3>
                </div>

                <div className="shrink-0 flex flex-col items-end gap-1.5">
                  {getPrivacyBadge(seed.privacyScope)}
                  <span className="text-[10px] mono text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    Signal {seed.reputationSignal}
                  </span>
                </div>
              </div>

              <p className="text-xs text-slate-400 font-light line-clamp-2 leading-relaxed">
                {seed.description}
              </p>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5">
              {seed.tags.map(t => (
                <span key={t} className="px-2 py-0.5 rounded text-[10px] mono text-slate-400 bg-white/5 border border-white/5">
                  #{t}
                </span>
              ))}
            </div>

            {/* Organism Visual Metrics Footer */}
            <div className="pt-4 border-t border-white/5 grid grid-cols-4 gap-2 text-center text-xs">
              <div className="bg-white/[0.02] p-2 rounded-lg">
                <span className="text-[9px] uppercase tracking-wider text-slate-500 block">Evolution</span>
                <span className="text-sm font-semibold mono text-cyan-300">{seed.evolutionScore}/10</span>
              </div>

              <div className="bg-white/[0.02] p-2 rounded-lg">
                <span className="text-[9px] uppercase tracking-wider text-slate-500 block">Swarms</span>
                <span className="text-sm font-semibold mono text-violet-300">{seed.activeSwarms} Active</span>
              </div>

              <div className="bg-white/[0.02] p-2 rounded-lg">
                <span className="text-[9px] uppercase tracking-wider text-slate-500 block">Nodes</span>
                <span className="text-sm font-semibold mono text-slate-200">{seed.vectorNodesCount.toLocaleString()}</span>
              </div>

              <div className="bg-white/[0.02] p-2 rounded-lg">
                <span className="text-[9px] uppercase tracking-wider text-slate-500 block">Staked</span>
                <span className="text-sm font-semibold mono text-emerald-400 flex items-center justify-center gap-0.5">
                  <Coins className="w-3 h-3" /> {(seed.stakedAmount / 1000).toFixed(0)}k
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
