import React, { useState } from 'react';
import { FileCode, Layers, ShieldCheck, Database, Cpu, ArrowRight, Copy, Check, Terminal, ExternalLink, GitBranch, Sparkles } from 'lucide-react';

export const ArchitectureSpecView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'diagram' | 'models' | 'base44' | 'apis' | 'monetization' | 'privacy' | 'roadmap'>('diagram');
  const [copiedModel, setCopiedModel] = useState(false);

  const mermaidChartSource = `graph TD
    classDef client fill:#020408,stroke:#22d3ee,stroke-width:2px,color:#fff;
    classDef base44 fill:#0f172a,stroke:#a78bfa,stroke-width:2px,color:#fff;
    classDef memory fill:#022c22,stroke:#34d399,stroke-width:2px,color:#fff;
    classDef agent fill:#1e1b4b,stroke:#818cf8,stroke-width:2px,color:#fff;

    User[Human Collaborator / Dev]:::client -->|Auth & Onchain Signals| Base44Auth[Base44 Identity & Signal Matrix]:::base44
    User -->|Plant / Ingest / Symbiosis| API[SymbioMemory API Gateway]:::client

    API -->|ZK Verification| Base44Auth
    API -->|Embed Text / Code| HybridMemory[Hybrid Vector DB + Knowledge Graph]:::memory

    HybridMemory -->|Vector Cluster| Qdrant[Qdrant / pgvector]:::memory
    HybridMemory -->|Hypergraph Edges| Neo4j[Knowledge Graph Index]:::memory

    API -->|Trigger Co-Evolution| AgentSwarm[CrewAI / LangGraph Agent Swarms]:::agent
    AgentSwarm -->|Contradiction Resolver| Swarm1[Swarm #04 — Contradiction Resolver]:::agent
    AgentSwarm -->|Graph Weaver| Swarm2[Swarm #08 — Graph Weaver]:::agent
    AgentSwarm -->|Reputation Oracle| Swarm3[Swarm #01 — Base44 Signal Oracle]:::agent

    Swarm3 -->|ERC-8004 Attestation| Base44Storage[Base44 Onchain Storage & Vaults]:::base44
    Base44Storage -->|Query Royalties| Stakers[SYM Token Stakers & Seed Authors]:::client`;

  const tsDataModels = `// Data Model Specifications for SymbioMemory

export interface MemorySeed {
  id: string; // e.g. "seed-0842"
  title: string;
  description: string;
  category: "Ethics & Philosophy" | "Cyber-Architecture" | "Quantum Biology" | "Collective Governance";
  authorAddress: string; // Base44 wallet commitment
  level: number;
  evolutionScore: number; // 0.0 to 10.0
  totalContributions: number;
  activeSwarms: number;
  reputationSignal: "A++" | "A+" | "A" | "B";
  privacyScope: "zk-private" | "onchain-public" | "enterprise-sanctum";
  stakedAmountSYM: number;
  vectorNodesCount: number;
  graphEdgesCount: number;
  resonancePct: number;
  base44OrganismId: string;
}

export interface Contribution {
  id: string;
  seedId: string;
  contributorAddress: string;
  type: "text" | "multimodal" | "code" | "contradiction-fix" | "symbiosis-feedback";
  title: string;
  content: string;
  timestamp: string;
  status: "ingested" | "swarm-analyzing" | "consolidated" | "rejected";
  confidenceScore: number;
  base44TxHash: string;
  zeroKnowledgeProof: string;
  rewardCredits: number;
}

export interface SymbiosisPair {
  id: string;
  userId: string;
  aiAgentId: string;
  humanToAiScore: number; // 0-100
  aiToHumanScore: number; // 0-100
  mutualGrowthRate: number; // % delta
  totalLoopsCount: number;
  activeStreakDays: number;
  optInTrainingData: boolean;
  rewardsEarned: number;
}

export interface EvolutionMetrics {
  organismId: string;
  epochVersion: string;
  contradictionsResolved: number;
  synthesizedAxioms: number;
  base44ConsensusScore: number;
}`;

  const copyModels = () => {
    navigator.clipboard.writeText(tsDataModels);
    setCopiedModel(true);
    setTimeout(() => setCopiedModel(false), 2000);
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 lg:p-10 space-y-8 bg-[#020408]">
      {/* Top Banner Header */}
      <div className="relative glass rounded-2xl p-8 border border-white/10 seed-glow space-y-4">
        <div className="max-w-3xl space-y-2">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-[10px] mono uppercase tracking-widest text-cyan-400 bg-cyan-500/10 border border-cyan-500/30">
              SENIOR FULL-STACK ARCHITECT BLUEPRINT
            </span>
            <span className="text-[10px] mono text-slate-500">PRODUCTION SPECIFICATION</span>
          </div>

          <h1 className="text-4xl lg:text-5xl serif-italic text-white tracking-tight leading-tight">
            SymbioMemory Blueprint & <br />
            <span className="gradient-text font-semibold not-italic">Base44 Architecture Specification</span>
          </h1>

          <p className="text-xs text-slate-400 font-light">
            Comprehensive system architecture, data models, Base44 integration topology, production API routes, monetization mechanics, and 4-week implementation roadmap.
          </p>
        </div>

        {/* Spec Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-white/10 text-xs font-semibold uppercase tracking-wider">
          {[
            { id: 'diagram', label: 'System Diagram' },
            { id: 'models', label: 'Data Models' },
            { id: 'base44', label: 'Base44 Integration' },
            { id: 'apis', label: 'API Routes' },
            { id: 'monetization', label: 'Monetization' },
            { id: 'privacy', label: 'ZK & Privacy' },
            { id: 'roadmap', label: '4-Week Roadmap' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-xl transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-cyan-500/30 to-violet-500/30 text-white border border-cyan-400/50 shadow-lg'
                  : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab 1: High-Level System Architecture Diagram */}
      {activeTab === 'diagram' && (
        <div className="space-y-6">
          <div className="glass rounded-2xl p-6 lg:p-8 border border-white/10 space-y-6">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2">
              <Layers className="w-4 h-4 text-cyan-400" />
              High-Level System Topology (Mermaid Architecture)
            </h3>

            {/* Mermaid SVG / Visual Flowchart Representation */}
            <div className="bg-[#010204] p-6 rounded-2xl border border-white/10 space-y-6 font-mono text-xs">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-cyan-950/20 border border-cyan-500/30 rounded-xl space-y-2">
                  <span className="text-[10px] uppercase text-cyan-400 font-bold block">1. CLIENT & API GATEWAY LAYER</span>
                  <p className="text-[11px] text-slate-300">
                    React Next.js SPA, real-time WebSocket subscriptions, REST & GraphQL endpoints with ZK-SNARK verifiers.
                  </p>
                </div>

                <div className="p-4 bg-violet-950/20 border border-violet-500/30 rounded-xl space-y-2">
                  <span className="text-[10px] uppercase text-violet-400 font-bold block">2. BASE44 DECENTRALIZED LAYER</span>
                  <p className="text-[11px] text-slate-300">
                    Identity commitment, ERC-8004 signal attestations, decentralized storage proofs, onchain staking vaults.
                  </p>
                </div>

                <div className="p-4 bg-emerald-950/20 border border-emerald-500/30 rounded-xl space-y-2">
                  <span className="text-[10px] uppercase text-emerald-400 font-bold block">3. AGENT SWARM & HYBRID MEMORY</span>
                  <p className="text-[11px] text-slate-300">
                    CrewAI/LangGraph agent swarms, Qdrant vector index, knowledge hypergraph, contradiction resolution.
                  </p>
                </div>
              </div>

              {/* Raw Mermaid Source Code Box */}
              <div className="pt-4 border-t border-white/10 space-y-2">
                <span className="text-[10px] text-slate-500 uppercase block">Raw Mermaid Specification:</span>
                <pre className="text-[10px] text-cyan-300 bg-black p-4 rounded-xl overflow-x-auto whitespace-pre-wrap">
                  {mermaidChartSource}
                </pre>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Data Models */}
      {activeTab === 'models' && (
        <div className="space-y-6">
          <div className="glass rounded-2xl p-6 lg:p-8 border border-white/10 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2">
                <Database className="w-4 h-4 text-cyan-400" />
                Data Schemas & Entity Relationships
              </h3>

              <button
                onClick={copyModels}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-cyan-300 transition-colors"
              >
                {copiedModel ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedModel ? 'Copied' : 'Copy TypeScript Schemas'}</span>
              </button>
            </div>

            <div className="bg-[#010204] p-6 rounded-2xl border border-white/10 font-mono text-xs text-cyan-200 overflow-x-auto">
              <pre className="whitespace-pre-wrap">{tsDataModels}</pre>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Base44 Integration Map */}
      {activeTab === 'base44' && (
        <div className="space-y-6">
          <div className="glass rounded-2xl p-6 lg:p-8 border border-white/10 space-y-6">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              Base44 Integration Topology & APIs
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
              <div className="p-5 glass rounded-xl border border-cyan-500/20 space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold text-white">1. Base44 Identity & Auth</h4>
                  <span className="text-[10px] mono text-cyan-400">@base44/auth</span>
                </div>
                <p className="text-slate-400 font-light leading-relaxed">
                  Provides cryptographic sign-in via passkeys or web3 wallets. Generates zero-knowledge identity commitments so users can contribute anonymously while preserving onchain reputation.
                </p>
              </div>

              <div className="p-5 glass rounded-xl border border-violet-500/20 space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold text-white">2. Base44 Onchain Signal Matrix</h4>
                  <span className="text-[10px] mono text-violet-400">@base44/signals</span>
                </div>
                <p className="text-slate-400 font-light leading-relaxed">
                  Implements ERC-8004 inspired trust attestation graphs. Contributor reputation signals weight agent swarm contradiction resolution and vector search ranking.
                </p>
              </div>

              <div className="p-5 glass rounded-xl border border-emerald-500/20 space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold text-white">3. Base44 Storage & Content Proofs</h4>
                  <span className="text-[10px] mono text-emerald-400">@base44/storage</span>
                </div>
                <p className="text-slate-400 font-light leading-relaxed">
                  Decentralized, versioned content storage for large multimodal memory seeds. Every contribution returns an immutable storage proof hash linked to the knowledge graph.
                </p>
              </div>

              <div className="p-5 glass rounded-xl border border-amber-500/20 space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold text-white">4. Base44 Staking Vaults</h4>
                  <span className="text-[10px] mono text-amber-400">@base44/vaults</span>
                </div>
                <p className="text-slate-400 font-light leading-relaxed">
                  Automated query royalty distribution smart contracts. Stakers deposit SYM tokens onto high-value memory seeds and automatically earn dividends from API usage fees.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: API Routes */}
      {activeTab === 'apis' && (
        <div className="space-y-6">
          <div className="glass rounded-2xl p-6 lg:p-8 border border-white/10 space-y-6">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2">
              <Terminal className="w-4 h-4 text-cyan-400" />
              Production API Route Specification
            </h3>

            <div className="space-y-4 font-mono text-xs">
              <div className="p-4 glass rounded-xl border border-white/10 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-cyan-400 font-bold">POST /v1/plant-seed</span>
                  <span className="text-[10px] text-slate-500">Requires Auth</span>
                </div>
                <p className="text-slate-300 font-sans">Plants a new personal or collective Memory Seed registered on Base44.</p>
              </div>

              <div className="p-4 glass rounded-xl border border-white/10 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-cyan-400 font-bold">POST /v1/contribute</span>
                  <span className="text-[10px] text-slate-500">Requires Auth & Rate Limit</span>
                </div>
                <p className="text-slate-300 font-sans">Ingests text, multimodal data, or code into a seed. Triggers agent swarms for graph weaving and contradiction checks.</p>
              </div>

              <div className="p-4 glass rounded-xl border border-white/10 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-cyan-400 font-bold">POST /v1/symbiosis-loop</span>
                  <span className="text-[10px] text-slate-500">Bidirectional AI Loop</span>
                </div>
                <p className="text-slate-300 font-sans">Executes co-evolution dialogue between human and AGI, generating mutual growth scores and SYM reward tokens.</p>
              </div>

              <div className="p-4 glass rounded-xl border border-white/10 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-cyan-400 font-bold">POST /v1/query-brain</span>
                  <span className="text-[10px] text-slate-500">Public / Metered</span>
                </div>
                <p className="text-slate-300 font-sans">Performs hybrid vector distance + hypergraph traversal queries with node provenance citations.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 5: Monetization */}
      {activeTab === 'monetization' && (
        <div className="space-y-6">
          <div className="glass rounded-2xl p-6 lg:p-8 border border-white/10 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              Monetization Flow & Tokenomics
            </h3>

            <div className="space-y-4 text-xs text-slate-300 font-light leading-relaxed">
              <div className="p-4 bg-cyan-950/20 border border-cyan-500/20 rounded-xl space-y-1">
                <h4 className="font-semibold text-white text-sm">1. Freemium API & Seed Tier</h4>
                <p>Free users can plant up to 3 seeds and make 1,000 query requests monthly. Monetization triggers when scaling to Symbiosis Pro ($49/mo) or Enterprise Brain ($499/mo).</p>
              </div>

              <div className="p-4 bg-violet-950/20 border border-violet-500/20 rounded-xl space-y-1">
                <h4 className="font-semibold text-white text-sm">2. Memory Query Royalties & Staking</h4>
                <p>When external developers or enterprise agents query a public Memory Seed via API, 30% of the query fee is distributed to SYM stakers and seed authors based on their Base44 signal weight.</p>
              </div>

              <div className="p-4 bg-emerald-950/20 border border-emerald-500/20 rounded-xl space-y-1">
                <h4 className="font-semibold text-white text-sm">3. Enterprise Collective Brains</h4>
                <p>Organizations pay custom monthly retainers for private, high-security organizational memory organisms with custom SLA and local vector hybrid bridge capabilities.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 6: Privacy & Ethics */}
      {activeTab === 'privacy' && (
        <div className="space-y-6">
          <div className="glass rounded-2xl p-6 lg:p-8 border border-white/10 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Zero-Knowledge Privacy & AI Alignment Ethics
            </h3>

            <div className="space-y-4 text-xs text-slate-300 font-light leading-relaxed">
              <p>
                <strong>Zero-Knowledge Memory Scopes:</strong> Enterprise and private personal seeds generate zk-SNARK proof attestations locally before transmitting to the network. This guarantees that raw text or proprietary data never leaves the client unencrypted.
              </p>
              <p>
                <strong>Mutual Training Consent:</strong> Users explicitly opt-in or out of contributing their symbiosis loops to fine-tuning datasets. Opted-in users receive 2x SYM credit rewards verified via Base44 attestations.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 7: Implementation Roadmap */}
      {activeTab === 'roadmap' && (
        <div className="space-y-6">
          <div className="glass rounded-2xl p-6 lg:p-8 border border-white/10 space-y-6">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2">
              <GitBranch className="w-4 h-4 text-cyan-400" />
              4-Week Step-by-Step Implementation Roadmap
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div className="p-4 glass rounded-xl border border-cyan-500/30 space-y-2">
                <span className="text-[10px] mono text-cyan-400 font-bold block">WEEK 1: FOUNDATION</span>
                <h4 className="font-semibold text-white">Base44 & Core Seeds</h4>
                <ul className="space-y-1 text-[11px] text-slate-400">
                  <li>• Set up Base44 Auth & Storage</li>
                  <li>• Initialize Qdrant vector index</li>
                  <li>• Deploy Memory Seed plant API</li>
                </ul>
              </div>

              <div className="p-4 glass rounded-xl border border-violet-500/30 space-y-2">
                <span className="text-[10px] mono text-violet-400 font-bold block">WEEK 2: AGENT SWARMS</span>
                <h4 className="font-semibold text-white">Graph & Contradictions</h4>
                <ul className="space-y-1 text-[11px] text-slate-400">
                  <li>• Implement CrewAI agent swarms</li>
                  <li>• Contradiction resolver module</li>
                  <li>• Hybrid graph traversal</li>
                </ul>
              </div>

              <div className="p-4 glass rounded-xl border border-emerald-500/30 space-y-2">
                <span className="text-[10px] mono text-emerald-400 font-bold block">WEEK 3: SYMBIOSIS</span>
                <h4 className="font-semibold text-white">Co-Evolution Protocol</h4>
                <ul className="space-y-1 text-[11px] text-slate-400">
                  <li>• Bidirectional rating loops</li>
                  <li>• Gemini 2.5 co-evolution prompts</li>
                  <li>• Opt-in dataset attestation</li>
                </ul>
              </div>

              <div className="p-4 glass rounded-xl border border-amber-500/30 space-y-2">
                <span className="text-[10px] mono text-amber-400 font-bold block">WEEK 4: MONETIZATION</span>
                <h4 className="font-semibold text-white">Staking & Mainnet Launch</h4>
                <ul className="space-y-1 text-[11px] text-slate-400">
                  <li>• ERC-8004 signal attestation</li>
                  <li>• SYM token query royalty vaults</li>
                  <li>• Enterprise brain clusters</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
