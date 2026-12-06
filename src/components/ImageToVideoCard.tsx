import React, { useState } from 'react';
import { Film, Copy, Check, ArrowRight, Sparkles } from 'lucide-react';
import { StoryboardScene } from '../types.ts';

interface ImageToVideoCardProps {
  storyboard: StoryboardScene[];
}

export const ImageToVideoCard: React.FC<ImageToVideoCardProps> = ({ storyboard }) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleCopyAllFlow = () => {
    const text = storyboard
      .map(
        (scene) =>
          `[Scene ${scene.sceneNumber} | ${scene.timeRange}] ${scene.sceneTitle}
Gambar Referensi: Hasil gambar Scene ${scene.sceneNumber} dari Storyboard
Prompt Google Flow (Image-to-Video):
${scene.googleFlowPrompt}`
      )
      .join('\n\n---\n\n');
    handleCopy('all-flow', text);
  };

  return (
    <div className="bg-white rounded-2xl border border-sky-100 shadow-sm p-5 sm:p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-sky-100">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-500 to-blue-600 text-white flex items-center justify-center font-bold shadow-xs shrink-0">
            <Film className="w-5 h-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-bold text-slate-900">
                2. Prompt Image-to-Video (Google Flow)
              </h2>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 border border-blue-200">
                Motion Prompt 9:16
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Unggah gambar hasil storyboard per scene ke Google Flow, lalu tempel prompt gerakan video di bawah ini
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleCopyAllFlow}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-sky-50 text-sky-700 hover:bg-sky-100 transition-colors self-start sm:self-auto border border-sky-200"
        >
          {copiedKey === 'all-flow' ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              <span className="text-emerald-700 font-bold">Semua Prompt Flow Tersalin!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Salin Semua Prompt Google Flow</span>
            </>
          )}
        </button>
      </div>

      {/* Quick Guide Banner */}
      <div className="mt-4 p-3 rounded-xl bg-sky-50/70 border border-sky-100 text-xs text-sky-900 flex flex-wrap items-center gap-2">
        <Sparkles className="w-4 h-4 text-sky-600 shrink-0" />
        <span className="font-semibold">Alur Pakai di Google Flow:</span>
        <span>1. Buat gambar Scene 1–4</span>
        <ArrowRight className="w-3.5 h-3.5 text-sky-400" />
        <span>2. Pilih mode <strong>Frames to Video / Image to Video</strong></span>
        <ArrowRight className="w-3.5 h-3.5 text-sky-400" />
        <span>3. Unggah gambar scene & tempel prompt di bawah.</span>
      </div>

      {/* Flow Prompts List */}
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {storyboard.map((scene) => (
          <div
            key={scene.sceneNumber}
            className="rounded-xl border border-sky-150 bg-slate-50/60 p-4 flex flex-col justify-between gap-3 hover:border-sky-300 transition-colors"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-blue-600 text-white text-xs font-bold">
                    Scene {scene.sceneNumber}
                  </span>
                  <span className="text-xs font-mono font-semibold text-sky-800">
                    {scene.timeRange}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(`flow-${scene.sceneNumber}`, scene.googleFlowPrompt)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold rounded-md bg-white text-sky-700 hover:bg-sky-50 transition-colors border border-sky-200"
                >
                  {copiedKey === `flow-${scene.sceneNumber}` ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-600" />
                      <span className="text-emerald-700 font-bold">Tersalin!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Salin Prompt</span>
                    </>
                  )}
                </button>
              </div>

              <h3 className="text-sm font-bold text-slate-900 mb-1">
                {scene.sceneTitle}
              </h3>
              <p className="text-[11px] text-slate-500 mb-2.5">
                Basis Gambar: <span className="italic">{scene.visualSummary}</span>
              </p>

              <div className="bg-white rounded-lg border border-sky-100 p-3">
                <div className="text-[10px] font-bold uppercase tracking-wider text-sky-600 mb-1">
                  Prompt Motion Google Flow:
                </div>
                <p className="text-xs text-slate-800 font-mono leading-relaxed select-all">
                  {scene.googleFlowPrompt}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
