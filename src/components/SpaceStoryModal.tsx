import React from 'react';
import { SpaceStory } from '../types';
import { X, Rocket, Award, ExternalLink } from 'lucide-react';

interface SpaceStoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  spaceStory: SpaceStory;
}

export const SpaceStoryModal: React.FC<SpaceStoryModalProps> = ({
  isOpen,
  onClose,
  spaceStory,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in duration-200">
      <div className="bg-[#1E222D] border border-[#363A45] w-full max-w-3xl rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header Image */}
        <div className="relative h-64 w-full overflow-hidden shrink-0">
          <img
            src={spaceStory.imageUrl}
            alt={spaceStory.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1E222D] via-[#1E222D]/30 to-transparent"></div>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-black/60 hover:bg-black p-2 rounded-full text-white backdrop-blur-sm transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-4 left-6 right-6">
            <span className="bg-[#2962ff] text-white px-3 py-1 rounded-full text-[10px] font-label-bold uppercase tracking-widest inline-flex items-center gap-1.5 mb-2">
              <Rocket className="w-3 h-3" /> Space Mission Special
            </span>
            <h2 className="font-headline-lg text-2xl md:text-3xl font-bold text-white tracking-tight">
              {spaceStory.title}
            </h2>
            <p className="text-sm font-body-sm text-[#c3c5d8]">
              {spaceStory.subtitle}
            </p>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-sm font-body-md text-[#c3c5d8] leading-relaxed">
          <div className="bg-[#181c22] p-4 rounded-xl border border-[#363A45] flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#2962ff]/20 text-[#2962ff] flex items-center justify-center font-bold text-xl shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-headline-md text-base text-white font-bold">
                {spaceStory.astronautName}
              </h4>
              <p className="text-xs text-[#787B86] font-body-sm">
                {spaceStory.astronautRole}
              </p>
            </div>
          </div>

          <p>{spaceStory.description}</p>

          <div>
            <h4 className="font-headline-md text-base text-white font-bold mb-3 flex items-center gap-2">
              <Rocket className="w-4 h-4 text-[#2962ff]" /> Key Mission Highlights
            </h4>
            <ul className="space-y-2">
              {spaceStory.missionDetails.map((detail, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2 bg-[#101419] p-3 rounded-lg border border-[#363A45]"
                >
                  <span className="text-[#2962ff] font-numerical-data font-bold">
                    0{index + 1}.
                  </span>
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#181c22] border-t border-[#363A45] flex items-center justify-between">
          <span className="text-xs text-[#787B86] font-numerical-data">
            Polaris Dawn x TradingView Payload Mission
          </span>
          <button
            onClick={onClose}
            className="bg-[#2962ff] text-white px-5 py-2 rounded-lg font-label-bold text-xs hover:brightness-110 transition cursor-pointer"
          >
            Close Mission Brief
          </button>
        </div>
      </div>
    </div>
  );
};
