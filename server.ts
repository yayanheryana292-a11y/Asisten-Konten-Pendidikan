import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, Type, ThinkingLevel } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

// Initialize Gemini Client
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function generateFallbackEducatorContent(topic: string, gradeLevel: string, style: string) {
  const cleanTopic = topic.trim();
  const safeTagTopic = cleanTopic.replace(/[^a-zA-Z0-9]/g, '');
  return {
    topic: cleanTopic,
    summaryTip: `Kunci membawakan materi "${cleanTopic}" adalah mengaitkannya dengan contoh nyata di kehidupan murid, bukan sekadar hafalan teori!`,
    ideas: [
      {
        number: 1,
        title: `3 Cara Praktis Memahami ${cleanTopic}`,
        format: 'Video Pendek / Reels',
        hook: `Siapa yang masih suka pusing kalau ketemu ${cleanTopic}? Sini merapat, ada cara gampangnya!`,
        description: `Bahas 3 trik praktis dengan bahasa santai dan analogi sehari-hari yang mudah diingat siswa.`,
      },
      {
        number: 2,
        title: `Mitos vs Fakta Seputar ${cleanTopic}`,
        format: 'Carousel Foto / Infografis',
        hook: `Jangan sampai keliru lagi! Ternyata selama ini banyak yang salah kaprah soal ini lho.`,
        description: `Luruskan 3 miskonsepsi umum yang sering dialami murid atau guru seputar topik ini dengan penjelasan yang ringan.`,
      },
      {
        number: 3,
        title: `Cerita Nyata di Kelas: Saat Murid Bingung Soal ${cleanTopic}`,
        format: 'Studi Kasus / Cerita Guru',
        hook: `Pernah nggak murid kalian tiba-tiba hening pas kalian jelasin materi ini? Ini trik penyelamat saya!`,
        description: `Bagikan pengalaman di kelas yang hangat dan relatable, mengundang respon dan empati sesama pendidik.`,
      },
      {
        number: 4,
        title: `Kuis Cepat 5 Detik: Uji Pemahaman ${cleanTopic}`,
        format: 'Kuis Interaktif / Story',
        hook: `Coba tes pemahaman kalian dalam 5 detik! Mana jawaban yang paling tepat?`,
        description: `Pertanyaan interaktif seru yang memancing rasa penasaran audiens untuk langsung mengetik di kolom komentar.`,
      },
      {
        number: 5,
        title: `Tips Guru: Cara Mengajar ${cleanTopic} Tanpa Bikin Ngantuk`,
        format: 'Tips Pendidik Kreatif',
        hook: `Rekan guru bingung bikin kelas tetap berenergi? Coba selipkan aktivitas 2 menit ini!`,
        description: `Langkah praktis dan ice breaking mini yang bisa langsung dipraktekkan guru esok hari di sekolah.`,
      },
    ],
    videoScript: {
      title: `Naskah 30 Detik: Rahasia ${cleanTopic}`,
      targetDuration: '30 Detik',
      visualSetting: 'Berdiri santai dengan pencahayaan terang di depan papan tulis atau ruang kerja, senyum hangat, memegang spidol atau buku catatan.',
      hook: {
        timeRange: '00:00 - 00:03',
        visual: 'Tersenyum ramah menghadap kamera, menunjuk ke layar dengan ekspresi ramah dan penasaran.',
        spoken: `Bapak Ibu Guru dan sahabat pelajar, pernah bingung saat bahas ${cleanTopic}?`,
      },
      body: {
        timeRange: '00:04 - 00:25',
        visual: 'Mengangkat jari 1 dan 2, menunjukkan ekspresi antusias, memperagakan gestur sederhana yang mudah diikuti.',
        spoken: `Kuncinya ada dua hal! Pertama, jangan mulai dari rumus kaku, tapi pakai analogi seru yang dekat dengan keseharian anak. Kedua, buat tantangan kecil berpasangan selama 2 menit agar semua murid terlibat aktif!`,
      },
      callToAction: {
        timeRange: '00:26 - 00:30',
        visual: 'Mendekat sedikit ke kamera sambil tersenyum hangat dan melambaikan tangan santai.',
        spoken: `Mudah banget kan? Yuk coba terapkan besok, dan tulis di komentar bagaimana respon siswa kalian!`,
      },
      fullScriptText: `Bapak Ibu Guru dan sahabat pelajar, pernah bingung saat bahas ${cleanTopic}? Kuncinya ada dua hal! Pertama, jangan mulai dari rumus kaku, tapi pakai analogi seru yang dekat dengan keseharian anak. Kedua, buat tantangan kecil berpasangan selama 2 menit agar semua murid terlibat aktif! Mudah banget kan? Yuk coba terapkan besok, dan tulis di komentar bagaimana respon siswa kalian!`,
    },
    storyboard: [
      {
        sceneNumber: 1,
        timeRange: '00:00 - 00:05',
        sceneTitle: 'Hook Pembuka',
        voLine: `Bapak Ibu Guru dan sahabat pelajar, pernah bingung saat bahas ${cleanTopic}?`,
        visualSummary: 'Guru tersenyum hangat di kelas sambil memegang papan tulis mini dengan pertanyaan pemantik.',
        nanoBananaPrompt: `Vertical 9:16 photo-realistic 3D Pixar-inspired educational illustration of a friendly Indonesian teacher wearing glasses and a neat white shirt standing in a bright modern classroom, holding a small whiteboard about "${cleanTopic}", warm morning sunlight, soft sky-blue and white palette, expressive curious smile, crisp high detail, no text clutter.`,
        chatgptPrompt: `Create a vertical 9:16 portrait image in a modern clean 3D animation style. A cheerful Indonesian teacher with glasses and a crisp white shirt stands in a bright sky-blue and white classroom, gesturing toward the viewer with an inviting expression while introducing "${cleanTopic}". Soft natural lighting, shallow depth of field, high quality.`,
        googleFlowPrompt: `Slow smooth push-in camera toward the smiling teacher in the classroom. The teacher raises one eyebrow curiously, gently leans forward, and gestures with an open hand toward the camera. Subtle sunlight dust motes floating, soft natural blinking and warm expression, 9:16 vertical.`,
      },
      {
        sceneNumber: 2,
        timeRange: '00:05 - 00:14',
        sceneTitle: 'Trik Pertama: Analogi Dekat Siswa',
        voLine: `Kuncinya ada dua hal! Pertama, jangan mulai dari rumus kaku, tapi pakai analogi seru yang dekat dengan keseharian anak.`,
        visualSummary: 'Visual ilustrasi benda sehari-hari yang berubah menjadi konsep belajar yang mudah dipahami.',
        nanoBananaPrompt: `Vertical 9:16 vibrant educational 3D illustration showing colorful everyday objects on a bright wooden school desk visually explaining "${cleanTopic}" in a fun playful way, glowing light-blue holographic icons floating above, clean white and sky-blue classroom background, ultra detailed, 9:16 aspect ratio.`,
        chatgptPrompt: `Generate a vertical 9:16 bright 3D educational visual of a teacher's desk with playful everyday props illustrating "${cleanTopic}", surrounded by floating soft sky-blue geometric icons and sparkles. Clean, friendly, easy-to-understand aesthetic for students, soft studio lighting.`,
        googleFlowPrompt: `Gentle parallax camera pan from left to right across the desk. The everyday props lift slightly and hover smoothly while soft glowing sky-blue icons rotate gently in the air. Warm upbeat lighting, smooth cinematic motion, 9:16 vertical.`,
      },
      {
        sceneNumber: 3,
        timeRange: '00:14 - 00:23',
        sceneTitle: 'Trik Kedua: Tantangan Kolaborasi',
        voLine: `Kedua, buat tantangan kecil berpasangan selama 2 menit agar semua murid terlibat aktif!`,
        visualSummary: 'Siswa-siswa berpasangan berdiskusi antusias di kelas yang ceria.',
        nanoBananaPrompt: `Vertical 9:16 warm 3D educational scene of two cheerful Indonesian students sitting together at a bright classroom desk, excitedly discussing and high-fiving while solving a fun 2-minute challenge about "${cleanTopic}", bright sky-blue classroom walls, joyful atmosphere, soft daylight, crisp 8k quality.`,
        chatgptPrompt: `Create a vertical 9:16 heartwarming 3D animated scene inside an Indonesian classroom. Two smiling students collaborate happily over a notebook on "${cleanTopic}", showing a lightbulb moment of understanding. Bright white and light blue color scheme, warm natural light.`,
        googleFlowPrompt: `Medium shot with a subtle handheld-free smooth arc movement. The two students nod excitedly, point to their notebook, and smile at each other in an aha moment. Soft ambient classroom movement in the background, warm natural light, 9:16 vertical.`,
      },
      {
        sceneNumber: 4,
        timeRange: '00:23 - 00:30',
        sceneTitle: 'Penutup & Ajakan Komentar',
        voLine: `Mudah banget kan? Yuk coba terapkan besok, dan tulis di komentar bagaimana respon siswa kalian!`,
        visualSummary: 'Guru tersenyum percaya diri memberi jempol dan menunjuk ke arah bawah (kolom komentar).',
        nanoBananaPrompt: `Vertical 9:16 medium close-up 3D illustration of the friendly Indonesian teacher with glasses and white shirt smiling warmly, giving an encouraging thumbs up and pointing gently downward toward the comment area, bright sky-blue gradient backdrop with subtle floating education icons, crisp clean aesthetic.`,
        chatgptPrompt: `Generate a vertical 9:16 medium close-up portrait in polished 3D style of the friendly Indonesian teacher smiling warmly at the camera, giving a thumbs up and gently pointing down to invite comments. Bright clean sky-blue and white background, cheerful mood.`,
        googleFlowPrompt: `Steady medium shot with gentle zoom-out. The teacher smiles warmly, nods approvingly, raises a thumbs-up, and smoothly points downward with a welcoming hand gesture. Soft glowing background bokeh particles, smooth 9:16 vertical motion.`,
      },
    ],
    aiStudioVo: {
      voiceStyleInstruction: `Speak in Indonesian with a warm, friendly, enthusiastic, and natural educator tone—like a helpful colleague sharing practical tips. Keep a brisk, clear, engaging pace suitable for a 30-second vertical educational reel (${gradeLevel}, gaya: ${style}).`,
      recommendedVoice: 'Puck (Pria Ramah & Energik) atau Kore (Wanita Hangat & Jelas)',
      pacingNotes: 'Beri penekanan ceria di kalimat tanya pembuka, jeda 0,4 detik sebelum kata "Pertama" dan "Kedua", lalu akhiri dengan nada naik yang mengundang interaksi.',
      cleanVoText: `Bapak Ibu Guru dan sahabat pelajar, pernah bingung saat bahas ${cleanTopic}? Kuncinya ada dua hal! Pertama, jangan mulai dari rumus kaku, tapi pakai analogi seru yang dekat dengan keseharian anak. Kedua, buat tantangan kecil berpasangan selama 2 menit agar semua murid terlibat aktif! Mudah banget kan? Yuk coba terapkan besok, dan tulis di komentar bagaimana respon siswa kalian!`,
      markedVoText: `[Nada ramah & penasaran] Bapak Ibu Guru dan sahabat pelajar, pernah bingung saat bahas ${cleanTopic}? [jeda singkat] Kuncinya ada dua hal! [penekanan ceria] Pertama, jangan mulai dari rumus kaku, tapi pakai analogi seru yang dekat dengan keseharian anak. [jeda singkat] Kedua, buat tantangan kecil berpasangan selama 2 menit agar semua murid terlibat aktif! [nada hangat & mengajak] Mudah banget kan? Yuk coba terapkan besok, dan tulis di komentar bagaimana respon siswa kalian!`,
    },
    socialCaption: {
      headline: `Halo Bapak & Ibu Guru Hebat! Siapa yang muridnya sering garuk-garuk kepala kalau bahas topik ini? 🙋‍♂️✨`,
      story: `Terkadang ${cleanTopic} terdengar rumit bukan karena materinya sulit, tapi karena kita belum menemukan pintu masuk yang pas untuk rasa ingin tahu anak-anak.\n\nDengan sedikit sentuhan analogi kreatif dan suasana kelas yang santai, anak-anak yang tadinya pendiam pun bisa jadi yang paling antusias menjawab!\n\nPendidikan bukan cuma soal mentransfer teori, tapi menyalakan percikan semangat belajar.`,
      questionToEngage: `Bapak/Ibu Guru punya pengalaman seru atau trik andalan saat mengajarkan materi ini di kelas? Boleh dong saling berbagi di kolom komentar! 👇😊`,
      fullCaption: `Halo Bapak & Ibu Guru Hebat! Siapa yang muridnya sering garuk-garuk kepala kalau bahas topik ini? 🙋‍♂️✨\n\nTerkadang ${cleanTopic} terdengar rumit bukan karena materinya sulit, tapi karena kita belum menemukan pintu masuk yang pas untuk rasa ingin tahu anak-anak.\n\nDengan sedikit sentuhan analogi kreatif dan suasana kelas yang santai, anak-anak yang tadinya pendiam pun bisa jadi yang paling antusias menjawab!\n\nPendidikan bukan cuma soal mentransfer teori, tapi menyalakan percikan semangat belajar.\n\nBapak/Ibu Guru punya pengalaman seru atau trik andalan saat mengajarkan materi ini di kelas? Boleh dong saling berbagi di kolom komentar! 👇😊`,
    },
    hashtags: [
      '#GuruHebat',
      '#GuruKreatif',
      '#PendidikanIndonesia',
      '#MerdekaBelajar',
      `#Belajar${safeTagTopic.slice(0, 15)}`,
      '#TipsGuru',
      '#IdeMengajar',
      '#YanHerCreativeStudio',
      '#RuangPendidik',
      '#SekolahMaju',
    ],
  };
}

