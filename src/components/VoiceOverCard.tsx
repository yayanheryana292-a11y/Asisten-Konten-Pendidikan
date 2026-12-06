import React, { useState } from 'react';
import { Mic, Copy, Check, Volume2, Download, RefreshCw, Sparkles, AlertCircle } from 'lucide-react';
import { AiStudioVoPackage } from '../types.ts';

interface VoiceOverCardProps {
  aiStudioVo: AiStudioVoPackage;
}

const VOICE_OPTIONS = [
  { id: 'Puck', label: 'Puck — Pria Ramah & Energik' },
  { id: 'Kore', label: 'Kore — Wanita Hangat & Jelas' },
  { id: 'Zephyr', label: 'Zephyr — Cerah & Santai' },
  { id: 'Charon', label: 'Charon — Pria Tenang & Berwibawa' },
  { id: 'Fenrir', label: 'Fenrir — Tegas & Dinamis' },
];

export const VoiceOverCard: React.FC<VoiceOverCardProps> = ({ aiStudioVo }) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [voMode, setVoMode] = useState<'clean' | 'marked'>('clean');
  const [selectedVoice, setSelectedVoice] = useState('Puck');
  const [editableText, setEditableText] = useState(aiStudioVo.cleanVoText);
  const [isGeneratingAudio, setIsGeneratingAudio] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [audioError, setAudioError] = useState<string | null>(null);

  // Keep editableText synced if a new topic result comes in
  React.useEffect(() => {
    setEditableText(aiStudioVo.cleanVoText);
    setAudioUrl(null);
    setAudioError(null);
  }, [aiStudioVo.cleanVoText]);

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleGenerateAudio = async () => {
    if (!editableText.trim() || isGeneratingAudio) return;

    setIsGeneratingAudio(true);
    setAudioError(null);

    try {
      const response = await fetch('/api/generate-vo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: editableText.trim(),
          style: aiStudioVo.voiceStyleInstruction,
          voiceName: selectedVoice,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.success || !data.audioBase64) {
        throw new Error(data.error || 'Gagal membuat audio Voice Over.');
      }

      const dataUrl = `data:${data.mimeType || 'audio/wav'};base64,${data.audioBase64}`;
      setAudioUrl(dataUrl);
    } catch (err: any) {
      setAudioError(err?.message || 'Kendala saat membuat audio VO.');
    } finally {
      setIsGeneratingAudio(false);
    }
  };

  const handleDownloadWav = () => {
    if (!audioUrl) return;
    const link = document.createElement('a');
    link.href = audioUrl;
    link.download = `VO-YanHer-Studio-${selectedVoice}.wav`;
    link.click();
  };

  const displayedScript = voMode === 'clean' ? aiStudioVo.cleanVoText : aiStudioVo.markedVoText;

  return (
    <div className="bg-white rounded-2xl border border-sky-100 shadow-sm p-5 sm:p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-sky-100">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-sky-500 text-white flex items-center justify-center font-bold shadow-xs shrink-0">
            <Mic className="w-5 h-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-bold text-slate-900">
                3. Voice Over (VO) — Google AI Studio
              </h2>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-800 border border-sky-200">
                Siap Pakai & Audio Langsung
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Salin arahan suara + naskah ke Google AI Studio (aistudio.google.com), atau langsung buat audio VO-nya di sini
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() =>
            handleCopy(
              'all-vo',
              `STYLE PROMPT (Google AI Studio):\n${aiStudioVo.voiceStyleInstruction}\n\nREKOMENDASI SUARA:\n${aiStudioVo.recommendedVoice}\n\nNASKAH VO BERSIH:\n${aiStudioVo.cleanVoText}`
            )
          }
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-sky-50 text-sky-700 hover:bg-sky-100 transition-colors self-start sm:self-auto border border-sky-200"
        >
          {copiedKey === 'all-vo' ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              <span className="text-emerald-700 font-bold">Paket VO Tersalin!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Salin Paket VO</span>
            </>
          )}
        </button>
      </div>

      {/* Step-by-step instructions for Google AI Studio */}
      <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Style Instruction & Notes */}
        <div className="space-y-3">
          <div className="rounded-xl border border-sky-150 bg-sky-50/50 p-4">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-xs font-bold text-sky-900 uppercase tracking-wide flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-sky-600" />
                Style Prompt (Tempel di Google AI Studio)
              </span>
              <button
                type="button"
                onClick={() => handleCopy('vo-style', aiStudioVo.voiceStyleInstruction)}
                className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold rounded-md bg-white text-sky-700 hover:bg-sky-100 transition-colors border border-sky-200"
              >
                {copiedKey === 'vo-style' ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-600" />
                    <span className="text-emerald-700">Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>Salin Style</span>
                  </>
                )}
              </button>
            </div>
            <p className="text-xs text-slate-800 font-mono bg-white p-3 rounded-lg border border-sky-100 leading-relaxed select-all">
              {aiStudioVo.voiceStyleInstruction}
            </p>
            <div className="mt-2.5 space-y-1 text-xs text-slate-600">
              <p>
                <strong className="text-sky-800">Rekomendasi Suara:</strong> {aiStudioVo.recommendedVoice}
              </p>
              <p>
                <strong className="text-sky-800">Catatan Intonasi:</strong> {aiStudioVo.pacingNotes}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs text-slate-600 space-y-1">
            <p className="font-bold text-slate-800">Cara Pakai di Google AI Studio (aistudio.google.com):</p>
            <p>1. Buka Google AI Studio lalu pilih menu <strong>Generate Speech / Audio</strong>.</p>
            <p>2. Pilih suara (misal <strong>Puck</strong> atau <strong>Kore</strong>) dan tempel <em>Style Prompt</em> di atas.</p>
            <p>3. Tempel <em>Naskah VO Bersih</em> di sebelah kanan, lalu klik Run/Generate.</p>
          </div>
        </div>

        {/* VO Script Box */}
        <div className="rounded-xl border border-sky-150 bg-sky-50/30 p-4 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setVoMode('clean')}
                  className={`px-2.5 py-1 rounded-md text-xs font-bold transition-all ${
                    voMode === 'clean'
                      ? 'bg-sky-600 text-white'
                      : 'bg-white text-slate-600 border border-sky-100 hover:bg-sky-50'
                  }`}
                >
                  Naskah Bersih (AI Studio)
                </button>
                <button
                  type="button"
                  onClick={() => setVoMode('marked')}
                  className={`px-2.5 py-1 rounded-md text-xs font-bold transition-all ${
                    voMode === 'marked'
                      ? 'bg-sky-600 text-white'
                      : 'bg-white text-slate-600 border border-sky-100 hover:bg-sky-50'
                  }`}
                >
                  Dengan Penanda Jeda
                </button>
              </div>

              <button
                type="button"
                onClick={() => handleCopy('vo-script', displayedScript)}
                className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold rounded-md bg-white text-sky-700 hover:bg-sky-100 transition-colors border border-sky-200"
              >
                {copiedKey === 'vo-script' ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-600" />
                    <span className="text-emerald-700">Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>Salin Naskah</span>
                  </>
                )}
              </button>
            </div>

            <div className="bg-white rounded-lg border border-sky-100 p-3.5 text-xs sm:text-sm text-slate-800 leading-relaxed font-medium select-all">
              {displayedScript}
            </div>
          </div>

          <p className="text-[11px] text-slate-500 mt-2.5">
            💡 Gunakan <strong>Naskah Bersih</strong> saat ditempel ke generator suara AI agar tanda kurung tidak ikut terbaca.
          </p>
        </div>
      </div>

      {/* Direct Gemini TTS Audio Generator */}
      <div className="mt-4 rounded-xl border border-sky-200 bg-gradient-to-r from-sky-50/80 via-white to-sky-50/80 p-4 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Volume2 className="w-4 h-4 text-sky-600" />
            <h3 className="text-sm font-bold text-slate-900">
              Buat Audio Voice Over Langsung di Aplikasi
            </h3>
          </div>
          <span className="text-[11px] font-medium text-sky-700">
            Powered by Gemini Speech
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
          <div className="sm:col-span-2">
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
              Teks VO yang Akan Dibacakan (Bisa Diedit Sebelum Dibuat):
            </label>
            <textarea
              rows={2}
              value={editableText}
              onChange={(e) => setEditableText(e.target.value)}
              className="w-full rounded-lg border border-sky-200 bg-white px-3 py-2 text-xs sm:text-sm text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-sky-500 resize-none"
              disabled={isGeneratingAudio}
            />
          </div>

          <div className="space-y-2">
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Pilih Karakter Suara:
              </label>
              <select
                value={selectedVoice}
                onChange={(e) => setSelectedVoice(e.target.value)}
                className="w-full rounded-lg border border-sky-200 bg-white px-3 py-2 text-xs text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-sky-500"
                disabled={isGeneratingAudio}
              >
                {VOICE_OPTIONS.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.label}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={handleGenerateAudio}
              disabled={!editableText.trim() || isGeneratingAudio}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 disabled:bg-slate-300 text-white font-bold text-xs shadow-xs transition-all"
            >
              {isGeneratingAudio ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Membuat Suara...</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Buat & Putar Audio VO</span>
                </>
              )}
            </button>
          </div>
        </div>

        {audioError && (
          <div className="p-2.5 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{audioError}</span>
          </div>
        )}

        {audioUrl && (
          <div className="pt-2 flex flex-col sm:flex-row items-center gap-3 bg-white p-3 rounded-xl border border-sky-200">
            <audio controls src={audioUrl} className="w-full sm:flex-1 h-9" />
            <button
              type="button"
              onClick={handleDownloadWav}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Unduh Audio (.wav)</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
