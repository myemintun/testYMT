import React, { useState } from 'react';
import { CommunityIdea } from '../types';
import { Lightbulb, ThumbsUp, MessageSquare } from 'lucide-react';

interface CommunityIdeasProps {
  ideas: CommunityIdea[];
  onSelectIdea: (idea: CommunityIdea) => void;
  onSeeAllIdeas: () => void;
}

export const CommunityIdeas: React.FC<CommunityIdeasProps> = ({
  ideas,
  onSelectIdea,
  onSeeAllIdeas,
}) => {
  const [activeFilter, setActiveFilter] = useState<'editors' | 'popular'>('editors');

  const filteredIdeas = activeFilter === 'editors'
    ? ideas.filter((i) => i.isEditorsPick)
    : [...ideas].sort((a, b) => b.likesCount - a.likesCount);

  return (
    <div className="flex flex-col gap-6">
      {/* Header & Tabs */}
      <div className="flex items-center justify-between border-b border-[#363A45] pb-4">
        <h3 className="font-headline-md text-xl text-white font-bold flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-[#2962ff]" />
          <span>Community ideas</span>
        </h3>
        <div className="flex gap-4">
          <button
            onClick={() => setActiveFilter('editors')}
            className={`font-label-bold text-xs pb-1 transition cursor-pointer ${
              activeFilter === 'editors'
                ? 'text-[#2962ff] border-b-2 border-[#2962ff]'
                : 'text-[#c3c5d8] hover:text-white'
            }`}
          >
            Editors' picks
          </button>
          <button
            onClick={() => setActiveFilter('popular')}
            className={`font-label-bold text-xs pb-1 transition cursor-pointer ${
              activeFilter === 'popular'
                ? 'text-[#2962ff] border-b-2 border-[#2962ff]'
                : 'text-[#c3c5d8] hover:text-white'
            }`}
          >
            Popular
          </button>
        </div>
      </div>

      {/* Idea Cards List */}
      <div className="flex flex-col gap-4">
        {filteredIdeas.map((idea) => (
          <article
            key={idea.id}
            onClick={() => onSelectIdea(idea)}
            className="bg-[#181c22] border border-[#363A45] p-5 rounded-xl hover:bg-[#1c2026] hover:border-[#8d90a2] transition-all cursor-pointer group"
          >
            <div className="flex gap-4 items-start">
              {/* Avatar */}
              <div className="w-11 h-11 rounded-full bg-[#363A45] overflow-hidden shrink-0 border border-[#363A45] group-hover:border-[#2962ff] transition-colors">
                <img
                  src={idea.avatarUrl}
                  alt={idea.author}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Body */}
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="font-label-bold text-xs text-white">
                    {idea.author}
                  </span>
                  <span className="text-[#c3c5d8] text-xs font-body-sm">
                    • {idea.isEditorsPick ? "Editors' picks" : 'Community'}
                  </span>

                  {/* Direction Tag */}
                  {idea.direction && (
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-numerical-data font-bold uppercase ${
                        idea.direction === 'Long'
                          ? 'bg-[#089981]/15 text-[#089981] border border-[#089981]/30'
                          : 'bg-[#F23645]/15 text-[#F23645] border border-[#F23645]/30'
                      }`}
                    >
                      {idea.direction}
                    </span>
                  )}

                  {/* Symbol Tag */}
                  <span className="bg-[#363A45] text-white px-2 py-0.5 rounded text-[10px] font-numerical-data ml-auto">
                    {idea.symbol}
                  </span>
                </div>

                <h4 className="font-headline-md text-base md:text-lg text-white font-semibold group-hover:text-[#2962ff] transition-colors line-clamp-1 mb-2">
                  {idea.title}
                </h4>

                <p className="font-body-sm text-[#c3c5d8] text-xs md:text-sm line-clamp-2 leading-relaxed mb-3">
                  {idea.summary}
                </p>

                {/* Footer stats */}
                <div className="flex items-center gap-4 text-[#787B86] text-xs font-numerical-data">
                  <span className="flex items-center gap-1">
                    <ThumbsUp className="w-3.5 h-3.5" />
                    <span>{idea.likesCount}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>{idea.commentsCount}</span>
                  </span>
                  <span className="ml-auto text-[11px] text-[#787B86]">
                    {idea.timeAgo}
                  </span>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <button
        onClick={onSeeAllIdeas}
        className="w-full py-3 mt-1 border border-[#363A45] rounded-lg text-white font-label-bold text-xs hover:bg-[#1c2026] hover:border-[#2962ff] transition cursor-pointer"
      >
        See all editors' picks
      </button>
    </div>
  );
};
