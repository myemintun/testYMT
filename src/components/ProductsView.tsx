import React from 'react';
import { BarChart2, Code2, Monitor, Shield, Cpu, Zap } from 'lucide-react';

export const ProductsView: React.FC<{ onOpenGetStarted: () => void }> = ({ onOpenGetStarted }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="bg-[#2962ff]/15 text-[#2962ff] px-3 py-1 rounded-full text-xs font-label-bold uppercase">
          World-Class Financial Technology
        </span>
        <h1 className="font-headline-lg text-3xl md:text-5xl font-bold text-white tracking-tight">
          Tools built for serious traders.
        </h1>
        <p className="font-body-lg text-[#c3c5d8] text-base md:text-lg">
          From advanced charting libraries to proprietary Pine Script v5 execution, power your trading workflow with zero compromises.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#181c22] border border-[#363A45] p-6 rounded-xl space-y-4 hover:border-[#2962ff] transition group">
          <div className="w-12 h-12 rounded-xl bg-[#2962ff]/20 text-[#2962ff] flex items-center justify-center">
            <BarChart2 className="w-6 h-6" />
          </div>
          <h3 className="font-headline-md text-xl text-white font-bold group-hover:text-[#2962ff] transition">
            Advanced Charting
          </h3>
          <p className="text-xs text-[#c3c5d8] leading-relaxed">
            100+ built-in technical indicators, 50+ drawing tools, multi-chart layouts, and second-by-second historical bar replay.
          </p>
          <button onClick={onOpenGetStarted} className="text-xs font-label-bold text-[#2962ff] hover:underline cursor-pointer">
            Explore Charting →
          </button>
        </div>

        <div className="bg-[#181c22] border border-[#363A45] p-6 rounded-xl space-y-4 hover:border-[#2962ff] transition group">
          <div className="w-12 h-12 rounded-xl bg-[#2962ff]/20 text-[#2962ff] flex items-center justify-center">
            <Code2 className="w-6 h-6" />
          </div>
          <h3 className="font-headline-md text-xl text-white font-bold group-hover:text-[#2962ff] transition">
            Pine Script v5
          </h3>
          <p className="text-xs text-[#c3c5d8] leading-relaxed">
            Lightweight, high-level programming language engineered specifically for backtesting trading strategies and custom indicator creation.
          </p>
          <button onClick={onOpenGetStarted} className="text-xs font-label-bold text-[#2962ff] hover:underline cursor-pointer">
            Read Documentation →
          </button>
        </div>

        <div className="bg-[#181c22] border border-[#363A45] p-6 rounded-xl space-y-4 hover:border-[#2962ff] transition group">
          <div className="w-12 h-12 rounded-xl bg-[#2962ff]/20 text-[#2962ff] flex items-center justify-center">
            <Monitor className="w-6 h-6" />
          </div>
          <h3 className="font-headline-md text-xl text-white font-bold group-hover:text-[#2962ff] transition">
            Desktop Terminal App
          </h3>
          <p className="text-xs text-[#c3c5d8] leading-relaxed">
            Native multi-monitor support, zero browser overhead, custom workspace tabs, and ultra-fast hardware acceleration.
          </p>
          <button onClick={onOpenGetStarted} className="text-xs font-label-bold text-[#2962ff] hover:underline cursor-pointer">
            Download Desktop →
          </button>
        </div>
      </div>
    </div>
  );
};
