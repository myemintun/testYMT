import React, { useState } from 'react';
import { MarketItem } from '../types';
import { TrendingUp, TrendingDown, Search } from 'lucide-react';

interface MarketsViewProps {
  markets: MarketItem[];
  onSelectMarket: (market: MarketItem) => void;
}

export const MarketsView: React.FC<MarketsViewProps> = ({
  markets,
  onSelectMarket,
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'crypto' | 'index' | 'commodity' | 'bonds'>('all');
  const [searchFilter, setSearchFilter] = useState('');

  const filtered = markets.filter((m) => {
    const matchesTab = activeTab === 'all' || m.category === activeTab;
    const matchesSearch =
      m.symbol.toLowerCase().includes(searchFilter.toLowerCase()) ||
      m.name.toLowerCase().includes(searchFilter.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-10 space-y-8">
      <div>
        <h1 className="font-headline-lg text-2xl md:text-4xl font-bold text-white tracking-tight">
          Global Financial Markets Overview
        </h1>
        <p className="text-xs md:text-sm text-[#c3c5d8] mt-1">
          Real-time price feeds, 24h volume, high/low ranges, and technical momentum indicators.
        </p>
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#363A45] pb-4">
        <div className="flex gap-2 overflow-x-auto text-xs font-label-bold">
          {[
            { id: 'all', label: 'All Markets' },
            { id: 'index', label: 'Indices' },
            { id: 'crypto', label: 'Crypto' },
            { id: 'commodity', label: 'Commodities' },
            { id: 'bonds', label: 'Bonds' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3 py-1.5 rounded-lg transition cursor-pointer whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-[#2962ff] text-white'
                  : 'bg-[#181c22] border border-[#363A45] text-[#c3c5d8] hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative flex items-center bg-[#181c22] px-3 py-1.5 rounded-lg border border-[#363A45] max-w-xs">
          <Search className="w-4 h-4 text-[#8d90a2] mr-2" />
          <input
            type="text"
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            placeholder="Filter markets..."
            className="w-full bg-transparent text-xs text-white placeholder-[#787B86] outline-none"
          />
        </div>
      </div>

      {/* Markets Table */}
      <div className="bg-[#181c22] border border-[#363A45] rounded-xl overflow-x-auto">
        <table className="w-full text-left text-xs font-numerical-data">
          <thead className="bg-[#101419] border-b border-[#363A45] text-[#787B86] uppercase">
            <tr>
              <th className="px-4 py-3 font-semibold">Symbol / Name</th>
              <th className="px-4 py-3 font-semibold text-right">Price</th>
              <th className="px-4 py-3 font-semibold text-right">24H Change</th>
              <th className="px-4 py-3 font-semibold text-right">24H High</th>
              <th className="px-4 py-3 font-semibold text-right">24H Low</th>
              <th className="px-4 py-3 font-semibold text-right">Volume</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#363A45]">
            {filtered.map((m) => {
              const isUp = m.changePercent >= 0;
              return (
                <tr
                  key={m.symbol}
                  onClick={() => onSelectMarket(m)}
                  className="hover:bg-[#1E222D] transition cursor-pointer"
                >
                  <td className="px-4 py-3 font-body-md">
                    <span className="font-label-bold text-white block text-sm">{m.symbol}</span>
                    <span className="text-[11px] text-[#787B86]">{m.name}</span>
                  </td>
                  <td className="px-4 py-3 text-right font-bold text-white text-sm">
                    ${m.price}
                  </td>
                  <td className="px-4 py-3 text-right font-bold">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs ${
                        isUp
                          ? 'bg-[#089981]/15 text-[#089981]'
                          : 'bg-[#F23645]/15 text-[#F23645]'
                      }`}
                    >
                      {isUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                      {isUp ? '+' : ''}
                      {m.changePercent.toFixed(2)}%
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right text-[#c3c5d8]">{m.high}</td>
                  <td className="px-4 py-3 text-right text-[#c3c5d8]">{m.low}</td>
                  <td className="px-4 py-3 text-right text-[#c3c5d8]">{m.volume}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
