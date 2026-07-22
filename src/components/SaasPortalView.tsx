import React, { useState } from 'react';
import { PRICING_TIERS } from '../data/mockData';
import { Check, Sparkles, Shield, CreditCard, Share2, TrendingUp, Lock, FileText, Gift, Award, Zap, ArrowRight, ExternalLink, RefreshCw, Layers } from 'lucide-react';
import confetti from 'canvas-confetti';

export const SaasPortalView: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<'pricing' | 'roi' | 'growth' | 'compliance'>('pricing');
  const [selectedPlan, setSelectedPlan] = useState<string>('pro');
  const [isProcessingCheckout, setIsProcessingCheckout] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const [referralLinkCopied, setReferralLinkCopied] = useState(false);

  const [consentOptions, setConsentOptions] = useState({
    optInCoEvolution: true,
    anonymizeData: true,
    allowFederatedLearning: false,
    publicAttestationSignal: true
  });

  const handleSimulateCheckout = (planId: string) => {
    setSelectedPlan(planId);
    setIsProcessingCheckout(true);
    setCheckoutSuccess(false);

    setTimeout(() => {
      setIsProcessingCheckout(false);
      setCheckoutSuccess(true);
      confetti({
        particleCount: 80,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#22d3ee', '#a78bfa', '#34d399']
      });
    }, 1200);
  };

  const copyReferralLink = () => {
    navigator.clipboard.writeText("https://symbiomemory.ai/join?ref=0x3F8A_SYM");
    setReferralLinkCopied(true);
    setTimeout(() => setReferralLinkCopied(false), 2000);
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 lg:p-10 space-y-8 bg-[#020408]">
      {/* Hero Header Section */}
      <div className="relative glass rounded-2xl p-8 border border-white/10 seed-glow space-y-4">
        <div className="max-w-3xl space-y-3">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-[10px] mono uppercase tracking-widest text-cyan-400 bg-cyan-500/10 border border-cyan-500/30">
              SaaS COMMERCIAL SUITE & ENTERPRISE PORTAL
            </span>
            <span className="text-[10px] mono text-emerald-400 font-semibold">BASE44 REVENUE MATRIX</span>
          </div>

          <h1 className="text-4xl lg:text-5xl serif-italic text-white tracking-tight leading-tight">
            AI That Grows With You <br />
            <span className="gradient-text font-semibold not-italic">& The Entire World</span>
          </h1>

          <p className="text-xs text-slate-300 font-light leading-relaxed max-w-2xl">
            Scale your cognitive capacity from personal memory seeds to multi-tenant collective intelligence organisms. Powered by Base44 identity, zero-knowledge privacy, and transparent query royalties.
          </p>
        </div>

        {/* Navigation Sub-Tabs */}
        <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-white/10 text-xs font-semibold uppercase tracking-wider">
          {[
            { id: 'pricing', label: 'Subscription Tiers & Stripe/Base44 Checkout' },
            { id: 'roi', label: 'Personal Symbiosis ROI Dashboard' },
            { id: 'growth', label: 'Viral Growth & Affiliate Mechanics' },
            { id: 'compliance', label: 'GDPR Compliance & Base44 Audit Trail' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id as any)}
              className={`px-4 py-2 rounded-xl transition-all cursor-pointer ${
                activeSubTab === tab.id
                  ? 'bg-gradient-to-r from-cyan-500/30 to-violet-500/30 text-white border border-cyan-400/50 shadow-lg'
                  : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Sub-Tab 1: Pricing & Checkout */}
      {activeSubTab === 'pricing' && (
        <div className="space-y-8">
          {/* Pricing Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRICING_TIERS.map((tier) => (
              <div
                key={tier.id}
                className={`glass rounded-2xl p-6 border flex flex-col justify-between space-y-6 relative overflow-hidden transition-all hover:scale-[1.02] ${
                  tier.highlighted
                    ? 'border-cyan-500/50 seed-glow bg-cyan-500/[0.04]'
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
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                        <span className="text-[11px]">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => handleSimulateCheckout(tier.id)}
                  disabled={isProcessingCheckout}
                  className={`w-full py-3 rounded-xl font-semibold text-xs uppercase tracking-wider transition-all cursor-pointer ${
                    tier.highlighted
                      ? 'bg-gradient-to-r from-cyan-500 to-violet-600 text-white shadow-lg shadow-cyan-900/30 hover:brightness-110'
                      : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'
                  }`}
                >
                  {isProcessingCheckout && selectedPlan === tier.id ? (
                    <span className="flex items-center justify-center gap-2">
                      <RefreshCw className="w-3.5 h-3.5 animate-spin text-cyan-300" />
                      Connecting Base44 Vault...
                    </span>
                  ) : (
                    `Upgrade to ${tier.name.split(' ')[0]}`
                  )}
                </button>
              </div>
            ))}
          </div>

          {/* Checkout Success Alert */}
          {checkoutSuccess && (
            <div className="p-6 bg-emerald-950/30 border border-emerald-500/40 rounded-2xl flex items-center justify-between text-xs text-emerald-200">
              <div className="flex items-center gap-3">
                <Shield className="w-6 h-6 text-emerald-400 shrink-0" />
                <div>
                  <h4 className="font-semibold text-white text-sm">Payment Verified via Stripe & Base44 Attestation!</h4>
                  <p className="text-slate-300">Your account tier has been elevated to {selectedPlan.toUpperCase()}. Unlocked unlimited symbiosis loops and dedicated swarm nodes.</p>
                </div>
              </div>
              <span className="text-[10px] mono text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/30">
                ACTIVE SUBSCRIPTION
              </span>
            </div>
          )}

          {/* Detailed Feature Comparison Table */}
          <div className="glass rounded-2xl p-6 lg:p-8 border border-white/10 space-y-6">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2">
              <Layers className="w-4 h-4 text-cyan-400" />
              Comprehensive Feature Matrix Comparison
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono">
                <thead>
                  <tr className="border-b border-white/10 text-slate-400 uppercase text-[10px]">
                    <th className="py-3 px-4 font-semibold">Capabilities</th>
                    <th className="py-3 px-4 text-center">Seedling (Free)</th>
                    <th className="py-3 px-4 text-center text-cyan-300">Symbiosis Pro ($19/mo)</th>
                    <th className="py-3 px-4 text-center text-violet-300">Team / Enterprise ($299/mo)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-slate-300">
                  <tr>
                    <td className="py-3 px-4 font-sans font-medium text-white">Living Memory Seeds</td>
                    <td className="py-3 px-4 text-center">3 Seeds</td>
                    <td className="py-3 px-4 text-center text-cyan-300 font-bold">Unlimited</td>
                    <td className="py-3 px-4 text-center text-violet-300 font-bold">Dedicated Cluster</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-sans font-medium text-white">Ingestion API Throughput</td>
                    <td className="py-3 px-4 text-center">1,000 req/mo</td>
                    <td className="py-3 px-4 text-center text-cyan-300">50,000 req/mo</td>
                    <td className="py-3 px-4 text-center text-violet-300">Unlimited (SLA 99.9%)</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-sans font-medium text-white">Zero-Knowledge Scope</td>
                    <td className="py-3 px-4 text-center text-slate-500">Public Only</td>
                    <td className="py-3 px-4 text-center text-emerald-400">zk-SNARK Local Proofs</td>
                    <td className="py-3 px-4 text-center text-emerald-400">Enterprise Sanctum Vaults</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-sans font-medium text-white">Agent Swarm Processing</td>
                    <td className="py-3 px-4 text-center text-slate-500">Shared Batch</td>
                    <td className="py-3 px-4 text-center text-cyan-300">Priority Swarm Queue</td>
                    <td className="py-3 px-4 text-center text-violet-300">Dedicated Swarms (CrewAI)</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-sans font-medium text-white">Staking Royalty Yields</td>
                    <td className="py-3 px-4 text-center text-slate-500">Standard</td>
                    <td className="py-3 px-4 text-center text-cyan-300">1.5x Staking Multiplier</td>
                    <td className="py-3 px-4 text-center text-violet-300">2.5x Revenue Distribution</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Sub-Tab 2: Personal ROI Dashboard */}
      {activeSubTab === 'roi' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass rounded-2xl p-6 border border-cyan-500/20 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] mono text-cyan-400 uppercase font-semibold">Cognitive Value Generated</span>
                <TrendingUp className="w-4 h-4 text-cyan-400" />
              </div>
              <div className="text-3xl font-light mono text-white">$1,480.00</div>
              <p className="text-[11px] text-slate-400 font-light">Estimated developer time saved via AI graph memory synthesis.</p>
            </div>

            <div className="glass rounded-2xl p-6 border border-violet-500/20 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] mono text-violet-400 uppercase font-semibold">SYM Token Royalties</span>
                <Gift className="w-4 h-4 text-violet-400" />
              </div>
              <div className="text-3xl font-light mono text-white">4,920 SYM</div>
              <p className="text-[11px] text-slate-400 font-light">Earned from external API queries on your planted memory seeds.</p>
            </div>

            <div className="glass rounded-2xl p-6 border border-emerald-500/20 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] mono text-emerald-400 uppercase font-semibold">Symbiosis Efficiency</span>
                <Zap className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="text-3xl font-light mono text-white">+24.8% / mo</div>
              <p className="text-[11px] text-slate-400 font-light">Human-AI mutual growth trajectory rate based on 342 loops.</p>
            </div>
          </div>

          <div className="glass rounded-2xl p-6 lg:p-8 border border-white/10 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
              Personal Knowledge Expansion & Contradiction Resolution Log
            </h3>
            <div className="p-4 bg-[#010204] rounded-xl border border-white/10 font-mono text-xs text-slate-300 space-y-3">
              <div className="flex justify-between items-center text-[11px]">
                <span className="text-cyan-400">● 142 Vectors Synthesized into Hypergraph</span>
                <span className="text-slate-500">2 hours ago</span>
              </div>
              <div className="flex justify-between items-center text-[11px]">
                <span className="text-violet-400">● 14 Contradictions Pruned via Agent Swarm #04</span>
                <span className="text-slate-500">Yesterday</span>
              </div>
              <div className="flex justify-between items-center text-[11px]">
                <span className="text-emerald-400">● Base44 Attestation Signal Verified (Rank #42)</span>
                <span className="text-slate-500">3 days ago</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Sub-Tab 3: Viral Growth & Affiliate Mechanics */}
      {activeSubTab === 'growth' && (
        <div className="space-y-6">
          <div className="glass rounded-2xl p-6 lg:p-8 border border-white/10 space-y-6">
            <div className="space-y-2">
              <h3 className="text-xl font-semibold text-white flex items-center gap-2">
                <Share2 className="w-5 h-5 text-cyan-400" />
                Viral Organic Referral & Contributor Affiliate Program
              </h3>
              <p className="text-xs text-slate-400 font-light">
                Invite collaborators to contribute to your Memory Seeds. Earn 20% lifetime SYM API credit rebates whenever invited users plant or query seeds.
              </p>
            </div>

            <div className="p-4 bg-black/60 rounded-xl border border-cyan-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[10px] mono text-cyan-400 uppercase font-bold">Your Unique Base44 Referral Link</span>
                <div className="text-xs font-mono text-white">https://symbiomemory.ai/join?ref=0x3F8A_SYM</div>
              </div>

              <button
                onClick={copyReferralLink}
                className="px-5 py-2.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer"
              >
                {referralLinkCopied ? "Link Copied!" : "Copy Referral Link"}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="p-4 glass rounded-xl border border-white/10 space-y-1">
                <div className="text-xl font-light mono text-cyan-300">18 Collaborators</div>
                <div className="text-[10px] text-slate-400 uppercase">Joined via your link</div>
              </div>
              <div className="p-4 glass rounded-xl border border-white/10 space-y-1">
                <div className="text-xl font-light mono text-emerald-300">1,250 SYM</div>
                <div className="text-[10px] text-slate-400 uppercase">Referral Credits Paid Out</div>
              </div>
              <div className="p-4 glass rounded-xl border border-white/10 space-y-1">
                <div className="text-xl font-light mono text-violet-300">Tier #2 Affiliate</div>
                <div className="text-[10px] text-slate-400 uppercase">Base44 Partner Rank</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Sub-Tab 4: GDPR Compliance & Base44 Audit Trail */}
      {activeSubTab === 'compliance' && (
        <div className="space-y-6">
          <div className="glass rounded-2xl p-6 lg:p-8 border border-white/10 space-y-6">
            <div className="space-y-2">
              <h3 className="text-xl font-semibold text-white flex items-center gap-2">
                <Lock className="w-5 h-5 text-emerald-400" />
                GDPR Data Governance & Cryptographic Audit Trail
              </h3>
              <p className="text-xs text-slate-400 font-light">
                Configure your data sovereignty preferences. Base44 ensures zero-knowledge erasure proofs and transparent audit logging for corporate compliance.
              </p>
            </div>

            {/* Consent Toggle List */}
            <div className="space-y-4 text-xs">
              <div className="p-4 glass rounded-xl border border-white/10 flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-white">Opt-In Co-Evolution Training Data</h4>
                  <p className="text-slate-400 text-[11px]">Allow symbiosis loops to fine-tune collective models in exchange for 2x SYM credits.</p>
                </div>
                <input
                  type="checkbox"
                  checked={consentOptions.optInCoEvolution}
                  onChange={e => setConsentOptions({ ...consentOptions, optInCoEvolution: e.target.checked })}
                  className="w-4 h-4 accent-cyan-400 cursor-pointer"
                />
              </div>

              <div className="p-4 glass rounded-xl border border-white/10 flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-white">Anonymize Base44 Wallet Address</h4>
                  <p className="text-slate-400 text-[11px]">Mask onchain identity with zero-knowledge ring signatures on public seeds.</p>
                </div>
                <input
                  type="checkbox"
                  checked={consentOptions.anonymizeData}
                  onChange={e => setConsentOptions({ ...consentOptions, anonymizeData: e.target.checked })}
                  className="w-4 h-4 accent-cyan-400 cursor-pointer"
                />
              </div>

              <div className="p-4 glass rounded-xl border border-white/10 flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-white">Cryptographic Erasure Proof Request (Right to be Forgotten)</h4>
                  <p className="text-slate-400 text-[11px]">Generate zk-SNARK attestation proving memory vectors have been purged from vector index.</p>
                </div>
                <button
                  onClick={() => alert("ZK-Erasure Proof generated & recorded on Base44 ledger: 0xzk_purge_0x9a82")}
                  className="px-3 py-1.5 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/40 text-[11px] font-semibold cursor-pointer transition-all"
                >
                  Generate Erasure Proof
                </button>
              </div>
            </div>

            {/* Audit Log Box */}
            <div className="space-y-2 pt-4 border-t border-white/10">
              <span className="text-[10px] mono text-slate-400 uppercase font-semibold">Live Base44 Audit Trail Ledger</span>
              <div className="bg-[#010204] p-4 rounded-xl border border-white/10 font-mono text-[11px] text-slate-300 space-y-2">
                <div className="text-emerald-400">[2026-07-22 09:12:04] Base44 Auth: User 0x3F8A signed in via Passkey. ZK commitment verified.</div>
                <div className="text-cyan-400">[2026-07-22 09:14:12] Storage Proof: Ingested Memory Atom #104. Hash: 0xb44_tx_e819a2.</div>
                <div className="text-violet-400">[2026-07-22 09:18:40] Signal Matrix: ERC-8004 Trust signal attestation weight updated to 0.98.</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
