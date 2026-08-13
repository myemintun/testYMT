import React, { useState, useEffect } from 'react';
import { MarketItem } from '../types';
import { X, TrendingUp, TrendingDown, Play, Pause, BarChart2, Zap } from 'lucide-react';

interface InteractiveChartModalProps {
  market: MarketItem | null;
  onClose: () => void;
}

export const InteractiveChartModal: React.FC<InteractiveChartModalProps> = ({
  market,
  onClose,
}) => {
  if (!market) return null;

  const [timeframe, setTimeframe] = useState<'1D' | '1W' | '1M' | '1Y' | 'ALL'>('1D');
  const [chartType, setChartType] = useState<'line' | 'candles'>('candles');
  const [isLive, setIsLive] = useState(true);
  const [currentPrice, setCurrentPrice] = useState(market.price);
  const [priceHistory, setPriceHistory] = useState<number[]>(market.sparkline);
  const [lastChange, setLastChange] = useState<number>(market.changePercent);

  // Live price tick simulation
  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      setPriceHistory((prev) => {
        const lastVal = prev[prev.length - 1];
        const delta = (Math.random() - 0.48) * (lastVal * 0.003); // slight noise
        const newVal = Math.max(0.01, lastVal + delta);

        // format price string
        if (newVal > 1000) {
          setCurrentPrice(newVal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
        } else if (newVal > 1) {
          setCurrentPrice(newVal.toFixed(2));
        } else {
          setCurrentPrice(newVal.toFixed(4));
        }

        const newSparkline = [...prev.slice(1), newVal];
        return newSparkline;
      });
    }, 1200);

    return () => clearInterval(interval);
  }, [isLive]);

  const isUp = lastChange >= 0;

  // Calculate chart path points
  const minVal = Math.min(...priceHistory) * 0.998;
  const maxVal = Math.max(...priceHistory) * 1.002;
  const range = maxVal - minVal || 1;

  const width = 650;
  const height = 240;

  const points = priceHistory.map((val, idx) => {
    const x = (idx / (priceHistory.length - 1)) * width;
    const y = height - ((val - minVal) / range) * height;
    return `${x},${y}`;
  });

  const pathD = `M ${points.join(' L ')}`;
  const areaD = `${pathD} L ${width},${height} L 0,${height} Z`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-[#1E222D] border border-[#363A45] w-full max-w-4xl rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-[#363A45] bg-[#181c22]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#2962ff]/10 border border-[#2962ff]/30 flex items-center justify-center font-numerical-data font-bold text-[#2962ff]">
              {market.symbol.slice(0, 3)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-headline-md text-lg text-white font-bold">
                  {market.symbol}
                </h3>
                <span className="text-xs font-body-sm text-[#c3c5d8]">
                  {market.name}
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs font-numerical-data">
                <span className="text-xl font-bold text-white">${currentPrice}</span>
                <span
                  className={`font-semibold px-1.5 py-0.5 rounded text-[11px] ${
                    isUp
                      ? 'bg-[#089981]/15 text-[#089981]'
                      : 'bg-[#F23645]/15 text-[#F23645]'
                  }`}
                >
                  {isUp ? '+' : ''}
                  {lastChange.toFixed(2)}%
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Live Toggle */}
            <button
              onClick={() => setIsLive(!isLive)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-label-bold transition cursor-pointer ${
                isLive
                  ? 'bg-[#089981]/15 text-[#089981] border border-[#089981]/40'
                  : 'bg-[#31353b] text-[#c3c5d8] border border-[#363A45]'
              }`}
            >
              {isLive ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isLive ? 'LIVE' : 'PAUSED'}</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 text-[#c3c5d8] hover:text-white rounded-lg hover:bg-[#31353b] transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Toolbar Controls */}
        <div className="flex items-center justify-between px-4 py-2 border-b border-[#363A45] bg-[#101419] text-xs font-label-bold">
          <div className="flex gap-1">
            {(['1D', '1W', '1M', '1Y', 'ALL'] as const).map((tf) => (
              <button
                key={tf}
                onClick={() => setTimeframe(tf)}
                className={`px-2.5 py-1 rounded transition cursor-pointer ${
                  timeframe === tf
                    ? 'bg-[#2962ff] text-white'
                    : 'text-[#c3c5d8] hover:text-white hover:bg-[#1E222D]'
                }`}
              >
                {tf}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setChartType('candles')}
              className={`px-2.5 py-1 rounded transition flex items-center gap-1 cursor-pointer ${
                chartType === 'candles'
                  ? 'bg-[#363A45] text-white'
                  : 'text-[#c3c5d8] hover:text-white'
              }`}
            >
              <BarChart2 className="w-3.5 h-3.5" />
              <span>Candles</span>
            </button>
            <button
              onClick={() => setChartType('line')}
              className={`px-2.5 py-1 rounded transition flex items-center gap-1 cursor-pointer ${
                chartType === 'line'
                  ? 'bg-[#363A45] text-white'
                  : 'text-[#c3c5d8] hover:text-white'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Line</span>
            </button>
          </div>
        </div>

        {/* Chart Stage */}
        <div className="p-6 bg-[#101419] flex-1 flex flex-col items-center justify-center relative min-h-[280px]">
          <svg className="w-full h-full max-h-[260px] overflow-visible">
            <defs>
              <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor={isUp ? '#089981' : '#F23645'}
                  stopOpacity="0.35"
                />
                <stop
                  offset="100%"
                  stopColor={isUp ? '#089981' : '#F23645'}
                  stopOpacity="0.0"
                />
              </linearGradient>
            </defs>

            {/* Grid lines */}
            <line x1="0" y1="60" x2="100%" y2="60" stroke="#363A45" strokeDasharray="3 3" opacity="0.5" />
            <line x1="0" y1="120" x2="100%" y2="120" stroke="#363A45" strokeDasharray="3 3" opacity="0.5" />
            <line x1="0" y1="180" x2="100%" y2="180" stroke="#363A45" strokeDasharray="3 3" opacity="0.5" />

            {/* Area Fill */}
            <path d={areaD} fill="url(#chartGradient)" />

            {/* Line Path */}
            <path
              d={pathD}
              fill="none"
              stroke={isUp ? '#089981' : '#F23645'}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Current Price Dot */}
            {points.length > 0 && (
              <circle
                cx={points[points.length - 1].split(',')[0]}
                cy={points[points.length - 1].split(',')[1]}
                r="4"
                fill={isUp ? '#089981' : '#F23645'}
                className="animate-ping"
              />
            )}
          </svg>
        </div>

        {/* Key Statistics Grid */}
        <div className="p-4 bg-[#181c22] border-t border-[#363A45] grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-numerical-data">
          <div>
            <span className="text-[#787B86] block text-[10px] uppercase">24H High</span>
            <span className="text-white font-bold">{market.high}</span>
          </div>
          <div>
            <span className="text-[#787B86] block text-[10px] uppercase">24H Low</span>
            <span className="text-white font-bold">{market.low}</span>
          </div>
          <div>
            <span className="text-[#787B86] block text-[10px] uppercase">24H Volume</span>
            <span className="text-white font-bold">{market.volume}</span>
          </div>
          <div>
            <span className="text-[#787B86] block text-[10px] uppercase">Category</span>
            <span className="text-[#2962ff] font-bold uppercase">{market.category}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
