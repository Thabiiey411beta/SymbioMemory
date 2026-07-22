import React, { useState } from 'react';
import { PRICING_TIERS } from '../data/mockData';
import { Terminal, Code2, Copy, Check, Key, Zap, Shield, Sparkles, CreditCard, ExternalLink, Play } from 'lucide-react';

export const ApiPlaygroundView: React.FC = () => {
  const [activeEndpoint, setActiveEndpoint] = useState<'/plant-seed' | '/contribute' | '/symbiosis-loop' | '/query-brain' | '/swarm/refine' | '/tests/run'>('/query-brain');
  const [codeLang, setCodeLang] = useState<'curl' | 'js' | 'python' | 'ts'>('ts');
  const [copied, setCopied] = useState(false);
  const [simulatedResponse, setSimulatedResponse] = useState<string | null>(null);
  const [isExecuting, setIsExecuting] = useState(false);

  const getCodeSnippet = () => {
    switch (activeEndpoint) {
      case '/query-brain':
        if (codeLang === 'curl') {
          return `curl -X POST "https://api.symbiomemory.ai/v1/query-brain" \\
  -H "Authorization: Bearer sm_live_0x8f2a91b" \\
  -H "Content-Type: application/json" \\
  -d '{
    "seedId": "seed-0842",
    "query": "How does Base44 resolve conflicting memory nodes?",
    "semanticDistanceCutoff": 0.15
  }'`;
        } else if (codeLang === 'ts' || codeLang === 'js') {
          return `import { SymbioClient } from '@symbiomemory/sdk';

const client = new SymbioClient({ apiKey: process.env.SYMBIO_API_KEY });

const response = await client.queryBrain({
  seedId: 'seed-0842',
  query: 'How does Base44 resolve conflicting memory nodes?',
  semanticDistanceCutoff: 0.15
});

console.log('Synthesized Answer:', response.answer);
console.log('Provenance Nodes:', response.provenanceNodes);`;
        } else {
          return `import requests

url = "https://api.symbiomemory.ai/v1/query-brain"
headers = {
    "Authorization": "Bearer sm_live_0x8f2a91b",
    "Content-Type": "application/json"
}
payload = {
    "seedId": "seed-0842",
    "query": "How does Base44 resolve conflicting memory nodes?",
    "semanticDistanceCutoff": 0.15
}

response = requests.post(url, json=payload, headers=headers)
print(response.json())`;
        }

      case '/contribute':
        if (codeLang === 'curl') {
          return `curl -X POST "https://api.symbiomemory.ai/v1/contribute" \\
  -H "Authorization: Bearer sm_live_0x8f2a91b" \\
  -H "Content-Type: application/json" \\
  -d '{
    "seedId": "seed-0842",
    "type": "text",
    "title": "Quantum Bio-Resonance Axiom",
    "content": "Ingested 1.2GB of protein folding resonance metrics...",
    "privacyScope": "zk-private"
  }'`;
        } else {
          return `const response = await fetch('https://api.symbiomemory.ai/v1/contribute', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer ' + process.env.SYMBIO_API_KEY,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    seedId: 'seed-0842',
    type: 'text',
    title: 'Quantum Bio-Resonance Axiom',
    content: 'Ingested 1.2GB of protein folding resonance metrics...',
    privacyScope: 'zk-private'
  })
});`;
        }

      case '/symbiosis-loop':
        return `const loopResult = await client.runSymbiosisLoop({
  pairId: 'sym-001',
  userInput: 'How does human intuition complement algorithmic graph pruning?',
  optInTrainingData: true
});`;

      case '/plant-seed':
        return `const newSeed = await client.plantSeed({
  title: 'Urban Metabolism Memory',
  category: 'Cyber-Architecture',
  privacyScope: 'onchain-public',
  stakeAmountSYM: 25000
});`;

      case '/swarm/refine':
        return `const swarmResult = await client.refineSwarmBrain({
  seedId: 'seed-0842',
  action: 'prune-and-merge-contradictions'
});`;

      case '/tests/run':
        return `const testSuite = await fetch('/api/tests/run').then(r => r.json());
console.log('Test Suite Summary:', testSuite.summary);`;
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(getCodeSnippet());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleTestRun = async () => {
    setIsExecuting(true);
    setSimulatedResponse("Executing request to live backend...");

    try {
      let endpointUrl = `/api${activeEndpoint}`;
      let options: RequestInit = { method: 'GET' };

      if (activeEndpoint === '/query-brain') {
        options = {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            seedId: 'seed-0842',
            query: 'How does Base44 resolve conflicting memory nodes?'
          })
        };
      } else if (activeEndpoint === '/contribute') {
        options = {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            seedId: 'seed-0842',
            type: 'text',
            title: 'Quantum Bio-Resonance Axiom',
            content: 'Ingested protein folding resonance metrics for topological braiding.'
          })
        };
      } else if (activeEndpoint === '/symbiosis-loop') {
        options = {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            userPrompt: 'How does human intuition complement algorithmic graph pruning?'
          })
        };
      } else if (activeEndpoint === '/plant-seed') {
        options = {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title: 'Synthetic Neuro-Graph Organism',
            description: 'Living memory seed tracking bio-digital state persistence.',
            category: 'Quantum Biology'
          })
        };
      } else if (activeEndpoint === '/swarm/refine') {
        options = {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ seedId: 'seed-0842' })
        };
      } else if (activeEndpoint === '/tests/run') {
        options = { method: 'GET' };
      }

      const res = await fetch(endpointUrl, options);
      const data = await res.json();
      setSimulatedResponse(JSON.stringify(data, null, 2));
    } catch (err: any) {
      setSimulatedResponse(JSON.stringify({ error: err.message || "Execution error" }, null, 2));
    } finally {
      setIsExecuting(false);
    }
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 lg:p-10 space-y-10 bg-[#020408]">
      {/* Top Banner */}
      <div className="relative glass rounded-2xl p-8 border border-white/10 seed-glow space-y-4">
        <div className="max-w-3xl space-y-2">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-[10px] mono uppercase tracking-widest text-cyan-400 bg-cyan-500/10 border border-cyan-500/30">
              DEVELOPER API & MONETIZATION
            </span>
            <span className="text-[10px] mono text-slate-500">VERSION v1.0.4 PROXIMA</span>
          </div>

          <h1 className="text-4xl lg:text-5xl serif-italic text-white tracking-tight leading-tight">
            API Endpoints & <br />
            <span className="gradient-text font-semibold not-italic">Production Pricing Tiers</span>
          </h1>

          <p className="text-xs text-slate-400 font-light">
            Integrate SymbioMemory organisms into your applications, agent frameworks, or enterprise knowledge bases.
          </p>
        </div>
      </div>

      {/* Interactive API Endpoint Sandbox */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Endpoint Selector & Request Config */}
        <div className="col-span-1 lg:col-span-5 space-y-4">
          <div className="glass rounded-2xl p-6 border border-white/10 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2">
              <Terminal className="w-4 h-4 text-cyan-400" />
              API Endpoints
            </h3>

            <div className="space-y-2">
              {[
                { path: '/query-brain', method: 'POST', desc: 'Hybrid graph-vector query' },
                { path: '/contribute', method: 'POST', desc: 'Ingest contribution & triplets pipeline' },
                { path: '/symbiosis-loop', method: 'POST', desc: 'Execute Human-AI co-evolution loop' },
                { path: '/plant-seed', method: 'POST', desc: 'Plant new memory seed organism' },
                { path: '/swarm/refine', method: 'POST', desc: 'Refine & merge collective brain via swarm' },
                { path: '/tests/run', method: 'GET', desc: 'Run automated backend pipeline tests' }
              ].map((ep) => (
                <button
                  key={ep.path}
                  onClick={() => {
                    setActiveEndpoint(ep.path as any);
                    setSimulatedResponse(null);
                  }}
                  className={`w-full p-3.5 rounded-xl border text-left transition-all flex items-center justify-between cursor-pointer ${
                    activeEndpoint === ep.path
                      ? 'bg-cyan-500/20 border-cyan-400/60 text-white'
                      : 'bg-white/5 border-white/5 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <div className="space-y-0.5">
                    <span className="text-xs font-semibold mono text-cyan-300">{ep.path}</span>
                    <p className="text-[10px] text-slate-400">{ep.desc}</p>
                  </div>
                  <span className="text-[9px] mono font-bold bg-cyan-500/20 text-cyan-300 px-2 py-0.5 rounded">
                    {ep.method}
                  </span>
                </button>
              ))}
            </div>

            <button
              onClick={handleTestRun}
              disabled={isExecuting}
              className="w-full py-3 bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-white rounded-xl font-semibold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg cursor-pointer transition-all active:scale-95 disabled:opacity-50"
            >
              <Play className="w-4 h-4 text-cyan-300" />
              Test Run Live Endpoint
            </button>
          </div>
        </div>

        {/* Right: Code Snippet & Simulated Output */}
        <div className="col-span-1 lg:col-span-7 space-y-4">
          <div className="glass rounded-2xl p-6 border border-white/10 space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-semibold text-white">SDK Code Generator</span>
              </div>

              {/* Language Selector */}
              <div className="flex items-center gap-1 bg-black/40 p-1 rounded-lg border border-white/10 text-[10px] mono">
                {(['ts', 'js', 'python', 'curl'] as const).map(lang => (
                  <button
                    key={lang}
                    onClick={() => setCodeLang(lang)}
                    className={`px-2.5 py-1 rounded transition-colors ${
                      codeLang === lang ? 'bg-cyan-500/30 text-cyan-300' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {lang.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            {/* Code Box */}
            <div className="relative bg-[#010204] p-4 rounded-xl border border-white/10 font-mono text-xs text-cyan-200 overflow-x-auto">
              <button
                onClick={handleCopyCode}
                className="absolute top-3 right-3 p-1.5 rounded bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
              <pre className="whitespace-pre-wrap">{getCodeSnippet()}</pre>
            </div>

            {/* Simulated Response */}
            {simulatedResponse && (
              <div className="p-4 bg-black/60 rounded-xl border border-cyan-500/30 space-y-2">
                <span className="text-[10px] mono text-cyan-400 uppercase font-semibold">Live API Response Output</span>
                <pre className="text-[11px] mono text-emerald-300 overflow-x-auto whitespace-pre-wrap">
                  {simulatedResponse}
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Monetization & Pricing Tiers Grid */}
      <div className="space-y-6 pt-6 border-t border-white/10">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <span className="text-[10px] mono uppercase text-violet-400 tracking-widest bg-violet-500/10 px-3 py-1 rounded-full border border-violet-500/30">
            PRICING TIERS & TOKENOMICS
          </span>
          <h2 className="text-3xl serif-italic text-white">Monetization Models</h2>
          <p className="text-xs text-slate-400 font-light">
            Choose the tier that matches your cognitive scale — from individual seed planters to enterprise brain clusters.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`glass rounded-2xl p-6 border flex flex-col justify-between space-y-6 relative overflow-hidden transition-all hover:scale-[1.02] ${
                tier.highlighted
                  ? 'border-cyan-500/50 seed-glow bg-cyan-500/[0.03]'
                  : 'border-white/10'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] mono font-bold uppercase tracking-widest px-2.5 py-0.5 rounded bg-white/5 text-cyan-300 border border-white/10">
                    {tier.badge}
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-xl font-semibold text-white">{tier.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-light mono text-cyan-300">{tier.price}</span>
                    <span className="text-[10px] text-slate-500">{tier.period}</span>
                  </div>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">{tier.tagline}</p>
                </div>

                <ul className="space-y-2 pt-4 border-t border-white/10 text-xs text-slate-300">
                  {tier.features.map(f => (
                    <li key={f} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      <span className="text-[11px]">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                className={`w-full py-3 rounded-xl font-semibold text-xs uppercase tracking-wider transition-all cursor-pointer ${
                  tier.highlighted
                    ? 'bg-gradient-to-r from-cyan-500 to-violet-600 text-white shadow-lg shadow-cyan-900/30'
                    : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'
                }`}
              >
                Select {tier.name.split(' ')[0]}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
