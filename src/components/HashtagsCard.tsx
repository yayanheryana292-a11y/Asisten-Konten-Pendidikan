import React, { useState } from 'react';
import { Hash, Copy, Check, Sparkles } from 'lucide-react';

interface HashtagsCardProps {
  hashtags: string[];
}

export const HashtagsCard: React.FC<HashtagsCardProps> = ({ hashtags }) => {
  const [copiedAll, setCopiedAll] = useState(false);
  const [clickedTag, setClickedTag] = useState<string | null>(null);

  const handleCopyAll = () => {
    const text = hashtags.join(' ');
    navigator.clipboard.writeText(text);
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2000);
  };

  const handleCopySingle = (tag: string) => {
    navigator.clipboard.writeText(tag);
    setClickedTag(tag);
    setTimeout(() => setClickedTag(null), 1500);
  };

  return (
    <div className="bg-white rounded-2xl border border-sky-100 shadow-sm p-5 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-sky-100">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-sky-500 text-white flex items-center justify-center font-bold shadow-xs">
            <Hash className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Hashtag Relevan & Trending
            </h2>
            <p className="text-xs text-slate-500">
              Bantu postingan Anda menjangkau ribuan guru, siswa, dan orang tua
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleCopyAll}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-sky-50 text-sky-700 hover:bg-sky-100 transition-colors border border-sky-200"
        >
          {copiedAll ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              <span className="text-emerald-700 font-bold">Semua Hashtag Tersalin!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Salin Semua ({hashtags.length} Hashtag)</span>
            </>
          )}
        </button>
      </div>

      <div className="mt-4">
        <p className="text-xs text-slate-400 mb-2.5">
          💡 Klik hashtag mana saja untuk menyalin tag tersebut secara langsung:
        </p>

        <div className="flex flex-wrap gap-2">
          {hashtags.map((tag) => {
            const isCopied = clickedTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => handleCopySingle(tag)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  isCopied
                    ? 'bg-emerald-500 text-white shadow-xs scale-105'
                    : 'bg-sky-50 hover:bg-sky-100/80 text-sky-800 border border-sky-200 hover:border-sky-300'
                }`}
                title="Klik untuk salin hashtag ini"
              >
                {isCopied ? (
                  <Check className="w-3.5 h-3.5 text-white" />
                ) : (
                  <span className="text-sky-500 font-bold">#</span>
                )}
                <span>{tag.replace(/^#/, '')}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 font-mono select-all">
          {hashtags.join(' ')}
        </div>
      </div>
    </div>
  );
};
