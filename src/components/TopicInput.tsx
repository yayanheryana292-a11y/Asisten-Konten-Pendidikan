import React, { useState } from 'react';
import { Sparkles, Wand2, Lightbulb, RefreshCw, ChevronDown, Check } from 'lucide-react';
import { PRESET_TOPICS } from '../data/presetTopics.ts';

interface TopicInputProps {
  onGenerate: (topic: string, gradeLevel: string, style: string) => void;
  isLoading: boolean;
}

export const TopicInput: React.FC<TopicInputProps> = ({ onGenerate, isLoading }) => {
  const [topic, setTopic] = useState('');
  const [gradeLevel, setGradeLevel] = useState('Semua Jenjang / Umum');
  const [style, setStyle] = useState('Santai, Ramah & Akrab');
  const [showOptions, setShowOptions] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim() || isLoading) return;
    onGenerate(topic.trim(), gradeLevel, style);
  };

  const handleSelectPreset = (presetTitle: string) => {
    setTopic(presetTitle);
  };

  return (
    <div className="bg-white rounded-2xl border border-sky-100 shadow-sm p-5 sm:p-7 transition-all">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="topic-input" className="block text-sm sm:text-base font-bold text-slate-900 mb-2">
            Topik Konten Edukasi yang Ingin Dibahas
          </label>
          <div className="relative">
            <textarea
              id="topic-input"
              rows={3}
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Tulis topik atau materi apa yang ingin dibuatkan konten, contoh: Cara seru menjelaskan perkalian 7, atau Trik menghadapi siswa yang sering mengobrol di kelas..."
              className="w-full px-4 py-3.5 rounded-xl border border-sky-200 bg-sky-50/30 text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-sky-500 focus:border-transparent focus:bg-white text-sm sm:text-base transition-all resize-none"
              disabled={isLoading}
            />
            {topic && !isLoading && (
              <button
                type="button"
                onClick={() => setTopic('')}
                className="absolute top-3 right-3 text-xs text-slate-400 hover:text-slate-600 bg-slate-100 px-2 py-1 rounded-md"
              >
                Hapus
              </button>
            )}
          </div>
        </div>

        {/* Preset Suggestions */}
        <div className="pt-1">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 mb-2">
            <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
            <span>Inspirasi Topik Cepat (Klik untuk mencoba):</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {PRESET_TOPICS.map((preset) => (
              <button
                key={preset.title}
                type="button"
                onClick={() => handleSelectPreset(preset.title)}
                className={`text-xs px-3 py-1.5 rounded-full border transition-all text-left ${
                  topic === preset.title
                    ? 'bg-sky-500 text-white border-sky-500 font-semibold shadow-xs'
                    : 'bg-white text-slate-700 border-sky-150 hover:bg-sky-50 hover:border-sky-300'
                }`}
                disabled={isLoading}
              >
                {preset.title}
              </button>
            ))}
          </div>
        </div>

        {/* Optional Customization Toggle */}
        <div className="border-t border-sky-100/80 pt-3">
          <button
            type="button"
            onClick={() => setShowOptions(!showOptions)}
            className="flex items-center justify-between w-full text-xs sm:text-sm font-medium text-sky-700 hover:text-sky-900 transition-colors py-1"
          >
            <span>Pengaturan Tambahan (Jenjang Siswa & Gaya Bahasa)</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-200 ${showOptions ? 'rotate-180' : ''}`}
            />
          </button>

          {showOptions && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-3 pt-2">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Target Jenjang / Audiens
                </label>
                <select
                  value={gradeLevel}
                  onChange={(e) => setGradeLevel(e.target.value)}
                  className="w-full text-xs sm:text-sm bg-white border border-sky-200 rounded-lg px-3 py-2 text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-sky-400"
                  disabled={isLoading}
                >
                  <option value="Semua Jenjang / Umum">Semua Jenjang / Rekan Guru & Siswa</option>
                  <option value="PAUD & TK">PAUD & TK (Pendidikan Usia Dini)</option>
                  <option value="SD / Madrasah Ibtidaiyah">SD / MI (Sekolah Dasar)</option>
                  <option value="SMP / Madrasah Tsanawiyah">SMP / MTs (Remaja Awal)</option>
                  <option value="SMA / SMK">SMA / SMK (Remaja Dewasa)</option>
                  <option value="Orang Tua & Wali Murid">Orang Tua / Wali Murid</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Gaya Bahasa & Nada Bicara
                </label>
                <select
                  value={style}
                  onChange={(e) => setStyle(e.target.value)}
                  className="w-full text-xs sm:text-sm bg-white border border-sky-200 rounded-lg px-3 py-2 text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-sky-400"
                  disabled={isLoading}
                >
                  <option value="Santai, Ramah & Akrab">Santai, Ramah & Akrab (Gaya Obrolan Hangat)</option>
                  <option value="Ceria, Lucu & Menghibur">Ceria, Lucu & Menghibur (Seru dan Humoris)</option>
                  <option value="Inspiratif & Memotivasi">Inspiratif & Memotivasi (Penuh Semangat Pendidik)</option>
                  <option value="Praktis & To the Point">Praktis & To The Point (Cepat dan Padat)</option>
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Main Action Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={!topic.trim() || isLoading}
            className={`w-full py-3.5 px-6 rounded-xl font-bold text-base flex items-center justify-center gap-2.5 transition-all shadow-md ${
              !topic.trim() || isLoading
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
                : 'bg-gradient-to-r from-sky-500 via-sky-600 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white shadow-sky-500/25 hover:shadow-lg hover:shadow-sky-500/30 active:scale-[0.99]'
            }`}
          >
            {isLoading ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin" />
                <span>Pak Yayan Sedang Meracik Konten Edukasi...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                <span>Buat Konten</span>
              </>
            )}
          </button>
          <p className="text-center text-xs text-slate-400 mt-2">
            Klik sekali untuk menghasilkan 5 Ide, Naskah 30 Detik, Storyboard (Nano Banana/ChatGPT), Prompt Google Flow, VO Google AI Studio, Caption, & Hashtag!
          </p>
        </div>
      </form>
    </div>
  );
};
