import React, { useState } from 'react';
import { MarketItem } from '../types';
import { Search, X, TrendingUp, TrendingDown } from 'lucide-react';

interface SymbolSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  markets: MarketItem[];
  onSelectMarket: (market: MarketItem) => void;
}

export const SymbolSearchModal: React.FC<SymbolSearchModalProps> = ({
  isOpen,
  onClose,
  markets,
  onSelectMarket,
}) => {
  if (!isOpen) return null;

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredMarkets = markets.filter((m) => {
    const matchesQuery =
      m.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === 'all' || m.category === selectedCategory;
    return matchesQuery && matchesCategory;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-150">
      <div className="bg-[#1E222D] border border-[#363A45] w-full max-w-2xl rounded-xl shadow-2xl overflow-hidden flex flex-col">
        {/* Search Input Bar */}
        <div className="relative flex items-center px-4 py-3 border-b border-[#363A45] bg-[#181c22]">
          <Search className="w-5 h-5 text-[#8d90a2] mr-3 shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search symbol, ticker, company, crypto..."
            autoFocus
            className="w-full bg-transparent text-white placeholder-[#787B86] text-base font-body-md outline-none"
          />
          <button
            onClick={onClose}
            className="p-1 text-[#c3c5d8] hover:text-white rounded-lg hover:bg-[#31353b] transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Category Filters */}
        <div className="flex items-center gap-2 px-4 py-2 bg-[#101419] border-b border-[#363A45] text-xs font-label-bold overflow-x-auto">
          {[
            { id: 'all', label: 'All' },
            { id: 'index', label: 'Indices' },
            { id: 'crypto', label: 'Crypto' },
            { id: 'commodity', label: 'Commodities' },
            { id: 'bonds', label: 'Bonds' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1 rounded-full transition cursor-pointer whitespace-nowrap ${
                selectedCategory === cat.id
                  ? 'bg-[#2962ff] text-white'
                  : 'bg-[#31353b] text-[#c3c5d8] hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Results List */}
        <div className="max-h-[360px] overflow-y-auto divide-y divide-[#363A45]">
          {filteredMarkets.length === 0 ? (
            <div className="p-8 text-center text-[#787B86] text-sm font-body-sm">
              No markets found for "{searchQuery}".
            </div>
          ) : (
            filteredMarkets.map((m) => {
              const isUp = m.changePercent >= 0;
              return (
                <div
                  key={m.symbol}
                  onClick={() => {
                    onSelectMarket(m);
                    onClose();
                  }}
                  className="flex items-center justify-between px-4 py-3 hover:bg-[#181c22] transition cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-md bg-[#2962ff]/10 text-[#2962ff] flex items-center justify-center font-numerical-data font-bold text-xs">
                      {m.symbol.slice(0, 3)}
                    </span>
                    <div>
                      <span className="font-label-bold text-sm text-white group-hover:text-[#2962ff] transition-colors block">
                        {m.symbol}
                      </span>
                      <span className="text-xs text-[#787B86] font-body-sm">
                        {m.name}
                      </span>
                    </div>
                  </div>

                  <div className="text-right font-numerical-data text-xs">
                    <span className="text-white font-bold block">${m.price}</span>
                    <span
                      className={
                        isUp ? 'text-[#089981] font-semibold' : 'text-[#F23645] font-semibold'
                      }
                    >
                      {isUp ? '+' : ''}
                      {m.changePercent.toFixed(2)}%
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
