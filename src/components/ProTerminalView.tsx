import React, { useState, useEffect, useRef } from 'react';
import { MarketItem, CandleData, OrderBookItem, PositionItem } from '../types';
import {
  TrendingUp,
  TrendingDown,
  BarChart2,
  Maximize2,
  Play,
  Pause,
  Plus,
  Trash2,
  Sliders,
  DollarSign,
  Activity,
  Layers,
  Crosshair,
  Edit3,
  Minimize2,
  Check,
  AlertCircle,
  Zap,
} from 'lucide-react';

interface ProTerminalViewProps {
  markets: MarketItem[];
  initialMarket?: MarketItem;
  onSelectMarket: (market: MarketItem) => void;
}

// Helper to generate realistic candle history based on a base price
function generateCandleData(basePrice: number, count = 35): CandleData[] {
  const candles: CandleData[] = [];
  let currentClose = basePrice * 0.95;
  const now = Date.now();

  for (let i = count; i >= 0; i--) {
    const timeStr = new Date(now - i * 5 * 60 * 1000).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
    const volatility = currentClose * 0.008;
    const open = currentClose + (Math.random() - 0.48) * volatility;
    const close = open + (Math.random() - 0.47) * volatility * 1.2;
    const high = Math.max(open, close) + Math.random() * volatility * 0.8;
    const low = Math.min(open, close) - Math.random() * volatility * 0.8;
    const volume = Math.floor(Math.random() * 800) + 150;

    candles.push({
      time: timeStr,
      open,
      high,
      low,
      close,
      volume,
    });
    currentClose = close;
  }
  return candles;
}

