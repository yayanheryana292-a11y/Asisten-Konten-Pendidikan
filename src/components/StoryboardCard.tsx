import React, { useState } from 'react';
import { Clapperboard, Copy, Check, Image as ImageIcon, Mic, Sparkles } from 'lucide-react';
import { StoryboardScene } from '../types.ts';

interface StoryboardCardProps {
  storyboard: StoryboardScene[];
}

export const StoryboardCard: React.FC<StoryboardCardProps> = ({ storyboard }) => {
  const [platform, setPlatform] = useState<'both' | 'nanobanana' | 'chatgpt'>('both');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleCopyAll = (target: 'nanobanana' | 'chatgpt') => {
    const label = target === 'nanobanana' ? 'NANO BANANA' : 'CHATGPT IMAGE';
    const text = storyboard
      .map(
        (scene) =>
          `[Scene ${scene.sceneNumber} | ${scene.timeRange}] ${scene.sceneTitle}
VO: "${scene.voLine}"
Prompt ${label}:
${target === 'nanobanana' ? scene.nanoBananaPrompt : scene.chatgptPrompt}`
      )
      .join('\n\n---\n\n');

    handleCopy(`all-${target}`, text);
  };

  return (
    <div className="bg-white rounded-2xl border border-sky-100 shadow-sm p-5 sm:p-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-4 border-b border-sky-100">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-sky-500 text-white flex items-center justify-center font-bold shadow-xs shrink-0">
            <Clapperboard className="w-5 h-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-bold text-slate-900">
                1. Prompt Storyboard & VO (Nano Banana / ChatGPT)
              </h2>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-800 border border-sky-200">
                {storyboard.length} Adegan (9:16)
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Setiap scene sudah sinkron dengan kalimat VO dan siap ditempel ke Nano Banana atau ChatGPT untuk bikin gambar
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => handleCopyAll('nanobanana')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-sky-50 text-sky-700 hover:bg-sky-100 transition-colors border border-sky-200"
          >
            {copiedKey === 'all-nanobanana' ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-700 font-bold">Semua Nano Banana Tersalin!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Salin Semua Nano Banana</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => handleCopyAll('chatgpt')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-sky-50 text-sky-700 hover:bg-sky-100 transition-colors border border-sky-200"
          >
            {copiedKey === 'all-chatgpt' ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-700 font-bold">Semua ChatGPT Tersalin!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Salin Semua ChatGPT</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Filter Platform */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 bg-sky-50/60 border border-sky-100 rounded-xl p-2.5">
        <span className="text-xs font-semibold text-sky-900 px-1.5 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-sky-600" />
          Tampilkan Prompt Gambar Untuk:
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPlatform('both')}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
              platform === 'both'
                ? 'bg-sky-600 text-white shadow-xs'
                : 'bg-white text-slate-600 hover:bg-sky-100/70 border border-sky-100'
            }`}
          >
            Keduanya
          </button>
          <button
            type="button"
            onClick={() => setPlatform('nanobanana')}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
              platform === 'nanobanana'
                ? 'bg-sky-600 text-white shadow-xs'
                : 'bg-white text-slate-600 hover:bg-sky-100/70 border border-sky-100'
            }`}
          >
            Nano Banana
          </button>
          <button
            type="button"
            onClick={() => setPlatform('chatgpt')}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
              platform === 'chatgpt'
                ? 'bg-sky-600 text-white shadow-xs'
                : 'bg-white text-slate-600 hover:bg-sky-100/70 border border-sky-100'
            }`}
          >
            ChatGPT
          </button>
        </div>
      </div>

      {/* Scenes Grid */}
      <div className="mt-4 space-y-4">
        {storyboard.map((scene) => (
          <div
            key={scene.sceneNumber}
            className="rounded-xl border border-sky-100 bg-slate-50/60 p-4 space-y-3"
          >
            {/* Scene Top Row */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-sky-600 text-white text-xs font-bold shadow-xs">
                  Scene {scene.sceneNumber}
                </span>
                <span className="px-2 py-0.5 rounded-md bg-sky-100 text-sky-900 font-mono font-bold text-xs">
                  {scene.timeRange}
                </span>
                <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                  {scene.sceneTitle}
                </h3>
              </div>
            </div>

            {/* VO & Visual Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs sm:text-sm">
              <div className="bg-white rounded-lg border border-sky-100 p-3">
                <div className="text-[11px] font-bold text-sky-700 uppercase tracking-wide mb-1 flex items-center gap-1">
                  <Mic className="w-3.5 h-3.5" /> Voice Over (VO) Adegan Ini:
                </div>
                <p className="text-slate-900 font-semibold leading-relaxed">
                  "{scene.voLine}"
                </p>
              </div>
              <div className="bg-white rounded-lg border border-sky-100 p-3">
                <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wide mb-1 flex items-center gap-1">
                  <ImageIcon className="w-3.5 h-3.5 text-sky-600" /> Gambaran Visual:
                </div>
                <p className="text-slate-700 leading-relaxed">
                  {scene.visualSummary}
                </p>
              </div>
            </div>

            {/* Prompts */}
            <div
              className={`grid grid-cols-1 ${
                platform === 'both' ? 'lg:grid-cols-2' : ''
              } gap-3`}
            >
              {(platform === 'both' || platform === 'nanobanana') && (
                <div className="bg-white rounded-xl border border-sky-200 p-3.5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-800 bg-sky-50 px-2.5 py-1 rounded-md border border-sky-100">
                        🍌 Prompt Nano Banana
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy(`nb-${scene.sceneNumber}`, scene.nanoBananaPrompt)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold rounded-md bg-sky-50 text-sky-700 hover:bg-sky-100 transition-colors border border-sky-200"
                      >
                        {copiedKey === `nb-${scene.sceneNumber}` ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-600" />
                            <span className="text-emerald-700">Tersalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Salin</span>
                          </>
                        )}
                      </button>
                    </div>
                    <p className="text-xs text-slate-700 font-mono leading-relaxed bg-slate-50 p-2.5 rounded-lg border border-slate-100 select-all">
                      {scene.nanoBananaPrompt}
                    </p>
                  </div>
                </div>
              )}

              {(platform === 'both' || platform === 'chatgpt') && (
                <div className="bg-white rounded-xl border border-sky-200 p-3.5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-800 bg-blue-50 px-2.5 py-1 rounded-md border border-blue-100">
                        💬 Prompt ChatGPT Image
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy(`gpt-${scene.sceneNumber}`, scene.chatgptPrompt)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold rounded-md bg-sky-50 text-sky-700 hover:bg-sky-100 transition-colors border border-sky-200"
                      >
                        {copiedKey === `gpt-${scene.sceneNumber}` ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-600" />
                            <span className="text-emerald-700">Tersalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Salin</span>
                          </>
                        )}
                      </button>
                    </div>
                    <p className="text-xs text-slate-700 font-mono leading-relaxed bg-slate-50 p-2.5 rounded-lg border border-slate-100 select-all">
                      {scene.chatgptPrompt}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
