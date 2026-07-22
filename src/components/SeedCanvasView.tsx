import React, { useState } from 'react';
import { MemorySeed, Contribution, KnowledgeNode, SwarmActivity } from '../types';
import { Sparkles, Cpu, Layers, Activity, Clock, ShieldCheck, CheckCircle2, AlertTriangle, ArrowRight, PlusCircle, Share2, Coins, History, GitFork } from 'lucide-react';

interface SeedCanvasViewProps {
  seed: MemorySeed;
  contributions: Contribution[];
  knowledgeNodes: KnowledgeNode[];
  swarms: SwarmActivity[];
  onOpenContributionModal: () => void;
  onSelectNode?: (node: KnowledgeNode) => void;
  onStakeOnSeed?: (seedId: string) => void;
}

export const SeedCanvasView: React.FC<SeedCanvasViewProps> = ({
  seed,
  contributions,
  knowledgeNodes,
  swarms,
  onOpenContributionModal,
  onStakeOnSeed
}) => {
  const [activeVersion, setActiveVersion] = useState<string>('v3.2 (Current)');
  const [selectedNode, setSelectedNode] = useState<KnowledgeNode | null>(knowledgeNodes[0] || null);
  const [activeTab, setActiveTab] = useState<'graph' | 'contributions' | 'swarms'>('graph');

  const versions = ['v1.0 Genesis', 'v2.0 Contradiction Prune', 'v3.2 (Current)'];

  return (
    <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden bg-[#020408]">
      {/* Main Left Stage: Visual Living Memory Organism Canvas */}
      <section className="col-span-1 lg:col-span-8 relative flex flex-col items-center justify-between p-6 lg:p-8 border-r border-white/10 overflow-y-auto">
        {/* Top Floating Organism Header */}
        <div className="w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 z-10">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] mono uppercase text-cyan-400 bg-cyan-500/10 px-2.5 py-0.5 rounded border border-cyan-500/30">
                {seed.category}
              </span>
              <span className="text-[10px] mono text-slate-500">{seed.base44OrganismId}</span>
            </div>
            <h1 className="text-4xl lg:text-5xl serif-italic text-white tracking-tight leading-none">
              {seed.title}
            </h1>
            <p className="text-xs text-slate-400 font-light max-w-lg mt-1">
              {seed.description}
            </p>
          </div>

          {/* Version Selector */}
          <div className="flex items-center gap-2 bg-white/[0.03] border border-white/10 p-1.5 rounded-xl">
            <History className="w-3.5 h-3.5 text-cyan-400 ml-1" />
            <select
              value={activeVersion}
              onChange={(e) => setActiveVersion(e.target.value)}
              className="bg-transparent text-xs text-cyan-300 mono focus:outline-none cursor-pointer"
            >
              {versions.map(v => (
                <option key={v} value={v} className="bg-[#020408] text-white">
                  {v}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Central Organism Interactive Core & Knowledge Graph Node Mesh */}
        <div className="relative w-full min-h-[380px] lg:min-h-[440px] flex items-center justify-center my-6">
          {/* Background Orbital Rings */}
          <div className="absolute inset-0 m-auto w-80 h-80 lg:w-96 lg:h-96 rounded-full border border-white/5 animate-pulse"></div>
          <div className="absolute inset-0 m-auto w-64 h-64 lg:w-72 lg:h-72 rounded-full border border-cyan-500/10 animate-orbit"></div>
          <div className="absolute inset-0 m-auto w-48 h-48 lg:w-56 lg:h-56 rounded-full border border-violet-500/10"></div>

          {/* Central Organism Seed Core */}
          <div className="w-44 h-44 lg:w-52 lg:h-52 rounded-full glass seed-glow-lg flex items-center justify-center relative z-20 group cursor-pointer transition-transform hover:scale-105">
            <svg viewBox="0 0 100 100" className="w-32 h-32 lg:w-36 lg:h-36 opacity-90 animate-float">
              <path d="M50 10 C 60 40, 90 50, 50 90 C 10 50, 40 40, 50 10" fill="none" stroke="#22D3EE" strokeWidth="0.8" />
              <path d="M10 50 C 40 60, 50 90, 90 50 C 50 10, 40 40, 10 50" fill="none" stroke="#A78BFA" strokeWidth="0.5" />
              <circle cx="50" cy="50" r="3" fill="#A78BFA" className="animate-ping" />
              <path d="M20 50 Q 50 20 80 50" fill="none" stroke="#A78BFA" strokeWidth="0.3" opacity="0.6" />
            </svg>

            {/* Floating Level Badge */}
            <div className="absolute -right-4 top-2 glass px-3 py-1 rounded-full text-[10px] mono text-cyan-300 border border-cyan-400/40 shadow-lg">
              LVL. {seed.level}
            </div>

            {/* Floating Consensus Badge */}
            <div className="absolute -left-6 bottom-4 glass px-3 py-1 rounded-full text-[10px] mono text-emerald-300 border border-emerald-400/40 shadow-lg flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-emerald-400" /> Signal {seed.reputationSignal}
            </div>
          </div>

          {/* Interactive Knowledge Nodes Overlay */}
          <div className="absolute inset-0 z-30 pointer-events-none">
            {knowledgeNodes.map((node) => {
              const isSelected = selectedNode?.id === node.id;
              return (
                <div
                  key={node.id}
                  style={{
                    left: `${node.vectorCoords[0]}%`,
                    top: `${node.vectorCoords[1]}%`
                  }}
                  onClick={() => setSelectedNode(node)}
                  className={`pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all ${
                    isSelected ? 'scale-125 z-40' : 'hover:scale-110 z-30'
                  }`}
                >
                  <div className={`px-2.5 py-1 rounded-lg text-[10px] mono flex items-center gap-1.5 border backdrop-blur-md shadow-lg ${
                    node.type === 'axiom'
                      ? 'bg-cyan-500/20 text-cyan-300 border-cyan-400/50'
                      : node.type === 'contradiction'
                      ? 'bg-amber-500/20 text-amber-300 border-amber-400/50'
                      : 'bg-violet-500/20 text-violet-300 border-violet-400/50'
                  }`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${
                      node.type === 'axiom' ? 'bg-cyan-400' : node.type === 'contradiction' ? 'bg-amber-400' : 'bg-violet-400'
                    }`} />
                    <span>{node.label}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Node Details Box */}
        {selectedNode && (
          <div className="w-full glass p-4 rounded-xl border border-white/10 my-2 z-20">
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-2">
                <span className="text-[10px] mono uppercase text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded">
                  Node Type: {selectedNode.type}
                </span>
                <span className="text-[10px] mono text-slate-400">Confidence: {selectedNode.confidence}%</span>
              </div>
              <span className="text-[10px] mono text-slate-500">Vector Coords: [{selectedNode.vectorCoords.join(', ')}]</span>
            </div>
            <p className="text-xs text-slate-200">{selectedNode.summary}</p>
          </div>
        )}

        {/* Bottom Organism Metrics Bar */}
        <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-white/10 z-10">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-widest text-slate-500 mb-0.5">Evolution Score</span>
            <span className="text-2xl font-light mono text-white">{seed.evolutionScore}/10</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-widest text-slate-500 mb-0.5">Active Swarms</span>
            <span className="text-2xl font-light mono text-violet-400">{seed.activeSwarms} Swarms</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-widest text-slate-500 mb-0.5">Resonance Index</span>
            <span className="text-2xl font-light mono text-cyan-400">{seed.resonancePct}%</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-widest text-slate-500 mb-0.5">Staked Capital</span>
            <span className="text-2xl font-light mono text-emerald-400">
              {(seed.stakedAmount / 1000).toFixed(0)}k SYM
            </span>
          </div>
        </div>
      </section>

      {/* Right Sidebar: Symbiosis Metrics & Contributions Feed */}
      <section className="col-span-1 lg:col-span-4 flex flex-col bg-white/[0.01] overflow-y-auto border-t lg:border-t-0 border-white/10">
        {/* Navigation Tabs for Right Panel */}
        <div className="p-4 border-b border-white/10 flex items-center justify-between gap-2 bg-black/20">
          <div className="flex gap-2 text-xs font-semibold uppercase tracking-wider">
            <button
              onClick={() => setActiveTab('graph')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                activeTab === 'graph' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : 'text-slate-400 hover:text-white'
              }`}
            >
              Metrics
            </button>
            <button
              onClick={() => setActiveTab('contributions')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                activeTab === 'contributions' ? 'bg-violet-500/20 text-violet-300 border border-violet-500/30' : 'text-slate-400 hover:text-white'
              }`}
            >
              Ingest Feed ({contributions.length})
            </button>
            <button
              onClick={() => setActiveTab('swarms')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                activeTab === 'swarms' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : 'text-slate-400 hover:text-white'
              }`}
            >
              Swarms ({swarms.length})
            </button>
          </div>
        </div>

        {/* Content based on Active Tab */}
        {activeTab === 'graph' && (
          <div className="p-6 space-y-6 flex-grow">
            <h2 className="text-xs font-semibold tracking-[0.2em] uppercase text-slate-500">
              Symbiosis Loop Metrics
            </h2>

            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] mono uppercase">
                  <span className="text-slate-400">AI → Human Cognitive Resonance</span>
                  <span className="text-cyan-400 font-bold">{seed.resonancePct}%</span>
                </div>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-cyan-500 shadow-[0_0_8px_#22d3ee]" style={{ width: `${seed.resonancePct}%` }}></div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-[10px] mono uppercase">
                  <span className="text-slate-400">Human → AI Mutual Contribution</span>
                  <span className="text-violet-400 font-bold">78%</span>
                </div>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-violet-500 shadow-[0_0_8px_#a78bfa]" style={{ width: '78%' }}></div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-[10px] mono uppercase">
                  <span className="text-slate-400">Memory Consolidation State</span>
                  <span className="text-emerald-400 font-bold">Stable (v3.2)</span>
                </div>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 shadow-[0_0_8px_#34d399]" style={{ width: '92%' }}></div>
                </div>
              </div>
            </div>

            {/* Base44 Proof Summary */}
            <div className="p-4 glass rounded-xl space-y-2 border border-white/10">
              <span className="text-[10px] uppercase tracking-widest text-cyan-400 block font-semibold">
                Base44 Onchain Proof
              </span>
              <div className="text-[11px] mono text-slate-300 break-all bg-black/40 p-2 rounded border border-white/5">
                0x9f8a72...3891c082 (ERC-8004 Verified)
              </div>
              <p className="text-[10px] text-slate-400 font-light">
                All memory seed evolution steps are cryptographically signed and stored with zero-knowledge verification.
              </p>
            </div>

            {/* Stake Button */}
            {onStakeOnSeed && (
              <button
                onClick={() => onStakeOnSeed(seed.id)}
                className="w-full py-3 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-xl font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Coins className="w-4 h-4 text-emerald-400" />
                Stake SYM on Seed ({seed.stakedAmount.toLocaleString()} Staked)
              </button>
            )}
          </div>
        )}

        {activeTab === 'contributions' && (
          <div className="p-6 space-y-4 flex-grow overflow-y-auto">
            <h2 className="text-xs font-semibold tracking-[0.2em] uppercase text-slate-500">
              Recent Contributions Feed
            </h2>

            <div className="space-y-3">
              {contributions.map((c) => (
                <div key={c.id} className="p-3.5 glass rounded-xl border border-white/10 space-y-2">
                  <div className="flex items-center justify-between text-[10px] mono">
                    <span className="text-cyan-400 font-semibold">{c.contributorHandle}</span>
                    <span className="text-slate-500">{c.timestamp}</span>
                  </div>
                  <h4 className="text-xs font-semibold text-white">{c.title}</h4>
                  <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">{c.content}</p>
                  <div className="flex items-center justify-between pt-1 border-t border-white/5 text-[9px] mono text-slate-500">
                    <span className="text-emerald-400">Reward: +{c.rewardCredits} SYM</span>
                    <span>Proof: {c.zeroKnowledgeProof.slice(0, 14)}...</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'swarms' && (
          <div className="p-6 space-y-4 flex-grow overflow-y-auto">
            <h2 className="text-xs font-semibold tracking-[0.2em] uppercase text-slate-500">
              Active Agent Swarms
            </h2>

            <div className="space-y-3">
              {swarms.map((s) => (
                <div key={s.id} className="p-3.5 glass rounded-xl border border-cyan-500/20 space-y-2">
                  <div className="flex items-center justify-between text-[10px] mono">
                    <span className="text-cyan-300 font-semibold flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></div>
                      {s.swarmName}
                    </span>
                    <span className="text-slate-500">{s.latencyMs}ms</span>
                  </div>
                  <p className="text-xs text-slate-300">{s.taskDescription}</p>
                  <div className="flex items-center justify-between text-[10px] mono text-slate-400">
                    <span>Nodes Affected: {s.nodesAffected}</span>
                    <span className="text-cyan-400 uppercase">{s.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Plant/Contribute CTA Button */}
        <div className="p-6 border-t border-white/10 bg-black/40">
          <button
            onClick={onOpenContributionModal}
            className="w-full py-4 bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-white rounded-xl font-semibold tracking-widest text-xs uppercase shadow-xl shadow-cyan-900/30 transition-all active:scale-95 cursor-pointer flex items-center justify-center gap-2"
          >
            <PlusCircle className="w-4 h-4" />
            Contribute to {seed.title}
          </button>
        </div>
      </section>
    </div>
  );
};
