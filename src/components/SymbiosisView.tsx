import React, { useState } from 'react';
import { SymbiosisPair, SymbiosisLoopSession } from '../types';
import { runSymbiosisLoopAI } from '../services/geminiService';
import { Cpu, Sparkles, Zap, Shield, Check, Send, RefreshCw, Trophy, ArrowRight, Coins, Lock, CheckCircle2, Award } from 'lucide-react';

interface SymbiosisViewProps {
  symbiosisData: SymbiosisPair;
  userCredits: number;
  onRewardCredits: (amount: number) => void;
}

export const SymbiosisView: React.FC<SymbiosisViewProps> = ({
  symbiosisData,
  userCredits,
  onRewardCredits
}) => {
  const [userInput, setUserInput] = useState('');
  const [isLooping, setIsLooping] = useState(false);
  const [optInDataset, setOptInDataset] = useState(symbiosisData.optInTrainingData);
  const [sessionHistory, setSessionHistory] = useState<SymbiosisLoopSession[]>([
    {
      id: 'loop-initial',
      userInput: 'How does decentralized memory versioning prevent epistemic degradation in collective AI models?',
      aiResponse: 'By grounding vector updates in immutable Base44 onchain signal weights, we ensure that contradictory memory leaves are synthesized via multi-agent consensus rather than overwritten.',
      cognitiveResonanceRating: 94,
      humanGrowthFeedback: 'Exhibits strong structural reasoning on decentralized consensus mechanisms.',
      aiGrowthFeedback: 'Refined internal vector cluster around non-linear graph branching.',
      mutualGrowthScore: 92,
      tokensEarned: 150,
      timestamp: '10 mins ago',
      optInDataset: true
    }
  ]);

  const handleRunLoop = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim()) return;

    setIsLooping(true);

    try {
      const res = await fetch('/api/symbiosis-loop', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userPrompt: userInput })
      });
      const data = await res.json();

      if (data.success && data.aiResponse) {
        const session: SymbiosisLoopSession = {
          id: `loop-${Date.now()}`,
          userInput,
          aiResponse: data.aiResponse,
          cognitiveResonanceRating: data.metrics?.aiToHumanGrowthScore || 95,
          humanGrowthFeedback: data.growth_prompt || "Exhibits exceptional conceptual reasoning on decentralized intelligence structures.",
          aiGrowthFeedback: data.ai_adapt || "Expanded vector memory topology in response to user's cognitive contribution.",
          mutualGrowthScore: data.metrics?.humanToAiGrowthScore || 96,
          tokensEarned: data.metrics?.rewardCreditsEarned || 150,
          timestamp: 'Just now',
          optInDataset
        };

        setSessionHistory([session, ...sessionHistory]);
        onRewardCredits(session.tokensEarned);
        setUserInput('');
      } else {
        const session = await runSymbiosisLoopAI(userInput, 'Alpha-Core Memory Seed #0842', optInDataset);
        setSessionHistory([session, ...sessionHistory]);
        onRewardCredits(session.tokensEarned);
        setUserInput('');
      }
    } catch (err) {
      console.error("Symbiosis loop fetch error:", err);
      const session = await runSymbiosisLoopAI(userInput, 'Alpha-Core Memory Seed #0842', optInDataset);
      setSessionHistory([session, ...sessionHistory]);
      onRewardCredits(session.tokensEarned);
      setUserInput('');
    } finally {
      setIsLooping(false);
    }
  };

  const latestSession = sessionHistory[0];

  return (
    <div className="flex-1 overflow-y-auto p-6 lg:p-10 space-y-8 bg-[#020408]">
      {/* Top Banner Header */}
      <div className="relative glass rounded-2xl p-8 border border-white/10 seed-glow space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-[10px] mono uppercase tracking-widest text-violet-400 bg-violet-500/10 border border-violet-500/30">
                HUMAN-AI CO-EVOLUTION PROTOCOL
              </span>
              <span className="text-[10px] mono text-slate-500">PAIR ID: {symbiosisData.id}</span>
            </div>

            <h1 className="text-4xl lg:text-5xl serif-italic text-white tracking-tight leading-tight">
              Bidirectional Symbiosis & <br />
              <span className="gradient-text font-semibold not-italic">Mutual Growth Loops</span>
            </h1>

            <p className="text-xs text-slate-400 font-light max-w-xl">
              Unlike traditional one-way LLM prompts, SymbioMemory establishes symmetrical growth loops.
              AI rates the human's cognitive expansion; the human evaluates AI alignment resonance.
            </p>
          </div>

          {/* User & AI Pair Status Card */}
          <div className="glass-violet p-5 rounded-xl border border-violet-500/30 space-y-3 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-cyan-500 to-violet-500 flex items-center justify-center p-[2px]">
                <div className="w-full h-full bg-[#020408] rounded-full flex items-center justify-center text-xs mono text-cyan-300 font-bold">
                  AI
                </div>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-white">{symbiosisData.aiAgentName}</h4>
                <p className="text-[10px] mono text-violet-300">Co-Evolution Streak: {symbiosisData.activeStreakDays} Days</p>
              </div>
            </div>

            <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-4 text-xs">
              <span className="text-[10px] uppercase text-slate-400">Total Mutual Loops:</span>
              <span className="font-semibold mono text-cyan-300">{symbiosisData.totalLoopsCount + sessionHistory.length}</span>
            </div>
          </div>
        </div>

        {/* Live Mutual Growth Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-white/10">
          <div className="space-y-2">
            <div className="flex justify-between text-xs mono uppercase">
              <span className="text-slate-400">AI → Human Cognitive Resonance</span>
              <span className="text-cyan-400 font-bold">{latestSession?.cognitiveResonanceRating || 94}%</span>
            </div>
            <div className="h-2 bg-white/5 rounded-full overflow-hidden">
              <div
                className="h-full bg-cyan-500 shadow-[0_0_10px_#22d3ee] transition-all duration-500"
                style={{ width: `${latestSession?.cognitiveResonanceRating || 94}%` }}
              ></div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs mono uppercase">
              <span className="text-slate-400">Human → AI Mutual Feedback</span>
              <span className="text-violet-400 font-bold">{latestSession?.mutualGrowthScore || 92}%</span>
            </div>
            <div className="h-2 bg-white/5 rounded-full overflow-hidden">
              <div
                className="h-full bg-violet-500 shadow-[0_0_10px_#a78bfa] transition-all duration-500"
                style={{ width: `${latestSession?.mutualGrowthScore || 92}%` }}
              ></div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs mono uppercase">
              <span className="text-slate-400">Earned SYM Token Rewards</span>
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <Coins className="w-3.5 h-3.5" /> +{sessionHistory.reduce((acc, s) => acc + s.tokensEarned, 0)} SYM
              </span>
            </div>
            <div className="h-2 bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500 shadow-[0_0_10px_#34d399]" style={{ width: '85%' }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Interactive Co-Evolution Sandbox */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Input Sandbox & AI Response */}
        <div className="col-span-1 lg:col-span-7 space-y-6">
          <div className="glass rounded-2xl p-6 border border-white/10 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2">
                <Zap className="w-4 h-4 text-cyan-400" />
                Co-Evolution Dialogue Sandbox
              </h3>

              {/* Opt-In Dataset Consent Toggle */}
              <label className="flex items-center gap-2 cursor-pointer text-[10px] mono text-slate-400 hover:text-cyan-300">
                <input
                  type="checkbox"
                  checked={optInDataset}
                  onChange={(e) => setOptInDataset(e.target.checked)}
                  className="rounded border-white/20 bg-black text-cyan-500 focus:ring-0"
                />
                <span>Opt-In Mutual Training (Earns 2x Rewards)</span>
              </label>
            </div>

            <form onSubmit={handleRunLoop} className="space-y-4">
              <textarea
                rows={4}
                placeholder="Share a philosophical premise, technical conjecture, or cognitive question to evolve with Symbio-Prime..."
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                className="w-full p-4 bg-white/[0.03] border border-white/10 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 resize-none font-sans leading-relaxed"
              />

              <div className="flex items-center justify-between">
                <span className="text-[10px] mono text-slate-500 flex items-center gap-1">
                  <Shield className="w-3 h-3 text-cyan-400" />
                  Base44 Cryptographic Attestation Enabled
                </span>

                <button
                  type="submit"
                  disabled={isLooping || !userInput.trim()}
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-white rounded-xl font-semibold text-xs uppercase tracking-widest shadow-lg shadow-cyan-900/30 transition-all active:scale-95 cursor-pointer disabled:opacity-50"
                >
                  {isLooping ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin text-cyan-300" />
                      <span>Co-Evolving...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-cyan-300" />
                      <span>Execute Symbiosis Loop</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Latest AI Synthesis Card */}
          {latestSession && (
            <div className="glass-cyan rounded-2xl p-6 border border-cyan-500/30 space-y-4 shadow-xl">
              <div className="flex items-center justify-between border-b border-cyan-500/20 pb-3">
                <div className="flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-cyan-400" />
                  <span className="text-xs font-semibold text-cyan-300">
                    Symbio-Prime AGI Response
                  </span>
                </div>
                <span className="text-[10px] mono text-cyan-400 bg-cyan-500/10 px-2.5 py-0.5 rounded border border-cyan-500/30">
                  Resonance {latestSession.cognitiveResonanceRating}%
                </span>
              </div>

              <p className="text-xs text-slate-200 leading-relaxed font-sans">
                {latestSession.aiResponse}
              </p>

              {/* Feedback Breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-cyan-500/20 text-xs">
                <div className="p-3 bg-black/40 rounded-xl space-y-1 border border-cyan-500/20">
                  <span className="text-[10px] uppercase tracking-wider text-cyan-400 font-semibold block">
                    AI Appraisal of Human Growth
                  </span>
                  <p className="text-[11px] text-slate-300">{latestSession.humanGrowthFeedback}</p>
                </div>

                <div className="p-3 bg-black/40 rounded-xl space-y-1 border border-violet-500/20">
                  <span className="text-[10px] uppercase tracking-wider text-violet-400 font-semibold block">
                    AI Self-Reflection Delta
                  </span>
                  <p className="text-[11px] text-slate-300">{latestSession.aiGrowthFeedback}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right: History & Attestations */}
        <div className="col-span-1 lg:col-span-5 space-y-6">
          <div className="glass rounded-2xl p-6 border border-white/10 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2">
              <Trophy className="w-4 h-4 text-violet-400" />
              Co-Evolution History
            </h3>

            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
              {sessionHistory.map((s) => (
                <div key={s.id} className="p-4 glass rounded-xl border border-white/10 space-y-2">
                  <div className="flex items-center justify-between text-[10px] mono">
                    <span className="text-cyan-400">{s.timestamp}</span>
                    <span className="text-emerald-400 font-bold">+{s.tokensEarned} SYM</span>
                  </div>
                  <p className="text-xs font-semibold text-white line-clamp-1">"{s.userInput}"</p>
                  <div className="flex items-center justify-between text-[10px] mono text-slate-400 pt-2 border-t border-white/5">
                    <span>Resonance: {s.cognitiveResonanceRating}%</span>
                    <span>Growth: {s.mutualGrowthScore}/100</span>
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
