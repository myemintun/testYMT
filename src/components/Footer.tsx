import React from 'react';
import { NavTab } from '../types';

interface FooterProps {
  setActiveTab: (tab: NavTab | 'home') => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  return (
    <footer className="w-full bg-[#181c22] border-t border-[#363A45] py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div className="flex flex-col gap-3">
          <span className="font-label-bold text-xs uppercase text-white tracking-wider">
            Product
          </span>
          <button
            onClick={() => setActiveTab('products')}
            className="text-xs text-[#c3c5d8] hover:text-[#2962ff] transition text-left cursor-pointer"
          >
            Charting Library
          </button>
          <button
            onClick={() => setActiveTab('products')}
            className="text-xs text-[#c3c5d8] hover:text-[#2962ff] transition text-left cursor-pointer"
          >
            Pine Script
          </button>
          <button
            onClick={() => setActiveTab('products')}
            className="text-xs text-[#c3c5d8] hover:text-[#2962ff] transition text-left cursor-pointer"
          >
            Desktop App
          </button>
        </div>

        <div className="flex flex-col gap-3">
          <span className="font-label-bold text-xs uppercase text-white tracking-wider">
            Community
          </span>
          <button
            onClick={() => setActiveTab('community')}
            className="text-xs text-[#c3c5d8] hover:text-[#2962ff] transition text-left cursor-pointer"
          >
            Ideas
          </button>
          <button
            onClick={() => setActiveTab('community')}
            className="text-xs text-[#c3c5d8] hover:text-[#2962ff] transition text-left cursor-pointer"
          >
            Scripts
          </button>
          <button
            onClick={() => setActiveTab('community')}
            className="text-xs text-[#c3c5d8] hover:text-[#2962ff] transition text-left cursor-pointer"
          >
            House Rules
          </button>
        </div>

        <div className="flex flex-col gap-3">
          <span className="font-label-bold text-xs uppercase text-white tracking-wider">
            Markets
          </span>
          <button
            onClick={() => setActiveTab('markets')}
            className="text-xs text-[#c3c5d8] hover:text-[#2962ff] transition text-left cursor-pointer"
          >
            Crypto
          </button>
          <button
            onClick={() => setActiveTab('markets')}
            className="text-xs text-[#c3c5d8] hover:text-[#2962ff] transition text-left cursor-pointer"
          >
            Forex
          </button>
          <button
            onClick={() => setActiveTab('markets')}
            className="text-xs text-[#c3c5d8] hover:text-[#2962ff] transition text-left cursor-pointer"
          >
            Indices & Bonds
          </button>
        </div>

        <div className="flex flex-col gap-3">
          <span className="font-label-bold text-xs uppercase text-white tracking-wider">
            Company
          </span>
          <button
            onClick={() => setActiveTab('brokers')}
            className="text-xs text-[#c3c5d8] hover:text-[#2962ff] transition text-left cursor-pointer"
          >
            About
          </button>
          <button
            onClick={() => setActiveTab('brokers')}
            className="text-xs text-[#c3c5d8] hover:text-[#2962ff] transition text-left cursor-pointer"
          >
            Careers
          </button>
          <button
            onClick={() => setActiveTab('brokers')}
            className="text-xs text-[#c3c5d8] hover:text-[#2962ff] transition text-left cursor-pointer"
          >
            Partner Brokers
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 mt-10 pt-6 border-t border-[#363A45] flex flex-col md:flex-row items-center justify-between text-xs text-[#787B86] gap-4">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[#2962ff] text-lg">query_stats</span>
          <span className="font-label-bold text-white">TradingView</span>
          <span>© 2026 TradingView, Inc. Look first / Then leap.</span>
        </div>
        <div className="flex gap-4">
          <span className="hover:text-white transition cursor-pointer">Privacy Policy</span>
          <span className="hover:text-white transition cursor-pointer">Terms of Service</span>
          <span className="hover:text-white transition cursor-pointer">Disclaimer</span>
        </div>
      </div>
    </footer>
  );
};
