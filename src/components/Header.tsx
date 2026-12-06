import React from 'react';
import { Sparkles, Video, Share2, BookOpen, Clapperboard, Mic } from 'lucide-react';

const STUDIO_ICON_URL = '/assets/aistudio/Desain_tanpa_judul__7__932b3ce2.png';

export const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-sky-100 shadow-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-tr from-sky-100 via-white to-sky-200 border border-sky-200 flex items-center justify-center shadow-md shadow-sky-500/15 shrink-0 overflow-hidden">
              <img
                src={STUDIO_ICON_URL}
                alt="Ikon Asisten Konten By YanHer Creative Studio"
                className="w-full h-full object-cover object-top scale-[2.2] origin-[50%_8%]"
              />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-lg sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                  Asisten Konten <span className="text-sky-600">By YanHer Creative Studio</span>
                </h1>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-sky-100 text-sky-800 border border-sky-200">
                  <Sparkles className="w-3 h-3 text-sky-600" />
                  AI Edukasi Guru
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                Bantu Bapak/Ibu Guru membuat ide konten, naskah 30 detik, storyboard, prompt Google Flow, VO AI Studio, caption & hashtag.
              </p>
            </div>
          </div>

          {/* Value props badges */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
            <span className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-sky-50/70 border border-sky-100 text-sky-900 font-medium">
              <BookOpen className="w-3.5 h-3.5 text-sky-600" /> 5 Ide
            </span>
            <span className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-sky-50/70 border border-sky-100 text-sky-900 font-medium">
              <Video className="w-3.5 h-3.5 text-sky-600" /> Naskah 30s
            </span>
            <span className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-sky-50/70 border border-sky-100 text-sky-900 font-medium">
              <Clapperboard className="w-3.5 h-3.5 text-sky-600" /> Storyboard & Flow
            </span>
            <span className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-sky-50/70 border border-sky-100 text-sky-900 font-medium">
              <Mic className="w-3.5 h-3.5 text-sky-600" /> VO AI Studio
            </span>
            <span className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-sky-50/70 border border-sky-100 text-sky-900 font-medium">
              <Share2 className="w-3.5 h-3.5 text-sky-600" /> Caption & Tag
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};
