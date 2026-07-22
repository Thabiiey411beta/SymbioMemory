/**
 * SymbioMemory Core Types & Schemas
 */

export type PrivacyScope = 'zk-private' | 'onchain-public' | 'enterprise-sanctum';
export type ReputationGrade = 'A++' | 'A+' | 'A' | 'B+' | 'B';

export interface MemorySeed {
  id: string;
  title: string;
  description: string;
  category: 'Ethics & Philosophy' | 'Cyber-Architecture' | 'Quantum Biology' | 'Collective Governance' | 'Personal Mindspace' | 'AGI Safety' | 'Finance & Trading' | 'MarketMemory';
  authorHandle: string;
  authorAddress: string;
  level: number;
  evolutionScore: number; // e.g. 8.42 out of 10
  totalContributions: number;
  activeSwarms: number;
  reputationSignal: ReputationGrade;
  privacyScope: PrivacyScope;
  stakedAmount: number; // in SYM tokens
  createdTimestamp: string;
  updatedTimestamp: string;
  vectorNodesCount: number;
  graphEdgesCount: number;
  resonancePct: number;
  tags: string[];
  isCollective: boolean;
  base44OrganismId: string;
  isStakedByUser?: boolean;
}

export type ContributionStatus = 'ingested' | 'swarm-analyzing' | 'consolidated' | 'rejected' | 'contradiction-flagged';

export interface Contribution {
  id: string;
  seedId: string;
  contributorHandle: string;
  contributorAddress: string;
  type: 'text' | 'multimodal' | 'code' | 'contradiction-fix' | 'symbiosis-feedback';
  title: string;
  content: string;
  timestamp: string;
  status: ContributionStatus;
  confidenceScore: number; // 0-100
  base44TxHash: string;
  zeroKnowledgeProof: string;
  rewardCredits: number;
  tags?: string[];
  impactRating?: number;
}

export interface SymbiosisPair {
  id: string;
  userId: string;
  userAlias: string;
  aiAgentId: string;
  aiAgentName: string;
  humanToAiScore: number; // 0-100
  aiToHumanScore: number; // 0-100
  mutualGrowthRate: number; // e.g. +14.2%
  totalLoopsCount: number;
  lastCoEvolutionTimestamp: string;
  activeStreakDays: number;
  optInTrainingData: boolean;
  rewardsEarned: number; // SYM credits
}

export interface KnowledgeNode {
  id: string;
  seedId: string;
  label: string;
  type: 'concept' | 'entity' | 'axiom' | 'contradiction' | 'evidence';
  confidence: number;
  vectorCoords: [number, number]; // 2D projection for visualization
  connectedNodeIds: string[];
  summary: string;
  timestamp: string;
  author: string;
  base44SignalScore: number;
}

export interface SwarmActivity {
  id: string;
  swarmName: string;
  type: 'Contradiction Resolver' | 'Graph Weaver' | 'Vector Embedder' | 'Fact Verifier' | 'Reputation Oracle';
  status: 'active' | 'resolving' | 'weaving' | 'embedding' | 'idle';
  taskDescription: string;
  nodesAffected: number;
  latencyMs: number;
  timestamp: string;
}

export interface Base44Signal {
  id: string;
  entityType: 'User' | 'Seed' | 'Contribution';
  entityId: string;
  trustScore: ReputationGrade;
  signalWeight: number; // 0 - 1000
  attestationHash: string;
  onchainProofUrl: string;
  stakeAmount: number;
  verifiedByAgents: string[];
}

export interface PricingTier {
  id: 'free' | 'pro' | 'team' | 'enterprise' | 'staker';
  name: string;
  price: string;
  period: string;
  tagline: string;
  features: string[];
  apiCredits: string;
  maxSeeds: string;
  badge: string;
  highlighted?: boolean;
}

export interface SymbiosisLoopSession {
  id: string;
  userInput: string;
  aiResponse: string;
  cognitiveResonanceRating: number;
  humanGrowthFeedback: string;
  aiGrowthFeedback: string;
  mutualGrowthScore: number;
  tokensEarned: number;
  timestamp: string;
  optInDataset: boolean;
}

export interface BrainQueryResult {
  query: string;
  answer: string;
  provenanceNodes: KnowledgeNode[];
  semanticDistance: number;
  confidenceScore: number;
  contradictionWarnings: string[];
  swarmsConsulted: string[];
}

export interface TradingCQMetrics {
  riskDisciplineScore: number; // 0 - 100
  patternRecognitionScore: number; // 0 - 100
  emotionalControlScore: number; // 0 - 100
  overallTradingCQ: number; // 0 - 200
}

export interface EquityPoint {
  date: string;
  backtestPnlPct: number;
  livePnlPct: number;
  benchmarkPnlPct: number;
}

export interface MarketMemorySeed extends MemorySeed {
  assetPair: string; // e.g. 'BTC/USD', 'ETH/USDT', 'NVDA/USD'
  timeframe: string; // e.g. '1H', '4H', '1D'
  winRatePct: number;
  sharpeRatio: number;
  maxDrawdownPct: number;
  riskDisciplineScore: number;
  patternRecognitionScore: number;
  emotionalControlScore: number;
  overallTradingCQ: number;
  equityCurve: EquityPoint[];
  contradictionRatePct: number;
  confidenceScore: number;
  base44StakingYieldPct: number;
  strategyType: 'Quantitative Momentum' | 'Mean Reversion' | 'Macro Sentiment' | 'Order Flow Delta';
}

export interface TradeContributionPayload {
  seedId: string;
  assetPair: string;
  action: 'BUY' | 'SELL' | 'HOLD' | 'REBALANCE';
  entryPrice: number;
  exitPrice?: number;
  positionSize: number;
  stopLossPrice?: number;
  takeProfitPrice?: number;
  rationale: string;
  technicalIndicators?: string[];
  sentimentRating?: 'Bullish' | 'Bearish' | 'Neutral';
  pnlPct?: number;
}

export interface TradingSymbiosisFeedback {
  humanRiskDisciplineChange: string; // e.g. "+12%"
  aiVolatilityPredictabilityChange: string; // e.g. "+8%"
  actionableTradingAdvice: string;
  extractedTriplets: { subject: string; predicate: string; object: string }[];
  base44VerifiedProof: string;
  tradingCQMetrics: TradingCQMetrics;
}