// POST /api/generate-content
app.post('/api/generate-content', async (req, res) => {
  const { topic, gradeLevel = 'Umum / Semua Jenjang', style = 'Santai & Hangat' } = req.body;

  if (!topic || typeof topic !== 'string' || !topic.trim()) {
    return res.status(400).json({ error: 'Topik konten wajib diisi.' });
  }

  // If AI client is available, attempt real Gemini call
  if (ai) {
    try {
      const prompt = `Topik Konten Edukasi: "${topic.trim()}"
Target Jenjang / Audiens: "${gradeLevel}"
Gaya Bahasa: "${style}"

Tolong buatkan paket konten lengkap untuk media sosial guru:
1. Tepat 5 ide konten unik, menarik, dan aplikatif untuk guru.
2. Naskah video reels/shorts/tiktok berdurasi tepat 30 detik (struktur: hook detik 0-3, isi pokok detik 4-25, penutup/call to action detik 26-30). Sertakan arahan visual/ekspresi guru.
3. Storyboard 4 adegan (scene) lengkap untuk video 30 detik, masing-masing berisi:
   - Nomor scene, rentang waktu, judul scene, kalimat VO (Bahasa Indonesia), dan ringkasan visual (Bahasa Indonesia).
   - Prompt gambar siap pakai untuk Nano Banana (bahasa Inggris deskriptif, rasio vertikal 9:16, gaya visual konsisten bertema edukasi Indonesia modern bernuansa biru muda dan putih).
   - Prompt gambar siap pakai untuk ChatGPT Image (bahasa Inggris deskriptif yang rapi, rasio vertikal 9:16).
   - Prompt Image-to-Video siap pakai untuk Google Flow (bahasa Inggris fokus pada gerakan kamera, ekspresi subjek, gerakan latar, dan pencahayaan sinematik vertikal 9:16).
4. Paket Voice Over (VO) khusus untuk Google AI Studio:
   - voiceStyleInstruction (arahan gaya suara dalam bahasa Inggris agar langsung dibaca optimal oleh model Speech/TTS Google AI Studio).
   - recommendedVoice (rekomendasi preset suara, misal Puck atau Kore).
   - pacingNotes (catatan intonasi dan jeda dalam Bahasa Indonesia).
   - cleanVoText (teks VO bersih siap salin untuk dibacakan oleh AI).
   - markedVoText (teks VO dengan petunjuk ekspresi/jeda singkat).
5. Satu caption media sosial yang santai, akrab, ramah, dan memicu obrolan/komentar di kolom komentar.
6. Kumpulan 8-12 hashtag yang sangat relevan untuk edukasi dan topik tersebut.

Gunakan Bahasa Indonesia yang ramah, santai, mudah dicerna untuk ide, naskah, VO, dan caption; serta Bahasa Inggris yang presisi untuk prompt AI visual (Nano Banana, ChatGPT, Google Flow) dan instruksi style suara AI Studio.`;

      const systemInstruction = `Anda adalah "Asisten Konten By YanHer Creative Studio" — asisten kecerdasan buatan kreatif dan ramah khusus untuk guru dan pendidik di Indonesia.
Tugas Anda adalah mempermudah guru membuat konten edukasi yang menarik di media sosial (TikTok, Instagram Reels, YouTube Shorts) hingga tahap produksi visual AI dan Voice Over.
Prinsip Anda:
- Bahasa Indonesia yang santai, akrab, hangat, edukatif, dan tidak kaku (hindari istilah birokrasi berlebihan).
- Selalu menghasilkan tepat 5 ide konten yang bervariasi jenisnya (misal: tips praktis, mitos vs fakta, cara mudah, studi kasus / cerita kelas, kuis interaktif).
- Naskah video 30 detik harus realistis diucapkan dalam 30 detik (sekitar 60-75 kata), dengan petunjuk visual sederhana yang mudah dipraktekkan.
- Storyboard harus terdiri dari 4 scene berurutan yang sinkron dengan VO 30 detik. Prompt gambar Nano Banana dan ChatGPT harus konsisten karakternya (misal guru Indonesia ramah berkacamata/seragam rapi atau suasana kelas ceria), selalu sebutkan vertikal 9:16. Prompt Google Flow Image-to-Video harus fokus mendeskripsikan *gerakan* (camera motion, gesture, lighting dynamics) dari gambar storyboard tersebut.
- Paket VO Google AI Studio harus bersih, natural dilafalkan dalam Bahasa Indonesia, tanpa markup aneh di cleanVoText sehingga langsung bisa dibacakan menjadi audio jernih.
- Caption harus memikat pembaca dengan sapaan akrab, penjelasan santai, dan pertanyaan pemicu diskusi.
- Hashtag harus populer dan relevan di kalangan guru dan dunia pendidikan Indonesia.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: prompt,
        config: {
          systemInstruction,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          temperature: 0.8,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              topic: {
                type: Type.STRING,
                description: 'Topik yang diminta',
              },
              summaryTip: {
                type: Type.STRING,
                description: 'Satu kalimat tips singkat dari Pak Yayan untuk guru membawakan topik ini',
              },
              ideas: {
                type: Type.ARRAY,
                description: 'Tepat 5 ide konten edukasi',
                items: {
                  type: Type.OBJECT,
                  properties: {
                    number: { type: Type.INTEGER },
                    title: { type: Type.STRING, description: 'Judul ide konten yang menggugah' },
                    format: { type: Type.STRING, description: 'Format rekomendasi (misal: Video Pendek, Carousel Foto, Kuis Cerita, Mitos vs Fakta)' },
                    hook: { type: Type.STRING, description: 'Kalimat pembuka pemantik rasa ingin tahu' },
                    description: { type: Type.STRING, description: 'Ringkasan isi konten secara singkat dan jelas' },
                  },
                  required: ['number', 'title', 'format', 'hook', 'description'],
                },
              },
              videoScript: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING, description: 'Judul video 30 detik' },
                  targetDuration: { type: Type.STRING, description: 'Durasi target (30 Detik)' },
                  visualSetting: { type: Type.STRING, description: 'Saran setting video, pencahayaan, atau properti sederhana' },
                  hook: {
                    type: Type.OBJECT,
                    properties: {
                      timeRange: { type: Type.STRING, description: '00:00 - 00:03' },
                      visual: { type: Type.STRING, description: 'Aksi visual guru di depan kamera' },
                      spoken: { type: Type.STRING, description: 'Kata-kata yang diucapkan guru' },
                    },
                    required: ['timeRange', 'visual', 'spoken'],
                  },
                  body: {
                    type: Type.OBJECT,
                    properties: {
                      timeRange: { type: Type.STRING, description: '00:04 - 00:25' },
                      visual: { type: Type.STRING, description: 'Aksi visual dan peragaan' },
                      spoken: { type: Type.STRING, description: 'Penjelasan inti yang ringkas dan padat' },
                    },
                    required: ['timeRange', 'visual', 'spoken'],
                  },
                  callToAction: {
                    type: Type.OBJECT,
                    properties: {
                      timeRange: { type: Type.STRING, description: '00:26 - 00:30' },
                      visual: { type: Type.STRING, description: 'Ekspresi tersenyum atau gestur mengajak komentar' },
                      spoken: { type: Type.STRING, description: 'Kalimat penutup mengajak interaksi' },
                    },
                    required: ['timeRange', 'visual', 'spoken'],
                  },
                  fullScriptText: {
                    type: Type.STRING,
                    description: 'Teks utuh yang bisa langsung dibaca oleh guru saat rekaman',
                  },
                },
                required: ['title', 'targetDuration', 'visualSetting', 'hook', 'body', 'callToAction', 'fullScriptText'],
              },
              storyboard: {
                type: Type.ARRAY,
                description: '4 scene storyboard lengkap dengan prompt Nano Banana, ChatGPT, dan Google Flow',
                items: {
                  type: Type.OBJECT,
                  properties: {
                    sceneNumber: { type: Type.INTEGER },
                    timeRange: { type: Type.STRING, description: 'Contoh: 00:00 - 00:05' },
                    sceneTitle: { type: Type.STRING, description: 'Judul singkat scene' },
                    voLine: { type: Type.STRING, description: 'Kalimat Voice Over Bahasa Indonesia di scene ini' },
                    visualSummary: { type: Type.STRING, description: 'Deskripsi visual singkat dalam Bahasa Indonesia' },
                    nanoBananaPrompt: { type: Type.STRING, description: 'Prompt gambar detail berbahasa Inggris untuk Nano Banana (9:16 vertical)' },
                    chatgptPrompt: { type: Type.STRING, description: 'Prompt gambar detail berbahasa Inggris untuk ChatGPT Image (9:16 vertical)' },
                    googleFlowPrompt: { type: Type.STRING, description: 'Prompt Image-to-Video berbahasa Inggris untuk Google Flow (fokus pada camera & subject motion)' },
                  },
                  required: ['sceneNumber', 'timeRange', 'sceneTitle', 'voLine', 'visualSummary', 'nanoBananaPrompt', 'chatgptPrompt', 'googleFlowPrompt'],
                },
              },
              aiStudioVo: {
                type: Type.OBJECT,
                properties: {
                  voiceStyleInstruction: { type: Type.STRING, description: 'Instruksi gaya suara (bahasa Inggris) untuk Google AI Studio Speech/TTS' },
                  recommendedVoice: { type: Type.STRING, description: 'Saran pilihan suara di Google AI Studio' },
                  pacingNotes: { type: Type.STRING, description: 'Catatan intonasi dan jeda dalam Bahasa Indonesia' },
                  cleanVoText: { type: Type.STRING, description: 'Naskah VO Bahasa Indonesia bersih siap tempel ke Google AI Studio' },
                  markedVoText: { type: Type.STRING, description: 'Naskah VO dengan penanda ekspresi dan jeda' },
                },
                required: ['voiceStyleInstruction', 'recommendedVoice', 'pacingNotes', 'cleanVoText', 'markedVoText'],
              },
              socialCaption: {
                type: Type.OBJECT,
                properties: {
                  headline: { type: Type.STRING, description: 'Judul menarik di baris pertama caption' },
                  story: { type: Type.STRING, description: 'Isi caption dengan gaya santai dan akrab' },
                  questionToEngage: { type: Type.STRING, description: 'Pertanyaan penutup yang mengajak komentar' },
                  fullCaption: { type: Type.STRING, description: 'Teks caption lengkap siap salin' },
                },
                required: ['headline', 'story', 'questionToEngage', 'fullCaption'],
              },
              hashtags: {
                type: Type.ARRAY,
                description: 'Daftar hashtag yang relevan (termasuk tanda #)',
                items: { type: Type.STRING },
              },
            },
            required: ['topic', 'summaryTip', 'ideas', 'videoScript', 'storyboard', 'aiStudioVo', 'socialCaption', 'hashtags'],
          },
        },
      });

      const text = response.text;
      if (text) {
        const parsedData = JSON.parse(text);
        return res.json({ success: true, data: parsedData });
      }
    } catch (err) {
      console.warn('Gemini generation error, using educator fallback:', err);
      const fallback = generateFallbackEducatorContent(topic, gradeLevel, style);
      return res.json({ success: true, data: fallback });
    }
  }

  // Fallback if AI not initialized
  const fallback = generateFallbackEducatorContent(topic, gradeLevel, style);
  return res.json({ success: true, data: fallback });
});

// POST /api/generate-vo (Gemini TTS for Google AI Studio VO Preview)
app.post('/api/generate-vo', async (req, res) => {
  const { text, style = 'Warm, friendly, enthusiastic Indonesian educator', voiceName = 'Puck' } = req.body;

  if (!text || typeof text !== 'string' || !text.trim()) {
    return res.status(400).json({ error: 'Teks Voice Over wajib diisi.' });
  }

  const allowedVoices = ['Puck', 'Charon', 'Kore', 'Fenrir', 'Zephyr'];
  const selectedVoice = allowedVoices.includes(voiceName) ? voiceName : 'Puck';

  if (!ai) {
    return res.status(500).json({
      error: 'GEMINI_API_KEY belum tersedia di server untuk membuat audio Voice Over.',
    });
  }

  try {
    const ttsResponse = await ai.models.generateContent({
      model: 'gemini-3.8-flash-lite-tts',
      contents: [
        {
          role: 'user',
          parts: [
            {
              text: text.trim(),
              speechMetadata: {
                style: style,
              },
            } as any,
          ],
        },
      ],
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: selectedVoice },
          },
        },
      },
    });

    const base64Audio = ttsResponse.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) {
      return res.status(500).json({ error: 'Gagal menghasilkan audio VO dari Gemini TTS.' });
    }

    return res.json({
      success: true,
      audioBase64: base64Audio,
      mimeType: 'audio/wav',
      voiceName: selectedVoice,
    });
  } catch (err: any) {
    console.error('Error generating VO audio:', err);
    return res.status(500).json({
      error: err?.message || 'Terjadi kesalahan saat membuat audio Voice Over.',
    });
  }
});

// Start Server
async function startServer() {
  if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server Asisten Konten By YanHer Creative Studio running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
});
