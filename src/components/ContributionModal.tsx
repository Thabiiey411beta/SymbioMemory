import React, { useState } from 'react';
import { MemorySeed, PrivacyScope } from '../types';
import { processContributionWithAI } from '../services/geminiService';
import { X, Sparkles, Shield, Lock, Globe, Building2, Coins, Loader2, CheckCircle } from 'lucide-react';

interface ContributionModalProps {
  mode: 'plant-seed' | 'contribute';
  selectedSeed?: MemorySeed;
  isOpen: boolean;
  onClose: () => void;
  onAddSeed: (seed: MemorySeed) => void;
  onAddContribution: (seedId: string, contribution: any) => void;
}

export const ContributionModal: React.FC<ContributionModalProps> = ({
  mode,
  selectedSeed,
  isOpen,
  onClose,
  onAddSeed,
  onAddContribution
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<'Ethics & Philosophy' | 'Cyber-Architecture' | 'Quantum Biology' | 'Collective Governance'>('Ethics & Philosophy');
  const [privacyScope, setPrivacyScope] = useState<PrivacyScope>('onchain-public');
  const [contentType, setContentType] = useState<'text' | 'code' | 'multimodal' | 'symbiosis-feedback'>('text');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState('ethics, alignment, base44');
  const [isProcessing, setIsProcessing] = useState(false);
  const [resultReward, setResultReward] = useState<number | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    if (mode === 'plant-seed') {
      try {
        const res = await fetch('/api/plant-seed', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title: title || 'New Memory Seed Organism',
            description: description || 'A new collective memory seed planted by user.',
            category,
            privacyScope
          })
        });
        const data = await res.json();
        if (data.success && data.seed) {
          const newSeed: MemorySeed = {
            ...data.seed,
            tags: tags.split(',').map(t => t.trim()),
            isCollective: privacyScope !== 'zk-private',
            authorHandle: '0x3F8A...4F',
            stakedAmount: data.seed.stakedAmountSYM || 10000,
            createdTimestamp: 'Just now',
            updatedTimestamp: 'Just now'
          };
          onAddSeed(newSeed);
        } else {
          // Fallback if error
          const newSeed: MemorySeed = {
            id: `seed-${Math.floor(Math.random() * 9000) + 1000}`,
            title: title || 'New Memory Seed Organism',
            description: description || 'A new collective memory seed planted by user.',
            category,
            authorHandle: '0x3F8A...4F',
            authorAddress: '0x3F8A7291B02498234891C082981D829A03844F',
            level: 1,
            evolutionScore: 5.0,
            totalContributions: 1,
            activeSwarms: 2,
            reputationSignal: 'A',
            privacyScope,
            stakedAmount: 10000,
            createdTimestamp: new Date().toISOString(),
            updatedTimestamp: 'Just now',
            vectorNodesCount: 120,
            graphEdgesCount: 280,
            resonancePct: 85,
            tags: tags.split(',').map(t => t.trim()),
            isCollective: privacyScope !== 'zk-private',
            base44OrganismId: `b44:organism:${Date.now()}`
          };
          onAddSeed(newSeed);
        }
      } catch (err) {
        console.error("Plant seed API error:", err);
      }
      setIsProcessing(false);
      onClose();
    } else {
      if (!selectedSeed) return;

      let reward = 250;
      let newContrib: any;

      try {
        const res = await fetch('/api/contribute', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            seedId: selectedSeed.id,
            type: contentType,
            title: title || 'Knowledge Contribution',
            content
          })
        });
        const data = await res.json();
        if (data.success && data.contribution) {
          reward = data.rewardCredits || 250;
          newContrib = {
            ...data.contribution,
            contributorHandle: '0x3F8A...4F',
            tags: tags.split(',').map(t => t.trim())
          };
        }
      } catch (err) {
        console.error("Contribute API error:", err);
      }

      if (!newContrib) {
        const aiResult = await processContributionWithAI(
          selectedSeed.title,
          title || 'Knowledge Contribution',
          content,
          contentType
        );
        reward = aiResult.suggestedReward;
        newContrib = {
          id: `contrib-${Date.now()}`,
          seedId: selectedSeed.id,
          contributorHandle: '0x3F8A...4F',
          contributorAddress: '0x3F8A7291B02498234891C082981D829A03844F',
          type: contentType,
          title: title || 'Knowledge Contribution',
          content,
          timestamp: 'Just now',
          status: 'consolidated' as const,
          confidenceScore: aiResult.confidenceScore,
          base44TxHash: `0x${Math.random().toString(16).substring(2, 10)}...${Math.random().toString(16).substring(2, 6)}`,
          zeroKnowledgeProof: `zkSNARK_0x${Math.random().toString(16).substring(2, 12)}`,
          rewardCredits: reward,
          tags: tags.split(',').map(t => t.trim())
        };
      }

      setResultReward(reward);
      onAddContribution(selectedSeed.id, newContrib);
      setIsProcessing(false);

      setTimeout(() => {
        setResultReward(null);
        onClose();
      }, 1500);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-2xl glass rounded-2xl p-6 lg:p-8 border border-white/10 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/5 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-[10px] mono uppercase text-cyan-400 bg-cyan-500/10 px-2.5 py-0.5 rounded border border-cyan-500/30">
              {mode === 'plant-seed' ? 'PLANT MEMORY SEED' : `INGEST TO: ${selectedSeed?.title}`}
            </span>
            <span className="text-[10px] mono text-slate-500">BASE44 PROTOCOL</span>
          </div>
          <h2 className="text-3xl serif-italic text-white">
            {mode === 'plant-seed' ? 'Plant Living Memory Organism' : 'Ingest Knowledge Contribution'}
          </h2>
          <p className="text-xs text-slate-400 font-light">
            {mode === 'plant-seed'
              ? 'Initialize a new persistent, evolving memory seed registered on the Base44 signal matrix.'
              : 'Submit text, code, or feedback to be woven into the knowledge graph via agent swarms.'}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Title */}
          <div className="space-y-1">
            <label className="text-[10px] mono uppercase text-slate-400">
              {mode === 'plant-seed' ? 'Seed Title' : 'Contribution Title'}
            </label>
            <input
              type="text"
              required
              placeholder={mode === 'plant-seed' ? 'e.g. AGI Alignment Ethics Core' : 'e.g. Non-Euclidean Spatial Proof'}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2.5 bg-white/[0.03] border border-white/10 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50"
            />
          </div>

          {mode === 'plant-seed' ? (
            <>
              {/* Category */}
              <div className="space-y-1">
                <label className="text-[10px] mono uppercase text-slate-400">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full px-4 py-2.5 bg-[#020408] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-500/50"
                >
                  <option value="Ethics & Philosophy">Ethics & Philosophy</option>
                  <option value="Cyber-Architecture">Cyber-Architecture</option>
                  <option value="Quantum Biology">Quantum Biology</option>
                  <option value="Collective Governance">Collective Governance</option>
                  <option value="Finance & Trading">Finance & Trading (MarketMemory)</option>
                </select>
              </div>

              {/* Description */}
              <div className="space-y-1">
                <label className="text-[10px] mono uppercase text-slate-400">Organism Abstract</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Describe the purpose and evolution trajectory of this living memory organism..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white/[0.03] border border-white/10 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 resize-none"
                />
              </div>
            </>
          ) : (
            <>
              {/* Content Type */}
              <div className="space-y-1">
                <label className="text-[10px] mono uppercase text-slate-400">Payload Type</label>
                <div className="grid grid-cols-4 gap-2 text-xs">
                  {(['text', 'code', 'multimodal', 'symbiosis-feedback'] as const).map((t) => (
                    <button
                      type="button"
                      key={t}
                      onClick={() => setContentType(t)}
                      className={`py-2 rounded-lg mono uppercase text-[10px] border transition-colors ${
                        contentType === t
                          ? 'bg-cyan-500/20 text-cyan-300 border-cyan-400/50'
                          : 'bg-white/5 text-slate-400 border-white/5 hover:text-white'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Payload Content */}
              <div className="space-y-1">
                <label className="text-[10px] mono uppercase text-slate-400">Knowledge Content</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Paste research, mathematical proofs, code snippets, or philosophical observations..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white/[0.03] border border-white/10 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 resize-none mono"
                />
              </div>
            </>
          )}

          {/* Privacy Scope Selector */}
          <div className="space-y-1">
            <label className="text-[10px] mono uppercase text-slate-400">Privacy & Cryptographic Scope</label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setPrivacyScope('onchain-public')}
                className={`p-3 rounded-xl border text-left space-y-1 transition-all ${
                  privacyScope === 'onchain-public'
                    ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300'
                    : 'bg-white/5 border-white/5 text-slate-400'
                }`}
              >
                <div className="flex items-center gap-1.5 font-semibold text-xs">
                  <Globe className="w-3.5 h-3.5" /> Onchain Public
                </div>
                <p className="text-[10px] text-slate-400 leading-tight">Shared collective memory graph with Base44 signals.</p>
              </button>

              <button
                type="button"
                onClick={() => setPrivacyScope('zk-private')}
                className={`p-3 rounded-xl border text-left space-y-1 transition-all ${
                  privacyScope === 'zk-private'
                    ? 'bg-violet-500/20 border-violet-400 text-violet-300'
                    : 'bg-white/5 border-white/5 text-slate-400'
                }`}
              >
                <div className="flex items-center gap-1.5 font-semibold text-xs">
                  <Lock className="w-3.5 h-3.5" /> ZK-Private
                </div>
                <p className="text-[10px] text-slate-400 leading-tight">Zero-knowledge proof verification without raw content leak.</p>
              </button>

              <button
                type="button"
                onClick={() => setPrivacyScope('enterprise-sanctum')}
                className={`p-3 rounded-xl border text-left space-y-1 transition-all ${
                  privacyScope === 'enterprise-sanctum'
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                    : 'bg-white/5 border-white/5 text-slate-400'
                }`}
              >
                <div className="flex items-center gap-1.5 font-semibold text-xs">
                  <Building2 className="w-3.5 h-3.5" /> Enterprise
                </div>
                <p className="text-[10px] text-slate-400 leading-tight">Dedicated organizational cluster & governance rules.</p>
              </button>
            </div>
          </div>

          {/* Tags */}
          <div className="space-y-1">
            <label className="text-[10px] mono uppercase text-slate-400">Tags (comma separated)</label>
            <input
              type="text"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              className="w-full px-4 py-2.5 bg-white/[0.03] border border-white/10 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50"
            />
          </div>

          {/* Result Success Message */}
          {resultReward !== null && (
            <div className="p-4 bg-emerald-500/20 border border-emerald-500/40 rounded-xl text-emerald-300 text-xs flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
              <div>
                <p className="font-semibold">Knowledge Ingested & Woven into Memory Graph!</p>
                <p className="text-[11px] text-emerald-200">Earned +{resultReward} SYM Token Credits via Base44 Oracle.</p>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="pt-4 flex items-center justify-end gap-3 border-t border-white/10">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 text-slate-400 hover:text-white text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isProcessing}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-white rounded-xl font-semibold text-xs uppercase tracking-wider shadow-lg shadow-cyan-900/30 transition-all active:scale-95 cursor-pointer disabled:opacity-50"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-cyan-300" />
                  <span>Weaving Knowledge Graph...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-cyan-300" />
                  <span>{mode === 'plant-seed' ? 'Plant Memory Seed' : 'Ingest Contribution'}</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
