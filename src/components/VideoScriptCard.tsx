import React, { useState, useEffect } from 'react';
import { Video, Copy, Check, Play, Pause, RotateCcw, Clock, Eye, MessageSquare, Sparkles } from 'lucide-react';
import { VideoScript } from '../types.ts';

interface VideoScriptCardProps {
  script: VideoScript;
}

export const VideoScriptCard: React.FC<VideoScriptCardProps> = ({ script }) => {
  const [copied, setCopied] = useState(false);
  const [isPracticing, setIsPracticing] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(30);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    let interval: any = null;
    if (timerRunning && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => prev - 1);
      }, 1000);
    } else if (timerSeconds === 0) {
      setTimerRunning(false);
    }
    return () => clearInterval(interval);
  }, [timerRunning, timerSeconds]);

  const handleStartTimer = () => {
    if (timerSeconds === 0) setTimerSeconds(30);
    setTimerRunning(true);
  };

  const handlePauseTimer = () => {
    setTimerRunning(false);
  };

  const handleResetTimer = () => {
    setTimerRunning(false);
    setTimerSeconds(30);
  };

  const handleCopy = () => {
    const text = `🎬 NASKAH VIDEO 30 DETIK: ${script.title}
Durasi: ${script.targetDuration}
Saran Setting: ${script.visualSetting}

[00:00 - 00:03] HOOK PEMBUKA
Visual: ${script.hook.visual}
Audio/Lisan: "${script.hook.spoken}"

[00:04 - 00:25] ISI POKOK
Visual: ${script.body.visual}
Audio/Lisan: "${script.body.spoken}"

[00:26 - 00:30] CALL TO ACTION
Visual: ${script.callToAction.visual}
Audio/Lisan: "${script.callToAction.spoken}"

--- TEKS LENGKAP BACAAN ---
${script.fullScriptText}`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-2xl border border-sky-100 shadow-sm p-5 sm:p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-sky-100">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-sky-500 text-white flex items-center justify-center font-bold shadow-xs">
            <Video className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-slate-900">
                Naskah Video 30 Detik
              </h2>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 border border-blue-200">
                ⏱️ Pas 30 Detik
              </span>
            </div>
            <p className="text-xs text-slate-500">
              {script.title || 'Format naskah praktis siap rekam di smartphone'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPracticing(!isPracticing)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-sky-100/70 text-sky-800 hover:bg-sky-200/70 transition-colors border border-sky-200"
          >
            <Clock className="w-3.5 h-3.5 text-sky-600" />
            <span>{isPracticing ? 'Tutup Latihan' : 'Latihan Baca (Timer 30s)'}</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-sky-50 text-sky-700 hover:bg-sky-100 transition-colors border border-sky-200"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-700 font-bold">Naskah Tersalin!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Salin Naskah</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Setting recommendation */}
      {script.visualSetting && (
        <div className="mt-3.5 px-3.5 py-2.5 rounded-xl bg-sky-50/60 border border-sky-100 flex items-start gap-2.5 text-xs sm:text-sm text-sky-900">
          <Eye className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-sky-800">Saran Setting & Suasana: </span>
            <span className="text-slate-700">{script.visualSetting}</span>
          </div>
        </div>
      )}

      {/* Practice Timer Mode if opened */}
      {isPracticing && (
        <div className="mt-4 p-4 rounded-xl bg-gradient-to-br from-sky-900 to-blue-950 text-white shadow-md animate-fadeIn">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pb-3 border-b border-sky-800/60">
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase tracking-wider text-sky-300 font-bold">
                Mode Simulasi Rekam Naskah
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="text-2xl font-black font-mono tracking-tight px-3 py-1 rounded-lg bg-sky-800/80 text-white">
                00:{timerSeconds < 10 ? `0${timerSeconds}` : timerSeconds}
              </div>
              {timerRunning ? (
                <button
                  type="button"
                  onClick={handlePauseTimer}
                  className="p-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-white transition-colors"
                  title="Jeda"
                >
                  <Pause className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleStartTimer}
                  className="p-2 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white transition-colors"
                  title="Mulai"
                >
                  <Play className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={handleResetTimer}
                className="p-2 rounded-lg bg-sky-800 hover:bg-sky-700 text-sky-200 transition-colors"
                title="Ulangi"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Progress bar */}
          <div className="w-full bg-sky-950/80 rounded-full h-1.5 mt-2.5 overflow-hidden">
            <div
              className="bg-sky-400 h-1.5 transition-all duration-1000"
              style={{ width: `${((30 - timerSeconds) / 30) * 100}%` }}
            />
          </div>

          <div className="mt-3 p-3 bg-sky-800/30 rounded-lg border border-sky-700/50">
            <p className="text-sm sm:text-base leading-relaxed text-sky-100 font-medium select-none">
              "{script.fullScriptText}"
            </p>
          </div>
          <p className="text-[11px] text-sky-300 mt-2 text-center">
            💡 Tips Pak Yayan: Bacalah dengan senyum alami dan intonasi santai seperti sedang bercerita ke kawan akrab.
          </p>
        </div>
      )}

      {/* 3 Step Timeline */}
      <div className="mt-4 space-y-3">
        {/* Step 1: Hook */}
        <div className="p-3.5 sm:p-4 rounded-xl border border-sky-150 bg-sky-50/40 relative">
          <div className="flex items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 font-mono font-bold text-xs">
                {script.hook.timeRange || '00:00 - 00:03'}
              </span>
              <h3 className="font-bold text-slate-900 text-sm">
                1. Hook Pembuka (Curi Perhatian)
              </h3>
            </div>
            <span className="text-[11px] text-amber-700 font-semibold hidden sm:inline">
              3 Detik Pertama
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs sm:text-sm">
            <div className="bg-white/80 p-2.5 rounded-lg border border-sky-100">
              <div className="text-[11px] font-bold text-sky-700 uppercase tracking-wide mb-1 flex items-center gap-1">
                <Eye className="w-3 h-3" /> Aksi Visual Kamera:
              </div>
              <p className="text-slate-700 italic">{script.hook.visual}</p>
            </div>
            <div className="bg-white/80 p-2.5 rounded-lg border border-sky-100">
              <div className="text-[11px] font-bold text-emerald-700 uppercase tracking-wide mb-1 flex items-center gap-1">
                <MessageSquare className="w-3 h-3" /> Ucapan Guru:
              </div>
              <p className="text-slate-900 font-semibold">"{script.hook.spoken}"</p>
            </div>
          </div>
        </div>

        {/* Step 2: Body */}
        <div className="p-3.5 sm:p-4 rounded-xl border border-sky-150 bg-sky-50/40 relative">
          <div className="flex items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-md bg-sky-100 text-sky-900 font-mono font-bold text-xs">
                {script.body.timeRange || '00:04 - 00:25'}
              </span>
              <h3 className="font-bold text-slate-900 text-sm">
                2. Materi Inti (Solusi / Penjelasan Padat)
              </h3>
            </div>
            <span className="text-[11px] text-sky-700 font-semibold hidden sm:inline">
              21 Detik Inti
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs sm:text-sm">
            <div className="bg-white/80 p-2.5 rounded-lg border border-sky-100">
              <div className="text-[11px] font-bold text-sky-700 uppercase tracking-wide mb-1 flex items-center gap-1">
                <Eye className="w-3 h-3" /> Aksi Visual Kamera:
              </div>
              <p className="text-slate-700 italic">{script.body.visual}</p>
            </div>
            <div className="bg-white/80 p-2.5 rounded-lg border border-sky-100">
              <div className="text-[11px] font-bold text-emerald-700 uppercase tracking-wide mb-1 flex items-center gap-1">
                <MessageSquare className="w-3 h-3" /> Ucapan Guru:
              </div>
              <p className="text-slate-900 font-semibold">"{script.body.spoken}"</p>
            </div>
          </div>
        </div>

        {/* Step 3: CTA */}
        <div className="p-3.5 sm:p-4 rounded-xl border border-sky-150 bg-sky-50/40 relative">
          <div className="flex items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-900 font-mono font-bold text-xs">
                {script.callToAction.timeRange || '00:26 - 00:30'}
              </span>
              <h3 className="font-bold text-slate-900 text-sm">
                3. Call to Action (Ajakan Interaksi)
              </h3>
            </div>
            <span className="text-[11px] text-indigo-700 font-semibold hidden sm:inline">
              4 Detik Penutup
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs sm:text-sm">
            <div className="bg-white/80 p-2.5 rounded-lg border border-sky-100">
              <div className="text-[11px] font-bold text-sky-700 uppercase tracking-wide mb-1 flex items-center gap-1">
                <Eye className="w-3 h-3" /> Aksi Visual Kamera:
              </div>
              <p className="text-slate-700 italic">{script.callToAction.visual}</p>
            </div>
            <div className="bg-white/80 p-2.5 rounded-lg border border-sky-100">
              <div className="text-[11px] font-bold text-emerald-700 uppercase tracking-wide mb-1 flex items-center gap-1">
                <MessageSquare className="w-3 h-3" /> Ucapan Guru:
              </div>
              <p className="text-slate-900 font-semibold">"{script.callToAction.spoken}"</p>
            </div>
          </div>
        </div>
      </div>

      {/* Full Script Text Box */}
      <div className="mt-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-sky-600" />
            Teks Bacaan Utuh Saat Rekam:
          </span>
          <span className="text-[11px] text-slate-500">
            ± 60-75 kata (kecepatan normal santai)
          </span>
        </div>
        <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium bg-white p-3 rounded-lg border border-slate-200/80">
          "{script.fullScriptText}"
        </p>
      </div>
    </div>
  );
};
