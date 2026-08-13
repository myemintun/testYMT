import React, { useState } from 'react';
import { X, Check, ArrowRight } from 'lucide-react';

interface GetStartedModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GetStartedModal: React.FC<GetStartedModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in duration-200">
      <div className="bg-[#1E222D] border border-[#363A45] w-full max-w-md rounded-xl shadow-2xl overflow-hidden flex flex-col p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 text-[#c3c5d8] hover:text-white rounded-lg hover:bg-[#31353b] transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-4">
          <span className="material-symbols-outlined text-[#2962ff] text-3xl">query_stats</span>
          <span className="font-headline-md text-xl font-bold text-white tracking-tight">
            TradingView
          </span>
        </div>

        <h3 className="font-headline-lg text-2xl font-bold text-white mb-2">
          Look first / Then leap.
        </h3>
        <p className="font-body-sm text-xs text-[#c3c5d8] mb-6">
          Join 60+ million traders & investors making smarter moves.
        </p>

        {submitted ? (
          <div className="bg-[#089981]/15 border border-[#089981]/40 text-[#089981] p-4 rounded-xl text-center space-y-2">
            <Check className="w-8 h-8 mx-auto" />
            <h4 className="font-bold text-sm">Welcome to TradingView!</h4>
            <p className="text-xs">
              Confirmation sent to <strong className="text-white">{email}</strong>. You're ready to trade!
            </p>
            <button
              onClick={onClose}
              className="mt-2 bg-[#2962ff] text-white px-4 py-2 rounded-lg font-label-bold text-xs hover:brightness-110 w-full cursor-pointer"
            >
              Start Exploring
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-label-bold text-[#c3c5d8] mb-1.5">
                Work or personal email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full bg-[#101419] border border-[#363A45] rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-[#787B86] outline-none focus:border-[#2962ff]"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#2962ff] text-white py-3 rounded-lg font-label-bold text-sm hover:brightness-110 transition flex items-center justify-center gap-2 cursor-pointer shadow-lg"
            >
              <span>Get started for free</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="space-y-2 pt-2">
              <div className="flex items-center gap-2 text-xs text-[#c3c5d8]">
                <Check className="w-4 h-4 text-[#089981]" />
                <span>$0 forever, no credit card required</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#c3c5d8]">
                <Check className="w-4 h-4 text-[#089981]" />
                <span>Real-time market streaming & custom charts</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#c3c5d8]">
                <Check className="w-4 h-4 text-[#089981]" />
                <span>Access 1,000,000+ community technical ideas</span>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
