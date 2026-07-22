import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="h-10 bg-[#020408]/90 border-t border-white/10 px-6 lg:px-8 flex items-center justify-between text-[9px] mono tracking-widest text-slate-500 uppercase select-none shrink-0">
      <div className="flex items-center gap-6">
        <span>Block: 18,492,021</span>
        <span className="hidden sm:inline">Latency: 14ms</span>
        <span className="hidden md:inline text-cyan-400">Identity: Base44 Verified</span>
      </div>

      <div className="flex gap-4 items-center">
        <div className="flex gap-1">
          <div className="w-1 h-3 bg-cyan-400 shadow-[0_0_6px_#22d3ee]"></div>
          <div className="w-1 h-3 bg-cyan-400 shadow-[0_0_6px_#22d3ee]"></div>
          <div className="w-1 h-3 bg-cyan-500/40"></div>
          <div className="w-1 h-3 bg-cyan-500/20"></div>
        </div>
        <span className="text-cyan-400/80 font-semibold">
          Secure On-Chain Storage Via Base44 Protocol
        </span>
      </div>
    </footer>
  );
};
