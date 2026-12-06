import React, { useState, useEffect } from 'react';
import { Header } from './components/Header.tsx';
import { TopicInput } from './components/TopicInput.tsx';
import { IdeasCard } from './components/IdeasCard.tsx';
import { VideoScriptCard } from './components/VideoScriptCard.tsx';
import { StoryboardCard } from './components/StoryboardCard.tsx';
import { ImageToVideoCard } from './components/ImageToVideoCard.tsx';
import { VoiceOverCard } from './components/VoiceOverCard.tsx';
import { CaptionCard } from './components/CaptionCard.tsx';
import { HashtagsCard } from './components/HashtagsCard.tsx';
import { GeneratedContentResult } from './types.ts';
import {
  Sparkles,
  Copy,
  Check,
  Download,
  History,
  LayoutGrid,
  Lightbulb,
  Video,
  Clapperboard,
  Film,
  Mic,
  MessageSquare,
  Hash,
  HeartHandshake,
  AlertCircle
} from 'lucide-react';

export default function App() {
  const [result, setResult] = useState<GeneratedContentResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'all' | 'ideas' | 'script' | 'storyboard' | 'i2v' | 'vo' | 'caption' | 'hashtags'>('all');
  const [copiedAll, setCopiedAll] = useState(false);
  const [history, setHistory] = useState<GeneratedContentResult[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Load history from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('asisten_yayan_history');
      if (saved) {
        setHistory(JSON.parse(saved));
      }
    } catch (e) {
      console.warn('Could not read history from localStorage', e);
    }
  }, []);

  // Save history helper
  const saveToHistory = (item: GeneratedContentResult) => {
    try {
      const updated = [item, ...history.filter((h) => h.topic !== item.topic)].slice(0, 10);
      setHistory(updated);
      localStorage.setItem('asisten_yayan_history', JSON.stringify(updated));
    } catch (e) {
      console.warn('Could not save to localStorage', e);
    }
  };

  const handleGenerate = async (topic: string, gradeLevel: string, style: string) => {
    setIsLoading(true);
    setErrorMsg(null);

    try {
      const response = await fetch('/api/generate-content', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ topic, gradeLevel, style }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `Server error (${response.status})`);
      }

      const resJson = await response.json();
      if (resJson.success && resJson.data) {
        setResult(resJson.data);
        saveToHistory(resJson.data);

        // Scroll smoothly to results
        setTimeout(() => {
          const resultsEl = document.getElementById('hasil-konten');
          if (resultsEl) {
            resultsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 150);
      } else {
        throw new Error('Format data tidak sesuai.');
      }
    } catch (err: any) {
      console.error('Error generating:', err);
      setErrorMsg(err.message || 'Gagal membuat konten. Silakan coba kembali.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyAllPackage = () => {
    if (!result) return;

    const fullPackageText = `================================================
ASISTEN KONTEN BY YANHER CREATIVE STUDIO - PAKET KONTEN EDUKASI GURU
Topik: ${result.topic}
================================================

💡 TIPS DARI PAK YAYAN:
${result.summaryTip}

------------------------------------------------
1. LIMA IDE KONTEN EDUKASI
------------------------------------------------
${result.ideas
  .map(
    (idea) => `[Ide #${idea.number}] ${idea.title} (${idea.format})
• Hook: "${idea.hook}"
• Ringkasan: ${idea.description}`
  )
  .join('\n\n')}

------------------------------------------------
2. NASKAH VIDEO 30 DETIK
------------------------------------------------
Judul: ${result.videoScript.title}
Durasi: ${result.videoScript.targetDuration}
Saran Setting: ${result.videoScript.visualSetting}

[00:00 - 00:03] Hook Pembuka:
Visual: ${result.videoScript.hook.visual}
Lisan: "${result.videoScript.hook.spoken}"

[00:04 - 00:25] Isi Pokok:
Visual: ${result.videoScript.body.visual}
Lisan: "${result.videoScript.body.spoken}"

[00:26 - 00:30] Call to Action:
Visual: ${result.videoScript.callToAction.visual}
Lisan: "${result.videoScript.callToAction.spoken}"

Teks Bacaan Utuh:
"${result.videoScript.fullScriptText}"
${
  result.storyboard && result.storyboard.length > 0
    ? `
------------------------------------------------
3. PROMPT STORYBOARD & VO (NANO BANANA / CHATGPT)
------------------------------------------------
${result.storyboard
  .map(
    (s) => `[Scene ${s.sceneNumber} | ${s.timeRange}] ${s.sceneTitle}
VO: "${s.voLine}"
Nano Banana Prompt: ${s.nanoBananaPrompt}
ChatGPT Prompt: ${s.chatgptPrompt}`
  )
  .join('\n\n')}

------------------------------------------------
4. PROMPT IMAGE TO VIDEO (GOOGLE FLOW)
------------------------------------------------
${result.storyboard
  .map(
    (s) => `[Scene ${s.sceneNumber} | ${s.timeRange}] ${s.sceneTitle}
Google Flow Motion Prompt: ${s.googleFlowPrompt}`
  )
  .join('\n\n')}`
    : ''
}${
  result.aiStudioVo
    ? `

------------------------------------------------
5. VOICE OVER (VO) GOOGLE AI STUDIO
------------------------------------------------
Style Prompt: ${result.aiStudioVo.voiceStyleInstruction}
Rekomendasi Suara: ${result.aiStudioVo.recommendedVoice}
Naskah VO Bersih:
${result.aiStudioVo.cleanVoText}`
    : ''
}

------------------------------------------------
6. CAPTION MEDIA SOSIAL
------------------------------------------------
${result.socialCaption.fullCaption}

------------------------------------------------
7. HASHTAG RELEVAN
------------------------------------------------
${result.hashtags.join(' ')}

================================================
Dibuat dengan Asisten Konten By YanHer Creative Studio (AI untuk Guru)
`;

    navigator.clipboard.writeText(fullPackageText);
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2000);
  };

  const handleDownloadTxt = () => {
    if (!result) return;

    const fullPackageText = `================================================
ASISTEN KONTEN BY YANHER CREATIVE STUDIO - PAKET KONTEN EDUKASI GURU
Topik: ${result.topic}
================================================

TIPS DARI PAK YAYAN:
${result.summaryTip}

1. LIMA IDE KONTEN:
${result.ideas
  .map(
    (idea) => `[Ide #${idea.number}] ${idea.title} (${idea.format})\n- Hook: "${idea.hook}"\n- Penjelasan: ${idea.description}`
  )
  .join('\n\n')}

2. NASKAH VIDEO 30 DETIK:
Judul: ${result.videoScript.title}
Setting: ${result.videoScript.visualSetting}

[00:00 - 00:03] Hook:
Visual: ${result.videoScript.hook.visual}
Lisan: ${result.videoScript.hook.spoken}

[00:04 - 00:25] Isi:
Visual: ${result.videoScript.body.visual}
Lisan: ${result.videoScript.body.spoken}

[00:26 - 00:30] Penutup (CTA):
Visual: ${result.videoScript.callToAction.visual}
Lisan: ${result.videoScript.callToAction.spoken}

Teks Utuh:
${result.videoScript.fullScriptText}
${
  result.storyboard && result.storyboard.length > 0
    ? `
3. PROMPT STORYBOARD & VO (NANO BANANA / CHATGPT):
${result.storyboard
  .map(
    (s) => `[Scene ${s.sceneNumber} | ${s.timeRange}] ${s.sceneTitle}
- VO: "${s.voLine}"
- Nano Banana: ${s.nanoBananaPrompt}
- ChatGPT: ${s.chatgptPrompt}`
  )
  .join('\n\n')}

4. PROMPT IMAGE TO VIDEO (GOOGLE FLOW):
${result.storyboard
  .map(
    (s) => `[Scene ${s.sceneNumber} | ${s.timeRange}] ${s.sceneTitle}
- Prompt Google Flow: ${s.googleFlowPrompt}`
  )
  .join('\n\n')}`
    : ''
}${
  result.aiStudioVo
    ? `

5. VOICE OVER (VO) GOOGLE AI STUDIO:
- Style Prompt: ${result.aiStudioVo.voiceStyleInstruction}
- Rekomendasi Suara: ${result.aiStudioVo.recommendedVoice}
- Naskah VO Bersih: ${result.aiStudioVo.cleanVoText}`
    : ''
}

6. CAPTION MEDIA SOSIAL:
${result.socialCaption.fullCaption}

7. HASHTAG:
${result.hashtags.join(' ')}
`;

    const blob = new Blob([fullPackageText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Konten-Guru-${result.topic.slice(0, 25).replace(/[^a-zA-Z0-9]/g, '_')}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50/60 via-slate-50 to-white flex flex-col text-slate-800">
      <Header />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 sm:space-y-8">
        {/* Welcome Hero Greeting */}
        <section className="bg-gradient-to-r from-sky-500 via-sky-600 to-blue-600 rounded-2xl text-white p-5 sm:p-7 shadow-sm relative overflow-hidden">
          <div className="absolute right-0 top-0 translate-x-12 -translate-y-8 opacity-10 pointer-events-none">
            <Sparkles className="w-64 h-64 text-white" />
          </div>

          <div className="relative z-10 max-w-3xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-xs text-xs font-semibold text-white mb-2.5">
              👋 Selamat datang Bapak & Ibu Guru Hebat!
            </span>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tight">
              Siap Bikin Konten Edukasi yang Menarik & Menginspirasi?
            </h2>
            <p className="mt-2 text-sky-100 text-xs sm:text-sm md:text-base leading-relaxed">
              Cukup tulis topik materi yang ingin dibahas, klik <strong className="text-white underline decoration-sky-300">Buat Konten</strong>, dan langsung dapatkan 5 ide segar, naskah video 30 detik, prompt Storyboard (Nano Banana/ChatGPT), prompt Image-to-Video (Google Flow), VO Google AI Studio, caption ramah, dan hashtag lengkap!
            </p>
          </div>
        </section>

        {/* Input Form Section */}
        <section>
          <TopicInput onGenerate={handleGenerate} isLoading={isLoading} />
        </section>

        {/* Error Alert if any */}
        {errorMsg && (
          <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 flex items-start gap-3 text-sm">
            <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Terjadi Kendala</p>
              <p className="text-xs sm:text-sm mt-0.5">{errorMsg}</p>
            </div>
          </div>
        )}

        {/* Results Section */}
        {result && (
          <section id="hasil-konten" className="space-y-6 pt-2">
            {/* Top Summary Banner */}
            <div className="bg-white rounded-2xl border border-sky-200 p-5 sm:p-6 shadow-sm">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-sky-100">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-sky-600 uppercase tracking-wider">
                      Hasil Paket Konten
                    </span>
                    <span className="text-slate-300">•</span>
                    <span className="text-xs text-slate-500 font-medium">
                      Siap Digunakan
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                    {result.topic}
                  </h3>
                </div>

                {/* Primary Action Buttons */}
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyAllPackage}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-xs sm:text-sm shadow-sm shadow-sky-500/20 transition-all active:scale-98"
                  >
                    {copiedAll ? (
                      <>
                        <Check className="w-4 h-4 text-white" />
                        <span>Semua Paket Tersalin!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Salin Semua Paket Konten</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleDownloadTxt}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-800 border border-sky-200 font-semibold text-xs sm:text-sm transition-all"
                    title="Unduh sebagai file catatan (.txt)"
                  >
                    <Download className="w-4 h-4 text-sky-600" />
                    <span>Unduh .txt</span>
                  </button>

                  {history.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setShowHistory(!showHistory)}
                      className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs sm:text-sm font-medium transition-all"
                      title="Riwayat ide sebelumnya"
                    >
                      <History className="w-4 h-4 text-slate-500" />
                      <span className="hidden sm:inline">Riwayat ({history.length})</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Pak Yayan's Pedagogical Tip */}
              {result.summaryTip && (
                <div className="mt-4 p-3.5 rounded-xl bg-sky-50/80 border border-sky-100 flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-sky-100 to-sky-200 border border-sky-200 overflow-hidden shrink-0 shadow-xs">
                    <img
                      src="/assets/aistudio/Desain_tanpa_judul__7__932b3ce2.png"
                      alt="YanHer Creative Studio"
                      className="w-full h-full object-cover object-top scale-[2.2] origin-[50%_8%]"
                    />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-sky-800 uppercase tracking-wide">
                      Catatan Hangat dari Pak Yayan:
                    </span>
                    <p className="text-xs sm:text-sm text-slate-700 mt-0.5 leading-relaxed">
                      "{result.summaryTip}"
                    </p>
                  </div>
                </div>
              )}

              {/* View Switcher Tabs */}
              <div className="flex flex-wrap items-center gap-1.5 mt-5 pt-3 border-t border-sky-100">
                <button
                  type="button"
                  onClick={() => setActiveTab('all')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                    activeTab === 'all'
                      ? 'bg-sky-600 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-sky-50 hover:text-sky-700'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>Semua Sekaligus</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('ideas')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                    activeTab === 'ideas'
                      ? 'bg-sky-600 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-sky-50 hover:text-sky-700'
                  }`}
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>5 Ide Konten</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('script')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                    activeTab === 'script'
                      ? 'bg-sky-600 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-sky-50 hover:text-sky-700'
                  }`}
                >
                  <Video className="w-3.5 h-3.5" />
                  <span>Naskah 30s</span>
                </button>
                {result.storyboard && result.storyboard.length > 0 && (
                  <>
                    <button
                      type="button"
                      onClick={() => setActiveTab('storyboard')}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                        activeTab === 'storyboard'
                          ? 'bg-sky-600 text-white shadow-xs'
                          : 'bg-slate-100 text-slate-600 hover:bg-sky-50 hover:text-sky-700'
                      }`}
                    >
                      <Clapperboard className="w-3.5 h-3.5" />
                      <span>Storyboard (Nano Banana/ChatGPT)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('i2v')}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                        activeTab === 'i2v'
                          ? 'bg-sky-600 text-white shadow-xs'
                          : 'bg-slate-100 text-slate-600 hover:bg-sky-50 hover:text-sky-700'
                      }`}
                    >
                      <Film className="w-3.5 h-3.5" />
                      <span>Image to Video (Google Flow)</span>
                    </button>
                  </>
                )}
                {result.aiStudioVo && (
                  <button
                    type="button"
                    onClick={() => setActiveTab('vo')}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                      activeTab === 'vo'
                        ? 'bg-sky-600 text-white shadow-xs'
                        : 'bg-slate-100 text-slate-600 hover:bg-sky-50 hover:text-sky-700'
                    }`}
                  >
                    <Mic className="w-3.5 h-3.5" />
                    <span>VO (Google AI Studio)</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setActiveTab('caption')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                    activeTab === 'caption'
                      ? 'bg-sky-600 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-sky-50 hover:text-sky-700'
                  }`}
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Caption</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('hashtags')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                    activeTab === 'hashtags'
                      ? 'bg-sky-600 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-sky-50 hover:text-sky-700'
                  }`}
                >
                  <Hash className="w-3.5 h-3.5" />
                  <span>Hashtag</span>
                </button>
              </div>
            </div>

            {/* Content Cards according to active tab */}
            <div className="space-y-6">
              {(activeTab === 'all' || activeTab === 'ideas') && (
                <IdeasCard ideas={result.ideas} />
              )}

              {(activeTab === 'all' || activeTab === 'script') && (
                <VideoScriptCard script={result.videoScript} />
              )}

              {result.storyboard && result.storyboard.length > 0 && (activeTab === 'all' || activeTab === 'storyboard') && (
                <StoryboardCard storyboard={result.storyboard} />
              )}

              {result.storyboard && result.storyboard.length > 0 && (activeTab === 'all' || activeTab === 'i2v') && (
                <ImageToVideoCard storyboard={result.storyboard} />
              )}

              {result.aiStudioVo && (activeTab === 'all' || activeTab === 'vo') && (
                <VoiceOverCard aiStudioVo={result.aiStudioVo} />
              )}

              {(activeTab === 'all' || activeTab === 'caption') && (
                <CaptionCard caption={result.socialCaption} hashtags={result.hashtags} />
              )}

              {(activeTab === 'all' || activeTab === 'hashtags') && (
                <HashtagsCard hashtags={result.hashtags} />
              )}
            </div>
          </section>
        )}

        {/* Saved History Drawer / Section */}
        {showHistory && history.length > 0 && (
          <section className="bg-white rounded-2xl border border-sky-100 p-5 shadow-sm">
            <div className="flex items-center justify-between pb-3 border-b border-sky-100 mb-3">
              <div className="flex items-center gap-2">
                <History className="w-4 h-4 text-sky-600" />
                <h3 className="font-bold text-slate-900 text-sm">
                  Riwayat Topik yang Pernah Dibuat
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowHistory(false)}
                className="text-xs text-slate-400 hover:text-slate-600"
              >
                Tutup
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
              {history.map((hist, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setResult(hist);
                    setShowHistory(false);
                  }}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    result?.topic === hist.topic
                      ? 'border-sky-500 bg-sky-50/50'
                      : 'border-slate-200 hover:border-sky-300 hover:bg-slate-50'
                  }`}
                >
                  <p className="font-bold text-xs text-slate-800 line-clamp-1">
                    {hist.topic}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-1 line-clamp-2">
                    {hist.ideas?.[0]?.title || '5 Ide & Naskah 30s'}
                  </p>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Footer info & motivational note */}
        <footer className="text-center pt-8 pb-10 border-t border-sky-150/70 text-xs text-slate-500 space-y-2">
          <div className="flex items-center justify-center gap-2 font-medium text-slate-700">
            <HeartHandshake className="w-4 h-4 text-sky-600" />
            <span>Asisten Konten By YanHer Creative Studio — Dibuat dengan bangga untuk memajukan pendidikan Indonesia</span>
          </div>
          <p className="text-slate-400">
            Membantu guru menyebarkan inspirasi dan ilmu di TikTok, Instagram Reels, dan YouTube Shorts.
          </p>
        </footer>
      </main>
    </div>
  );
}
