import React from 'react';
import { MarketItem } from '../types';
import { ArrowRight, TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface MarketSummaryProps {
  markets: MarketItem[];
  onSelectMarket: (market: MarketItem) => void;
  onSeeAll: () => void;
}

export const MarketSummary: React.FC<MarketSummaryProps> = ({
  markets,
  onSelectMarket,
  onSeeAll,
}) => {
  return (
    <section className="w-full bg-[#101419] py-8 border-b border-[#363A45] z-10 relative">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-headline-lg text-2xl font-bold text-white tracking-tight">
            Market summary
          </h2>
          <button
            onClick={onSeeAll}
            className="font-label-bold text-xs text-[#2962ff] hover:text-[#b6c4ff] transition flex items-center gap-1 cursor-pointer"
          >
            <span>See all</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {markets.slice(0, 6).map((m) => {
            const isUp = m.changePercent > 0;
            const isDown = m.changePercent < 0;

            return (
              <div
                key={m.symbol}
                onClick={() => onSelectMarket(m)}
                className="bg-[#1E222D] border border-[#363A45] p-4 rounded-lg flex flex-col justify-between hover:border-[#8d90a2] hover:bg-[#262a30] transition-all cursor-pointer group shadow-sm"
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="font-label-bold text-xs text-white group-hover:text-[#2962ff] transition-colors">
                    {m.symbol}
                  </span>
                  {isUp && (
                    <TrendingUp className="w-4 h-4 text-[#089981]" />
                  )}
                  {isDown && (
                    <TrendingDown className="w-4 h-4 text-[#F23645]" />
                  )}
                  {!isUp && !isDown && (
                    <Minus className="w-4 h-4 text-[#c3c5d8]" />
                  )}
                </div>

                <div className="font-numerical-data text-lg font-bold text-white">
                  {m.price}
                </div>

                <div
                  className={`font-numerical-data text-xs mt-1 font-semibold ${
                    isUp
                      ? 'text-[#089981]'
                      : isDown
                      ? 'text-[#F23645]'
                      : 'text-[#c3c5d8]'
                  }`}
                >
                  {isUp ? '+' : ''}
                  {m.changePercent.toFixed(2)}%
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
