import React, { useState } from 'react';
import { Copy, Check, Lightbulb, Sparkles, MessageCircle } from 'lucide-react';
import { ContentIdea } from '../types.ts';

interface IdeasCardProps {
  ideas: ContentIdea[];
}

export const IdeasCard: React.FC<IdeasCardProps> = ({ ideas }) => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);

  const handleCopySingle = (idea: ContentIdea, index: number) => {
    const text = `Ide #${idea.number}: ${idea.title}
Format: ${idea.format}
Hook Pembuka: "${idea.hook}"
Ringkasan: ${idea.description}`;
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleCopyAll = () => {
    const text = ideas
      .map(
        (idea) =>
          `📌 Ide ${idea.number}: ${idea.title} (${idea.format})
• Hook: "${idea.hook}"
• Isi: ${idea.description}`
      )
      .join('\n\n');
    navigator.clipboard.writeText(text);
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2000);
  };

  return (
    <div className="bg-white rounded-2xl border border-sky-100 shadow-sm p-5 sm:p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-sky-100">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center font-bold">
            <Lightbulb className="w-5 h-5 text-sky-600" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              5 Ide Konten Edukasi
            </h2>
            <p className="text-xs text-slate-500">
              Pilihan variasi sudut pandang konten yang menarik untuk guru
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleCopyAll}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-sky-50 text-sky-700 hover:bg-sky-100 transition-colors self-start sm:self-auto border border-sky-200"
        >
          {copiedAll ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              <span className="text-emerald-700 font-bold">Semua Ide Tersalin!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Salin Semua (5 Ide)</span>
            </>
          )}
        </button>
      </div>

      {/* 5 Ideas List */}
      <div className="mt-4 space-y-3.5">
        {ideas.map((idea, index) => (
          <div
            key={idea.number || index}
            className="p-4 rounded-xl border border-slate-150 bg-slate-50/50 hover:bg-sky-50/30 hover:border-sky-200 transition-all group"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <span className="shrink-0 w-6 h-6 rounded-full bg-sky-500 text-white text-xs font-bold flex items-center justify-center shadow-xs">
                  {idea.number || index + 1}
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-bold text-slate-900 text-sm sm:text-base group-hover:text-sky-900 transition-colors">
                      {idea.title}
                    </h3>
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-800 border border-sky-200">
                      {idea.format}
                    </span>
                  </div>

                  {/* Hook */}
                  <div className="mt-2 text-xs sm:text-sm text-sky-900 bg-white/90 border border-sky-100/90 rounded-lg p-2.5 flex items-start gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-sky-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-sky-700">Hook Pembuka: </span>
                      <span className="italic">"{idea.hook}"</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {idea.description}
                  </p>
                </div>
              </div>

              {/* Copy Single */}
              <button
                type="button"
                onClick={() => handleCopySingle(idea, index)}
                title="Salin ide ini"
                className="shrink-0 p-2 text-slate-400 hover:text-sky-600 hover:bg-sky-100/60 rounded-lg transition-colors"
              >
                {copiedIndex === index ? (
                  <Check className="w-4 h-4 text-emerald-600" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
