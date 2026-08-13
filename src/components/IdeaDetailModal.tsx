import React, { useState } from 'react';
import { CommunityIdea } from '../types';
import { X, ThumbsUp, MessageSquare, Share2, Bookmark } from 'lucide-react';

interface IdeaDetailModalProps {
  idea: CommunityIdea | null;
  onClose: () => void;
}

export const IdeaDetailModal: React.FC<IdeaDetailModalProps> = ({
  idea,
  onClose,
}) => {
  if (!idea) return null;

  const [likes, setLikes] = useState(idea.likesCount);
  const [hasLiked, setHasLiked] = useState(false);
  const [comments, setComments] = useState<string[]>([
    'Great analysis! The Elliott Wave count lines up well with 4H support.',
    'I agree with the resistance level near 67K. Keeping tight stop loss.',
  ]);
  const [newComment, setNewComment] = useState('');

  const handleLike = () => {
    if (hasLiked) {
      setLikes(likes - 1);
      setHasLiked(false);
    } else {
      setLikes(likes + 1);
      setHasLiked(true);
    }
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setComments([...comments, newComment.trim()]);
    setNewComment('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in duration-200">
      <div className="bg-[#1E222D] border border-[#363A45] w-full max-w-3xl rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-5 border-b border-[#363A45] bg-[#181c22] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={idea.avatarUrl}
              alt={idea.author}
              className="w-10 h-10 rounded-full border border-[#363A45] object-cover"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-label-bold text-sm text-white">{idea.author}</span>
                {idea.direction && (
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-numerical-data font-bold uppercase ${
                      idea.direction === 'Long'
                        ? 'bg-[#089981]/15 text-[#089981]'
                        : 'bg-[#F23645]/15 text-[#F23645]'
                    }`}
                  >
                    {idea.direction}
                  </span>
                )}
                <span className="bg-[#363A45] text-white px-2 py-0.5 rounded text-[10px] font-numerical-data">
                  {idea.symbol}
                </span>
              </div>
              <span className="text-xs text-[#787B86] font-body-sm">{idea.date}</span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-[#c3c5d8] hover:text-white rounded-lg hover:bg-[#31353b] transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6">
          <h2 className="font-headline-md text-xl md:text-2xl text-white font-bold leading-tight">
            {idea.title}
          </h2>

          <div className="text-sm font-body-md text-[#c3c5d8] whitespace-pre-line leading-relaxed bg-[#101419] p-5 rounded-xl border border-[#363A45]">
            {idea.fullText}
          </div>

          {/* Social Interactions Bar */}
          <div className="flex items-center justify-between pt-2 border-t border-[#363A45]">
            <div className="flex gap-4">
              <button
                onClick={handleLike}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-label-bold transition cursor-pointer ${
                  hasLiked
                    ? 'bg-[#2962ff] text-white'
                    : 'bg-[#31353b] text-[#c3c5d8] hover:text-white'
                }`}
              >
                <ThumbsUp className="w-4 h-4" />
                <span>{likes} Boosts</span>
              </button>

              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#31353b] text-[#c3c5d8] rounded-lg text-xs font-label-bold">
                <MessageSquare className="w-4 h-4" />
                <span>{comments.length} Comments</span>
              </div>
            </div>

            <div className="flex gap-2">
              <button className="p-2 bg-[#31353b] hover:bg-[#363A45] text-[#c3c5d8] rounded-lg transition cursor-pointer">
                <Share2 className="w-4 h-4" />
              </button>
              <button className="p-2 bg-[#31353b] hover:bg-[#363A45] text-[#c3c5d8] rounded-lg transition cursor-pointer">
                <Bookmark className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Comments Section */}
          <div className="space-y-4 pt-4 border-t border-[#363A45]">
            <h4 className="font-headline-md text-sm text-white font-bold">
              Trader Discussion ({comments.length})
            </h4>

            <form onSubmit={handleAddComment} className="flex gap-2">
              <input
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Write a comment or analysis response..."
                className="flex-1 bg-[#101419] border border-[#363A45] rounded-lg px-3 py-2 text-xs text-white placeholder-[#787B86] outline-none focus:border-[#2962ff]"
              />
              <button
                type="submit"
                className="bg-[#2962ff] text-white px-4 py-2 rounded-lg font-label-bold text-xs hover:brightness-110 cursor-pointer"
              >
                Post
              </button>
            </form>

            <div className="space-y-2">
              {comments.map((c, idx) => (
                <div
                  key={idx}
                  className="bg-[#181c22] p-3 rounded-lg border border-[#363A45] text-xs font-body-sm text-[#c3c5d8]"
                >
                  <span className="font-label-bold text-white block mb-1">
                    Trader #{idx + 104}
                  </span>
                  <p>{c}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