export const ProTerminalView: React.FC<ProTerminalViewProps> = ({
  markets,
  initialMarket,
  onSelectMarket,
}) => {
  const [selectedSymbol, setSelectedSymbol] = useState<string>(
    initialMarket ? initialMarket.symbol : markets[0]?.symbol || 'BTCUSD'
  );

  const currentMarket =
    markets.find((m) => m.symbol === selectedSymbol) || markets[0];

  const rawBasePrice = parseFloat(
    currentMarket.price.replace(/,/g, '').replace('%', '')
  );

  const [timeframe, setTimeframe] = useState<'1m' | '5m' | '15m' | '1H' | '4H' | '1D'>('5m');
  const [activeTab, setActiveTab] = useState<'orderbook' | 'ticket' | 'watchlist' | 'tape'>('ticket');
  const [activeDrawingTool, setActiveDrawingTool] = useState<'crosshair' | 'line' | 'fibo' | 'text' | 'measure'>('crosshair');

  // Indicators toggles
  const [showEma20, setShowEma20] = useState(true);
  const [showEma50, setShowEma50] = useState(true);
  const [showRsi, setShowRsi] = useState(true);
  const [showVolume, setShowVolume] = useState(true);

  // Live simulation state
  const [isLive, setIsLive] = useState(true);
  const [candles, setCandles] = useState<CandleData[]>(() =>
    generateCandleData(rawBasePrice)
  );

  // Crosshair Hover
  const [hoverCandle, setHoverCandle] = useState<CandleData | null>(null);
  const [hoverPos, setHoverPos] = useState<{ x: number; y: number } | null>(null);

  // Paper Trading Account State
  const [accountBalance, setAccountBalance] = useState<number>(100000);
  const [positions, setPositions] = useState<PositionItem[]>([
    {
      id: 'pos-1',
      symbol: selectedSymbol,
      side: 'BUY',
      qty: 1.5,
      entryPrice: rawBasePrice * 0.98,
      currentPrice: rawBasePrice,
      pnl: (rawBasePrice - rawBasePrice * 0.98) * 1.5,
      pnlPercent: ((rawBasePrice - rawBasePrice * 0.98) / (rawBasePrice * 0.98)) * 100,
    },
  ]);
  const [orderSide, setOrderSide] = useState<'BUY' | 'SELL'>('BUY');
  const [orderType, setOrderType] = useState<'MARKET' | 'LIMIT'>('MARKET');
  const [orderQty, setOrderQty] = useState<string>('1.0');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Regenerate candles when symbol changes
  useEffect(() => {
    setCandles(generateCandleData(rawBasePrice));
  }, [selectedSymbol]);

  // Live candle tick simulation
  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      setCandles((prev) => {
        if (prev.length === 0) return prev;
        const last = prev[prev.length - 1];
        const noise = (Math.random() - 0.48) * (last.close * 0.002);
        const newClose = Math.max(0.01, last.close + noise);
        const newHigh = Math.max(last.high, newClose);
        const newLow = Math.min(last.low, newClose);
        const newVol = last.volume + Math.floor(Math.random() * 5);

        const updatedLast: CandleData = {
          ...last,
          close: newClose,
          high: newHigh,
          low: newLow,
          volume: newVol,
        };

        // Update positions PnL
        setPositions((prevPositions) =>
          prevPositions.map((pos) => {
            if (pos.symbol === selectedSymbol) {
              const pnl =
                pos.side === 'BUY'
                  ? (newClose - pos.entryPrice) * pos.qty
                  : (pos.entryPrice - newClose) * pos.qty;
              const pnlPercent =
                pos.side === 'BUY'
                  ? ((newClose - pos.entryPrice) / pos.entryPrice) * 100
                  : ((pos.entryPrice - newClose) / pos.entryPrice) * 100;

              return {
                ...pos,
                currentPrice: newClose,
                pnl,
                pnlPercent,
              };
            }
            return pos;
          })
        );

        return [...prev.slice(0, -1), updatedLast];
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isLive, selectedSymbol]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleExecuteOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const qty = parseFloat(orderQty);
    if (isNaN(qty) || qty <= 0) return;

    const lastCandle = candles[candles.length - 1];
    const fillPrice = lastCandle ? lastCandle.close : rawBasePrice;

    const newPosition: PositionItem = {
      id: `pos-${Date.now()}`,
      symbol: selectedSymbol,
      side: orderSide,
      qty,
      entryPrice: fillPrice,
      currentPrice: fillPrice,
      pnl: 0,
      pnlPercent: 0,
    };

    setPositions([newPosition, ...positions]);
    showToast(
      `Order Executed: ${orderSide} ${qty} ${selectedSymbol} @ $${fillPrice.toFixed(
        2
      )}`
    );
  };

  const handleClosePosition = (id: string) => {
    const pos = positions.find((p) => p.id === id);
    if (pos) {
      setAccountBalance((prev) => prev + pos.pnl);
      setPositions(positions.filter((p) => p.id !== id));
      showToast(
        `Position Closed: ${pos.symbol} P&L: $${pos.pnl.toFixed(2)} (${pos.pnlPercent.toFixed(2)}%)`
      );
    }
  };

  // Chart canvas Math & Dimensions
  const chartWidth = 720;
  const chartHeight = 320;
  const volumeHeight = 60;
  const rsiHeight = showRsi ? 70 : 0;

  const prices = candles.flatMap((c) => [c.high, c.low]);
  const minPrice = Math.min(...prices) * 0.998;
  const maxPrice = Math.max(...prices) * 1.002;
  const priceRange = maxPrice - minPrice || 1;

  const maxVol = Math.max(...candles.map((c) => c.volume)) || 1;

  // Calculate EMA
  const calcEMA = (period: number) => {
    const k = 2 / (period + 1);
    let ema = candles[0]?.close || 0;
    return candles.map((c) => {
      ema = c.close * k + ema * (1 - k);
      return ema;
    });
  };

  const ema20 = calcEMA(20);
  const ema50 = calcEMA(50);

  // SVG Coordinates
  const candleWidth = chartWidth / candles.length;
  const candleBodyWidth = Math.max(2, candleWidth * 0.65);

  const getY = (val: number) =>
    chartHeight - ((val - minPrice) / priceRange) * (chartHeight - 40) - 20;

  const latestCandle = candles[candles.length - 1] || {
    close: rawBasePrice,
    open: rawBasePrice,
    high: rawBasePrice,
    low: rawBasePrice,
    volume: 100,
  };
  const activePrice = hoverCandle ? hoverCandle.close : latestCandle.close;
  const activeOpen = hoverCandle ? hoverCandle.open : latestCandle.open;
  const activeHigh = hoverCandle ? hoverCandle.high : latestCandle.high;
  const activeLow = hoverCandle ? hoverCandle.low : latestCandle.low;
  const activeVol = hoverCandle ? hoverCandle.volume : latestCandle.volume;

  const isUpCandle = activePrice >= activeOpen;

  // Mock Order Book Bids and Asks
  const generateOrderBook = (base: number) => {
    const asks: OrderBookItem[] = [];
    const bids: OrderBookItem[] = [];
    let cumulativeAsk = 0;
    let cumulativeBid = 0;

    for (let i = 1; i <= 6; i++) {
      const askPrice = base + i * (base * 0.0005);
      const askSize = Math.floor(Math.random() * 45) + 5;
      cumulativeAsk += askSize;
      asks.unshift({ price: askPrice, size: askSize, total: cumulativeAsk });

      const bidPrice = base - i * (base * 0.0005);
      const bidSize = Math.floor(Math.random() * 45) + 5;
      cumulativeBid += bidSize;
      bids.push({ price: bidPrice, size: bidSize, total: cumulativeBid });
    }
    return { asks, bids };
  };

  const orderBook = generateOrderBook(activePrice);
  const totalPnL = positions.reduce((acc, p) => acc + p.pnl, 0);

  return (
    <div className="w-full min-h-[calc(100vh-112px)] bg-[#0a0e14] text-[#dfe2ea] font-numerical-data flex flex-col relative overflow-hidden select-none">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50 bg-[#089981] text-white px-4 py-2 rounded-lg shadow-2xl font-label-bold text-xs flex items-center gap-2 animate-in fade-in slide-in-from-top-2">
          <Check className="w-4 h-4" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Professional Toolbar Bar */}
      <div className="h-11 border-b border-[#363A45] bg-[#101419] px-3 flex items-center justify-between gap-3 text-xs overflow-x-auto">
        <div className="flex items-center gap-2 shrink-0">
          {/* Symbol Selector Dropdown */}
          <div className="relative">
            <select
              value={selectedSymbol}
              onChange={(e) => setSelectedSymbol(e.target.value)}
              className="bg-[#1c2026] border border-[#363A45] rounded px-3 py-1 text-white font-label-bold outline-none cursor-pointer hover:border-[#2962ff] transition"
            >
              {markets.map((m) => (
                <option key={m.symbol} value={m.symbol}>
                  {m.symbol} — {m.name}
                </option>
              ))}
            </select>
          </div>

          <span className="text-sm font-bold text-white ml-2 font-numerical-data">
            ${activePrice.toFixed(2)}
          </span>

          <span
            className={`text-xs font-semibold px-1.5 py-0.5 rounded ${
              currentMarket.changePercent >= 0
                ? 'bg-[#089981]/20 text-[#089981]'
                : 'bg-[#F23645]/20 text-[#F23645]'
            }`}
          >
            {currentMarket.changePercent >= 0 ? '+' : ''}
            {currentMarket.changePercent.toFixed(2)}%
          </span>
        </div>

        {/* Timeframe Switcher */}
        <div className="flex items-center gap-1 bg-[#181c22] p-0.5 rounded border border-[#363A45]">
          {(['1m', '5m', '15m', '1H', '4H', '1D'] as const).map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-2 py-0.5 rounded text-[11px] font-label-bold transition cursor-pointer ${
                timeframe === tf
                  ? 'bg-[#2962ff] text-white'
                  : 'text-[#787B86] hover:text-white'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>

        {/* Indicators Bar */}
        <div className="hidden lg:flex items-center gap-2 text-[11px]">
          <button
            onClick={() => setShowEma20(!showEma20)}
            className={`px-2 py-1 rounded border transition cursor-pointer ${
              showEma20
                ? 'bg-[#ff9800]/20 text-[#ff9800] border-[#ff9800]/40'
                : 'bg-[#181c22] border-[#363A45] text-[#787B86]'
            }`}
          >
            EMA 20
          </button>
          <button
            onClick={() => setShowEma50(!showEma50)}
            className={`px-2 py-1 rounded border transition cursor-pointer ${
              showEma50
                ? 'bg-[#9c27b0]/20 text-[#ab47bc] border-[#ab47bc]/40'
                : 'bg-[#181c22] border-[#363A45] text-[#787B86]'
            }`}
          >
            EMA 50
          </button>
          <button
            onClick={() => setShowRsi(!showRsi)}
            className={`px-2 py-1 rounded border transition cursor-pointer ${
              showRsi
                ? 'bg-[#2962ff]/20 text-[#2962ff] border-[#2962ff]/40'
                : 'bg-[#181c22] border-[#363A45] text-[#787B86]'
            }`}
          >
            RSI (14)
          </button>
          <button
            onClick={() => setShowVolume(!showVolume)}
            className={`px-2 py-1 rounded border transition cursor-pointer ${
              showVolume
                ? 'bg-[#089981]/20 text-[#089981] border-[#089981]/40'
                : 'bg-[#181c22] border-[#363A45] text-[#787B86]'
            }`}
          >
            Volume
          </button>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsLive(!isLive)}
            className={`flex items-center gap-1 px-2.5 py-1 rounded text-xs font-label-bold transition cursor-pointer ${
              isLive
                ? 'bg-[#089981]/15 text-[#089981] border border-[#089981]/40'
                : 'bg-[#31353b] text-[#c3c5d8]'
            }`}
          >
            {isLive ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            <span>{isLive ? 'LIVE TICK' : 'PAUSED'}</span>
          </button>
        </div>
      </div>

      {/* Main Workstation Layout */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Left Drawing Tools Sidebar */}
        <div className="w-full lg:w-12 bg-[#101419] border-r border-[#363A45] flex lg:flex-col items-center justify-center lg:justify-start py-2 gap-3 shrink-0">
          {[
            { id: 'crosshair', icon: Crosshair, title: 'Crosshair Pointer' },
            { id: 'line', icon: Activity, title: 'Trendline' },
            { id: 'fibo', icon: Layers, title: 'Fibonacci Retracement' },
            { id: 'text', icon: Edit3, title: 'Text Note' },
            { id: 'measure', icon: Sliders, title: 'Ruler Measure' },
          ].map((tool) => {
            const Icon = tool.icon;
            const isActive = activeDrawingTool === tool.id;
            return (
              <button
                key={tool.id}
                onClick={() => setActiveDrawingTool(tool.id as any)}
                title={tool.title}
                className={`p-2 rounded-lg transition cursor-pointer ${
                  isActive
                    ? 'bg-[#2962ff] text-white'
                    : 'text-[#787B86] hover:text-white hover:bg-[#181c22]'
                }`}
              >
                <Icon className="w-4 h-4" />
              </button>
            );
          })}
        </div>

        {/* Center Canvas Stage */}
        <div className="flex-1 bg-[#0a0e14] flex flex-col relative overflow-hidden">
          {/* Live Data HUD Display Box */}
          <div className="p-3 bg-[#101419]/90 border-b border-[#363A45] flex flex-wrap items-center gap-4 text-xs font-numerical-data z-10">
            <span className="text-white font-bold">{selectedSymbol}</span>
            <span>
              O: <strong className="text-white">{activeOpen.toFixed(2)}</strong>
            </span>
            <span>
              H: <strong className="text-[#089981]">{activeHigh.toFixed(2)}</strong>
            </span>
            <span>
              L: <strong className="text-[#F23645]">{activeLow.toFixed(2)}</strong>
            </span>
            <span>
              C:{' '}
              <strong className={isUpCandle ? 'text-[#089981]' : 'text-[#F23645]'}>
                {activePrice.toFixed(2)}
              </strong>
            </span>
            <span>
              Vol: <strong className="text-white">{activeVol}</strong>
            </span>

            {showEma20 && (
              <span className="text-[#ff9800]">
                EMA 20: {(ema20[ema20.length - 1] || 0).toFixed(2)}
              </span>
            )}
            {showEma50 && (
              <span className="text-[#ab47bc]">
                EMA 50: {(ema50[ema50.length - 1] || 0).toFixed(2)}
              </span>
            )}
          </div>

          {/* Canvas Chart Area */}
          <div
            className="flex-1 relative flex flex-col justify-center items-center p-2 cursor-crosshair"
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const mouseX = e.clientX - rect.left;
              const candleIdx = Math.floor((mouseX / rect.width) * candles.length);
              if (candleIdx >= 0 && candleIdx < candles.length) {
                setHoverCandle(candles[candleIdx]);
                setHoverPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
              }
            }}
            onMouseLeave={() => {
              setHoverCandle(null);
              setHoverPos(null);
            }}
          >
            <svg
              viewBox={`0 0 ${chartWidth} ${chartHeight}`}
              className="w-full h-full max-h-[420px] overflow-visible"
              preserveAspectRatio="none"
            >
              {/* Horizontal Gridlines */}
              {[0.2, 0.4, 0.6, 0.8].map((ratio, idx) => (
                <line
                  key={idx}
                  x1="0"
                  y1={chartHeight * ratio}
                  x2={chartWidth}
                  y2={chartHeight * ratio}
                  stroke="#1c2026"
                  strokeDasharray="2 2"
                />
              ))}

              {/* Volume Bars */}
              {showVolume &&
                candles.map((c, i) => {
                  const x = i * candleWidth + candleWidth / 2;
                  const vHeight = (c.volume / maxVol) * volumeHeight;
                  const isUp = c.close >= c.open;
                  return (
                    <rect
                      key={`vol-${i}`}
                      x={x - candleBodyWidth / 2}
                      y={chartHeight - vHeight}
                      width={candleBodyWidth}
                      height={vHeight}
                      fill={isUp ? '#089981' : '#F23645'}
                      opacity="0.3"
                    />
                  );
                })}

              {/* EMA 20 Line */}
              {showEma20 && (
                <path
                  d={`M ${ema20
                    .map((val, i) => `${i * candleWidth + candleWidth / 2},${getY(val)}`)
                    .join(' L ')}`}
                  fill="none"
                  stroke="#ff9800"
                  strokeWidth="1.5"
                />
              )}

              {/* EMA 50 Line */}
              {showEma50 && (
                <path
                  d={`M ${ema50
                    .map((val, i) => `${i * candleWidth + candleWidth / 2},${getY(val)}`)
                    .join(' L ')}`}
                  fill="none"
                  stroke="#ab47bc"
                  strokeWidth="1.5"
                />
              )}

              {/* Candlesticks */}
              {candles.map((c, i) => {
                const x = i * candleWidth + candleWidth / 2;
                const openY = getY(c.open);
                const closeY = getY(c.close);
                const highY = getY(c.high);
                const lowY = getY(c.low);
                const isUp = c.close >= c.open;
                const topY = Math.min(openY, closeY);
                const bodyH = Math.max(2, Math.abs(openY - closeY));

                return (
                  <g key={`candle-${i}`}>
                    {/* Wick Line */}
                    <line
                      x1={x}
                      y1={highY}
                      x2={x}
                      y2={lowY}
                      stroke={isUp ? '#089981' : '#F23645'}
                      strokeWidth="1.2"
                    />
                    {/* Body Box */}
                    <rect
                      x={x - candleBodyWidth / 2}
                      y={topY}
                      width={candleBodyWidth}
                      height={bodyH}
                      fill={isUp ? '#089981' : '#F23645'}
                      rx="1"
                    />
                  </g>
                );
              })}

              {/* Crosshair Lines when hovering */}
              {hoverPos && (
                <>
                  <line
                    x1={hoverPos.x * (chartWidth / 700)}
                    y1="0"
                    x2={hoverPos.x * (chartWidth / 700)}
                    y2={chartHeight}
                    stroke="#2962ff"
                    strokeDasharray="3 3"
                  />
                  <line
                    x1="0"
                    y1={hoverPos.y * (chartHeight / 300)}
                    x2={chartWidth}
                    y2={hoverPos.y * (chartHeight / 300)}
                    stroke="#2962ff"
                    strokeDasharray="3 3"
                  />
                </>
              )}
            </svg>
          </div>
        </div>

        {/* Right Workstation Drawer */}
        <div className="w-full lg:w-80 bg-[#101419] border-l border-[#363A45] flex flex-col shrink-0">
          {/* Drawer Tab Headers */}
          <div className="flex items-center justify-between border-b border-[#363A45] bg-[#181c22]">
            {(
              [
                { id: 'ticket', label: 'Order Ticket' },
                { id: 'orderbook', label: 'Order Book' },
                { id: 'watchlist', label: 'Watchlist' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-2.5 text-xs font-label-bold transition cursor-pointer ${
                  activeTab === tab.id
                    ? 'text-[#2962ff] border-b-2 border-[#2962ff] bg-[#101419]'
                    : 'text-[#787B86] hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Drawer Tab Content */}
          <div className="flex-1 p-4 overflow-y-auto">
            {/* Tab 1: Order Ticket (Paper Trading) */}
            {activeTab === 'ticket' && (
              <div className="space-y-4 text-xs font-numerical-data">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setOrderSide('BUY')}
                    className={`flex-1 py-2.5 rounded-lg font-label-bold transition cursor-pointer text-center ${
                      orderSide === 'BUY'
                        ? 'bg-[#089981] text-white shadow-lg'
                        : 'bg-[#181c22] border border-[#363A45] text-[#787B86]'
                    }`}
                  >
                    BUY / LONG
                  </button>
                  <button
                    type="button"
                    onClick={() => setOrderSide('SELL')}
                    className={`flex-1 py-2.5 rounded-lg font-label-bold transition cursor-pointer text-center ${
                      orderSide === 'SELL'
                        ? 'bg-[#F23645] text-white shadow-lg'
                        : 'bg-[#181c22] border border-[#363A45] text-[#787B86]'
                    }`}
                  >
                    SELL / SHORT
                  </button>
                </div>

                <div className="flex gap-2 bg-[#181c22] p-1 rounded border border-[#363A45]">
                  <button
                    type="button"
                    onClick={() => setOrderType('MARKET')}
                    className={`flex-1 py-1 rounded transition text-center ${
                      orderType === 'MARKET' ? 'bg-[#2962ff] text-white' : 'text-[#787B86]'
                    }`}
                  >
                    Market
                  </button>
                  <button
                    type="button"
                    onClick={() => setOrderType('LIMIT')}
                    className={`flex-1 py-1 rounded transition text-center ${
                      orderType === 'LIMIT' ? 'bg-[#2962ff] text-white' : 'text-[#787B86]'
                    }`}
                  >
                    Limit
                  </button>
                </div>

                <form onSubmit={handleExecuteOrder} className="space-y-3">
                  <div>
                    <label className="block text-[#787B86] text-[10px] uppercase mb-1">
                      Order Quantity ({selectedSymbol})
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      value={orderQty}
                      onChange={(e) => setOrderQty(e.target.value)}
                      className="w-full bg-[#181c22] border border-[#363A45] rounded p-2 text-white outline-none focus:border-[#2962ff]"
                    />
                  </div>

                  {/* Quantity quick picks */}
                  <div className="grid grid-cols-4 gap-1">
                    {['0.1', '0.5', '1.0', '5.0'].map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => setOrderQty(q)}
                        className="bg-[#1c2026] border border-[#363A45] hover:border-[#2962ff] text-[#c3c5d8] py-1 rounded text-[10px]"
                      >
                        {q}
                      </button>
                    ))}
                  </div>

                  <div className="p-3 bg-[#181c22] rounded border border-[#363A45] space-y-1">
                    <div className="flex justify-between text-[#787B86]">
                      <span>Estimated Price:</span>
                      <span className="text-white font-bold">${activePrice.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-[#787B86]">
                      <span>Est. Total Value:</span>
                      <span className="text-white font-bold">
                        ${(activePrice * (parseFloat(orderQty) || 1)).toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className={`w-full py-3 rounded-lg font-label-bold text-xs uppercase tracking-wider text-white transition cursor-pointer shadow-xl ${
                      orderSide === 'BUY'
                        ? 'bg-[#089981] hover:brightness-110'
                        : 'bg-[#F23645] hover:brightness-110'
                    }`}
                  >
                    Place {orderSide} Order
                  </button>
                </form>
              </div>
            )}

            {/* Tab 2: Order Book */}
            {activeTab === 'orderbook' && (
              <div className="space-y-2 text-xs font-numerical-data">
                <div className="flex justify-between text-[10px] text-[#787B86] uppercase pb-1 border-b border-[#363A45]">
                  <span>Price ($)</span>
                  <span>Size</span>
                  <span>Total</span>
                </div>

                {/* Asks (Red) */}
                <div className="space-y-1">
                  {orderBook.asks.map((ask, idx) => (
                    <div key={idx} className="flex justify-between text-[#F23645] relative py-0.5">
                      <div
                        className="absolute right-0 top-0 bottom-0 bg-[#F23645]/15 pointer-events-none"
                        style={{ width: `${(ask.size / 50) * 100}%` }}
                      ></div>
                      <span className="font-bold">{ask.price.toFixed(2)}</span>
                      <span className="text-white">{ask.size}</span>
                      <span className="text-[#787B86]">{ask.total}</span>
                    </div>
                  ))}
                </div>

                {/* Spread */}
                <div className="py-2 bg-[#181c22] my-1 rounded text-center text-white font-bold border border-[#363A45]">
                  Spread: $0.15 ({activePrice.toFixed(2)})
                </div>

                {/* Bids (Green) */}
                <div className="space-y-1">
                  {orderBook.bids.map((bid, idx) => (
                    <div key={idx} className="flex justify-between text-[#089981] relative py-0.5">
                      <div
                        className="absolute right-0 top-0 bottom-0 bg-[#089981]/15 pointer-events-none"
                        style={{ width: `${(bid.size / 50) * 100}%` }}
                      ></div>
                      <span className="font-bold">{bid.price.toFixed(2)}</span>
                      <span className="text-white">{bid.size}</span>
                      <span className="text-[#787B86]">{bid.total}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab 3: Watchlist */}
            {activeTab === 'watchlist' && (
              <div className="space-y-1 text-xs font-numerical-data">
                {markets.map((m) => (
                  <div
                    key={m.symbol}
                    onClick={() => onSelectMarket(m)}
                    className={`flex items-center justify-between p-2 rounded cursor-pointer transition ${
                      selectedSymbol === m.symbol
                        ? 'bg-[#2962ff]/20 border border-[#2962ff]/40'
                        : 'hover:bg-[#181c22]'
                    }`}
                  >
                    <div>
                      <span className="font-bold text-white block">{m.symbol}</span>
                      <span className="text-[10px] text-[#787B86]">{m.name}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-white font-bold block">${m.price}</span>
                      <span
                        className={
                          m.changePercent >= 0 ? 'text-[#089981]' : 'text-[#F23645]'
                        }
                      >
                        {m.changePercent >= 0 ? '+' : ''}
                        {m.changePercent.toFixed(2)}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Positions & Portfolio Management Bar */}
      <div className="h-32 border-t border-[#363A45] bg-[#101419] p-3 flex flex-col justify-between shrink-0">
        <div className="flex items-center justify-between text-xs border-b border-[#363A45] pb-2">
          <div className="flex gap-6">
            <span>
              Paper Account Equity:{' '}
              <strong className="text-white font-bold">${accountBalance.toLocaleString()}</strong>
            </span>
            <span>
              Unrealized P&L:{' '}
              <strong
                className={totalPnL >= 0 ? 'text-[#089981] font-bold' : 'text-[#F23645] font-bold'}
              >
                ${totalPnL.toFixed(2)}
              </strong>
            </span>
          </div>
          <span className="text-[#787B86] text-[11px]">
            {positions.length} Open Positions
          </span>
        </div>

        {/* Positions Table */}
        <div className="flex-1 overflow-y-auto pt-1">
          {positions.length === 0 ? (
            <div className="text-center text-[#787B86] text-xs py-2">
              No open positions. Use the Order Ticket to place a paper trade.
            </div>
          ) : (
            <div className="space-y-1 text-xs font-numerical-data">
              {positions.map((pos) => (
                <div
                  key={pos.id}
                  className="flex items-center justify-between bg-[#181c22] px-3 py-1.5 rounded border border-[#363A45]"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                        pos.side === 'BUY'
                          ? 'bg-[#089981]/20 text-[#089981]'
                          : 'bg-[#F23645]/20 text-[#F23645]'
                      }`}
                    >
                      {pos.side}
                    </span>
                    <span className="font-bold text-white">{pos.symbol}</span>
                    <span className="text-[#787B86]">
                      Qty: {pos.qty} @ ${pos.entryPrice.toFixed(2)}
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    <span>
                      P&L:{' '}
                      <strong
                        className={
                          pos.pnl >= 0 ? 'text-[#089981]' : 'text-[#F23645]'
                        }
                      >
                        ${pos.pnl.toFixed(2)} ({pos.pnlPercent.toFixed(2)}%)
                      </strong>
                    </span>
                    <button
                      onClick={() => handleClosePosition(pos.id)}
                      className="bg-[#31353b] hover:bg-[#F23645] text-white px-2 py-0.5 rounded text-[10px] transition cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
