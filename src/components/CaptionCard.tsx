import React, { useState } from 'react';
import { MessageSquare, Copy, Check, Heart, MessageCircle, Share2, Bookmark, Sparkles } from 'lucide-react';
import { SocialCaption } from '../types.ts';

interface CaptionCardProps {
  caption: SocialCaption;
  hashtags: string[];
}

export const CaptionCard: React.FC<CaptionCardProps> = ({ caption, hashtags }) => {
  const [copied, setCopied] = useState(false);
  const [copiedWithHashtags, setCopiedWithHashtags] = useState(false);

  const handleCopyCaptionOnly = () => {
    navigator.clipboard.writeText(caption.fullCaption);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyCompletePost = () => {
    const fullPost = `${caption.fullCaption}

${hashtags.join(' ')}`;
    navigator.clipboard.writeText(fullPost);
    setCopiedWithHashtags(true);
    setTimeout(() => setCopiedWithHashtags(false), 2000);
  };

  return (
    <div className="bg-white rounded-2xl border border-sky-100 shadow-sm p-5 sm:p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-sky-100">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-sky-500 text-white flex items-center justify-center font-bold shadow-xs">
            <MessageSquare className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Caption Media Sosial
            </h2>
            <p className="text-xs text-slate-500">
              Gaya bahasa santai, hangat, dan mengundang interaksi di kolom komentar
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopyCaptionOnly}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-sky-50 text-sky-700 hover:bg-sky-100 transition-colors border border-sky-200"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-700 font-bold">Caption Tersalin!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Salin Caption</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleCopyCompletePost}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-sky-500 text-white hover:bg-sky-600 transition-colors shadow-xs"
          >
            {copiedWithHashtags ? (
              <>
                <Check className="w-3.5 h-3.5 text-white" />
                <span>Tersalin + Hashtag!</span>
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5" />
                <span>Salin Lengkap (+ Hashtag)</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Social Post Mockup Card */}
      <div className="mt-4 rounded-xl border border-sky-200/80 bg-gradient-to-b from-sky-50/20 to-white overflow-hidden shadow-xs">
        {/* Mock Social Header */}
        <div className="p-3 bg-sky-50/50 border-b border-sky-100 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-sky-100 border border-sky-200 overflow-hidden shrink-0">
              <img
                src="/assets/aistudio/Desain_tanpa_judul__7__932b3ce2.png"
                alt="YanHer Creative Studio"
                className="w-full h-full object-cover object-top scale-[2.2] origin-[50%_8%]"
              />
            </div>
            <div>
              <span className="font-bold text-slate-800">yanher.creative.studio</span>
              <span className="text-slate-400 text-[10px] ml-1.5">Baru saja</span>
            </div>
          </div>
          <span className="text-[11px] font-semibold text-sky-600 px-2 py-0.5 rounded-md bg-white border border-sky-200">
            Pratinjau Posting
          </span>
        </div>

        {/* Caption Content */}
        <div className="p-4 space-y-3 text-slate-800 text-xs sm:text-sm leading-relaxed whitespace-pre-line">
          <div className="font-bold text-slate-900 text-sm sm:text-base border-l-3 border-sky-500 pl-2.5 py-0.5 bg-sky-50/40 rounded-r-md">
            {caption.headline}
          </div>

          <p className="text-slate-700">
            {caption.story}
          </p>

          <div className="p-3 rounded-lg bg-sky-50/60 border border-sky-100 text-sky-900 font-medium">
            💬 <span className="font-bold">Pertanyaan Interaksi:</span> {caption.questionToEngage}
          </div>
        </div>

        {/* Mock Interactions Footer */}
        <div className="px-4 py-2.5 bg-slate-50/80 border-t border-slate-150 flex items-center justify-between text-slate-500 text-xs">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 hover:text-red-500 cursor-pointer transition-colors">
              <Heart className="w-4 h-4" /> Suka
            </span>
            <span className="flex items-center gap-1 hover:text-sky-600 cursor-pointer transition-colors">
              <MessageCircle className="w-4 h-4" /> Komentar
            </span>
            <span className="flex items-center gap-1 hover:text-sky-600 cursor-pointer transition-colors">
              <Share2 className="w-4 h-4" /> Bagikan
            </span>
          </div>
          <Bookmark className="w-4 h-4 hover:text-slate-700 cursor-pointer" />
        </div>
      </div>
    </div>
  );
};
