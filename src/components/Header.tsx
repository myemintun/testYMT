import React from 'react';
import { NavTab, MarketItem } from '../types';
import { Search, TrendingUp, TrendingDown, User } from 'lucide-react';

interface HeaderProps {
  activeTab: NavTab | 'home';
  setActiveTab: (tab: NavTab | 'home') => void;
  onOpenSearch: () => void;
  onOpenGetStarted: () => void;
  markets: MarketItem[];
  onSelectMarket: (market: MarketItem) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onOpenSearch,
  onOpenGetStarted,
  markets,
  onSelectMarket,
}) => {
  const topTickerItems = markets.slice(0, 6);

  return (
    <header className="fixed top-0 w-full z-50 bg-[#101419]/90 backdrop-blur-md border-b border-[#363A45]">
      {/* Top Ticker Bar */}
      <div className="h-12 w-full px-4 md:px-6 flex items-center justify-between overflow-x-auto whitespace-nowrap bg-[#0a0e14] border-b border-[#363A45]">
        <div className="flex gap-6 items-center h-full text-xs font-numerical-data">
          {topTickerItems.map((m) => {
            const isUp = m.changePercent > 0;
            const isDown = m.changePercent < 0;
            return (
              <button
                key={m.symbol}
                onClick={() => onSelectMarket(m)}
                className="flex items-center gap-1 hover:opacity-80 transition cursor-pointer"
              >
                <span className="font-semibold text-white">{m.symbol}</span>
                <span
                  className={
                    isUp
                      ? 'text-[#089981]'
                      : isDown
                      ? 'text-[#F23645]'
                      : 'text-[#c3c5d8]'
                  }
                >
                  {isUp && '+'}
                  {m.changePercent !== 0 ? `${m.changePercent.toFixed(2)}%` : m.price}
                </span>
              </button>
            );
          })}
        </div>
        <div className="hidden md:flex items-center gap-3 text-[11px] font-numerical-data text-[#787B86]">
          <span className="inline-block w-2 h-2 rounded-full bg-[#089981] animate-pulse"></span>
          <span>MARKETS OPEN</span>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="h-14 w-full px-4 md:px-6 flex items-center justify-between">
        <div className="flex items-center gap-8">
          {/* Logo */}
          <button
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-2 text-left group"
          >
            <span className="material-symbols-outlined text-[#2962ff] text-2xl group-hover:scale-105 transition-transform">
              query_stats
            </span>
            <span className="font-headline-md text-xl font-bold tracking-tighter text-white">
              TradingView
            </span>
          </button>

          {/* Nav Items */}
          <nav className="hidden lg:flex items-center gap-6">
            {(
              [
                { id: 'products', label: 'Products' },
                { id: 'community', label: 'Community' },
                { id: 'markets', label: 'Markets' },
                { id: 'brokers', label: 'Brokers' },
                { id: 'terminal', label: 'Pro Terminal' },
              ] as const
            ).map((nav) => {
              const isActive = activeTab === nav.id;
              return (
                <button
                  key={nav.id}
                  onClick={() => setActiveTab(nav.id)}
                  className={`font-label-bold text-xs uppercase tracking-wider transition-colors py-1 flex items-center gap-1.5 ${
                    isActive
                      ? 'text-[#2962ff] border-b-2 border-[#2962ff]'
                      : 'text-[#c3c5d8] hover:text-white'
                  }`}
                >
                  {nav.id === 'terminal' && (
                    <span className="w-2 h-2 rounded-full bg-[#089981] animate-ping"></span>
                  )}
                  {nav.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          {/* Search Trigger */}
          <button
            onClick={onOpenSearch}
            className="relative flex items-center bg-[#31353b] px-3 py-1.5 rounded-lg border border-[#363A45] text-[#c3c5d8] hover:border-[#2962ff] hover:text-white transition cursor-pointer"
          >
            <Search className="w-4 h-4 mr-2 text-[#8d90a2]" />
            <span className="text-xs font-body-sm hidden sm:inline">Search markets, ideas...</span>
            <span className="text-xs font-body-sm sm:hidden">Search</span>
            <kbd className="hidden md:inline-block ml-3 px-1.5 py-0.5 text-[10px] bg-[#1c2026] border border-[#363A45] rounded text-[#8d90a2] font-numerical-data">
              ⌘K
            </kbd>
          </button>

          {/* Get Started Button */}
          <button
            onClick={onOpenGetStarted}
            className="bg-[#2962ff] text-white px-4 py-1.5 rounded-lg font-label-bold text-xs hover:brightness-110 active:scale-95 transition-all cursor-pointer shadow-md"
          >
            Get started
          </button>

          {/* Profile Avatar */}
          <button
            onClick={onOpenGetStarted}
            className="relative group rounded-full p-0.5 border border-[#363A45] hover:border-[#2962ff] transition cursor-pointer"
            title="User Profile"
          >
            <img
              src="https://lh3.googleusercontent.com/aida/AP1WRLuueV0cQfqmIKqN2QeMq-N0B_F19CWSxCYe4wj-ZOu-jQAtEf_nm6HbQFMem9jUtqO7tEEKAtofE3cSIqhLtzAcgD9Mjkt1nJPztlqD6jwVl0Kp3zsz8d5EdRuJhxIZRHtxBHd2DebzaXheoNdY_KE2AlEUgUOBzzpuG12gNGoTdbSx4ZrmwHg7xmvRG75vV_4NUFYRM08e0_peWgfYdYsGuAMmq66498auikujo-zn-dvkvnYRYX1GPiE"
              alt="Profile"
              className="w-8 h-8 rounded-full object-cover"
            />
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#089981] border-2 border-[#101419] rounded-full"></span>
          </button>
        </div>
      </div>
    </header>
  );
};
