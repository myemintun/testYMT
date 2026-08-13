import React from 'react';
import { ShieldCheck, Star, ArrowUpRight, Award } from 'lucide-react';

export const BrokersView: React.FC<{ onOpenGetStarted: () => void }> = ({ onOpenGetStarted }) => {
  const brokers = [
    {
      name: 'Interactive Brokers',
      rating: '4.9',
      reviews: '28,400',
      badge: 'Best for Global Execution',
      features: ['150+ Markets Worldwide', 'Direct Exchange Access', 'Institutional Rates'],
    },
    {
      name: 'TradeStation',
      rating: '4.8',
      reviews: '19,200',
      badge: 'Best for Algorithmic Trading',
      features: ['Pine Script API Hook', 'Low Latency Execution', 'Custom Order Routing'],
    },
    {
      name: 'OANDA Forex',
      rating: '4.7',
      reviews: '14,800',
      badge: 'Best for FX & Precious Metals',
      features: ['Tight FX Spreads', 'Real-time Tick Data', 'Global Regulatory Compliance'],
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 space-y-10">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="bg-[#089981]/15 text-[#089981] px-3 py-1 rounded-full text-xs font-label-bold uppercase border border-[#089981]/30">
          Verified Integration Partners
        </span>
        <h1 className="font-headline-lg text-3xl md:text-5xl font-bold text-white tracking-tight">
          Trade directly from TradingView charts.
        </h1>
        <p className="font-body-lg text-[#c3c5d8] text-base">
          Connect your existing brokerage account to execute trades in real-time with sub-millisecond execution speeds.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {brokers.map((broker) => (
          <div
            key={broker.name}
            className="bg-[#181c22] border border-[#363A45] p-6 rounded-xl space-y-4 hover:border-[#2962ff] transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              <span className="bg-[#2962ff]/15 text-[#2962ff] px-2.5 py-0.5 rounded text-[10px] font-label-bold uppercase">
                {broker.badge}
              </span>
              <h3 className="font-headline-md text-xl text-white font-bold">{broker.name}</h3>

              <div className="flex items-center gap-2 text-xs font-numerical-data">
                <div className="flex items-center text-[#ffb59a]">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span className="ml-1 font-bold text-white">{broker.rating}</span>
                </div>
                <span className="text-[#787B86]">({broker.reviews} reviews)</span>
              </div>

              <ul className="space-y-1.5 pt-2 text-xs text-[#c3c5d8]">
                {broker.features.map((feat, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#089981]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={onOpenGetStarted}
              className="mt-4 w-full bg-[#31353b] hover:bg-[#2962ff] text-white py-2.5 rounded-lg font-label-bold text-xs transition flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>Connect Account</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
