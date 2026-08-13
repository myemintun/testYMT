import React from 'react';
import { Rocket, ArrowRight } from 'lucide-react';

interface HeroSectionProps {
  onOpenGetStarted: () => void;
  onOpenSpaceStory: () => void;
  onOpenProTerminal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenGetStarted,
  onOpenSpaceStory,
  onOpenProTerminal,
}) => {
  return (
    <section className="relative w-full h-[600px] flex items-center justify-center -mt-[112px] pt-[112px] bg-[#101419] overflow-hidden">
      {/* Background Image & Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <div
          className="w-full h-full bg-cover bg-center opacity-85 transition-opacity duration-1000"
          style={{
            backgroundImage: `url('https://lh3.googleusercontent.com/aida/AP1WRLuueV0cQfqmIKqN2QeMq-N0B_F19CWSxCYe4wj-ZOu-jQAtEf_nm6HbQFMem9jUtqO7tEEKAtofE3cSIqhLtzAcgD9Mjkt1nJPztlqD6jwVl0Kp3zsz8d5EdRuJhxIZRHtxBHd2DebzaXheoNdY_KE2AlEUgUOBzzpuG12gNGoTdbSx4ZrmwHg7xmvRG75vV_4NUFYRM08e0_peWgfYdYsGuAMmq66498auikujo-zn-dvkvnYRYX1GPiE')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#101419]/40 via-[#101419]/20 to-[#101419]/95" />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 md:px-6 max-w-4xl mx-auto space-y-6">
        <h1 className="font-headline-lg text-[44px] sm:text-[56px] md:text-[72px] leading-tight text-white drop-shadow-2xl font-bold tracking-tight">
          Look first / Then leap.
        </h1>
        <p className="font-body-lg text-lg md:text-2xl text-[#c3c5d8] max-w-2xl drop-shadow font-normal">
          The best trades require research, then commitment.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4 mt-6">
          <button
            onClick={onOpenGetStarted}
            className="bg-white text-[#101419] px-8 py-3.5 rounded-full font-label-bold text-base hover:bg-[#31353b] hover:text-white transition-all duration-300 shadow-xl hover:shadow-2xl active:scale-98 cursor-pointer flex items-center gap-2 group"
          >
            <span>Get started for free</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={onOpenProTerminal}
            className="bg-[#2962ff] text-white border border-[#2962ff]/50 px-8 py-3.5 rounded-full font-label-bold text-base hover:bg-[#1a4cd2] transition-all duration-300 shadow-xl hover:shadow-2xl active:scale-98 cursor-pointer flex items-center gap-2 group"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#089981] animate-ping"></span>
            <span>Launch Pro Terminal</span>
          </button>
        </div>

        <span className="font-body-sm text-[#c3c5d8] text-xs md:text-sm pt-1">
          $0 forever, no credit card needed • Direct Pine Script & Order Execution
        </span>
      </div>

      {/* Space Story Floating Callout */}
      <div className="absolute bottom-8 right-8 z-20 hidden md:flex flex-col items-end">
        <div
          onClick={onOpenSpaceStory}
          className="bg-[#1E222D]/80 backdrop-blur-md border border-[#363A45] p-4 rounded-xl shadow-2xl flex flex-col items-end space-y-2 cursor-pointer hover:bg-[#1E222D] hover:border-[#2962ff] transition-all duration-300 group"
        >
          <span className="font-headline-md text-sm md:text-base text-white font-semibold group-hover:text-[#2962ff] transition-colors">
            See our space story
          </span>
          <span className="font-body-sm text-xs text-[#c3c5d8]">
            With astronaut Scott "Kidd" Poteet
          </span>
          <button className="mt-1 bg-[#31353b] border border-[#363A45] text-white px-3.5 py-1.5 rounded-full font-label-md text-xs flex items-center gap-2 group-hover:border-[#2962ff] group-hover:bg-[#2962ff]/20 transition-all">
            <Rocket className="w-3.5 h-3.5 text-[#2962ff]" />
            <span>Space mission</span>
          </button>
        </div>
      </div>
    </section>
  );
};
