import React, { useState } from 'react';
import { StoryItem } from '../types';
import { Newspaper, ArrowRight, BarChart2 } from 'lucide-react';

interface TopStoriesProps {
  stories: StoryItem[];
  onSelectStory: (story: StoryItem) => void;
  onKeepReading: () => void;
}

export const TopStories: React.FC<TopStoriesProps> = ({
  stories,
  onSelectStory,
  onKeepReading,
}) => {
  const [bullishRatio, setBullishRatio] = useState(62);
  const [neutralRatio, setNeutralRatio] = useState(24);
  const [bearishRatio, setBearishRatio] = useState(14);

  const simulateMarketSentimentChange = () => {
    const newBullish = Math.floor(Math.random() * 30) + 50; // 50 - 80%
    const newBearish = Math.floor(Math.random() * 20) + 10;
    const newNeutral = 100 - newBullish - newBearish;
    setBullishRatio(newBullish);
    setNeutralRatio(newNeutral);
    setBearishRatio(newBearish);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#363A45] pb-4">
        <h3 className="font-headline-md text-xl text-white font-bold flex items-center gap-2">
          <Newspaper className="w-5 h-5 text-[#2962ff]" />
          <span>Top stories</span>
        </h3>
      </div>

      {/* Story Items List */}
      <div className="flex flex-col divide-y divide-[#363A45]">
        {stories.map((story) => (
          <div
            key={story.id}
            onClick={() => onSelectStory(story)}
            className="group py-3.5 hover:bg-[#181c22] px-2 -mx-2 rounded transition cursor-pointer flex flex-col gap-1"
          >
            <span className="text-xs text-[#787B86] font-numerical-data">
              {story.timeAgo}
            </span>
            <h4 className="font-body-md text-sm md:text-base text-white font-medium group-hover:text-[#2962ff] transition-colors leading-snug">
              {story.title}
            </h4>
          </div>
        ))}
      </div>

      <button
        onClick={onKeepReading}
        className="w-full py-3 border border-[#363A45] rounded-lg text-white font-label-bold text-xs hover:bg-[#1c2026] hover:border-[#2962ff] transition flex items-center justify-center gap-2 cursor-pointer"
      >
        <span>Keep reading</span>
        <ArrowRight className="w-4 h-4 text-[#2962ff]" />
      </button>

      {/* Decorative & Interactive Data Viz Widget: Market Sentiment */}
      <div className="mt-2 bg-[#1E222D] border border-[#363A45] rounded-xl p-4 shadow-lg">
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-label-bold text-white uppercase text-xs tracking-wider flex items-center gap-1.5">
            <BarChart2 className="w-3.5 h-3.5 text-[#2962ff]" />
            <span>Market Sentiment</span>
          </h4>
          <button
            onClick={simulateMarketSentimentChange}
            className="text-[10px] text-[#2962ff] hover:underline font-numerical-data cursor-pointer"
          >
            Update Live
          </button>
        </div>

        {/* Dynamic Sentiment Bar Viz */}
        <div className="h-24 w-full flex items-end gap-1.5 pt-2 px-1">
          {/* Bullish bars */}
          <div
            className="w-full bg-[#089981]/20 hover:bg-[#089981]/40 transition-all rounded-t-sm"
            style={{ height: `${bullishRatio * 0.5}%` }}
            title={`Bullish component 1: ${bullishRatio}%`}
          ></div>
          <div
            className="w-full bg-[#089981]/40 hover:bg-[#089981]/60 transition-all rounded-t-sm"
            style={{ height: `${bullishRatio * 0.75}%` }}
            title={`Bullish component 2: ${bullishRatio}%`}
          ></div>
          <div
            className="w-full bg-[#089981]/70 hover:bg-[#089981] transition-all rounded-t-sm"
            style={{ height: `${bullishRatio}%` }}
            title={`Bullish Peak: ${bullishRatio}%`}
          ></div>

          {/* Neutral bars */}
          <div
            className="w-full bg-[#363A45] hover:bg-[#8d90a2] transition-all rounded-t-sm"
            style={{ height: `${neutralRatio * 0.9}%` }}
            title={`Neutral: ${neutralRatio}%`}
          ></div>
          <div
            className="w-full bg-[#363A45]/70 hover:bg-[#8d90a2] transition-all rounded-t-sm"
            style={{ height: `${neutralRatio * 0.6}%` }}
            title={`Neutral component: ${neutralRatio}%`}
          ></div>

          {/* Bearish bars */}
          <div
            className="w-full bg-[#F23645]/40 hover:bg-[#F23645]/60 transition-all rounded-t-sm"
            style={{ height: `${bearishRatio * 0.8}%` }}
            title={`Bearish: ${bearishRatio}%`}
          ></div>
          <div
            className="w-full bg-[#F23645]/70 hover:bg-[#F23645] transition-all rounded-t-sm"
            style={{ height: `${bearishRatio}%` }}
            title={`Bearish Peak: ${bearishRatio}%`}
          ></div>
        </div>

        <div className="flex justify-between mt-3 font-numerical-data text-[10px] text-[#c3c5d8] border-t border-[#363A45] pt-2">
          <span className="text-[#089981] font-semibold">
            Bullish {bullishRatio}%
          </span>
          <span className="text-[#c3c5d8]">Neutral {neutralRatio}%</span>
          <span className="text-[#F23645] font-semibold">
            Bearish {bearishRatio}%
          </span>
        </div>
      </div>
    </div>
  );
};
