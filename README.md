# SymbioMemory: Co-Evolutionary Memory Organisms & Zero-Knowledge Trading Protocol

**SymbioMemory** is an autonomous AI Memory Organism protocol built on **Google Gemini 2.5 Flash** and the **Base44 ERC-8004 Zero-Knowledge Attestation Standard**.

It allows quantitative traders, liquidity providers, and researchers to transform raw trade logs and strategy insights into **verifiable, living MarketMemory organisms**. Traders co-evolve alongside AI models, earn **SYM token staking yield**, and verify performance without exposing proprietary strategy secrets or private keys.

---

## 🌟 Key Features

1. **MarketMemory Trading Assistant & Hypergraph**:
   - Ingests trade executions, price action, order flow delta, and macro sentiment.
   - Uses Gemini 2.5 Flash to convert notes and market commentary into Knowledge Triplets (`Subject → Predicate → Object`).

2. **Zero-Knowledge Proof Engine (Base44 ERC-8004)**:
   - Hashes entry/exit prices, stop loss levels, and timestamps into 256-bit zkSNARK proofs.
   - Verifies trade performance and Sharpe ratio onchain without revealing exchange accounts or alpha code.

3. **Human-AI Trading CQ (Cognitive Quotient) Symbiosis**:
   - Tracks 3 core trader pillars: **Risk Discipline**, **Pattern Recognition**, and **Emotional Control**.
   - Generates real-time co-evolutionary feedback that adjusts prompt parameters for Gemini and risk bounds for the trader.

4. **Bulk Portfolio CSV Importer & Seed Community Sharing**:
   - Importers allow instant ingestion of historical trade logs from CSV spreadsheets.
   - Public seed links enable one-click sharing across decentralized trading swarms.

5. **Interactive Public Landing Page & Beta Waitlist**:
   - Dedicated public page with hero overview, community seed showcase, and instant email waitlist registration.

---

## 🎬 60-90 Second Demo Video Script

**Title:** *SymbioMemory: The Co-Evolutionary AI Memory Organism Engine*

* **[0:00 - 0:15] Introduction (Visual: Public Landing Page)**
  * **Voiceover:** *"Welcome to SymbioMemory — the world's first co-evolutionary AI memory protocol where human cognitive resonance meets zero-knowledge market intelligence."*
  * **Visual:** Smooth scroll down the Landing Page showcasing the hero banner and Base44 ERC-8004 verification badge.

* **[0:15 - 0:35] Planting & Ingesting Trade Logs (Visual: Market Brain / Trading Assistant)**
  * **Voiceover:** *"Traders plant MarketMemory seeds and log trade executions or import bulk CSV logs. Gemini 2.5 Flash automatically extracts knowledge triplets and builds a vectorized hypergraph."*
  * **Visual:** Click "Market Brain", select "BTC/USD Alpha", click "Import Portfolio CSV", and hit "Import & Generate ZK Proofs".

* **[0:35 - 0:50] Zero-Knowledge Attestation (Visual: ZK Studio Modal)**
  * **Voiceover:** *"Through Base44 ERC-8004 zkSNARKs, trade profitability is mathematically attested onchain without ever revealing your private keys or strategy source code."*
  * **Visual:** Open "How ZK Works" modal, showing the 3-step proof circuit and verification hash `0xzk_proof_99f2a`.

* **[0:50 - 0:70] Co-Evolutionary CQ Feedback (Visual: Symbiosis Card)**
  * **Voiceover:** *"As you trade, SymbioMemory evaluates your Risk Discipline and Emotional Control, providing actionable AI feedback loops that improve both your trading CQ and model accuracy."*
  * **Visual:** Highlight the Trading CQ scorecard moving from 142 to 168 with positive yield indicators.

* **[0:70 - 0:90] Staking & Call-to-Action (Visual: Staking View & Waitlist)**
  * **Voiceover:** *"Stake SYM tokens on top-performing memory organisms, earn decentralized protocol yield, and request your Private Beta access today at symbiomemory.ai."*
  * **Visual:** Switch to Staking & Signals, then return to Landing Page and submit email for Beta access.

---

## 🚀 Deployment Guide (Base44 / Vercel + Cloud Run)

### Environment Variables Setup
Copy `.env.example` to `.env`:
```bash
GEMINI_API_KEY="your-google-gemini-api-key"
APP_URL="https://your-app-domain.com"
BASE44_RPC_URL="https://proxima-7.base44.network/rpc"
PORT=3000
```

### Local Development
```bash
# 1. Install dependencies
npm install

# 2. Run linter check
npm run lint

# 3. Start development server
npm run dev
```

### Production Build & Launch
```bash
# Compile TypeScript server and Vite bundle
npm run build

# Start production server on port 3000
npm run start
```

### Deploying to Cloud / Base44
1. **Google Cloud Run / AI Studio**:
   - Push codebase or use AI Studio Share / Deploy workflow.
   - Service auto-binds to `0.0.0.0:3000`.

2. **Vercel / Base44 Hosting**:
   - Set Build Command: `npm run build`
   - Output Directory: `dist`
   - Environment Variables: Add `GEMINI_API_KEY` and `BASE44_RPC_URL`.

---

## ⚖️ Ethical & Financial Disclaimer

MarketMemory organisms process quantitative strategy research, order flows, and historical backtests. This platform is designed strictly for research, backtesting, and cognitive co-evolution. Nothing on this platform constitutes financial or investment advice.
