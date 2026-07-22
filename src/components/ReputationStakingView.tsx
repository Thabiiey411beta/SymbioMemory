import React, { useState } from 'react';
import { MemorySeed, Base44Signal } from '../types';
import { ShieldCheck, Coins, Lock, Award, CheckCircle2, ArrowUpRight, TrendingUp, Zap, ExternalLink, Key } from 'lucide-react';

interface ReputationStakingViewProps {
  seeds: MemorySeed[];
  userCredits: number;
  onStake: (seedId: string, amount: number) => void;
}

export const ReputationStakingView: React.FC<ReputationStakingViewProps> = ({
  seeds,
  userCredits,
  onStake
}) => {
  const [stakeAmounts, setStakeAmounts] = useState<{ [key: string]: number }>({});
  const [selectedSeedForStake, setSelectedSeedForStake] = useState<string>(seeds[0]?.id || '');
  const [stakeInput, setStakeInput] = useState('5000');

  const userSignals: Base44Signal = {
    id: 'sig-usr-0x3F8A',
    entityType: 'User',
    entityId: '0x3F8A7291B02498234891C082981D829A03844F',
    trustScore: 'A++',
    signalWeight: 980,
    attestationHash: '0x8f2a91b...340192a0',
    onchainProofUrl: 'https://docs.base44.com/signals/proofs/0x8f2a91b',
    stakeAmount: 150000,
    verifiedByAgents: ['Swarm #01 — Reputation Oracle', 'Intuition Relay Node #4', 'ERC-8004 Signer']
  };

  const handleStakeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseInt(stakeInput, 10);
    if (!amount || amount <= 0 || amount > userCredits) return;

    try {
      await fetch('/api/stake', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          seedId: selectedSeedForStake,
          amount
        })
      });
    } catch (err) {
      console.error("Stake API error:", err);
    }

    onStake(selectedSeedForStake, amount);
    setStakeAmounts(prev => ({
      ...prev,
      [selectedSeedForStake]: (prev[selectedSeedForStake] || 0) + amount
    }));
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 lg:p-10 space-y-8 bg-[#020408]">
      {/* Top Banner Header */}
      <div className="relative glass rounded-2xl p-8 border border-white/10 seed-glow space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-[10px] mono uppercase tracking-widest text-emerald-400 bg-emerald-500/10 border border-emerald-500/30">
                ONCHAIN REPUTATION & STAKING YIELD
              </span>
              <span className="text-[10px] mono text-slate-500">ERC-8004 / INTUITION SPEC</span>
            </div>

            <h1 className="text-4xl lg:text-5xl serif-italic text-white tracking-tight leading-tight">
              Decentralized Trust Signals & <br />
              <span className="gradient-text-emerald font-semibold not-italic">Memory Query Royalties</span>
            </h1>

            <p className="text-xs text-slate-400 font-light max-w-xl">
              Stake SYM tokens on high-reputation Memory Seeds. Stakers earn query royalty dividends when developers and enterprise swarms query the memory organism.
            </p>
          </div>

          {/* User Reputation Signal Card */}
          <div className="glass-cyan p-5 rounded-xl border border-cyan-500/30 space-y-3 shrink-0 min-w-[280px]">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase text-slate-400">Your Base44 Trust Signal</span>
              <span className="text-xs font-bold mono text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded border border-emerald-500/30">
                Grade {userSignals.trustScore}
              </span>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-light mono text-white">{userSignals.signalWeight}</span>
              <span className="text-xs text-slate-400">/ 1000 Signal Weight</span>
            </div>

            <div className="pt-2 border-t border-white/10 text-[10px] mono text-cyan-300 flex items-center justify-between">
              <span>Proof Hash:</span>
              <a href={userSignals.onchainProofUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:underline">
                {userSignals.attestationHash.slice(0, 10)}... <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Global Staking Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-white/10 text-xs">
          <div>
            <span className="text-[10px] uppercase tracking-widest text-slate-500 block mb-1">Total SYM Staked</span>
            <span className="text-2xl font-light mono text-emerald-400">955,000 SYM</span>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-widest text-slate-500 block mb-1">Average Staking APY</span>
            <span className="text-2xl font-light mono text-cyan-400">18.4% APY</span>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-widest text-slate-500 block mb-1">Query Royalties Paid</span>
            <span className="text-2xl font-light mono text-violet-400">$42,800 USD</span>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-widest text-slate-500 block mb-1">Attested Nodes</span>
            <span className="text-2xl font-light mono text-white">28,400 Nodes</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Staking Form & Active Seeds Staking Table */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Stake SYM Form */}
        <div className="col-span-1 lg:col-span-5 space-y-6">
          <div className="glass rounded-2xl p-6 border border-white/10 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2">
              <Coins className="w-4 h-4 text-emerald-400" />
              Stake SYM on Memory Seed
            </h3>

            <form onSubmit={handleStakeSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] mono uppercase text-slate-400">Select Target Memory Seed</label>
                <select
                  value={selectedSeedForStake}
                  onChange={(e) => setSelectedSeedForStake(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#020408] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500/50"
                >
                  {seeds.map(s => (
                    <option key={s.id} value={s.id}>
                      {s.title} (Signal {s.reputationSignal}) — {(s.stakedAmount / 1000).toFixed(0)}k Staked
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-[10px] mono">
                  <span className="uppercase text-slate-400">Stake Amount (SYM)</span>
                  <span className="text-violet-300">Available Balance: {userCredits.toLocaleString()} SYM</span>
                </div>
                <input
                  type="number"
                  value={stakeInput}
                  onChange={(e) => setStakeInput(e.target.value)}
                  min="100"
                  max={userCredits}
                  className="w-full px-4 py-2.5 bg-white/[0.03] border border-white/10 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/50 mono"
                />
              </div>

              {/* Yield Calculator Estimate */}
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl space-y-1 text-xs">
                <div className="flex justify-between text-[10px] mono">
                  <span className="text-slate-300">Estimated Annual Royalty Yield:</span>
                  <span className="text-emerald-400 font-bold">+{(parseInt(stakeInput || '0', 10) * 0.184).toFixed(0)} SYM / yr</span>
                </div>
                <p className="text-[10px] text-slate-400 leading-tight">
                  Calculated based on Base44 onchain signal weight and current API query volume.
                </p>
              </div>

              <button
                type="submit"
                disabled={!stakeInput || parseInt(stakeInput, 10) > userCredits}
                className="w-full py-3.5 bg-gradient-to-r from-emerald-500 to-cyan-600 hover:from-emerald-400 hover:to-cyan-500 text-white rounded-xl font-semibold text-xs uppercase tracking-widest shadow-lg shadow-emerald-900/30 transition-all active:scale-95 cursor-pointer disabled:opacity-50"
              >
                Confirm Onchain Staking
              </button>
            </form>
          </div>
        </div>

        {/* Memory Seed Staking & Royalty Matrix */}
        <div className="col-span-1 lg:col-span-7 space-y-4">
          <div className="glass rounded-2xl p-6 border border-white/10 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              Memory Seed Staking Matrix
            </h3>

            <div className="space-y-3">
              {seeds.map((s) => (
                <div key={s.id} className="p-4 glass rounded-xl border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] mono text-cyan-400 uppercase">{s.category}</span>
                      <span className="text-[10px] mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">
                        Signal {s.reputationSignal}
                      </span>
                    </div>
                    <h4 className="text-sm font-semibold text-white">{s.title}</h4>
                    <p className="text-[11px] text-slate-400 line-clamp-1">{s.description}</p>
                  </div>

                  <div className="shrink-0 flex items-center gap-4 text-right">
                    <div>
                      <span className="text-[10px] uppercase text-slate-500 block">Total Staked</span>
                      <span className="text-sm font-semibold mono text-emerald-400">
                        {(s.stakedAmount + (stakeAmounts[s.id] || 0)).toLocaleString()} SYM
                      </span>
                    </div>

                    <button
                      onClick={() => {
                        setSelectedSeedForStake(s.id);
                      }}
                      className="px-3 py-1.5 bg-white/5 hover:bg-emerald-500/20 text-slate-300 hover:text-emerald-300 rounded-lg text-xs font-semibold border border-white/10 hover:border-emerald-500/40 transition-colors"
                    >
                      Stake
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
