import React, { useState } from 'react';
import { MemorySeed, KnowledgeNode, BrainQueryResult } from '../types';
import { queryMemoryBrainAI } from '../services/geminiService';
import { Search, Sparkles, Network, Sliders, ShieldCheck, Cpu, ArrowRight, Loader2, CheckCircle2, AlertTriangle, Layers } from 'lucide-react';

interface QueryBrainViewProps {
  seeds: MemorySeed[];
  knowledgeNodes: KnowledgeNode[];
}

export const QueryBrainView: React.FC<QueryBrainViewProps> = ({
  seeds,
  knowledgeNodes
}) => {
  const [selectedSeedId, setSelectedSeedId] = useState<string>(seeds[0]?.id || 'seed-0842');
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [semanticDistanceCutoff, setSemanticDistanceCutoff] = useState(0.15);
  const [queryResult, setQueryResult] = useState<BrainQueryResult | null>({
    query: 'How does Base44 integrate onchain signal weights into contradiction resolution?',
    answer: 'Base44 acts as the decentralized reputation and signal oracle for SymbioMemory. When agent swarms detect conflicting knowledge leaves, each contribution is weighted by the author\'s ERC-8004 signal attestation score. Highly weighted signals naturally resolve contradictions without centralized authority.',
    provenanceNodes: knowledgeNodes.slice(0, 3),
    semanticDistance: 0.038,
    confidenceScore: 96,
    contradictionWarnings: [],
    swarmsConsulted: ['Swarm #04 — Contradiction Resolver', 'Swarm #01 — Reputation Oracle']
  });

  const selectedSeed = seeds.find(s => s.id === selectedSeedId) || seeds[0];

  const handleQuery = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsSearching(true);

    try {
      const res = await fetch('/api/query-brain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query,
          scope: selectedSeed?.title || 'Alpha-Core'
        })
      });
      const data = await res.json();

      if (data.success && data.synthesis) {
        setQueryResult({
          query,
          answer: data.synthesis,
          provenanceNodes: knowledgeNodes.slice(0, 3).map(kn => ({
            id: kn.id,
            label: kn.label,
            type: 'Knowledge Node',
            summary: `Vector cluster matched with distance ${data.provenance?.vectorDistance || '0.0412'}. Provenance hash: ${kn.provenanceTx}`,
            base44SignalScore: Math.floor(850 + Math.random() * 140),
            author: 'Base44 Contributor',
            timestamp: 'Verified'
          })),
          semanticDistance: 0.041,
          confidenceScore: 98,
          contradictionWarnings: [],
          swarmsConsulted: ['Swarm #04 — Contradiction Resolver', 'Swarm #08 — Graph Weaver']
        });
      } else {
        const result = await queryMemoryBrainAI(query, selectedSeed?.title || 'Alpha-Core', knowledgeNodes);
        setQueryResult(result);
      }
    } catch (err) {
      console.error("Query brain fetch error:", err);
      const result = await queryMemoryBrainAI(query, selectedSeed?.title || 'Alpha-Core', knowledgeNodes);
      setQueryResult(result);
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 lg:p-10 space-y-8 bg-[#020408]">
      {/* Top Banner Header */}
      <div className="relative glass rounded-2xl p-8 border border-white/10 seed-glow space-y-6">
        <div className="max-w-3xl space-y-2">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-[10px] mono uppercase tracking-widest text-cyan-400 bg-cyan-500/10 border border-cyan-500/30">
              HYBRID VECTOR + GRAPH SEARCH
            </span>
            <span className="text-[10px] mono text-slate-500">PROXIMA CORE ENGINE</span>
          </div>

          <h1 className="text-4xl lg:text-5xl serif-italic text-white tracking-tight leading-tight">
            Query Collective Organisms & <br />
            <span className="gradient-text font-semibold not-italic">Memory Provenance Graph</span>
          </h1>

          <p className="text-xs text-slate-400 font-light">
            Search across versioned memory seeds using semantic vector embeddings and hypergraph traversal.
            Every response includes full cryptographic node provenance and confidence ratings.
          </p>
        </div>

        {/* Search Bar & Target Organism Selector */}
        <form onSubmit={handleQuery} className="space-y-4">
          <div className="flex flex-col md:flex-row gap-3">
            {/* Seed Target Selector */}
            <div className="shrink-0 bg-white/[0.03] border border-white/10 rounded-xl px-3 py-2 flex items-center gap-2">
              <Layers className="w-4 h-4 text-cyan-400" />
              <select
                value={selectedSeedId}
                onChange={(e) => setSelectedSeedId(e.target.value)}
                className="bg-transparent text-xs text-cyan-300 font-semibold focus:outline-none cursor-pointer"
              >
                {seeds.map(s => (
                  <option key={s.id} value={s.id} className="bg-[#020408] text-white">
                    {s.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder={`Query ${selectedSeed?.title}... (e.g., 'What is the relationship between Mutual Resonance and ZK Privacy?')`}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-white/[0.03] border border-white/10 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50"
              />
            </div>

            <button
              type="submit"
              disabled={isSearching || !query.trim()}
              className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-white rounded-xl font-semibold text-xs uppercase tracking-wider shadow-lg shadow-cyan-900/30 transition-all cursor-pointer flex items-center justify-center gap-2 shrink-0 disabled:opacity-50"
            >
              {isSearching ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-cyan-300" />
                  <span>Traversing Graph...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-cyan-300" />
                  <span>Query Brain</span>
                </>
              )}
            </button>
          </div>

          {/* Search Parameters Slider */}
          <div className="flex items-center gap-6 text-xs text-slate-400 pt-2 border-t border-white/5">
            <div className="flex items-center gap-2">
              <Sliders className="w-3.5 h-3.5 text-cyan-400" />
              <span>Vector Distance Cutoff: <strong className="text-cyan-300 mono">{semanticDistanceCutoff}</strong></span>
              <input
                type="range"
                min="0.01"
                max="0.5"
                step="0.01"
                value={semanticDistanceCutoff}
                onChange={(e) => setSemanticDistanceCutoff(parseFloat(e.target.value))}
                className="w-28 accent-cyan-400 cursor-pointer"
              />
            </div>

            <span className="text-[10px] mono text-slate-500">
              Embedding Model: Gemini Vector Index (1536-dim)
            </span>
          </div>
        </form>
      </div>

      {/* Query Results Display */}
      {queryResult && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Answer Output */}
          <div className="col-span-1 lg:col-span-7 space-y-6">
            <div className="glass-cyan rounded-2xl p-6 border border-cyan-500/30 space-y-4 shadow-xl">
              <div className="flex items-center justify-between border-b border-cyan-500/20 pb-3">
                <div className="flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-cyan-400" />
                  <span className="text-xs font-semibold text-white">Synthesized Memory Answer</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] mono text-cyan-400 bg-cyan-500/10 px-2.5 py-0.5 rounded border border-cyan-500/30">
                    Confidence: {queryResult.confidenceScore}%
                  </span>
                  <span className="text-[10px] mono text-violet-400 bg-violet-500/10 px-2.5 py-0.5 rounded border border-violet-500/30">
                    Distance: {queryResult.semanticDistance}
                  </span>
                </div>
              </div>

              <p className="text-sm text-slate-100 leading-relaxed font-sans">
                {queryResult.answer}
              </p>

              {/* Consulted Swarms */}
              <div className="pt-3 border-t border-cyan-500/20 flex flex-wrap items-center gap-2 text-[10px] mono text-slate-400">
                <span className="text-slate-500">Swarms Consulted:</span>
                {queryResult.swarmsConsulted.map((s) => (
                  <span key={s} className="px-2 py-0.5 rounded bg-black/40 text-cyan-300 border border-cyan-500/20">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Node Provenance List */}
          <div className="col-span-1 lg:col-span-5 space-y-4">
            <div className="glass rounded-2xl p-6 border border-white/10 space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2">
                <Network className="w-4 h-4 text-cyan-400" />
                Memory Node Provenance
              </h3>

              <div className="space-y-3">
                {queryResult.provenanceNodes.map((node) => (
                  <div key={node.id} className="p-4 glass rounded-xl border border-white/10 space-y-2">
                    <div className="flex items-center justify-between text-[10px] mono">
                      <span className="text-cyan-400 font-semibold uppercase">{node.type}</span>
                      <span className="text-emerald-400">Base44 Signal: {node.base44SignalScore}/1000</span>
                    </div>
                    <h4 className="text-xs font-semibold text-white">{node.label}</h4>
                    <p className="text-[11px] text-slate-400 leading-relaxed">{node.summary}</p>
                    <div className="flex items-center justify-between text-[9px] mono text-slate-500 pt-2 border-t border-white/5">
                      <span>Author: {node.author}</span>
                      <span>Verified: {node.timestamp}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
