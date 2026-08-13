import React, { useState, useEffect } from 'react';
import { NavTab, MarketItem, CommunityIdea, StoryItem } from './types';
import { INITIAL_MARKETS, COMMUNITY_IDEAS, TOP_STORIES, SPACE_STORY_DATA } from './data/mockData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MarketSummary } from './components/MarketSummary';
import { CommunityIdeas } from './components/CommunityIdeas';
import { TopStories } from './components/TopStories';
import { Footer } from './components/Footer';
import { InteractiveChartModal } from './components/InteractiveChartModal';
import { SymbolSearchModal } from './components/SymbolSearchModal';
import { SpaceStoryModal } from './components/SpaceStoryModal';
import { IdeaDetailModal } from './components/IdeaDetailModal';
import { StoryDetailModal } from './components/StoryDetailModal';
import { GetStartedModal } from './components/GetStartedModal';
import { ProductsView } from './components/ProductsView';
import { MarketsView } from './components/MarketsView';
import { BrokersView } from './components/BrokersView';
import { ProTerminalView } from './components/ProTerminalView';
import { DisqusForum } from './components/DisqusForum';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab | 'home'>('home');
  const [markets, setMarkets] = useState<MarketItem[]>(INITIAL_MARKETS);

  // Modals state
  const [selectedMarketForChart, setSelectedMarketForChart] = useState<MarketItem | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isGetStartedOpen, setIsGetStartedOpen] = useState<boolean>(false);
  const [isSpaceStoryOpen, setIsSpaceStoryOpen] = useState<boolean>(false);
  const [selectedIdea, setSelectedIdea] = useState<CommunityIdea | null>(null);
  const [selectedStory, setSelectedStory] = useState<StoryItem | null>(null);

  // Keyboard hotkey listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      } else if (e.key === 'Escape') {
        setIsSearchOpen(false);
        setSelectedMarketForChart(null);
        setSelectedIdea(null);
        setSelectedStory(null);
        setIsSpaceStoryOpen(false);
        setIsGetStartedOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Periodic subtle price ticker updater for market vitality
  useEffect(() => {
    const timer = setInterval(() => {
      setMarkets((prevMarkets) =>
        prevMarkets.map((m) => {
          if (Math.random() > 0.5) {
            const rawVal = parseFloat(m.price.replace(/,/g, '').replace('%', ''));
            const noisePercent = (Math.random() - 0.49) * 0.002;
            const newVal = Math.max(0.01, rawVal * (1 + noisePercent));
            const newPercent = m.changePercent + noisePercent * 10;

            let formattedPrice = m.price;
            if (rawVal > 1000) {
              formattedPrice = newVal.toLocaleString('en-US', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              });
            } else if (m.price.includes('%')) {
              formattedPrice = `${newVal.toFixed(3)}%`;
            } else {
              formattedPrice = newVal.toFixed(2);
            }

            return {
              ...m,
              price: formattedPrice,
              changePercent: newPercent,
            };
          }
          return m;
        })
      );
    }, 2500);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#101419] text-[#dfe2ea] font-body-md selection:bg-[#2962ff] selection:text-white flex flex-col">
      {/* Top Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenGetStarted={() => setIsGetStartedOpen(true)}
        markets={markets}
        onSelectMarket={(m) => setSelectedMarketForChart(m)}
      />

      {/* Main Content Area */}
      <main className="flex-1 w-full pt-[112px]">
        {activeTab === 'home' && (
          <div className="flex flex-col w-full">
            {/* Hero Banner with space background & earth auroras */}
            <HeroSection
              onOpenGetStarted={() => setIsGetStartedOpen(true)}
              onOpenSpaceStory={() => setIsSpaceStoryOpen(true)}
              onOpenProTerminal={() => setActiveTab('terminal')}
            />

            {/* Market Summary Cards */}
            <MarketSummary
              markets={markets}
              onSelectMarket={(m) => setSelectedMarketForChart(m)}
              onSeeAll={() => setIsSearchOpen(true)}
            />

            {/* Split Grid: Community Ideas & Top Stories */}
            <section className="w-full py-16 bg-[#101419]">
              <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Left Column: Community Ideas */}
                <div className="lg:col-span-8">
                  <CommunityIdeas
                    ideas={COMMUNITY_IDEAS}
                    onSelectIdea={(idea) => setSelectedIdea(idea)}
                    onSeeAllIdeas={() => setActiveTab('community')}
                  />
                </div>

                {/* Right Column: Top Stories & Sentiment */}
                <div className="lg:col-span-4">
                  <TopStories
                    stories={TOP_STORIES}
                    onSelectStory={(story) => setSelectedStory(story)}
                    onKeepReading={() => setSelectedStory(TOP_STORIES[0])}
                  />
                </div>
              </div>
            </section>

            {/* Community Discussion Forum at bottom of landing page */}
            <DisqusForum />
          </div>
        )}

        {activeTab === 'community' && (
          <section className="w-full py-8 bg-[#101419]">
            <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-8">
                <CommunityIdeas
                  ideas={COMMUNITY_IDEAS}
                  onSelectIdea={(idea) => setSelectedIdea(idea)}
                  onSeeAllIdeas={() => {}}
                />
              </div>
              <div className="lg:col-span-4">
                <TopStories
                  stories={TOP_STORIES}
                  onSelectStory={(story) => setSelectedStory(story)}
                  onKeepReading={() => setSelectedStory(TOP_STORIES[0])}
                />
              </div>
            </div>
          </section>
        )}

        {activeTab === 'products' && (
          <ProductsView onOpenGetStarted={() => setIsGetStartedOpen(true)} />
        )}

        {activeTab === 'markets' && (
          <MarketsView
            markets={markets}
            onSelectMarket={(m) => setSelectedMarketForChart(m)}
          />
        )}

        {activeTab === 'brokers' && (
          <BrokersView onOpenGetStarted={() => setIsGetStartedOpen(true)} />
        )}

        {activeTab === 'terminal' && (
          <ProTerminalView
            markets={markets}
            onSelectMarket={(m) => setSelectedMarketForChart(m)}
          />
        )}
      </main>

      {/* Footer */}
      <Footer setActiveTab={setActiveTab} />

      {/* Interactive Modals */}
      <InteractiveChartModal
        market={selectedMarketForChart}
        onClose={() => setSelectedMarketForChart(null)}
      />

      <SymbolSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        markets={markets}
        onSelectMarket={(m) => setSelectedMarketForChart(m)}
      />

      <SpaceStoryModal
        isOpen={isSpaceStoryOpen}
        onClose={() => setIsSpaceStoryOpen(false)}
        spaceStory={SPACE_STORY_DATA}
      />

      <IdeaDetailModal
        idea={selectedIdea}
        onClose={() => setSelectedIdea(null)}
      />

      <StoryDetailModal
        story={selectedStory}
        onClose={() => setSelectedStory(null)}
      />

      <GetStartedModal
        isOpen={isGetStartedOpen}
        onClose={() => setIsGetStartedOpen(false)}
      />
    </div>
  );
}
