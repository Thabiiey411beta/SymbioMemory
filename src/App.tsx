import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { MemorySeed, Contribution, KnowledgeNode, SwarmActivity, SymbiosisPair } from './types';
import { INITIAL_SEEDS, INITIAL_CONTRIBUTIONS, INITIAL_KNOWLEDGE_NODES, INITIAL_SWARMS, INITIAL_SYMBIOSIS } from './data/mockData';
import { Header } from './components/Header';
import { EcosystemView } from './components/EcosystemView';
import { SeedCanvasView } from './components/SeedCanvasView';
import { SymbiosisView } from './components/SymbiosisView';
import { QueryBrainView } from './components/QueryBrainView';
import { ReputationStakingView } from './components/ReputationStakingView';
import { ApiPlaygroundView } from './components/ApiPlaygroundView';
import { SaasPortalView } from './components/SaasPortalView';
import { ArchitectureSpecView } from './components/ArchitectureSpecView';
import { TradingDashboardView } from './components/TradingDashboardView';
import { LandingPageView } from './components/LandingPageView';
import { ContributionModal } from './components/ContributionModal';
import { Footer } from './components/Footer';

export default function App() {
  const [activeTab, setActiveTab] = useState<'landing' | 'ecosystem' | 'canvas' | 'symbiosis' | 'query' | 'staking' | 'trading' | 'api' | 'saas' | 'architecture'>('ecosystem');
  const [seeds, setSeeds] = useState<MemorySeed[]>(INITIAL_SEEDS);
  const [selectedSeed, setSelectedSeed] = useState<MemorySeed>(INITIAL_SEEDS[0]);
  const [contributions, setContributions] = useState<Contribution[]>(INITIAL_CONTRIBUTIONS);
  const [knowledgeNodes, setKnowledgeNodes] = useState<KnowledgeNode[]>(INITIAL_KNOWLEDGE_NODES);
  const [swarms, setSwarms] = useState<SwarmActivity[]>(INITIAL_SWARMS);
  const [symbiosisData, setSymbiosisData] = useState<SymbiosisPair>(INITIAL_SYMBIOSIS);
  const [userCredits, setUserCredits] = useState<number>(2450);

  useEffect(() => {
    fetch('/api/seeds')
      .then(res => res.json())
      .then(data => {
        if (data.success && Array.isArray(data.seeds) && data.seeds.length > 0) {
          const mapped = data.seeds.map((s: any) => ({
            ...s,
            stakedAmount: s.stakedAmountSYM || s.stakedAmount || 10000,
            tags: ['base44', 'knowledge-graph', s.category?.toLowerCase() || 'ai'],
            authorHandle: s.authorAddress ? `${s.authorAddress.slice(0, 6)}...` : '0x3F8A...4F',
            createdTimestamp: s.createdAt ? new Date(s.createdAt).toLocaleDateString() : 'Active',
            updatedTimestamp: 'Just now'
          }));
          setSeeds(mapped);
          setSelectedSeed(mapped[0]);
        }
      })
      .catch(err => console.error("Error fetching seeds:", err));
  }, []);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'plant-seed' | 'contribute'>('plant-seed');

  const triggerConfetti = () => {
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#22d3ee', '#a78bfa', '#34d399']
    });
  };

  const handleSelectSeed = (seed: MemorySeed) => {
    setSelectedSeed(seed);
    setActiveTab('canvas');
  };

  const handleOpenPlantSeed = () => {
    setModalMode('plant-seed');
    setIsModalOpen(true);
  };

  const handleOpenContribute = () => {
    setModalMode('contribute');
    setIsModalOpen(true);
  };

  const handleAddSeed = (newSeed: MemorySeed) => {
    setSeeds([newSeed, ...seeds]);
    setSelectedSeed(newSeed);
    setUserCredits(prev => prev + 500);
    triggerConfetti();
    setActiveTab('canvas');
  };

  const handleAddContribution = (seedId: string, newContrib: Contribution) => {
    setContributions([newContrib, ...contributions]);

    // Update targeted seed metrics
    setSeeds(seeds.map(s => {
      if (s.id === seedId) {
        return {
          ...s,
          totalContributions: s.totalContributions + 1,
          vectorNodesCount: s.vectorNodesCount + 12,
          graphEdgesCount: s.graphEdgesCount + 28,
          evolutionScore: Math.min(10, parseFloat((s.evolutionScore + 0.12).toFixed(2)))
        };
      }
      return s;
    }));

    setUserCredits(prev => prev + newContrib.rewardCredits);
    triggerConfetti();
  };

  const handleRewardCredits = (amount: number) => {
    setUserCredits(prev => prev + amount);
  };

  const handleStakeSYM = (seedId: string, amount: number) => {
    setUserCredits(prev => Math.max(0, prev - amount));
    setSeeds(seeds.map(s => {
      if (s.id === seedId) {
        return {
          ...s,
          stakedAmount: s.stakedAmount + amount,
          isStakedByUser: true
        };
      }
      return s;
    }));
    triggerConfetti();
  };

  return (
    <div className="w-full h-screen bg-[#020408] text-slate-100 flex flex-col overflow-hidden font-sans select-none">
      {/* Top Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        userCredits={userCredits}
        onPlantSeed={handleOpenPlantSeed}
      />

      {/* Main Dynamic View Area */}
      <main className="flex-1 flex overflow-hidden relative">
        {activeTab === 'landing' && (
          <LandingPageView onLaunchApp={() => setActiveTab('trading')} />
        )}

        {activeTab === 'ecosystem' && (
          <EcosystemView
            seeds={seeds}
            onSelectSeed={handleSelectSeed}
            onPlantSeed={handleOpenPlantSeed}
          />
        )}

        {activeTab === 'canvas' && (
          <SeedCanvasView
            seed={selectedSeed}
            contributions={contributions.filter(c => c.seedId === selectedSeed.id || c.seedId === 'seed-0842')}
            knowledgeNodes={knowledgeNodes}
            swarms={swarms}
            onOpenContributionModal={handleOpenContribute}
            onStakeOnSeed={(seedId) => handleStakeSYM(seedId, 5000)}
          />
        )}

        {activeTab === 'symbiosis' && (
          <SymbiosisView
            symbiosisData={symbiosisData}
            userCredits={userCredits}
            onRewardCredits={handleRewardCredits}
          />
        )}

        {activeTab === 'query' && (
          <QueryBrainView
            seeds={seeds}
            knowledgeNodes={knowledgeNodes}
          />
        )}

        {activeTab === 'staking' && (
          <ReputationStakingView
            seeds={seeds}
            userCredits={userCredits}
            onStake={handleStakeSYM}
          />
        )}

        {activeTab === 'trading' && (
          <TradingDashboardView />
        )}

        {activeTab === 'api' && (
          <ApiPlaygroundView />
        )}

        {activeTab === 'saas' && (
          <SaasPortalView />
        )}

        {activeTab === 'architecture' && (
          <ArchitectureSpecView />
        )}
      </main>

      {/* Footer */}
      <Footer />

      {/* Contribution / Plant Modal */}
      <ContributionModal
        mode={modalMode}
        selectedSeed={selectedSeed}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddSeed={handleAddSeed}
        onAddContribution={handleAddContribution}
      />
    </div>
  );
}
