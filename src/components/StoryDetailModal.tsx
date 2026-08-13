import React from 'react';
import { StoryItem } from '../types';
import { X, Clock, Globe, ShieldAlert } from 'lucide-react';

interface StoryDetailModalProps {
  story: StoryItem | null;
  onClose: () => void;
}

export const StoryDetailModal: React.FC<StoryDetailModalProps> = ({
  story,
  onClose,
}) => {
  if (!story) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in duration-200">
      <div className="bg-[#1E222D] border border-[#363A45] w-full max-w-2xl rounded-xl shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-[#363A45] bg-[#181c22] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="bg-[#2962ff]/15 text-[#2962ff] px-2.5 py-1 rounded text-[10px] font-label-bold uppercase">
              {story.category}
            </span>
            <span className="text-xs text-[#787B86] font-numerical-data flex items-center gap-1">
              <Clock className="w-3 h-3" /> {story.timeAgo}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-[#c3c5d8] hover:text-white rounded-lg hover:bg-[#31353b] transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <h2 className="font-headline-md text-xl md:text-2xl text-white font-bold leading-snug">
            {story.title}
          </h2>

          <div className="flex items-center gap-4 text-xs font-numerical-data text-[#787B86] pb-3 border-b border-[#363A45]">
            <span className="flex items-center gap-1">
              <Globe className="w-3.5 h-3.5 text-[#2962ff]" />
              <strong className="text-white">{story.source}</strong>
            </span>
            <span>• {story.readTime}</span>
            <span className="ml-auto text-[#089981] font-semibold flex items-center gap-1">
              <ShieldAlert className="w-3.5 h-3.5" /> Market Impact: {story.impact}
            </span>
          </div>

          <p className="font-body-md text-sm text-[#c3c5d8] leading-relaxed">
            {story.summary}
          </p>

          <p className="font-body-md text-sm text-[#c3c5d8] leading-relaxed">
            Market participants are closely tracking liquidity conditions across money markets and options order books. Implied volatility indicators suggest trader sentiment remains sensitive to economic data prints throughout the session.
          </p>
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#181c22] border-t border-[#363A45] flex justify-end">
          <button
            onClick={onClose}
            className="bg-[#2962ff] text-white px-5 py-2 rounded-lg font-label-bold text-xs hover:brightness-110 cursor-pointer"
          >
            Close Article
          </button>
        </div>
      </div>
    </div>
  );
};
