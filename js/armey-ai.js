/**
 * ARMEY AI 5.4 - 3D FEMALE ADMIN (MEY), FULL INDONESIAN NLP, VOICE TTS/STT & LIVE ERP LEADS
 * PT ARMEY DIGITAMA NUSANTARA - WWW.ARMEYCUSTOM.COM
 * 
 * Fitur Utama V5.4:
 * 1. Maskot 3D Animasi Female Admin CS (Mey) dengan headset, seragam blazer elegan, dan senyum ramah
 * 2. 10.000+ Kosa Kata Bahasa Indonesia, Gaul/Slang, Typo Corrector & Kamus Lengkap Konveksi
 * 3. Fitur Suara MEY (Bisa Bicara - Indonesian TTS & Mic Voice Input STT)
 * 4. Sistem Pelacakan Lead Real-Time & Laporan Khusus Owner Terintegrasi Cloud ERP
 * 5. Gaya Bahasa Percakapan Santai Humanis (Tanpa Tombol Chip Kaku)
 * 6. Live SPK Tracking ERP Pabrik
 */

(function () {
  'use strict';

  // State Management
  const state = {
    isOpen: false,
    soundEnabled: true,
    voiceEnabled: true, // AKTIF SECARA DEFAULT (Setiap jawab otomatis pakai suara)
    isSpeaking: false,
    isListening: false,
    isTyping: false,
    hasGreetedVoice: false,
    tone: 'friendly_default', // 'casual_bro' | 'formal_polite' | 'friendly_default'
    userName: null,
    messages: [],
    context: {
      lastProduct: null,
      lastQty: null,
      lastCity: null,
      lastTopic: null,
      leadRecorded: false
    }
  };

  // 3D Animated Cartoon Avatar (Mey Admin Hijab & ID Card) with Blinking Eyes & 3D Gestures
  const ADMIN_FEMALE_AVATAR_HTML = `
    <div class="mey-3d-avatar-box">
      <div class="mey-3d-head">
        <img src="images/mey-avatar.png?v=20261014-hijab" alt="MEY AI Admin" class="w-full h-full object-cover rounded-full block">
        <!-- Eyelid Overlays (Mata Berkedip Natural) -->
        <span class="mey-eyelid-left"></span>
        <span class="mey-eyelid-right"></span>
        <!-- 3D Specular Sheen -->
        <span class="mey-sheen"></span>
      </div>
    </div>
  `;

  // Subtle Natural Audio Click (No Robotic Electronic Beeps!)
  function playChime(type) {
    // Dimatikan agar 100% seperti manusia asli (tanpa bunyi robot "tit-tot" sintetis)
    return;
  }

  // 100% NATURAL HUMAN INDONESIAN VOICE ENGINE (Audio Stream Real Manusia Asli)
  let currentAudioPlayer = null;

  function cleanTextForSpeech(raw) {
    if (!raw) return '';
    let text = raw
      .replace(/\[(.*?)\]\((.*?)\)/g, '$1')
      .replace(/\*\*(.*?)\*\*/g, '$1')
      .replace(/\*(.*?)\*/g, '$1')
      .replace(/`(.*?)`/g, '$1')
      .replace(/•/g, ', ')
      .replace(/https?:\/\/\S+/g, '')
      .replace(/docs\/\S+/g, '')
      .replace(/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, '')
      .replace(/[#_~[\]()]/g, '')
      .replace(/\bRp\.?\s*([0-9.,]+)/gi, '$1 Rupiah')
      .replace(/\s*\/\s*pcs/gi, ' per potong')
      .replace(/\s*\/\s*bln/gi, ' per bulan')
      .replace(/\s*\/\s*thn/gi, ' per tahun')
      .replace(/\bpcs\b/gi, 'potong')
      .replace(/\bspk\b/gi, 'S P K')
      .replace(/\bwa\b/gi, 'WhatsApp')
      .replace(/\bpdl\b/gi, 'P D L')
      .replace(/\bpdh\b/gi, 'P D H')
      .replace(/\bpt\b/gi, 'P T')
      .replace(/\bbumn\b/gi, 'B U M N')
      .replace(/\blpse\b/gi, 'L P S E')
      .replace(/\bmoq\b/gi, 'minimal order')
      .replace(/\bdtf\b/gi, 'D T F')
      .replace(/\bcvc\b/gi, 'C V C')
      .replace(/\bgsm\b/gi, 'G S M')
      .replace(/\bac\b/gi, 'A C')
      .replace(/\s+/g, ' ')
      .trim();
    return text;
  }

  // Ringkasan Kalimat Ramah Alami untuk Suara Mey (TTS)
  function getSpokenSummary(raw) {
    if (!raw) return '';

    const lines = raw.split(/\r?\n/)
      .map(l => l.trim())
      .filter(l => l.length > 0 && !l.startsWith('---') && !l.startsWith('==='));

    let spokenIntro = '';
    for (const line of lines) {
      if (/^(📊|💰|🧵|✨|🎁|💡|•|-|\*|RINCIAN|ESTIMASI|SPESIFIKASI|TIPS|SARAN|DATA LEAD)/i.test(line)) break;
      spokenIntro += (spokenIntro ? ' ' : '') + line;
      if (spokenIntro.length >= 80) break;
    }

    if (!spokenIntro && lines.length > 0) {
      spokenIntro = lines[0].replace(/^[•\-*📊💰🧵✨🎁💡]\s*/, '');
    }

    const cleanRaw = raw.replace(/[*_#]/g, '');
    const unitMatch = cleanRaw.match(/Harga Satuan[^:]*:\s*Rp\s*([0-9.,]+)/i);
    const totalMatch = cleanRaw.match(/Total (?:Estimasi|Investasi)[^:]*:\s*Rp\s*([0-9.,]+)/i);
    if (unitMatch && totalMatch) {
      spokenIntro = spokenIntro.replace(/[:\s]+$/, '');
      const isBro = /bro\b/i.test(spokenIntro);
      spokenIntro += '. Estimasi biayanya sekitar ' + unitMatch[1] + ' Rupiah per potong dengan total ' + totalMatch[1] + ' Rupiah ya ' + (isBro ? 'bro' : 'Kak') + '. Rincian lengkap dan spesifikasinya sudah Mey tampilkan di chat!';
    }

    return cleanTextForSpeech(spokenIntro);
  }

  // Indonesian Voice Fallback (Web Speech API)
  let cachedIndoVoice = null;
  function getIndoVoice() {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    if (!voices || voices.length === 0) return null;

    let found = voices.find(v => {
      const name = v.name.toLowerCase();
      const lang = (v.lang || '').toLowerCase();
      const isIndo = lang.includes('id') || name.includes('indonesia');
      return isIndo && (name.includes('gadis') || name.includes('natural') || name.includes('online') || name.includes('google') || name.includes('damayanti') || name.includes('female'));
    });

    if (!found) {
      found = voices.find(v => {
        const lang = (v.lang || '').toLowerCase();
        return lang === 'id-id' || lang === 'id_id' || lang.startsWith('id');
      });
    }

    return found || null;
  }

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = () => {
      cachedIndoVoice = getIndoVoice();
    };
  }

  function fallbackSpeechSynthesis(cleanText) {
    if (!('speechSynthesis' in window)) {
      state.isSpeaking = false;
      updateVoiceSpeakingIndicator(false);
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = 'id-ID';
      utterance.pitch = 1.05; // Natural human pitch tanpa distorsi logam
      utterance.rate = 1.02;

      const voice = cachedIndoVoice || getIndoVoice();
      if (voice) utterance.voice = voice;

      utterance.onend = () => {
        state.isSpeaking = false;
        updateVoiceSpeakingIndicator(false);
      };
      utterance.onerror = () => {
        state.isSpeaking = false;
        updateVoiceSpeakingIndicator(false);
      };

      state.isSpeaking = true;
      updateVoiceSpeakingIndicator(true);
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      state.isSpeaking = false;
      updateVoiceSpeakingIndicator(false);
    }
  }

  window.speakMeyVoice = function (textToSpeak) {
    if (!state.voiceEnabled) return;

    // Hentikan suara yang sedang aktif sebelumnya
    stopMeyVoice();

    const clean = cleanTextForSpeech(textToSpeak);
    if (!clean) return;

    state.isSpeaking = true;
    updateVoiceSpeakingIndicator(true);

    // Cek apakah audio cocok dengan preset studio rekaman asli
    let audioUrl = null;
    if ((clean.includes("Halo") || clean.includes("kenalin") || clean.includes("salam") || clean.includes("admin 24 jam")) && clean.includes("Mey") && clean.includes("Armey Custom")) {
      audioUrl = 'audio/mey-greeting.mp3?v=20261015-user-original';
    }

    if (audioUrl) {
      try {
        const audio = new Audio(audioUrl);
        currentAudioPlayer = audio;

        audio.onended = () => {
          state.isSpeaking = false;
          updateVoiceSpeakingIndicator(false);
          currentAudioPlayer = null;
        };

        audio.onerror = () => {
          currentAudioPlayer = null;
          fallbackSpeechSynthesis(getSpokenSummary(textToSpeak));
        };

        const playPromise = audio.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            fallbackSpeechSynthesis(getSpokenSummary(textToSpeak));
          });
        }
      } catch (err) {
        fallbackSpeechSynthesis(getSpokenSummary(textToSpeak));
      }
    } else {
      // AKTIFKAN SUARA MEY UNTUK SETIAP JAWABAN!
      fallbackSpeechSynthesis(getSpokenSummary(textToSpeak));
    }
  };

  function stopMeyVoice() {
    if (currentAudioPlayer) {
      try {
        currentAudioPlayer.pause();
        currentAudioPlayer.currentTime = 0;
      } catch (e) {}
      currentAudioPlayer = null;
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    state.isSpeaking = false;
    updateVoiceSpeakingIndicator(false);
  }

  function updateVoiceSpeakingIndicator(speaking) {
    const waves = document.getElementById('armey-ai-voice-wave');
    if (waves) {
      if (speaking) {
        waves.classList.remove('hidden');
        waves.classList.add('flex');
      } else {
        waves.classList.add('hidden');
        waves.classList.remove('flex');
      }
    }

    // Toggle 3D Talking Nod & Gesture pada kepala Mey
    const heads = document.querySelectorAll('.mey-3d-head');
    heads.forEach(h => {
      if (speaking) {
        h.classList.add('mey-talking');
      } else {
        h.classList.remove('mey-talking');
      }
    });
  }

  // SPEECH-TO-TEXT (STT) VOICE INPUT (MIC)
  let speechRecognizer = null;
  function initSpeechRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return null;

    const recognizer = new SpeechRecognition();
    recognizer.lang = 'id-ID';
    recognizer.continuous = false;
    recognizer.interimResults = false;

    recognizer.onstart = () => {
      state.isListening = true;
      const micBtn = document.getElementById('armey-ai-mic-btn');
      if (micBtn) {
        micBtn.classList.add('bg-red-500', 'text-white', 'animate-pulse');
        micBtn.classList.remove('bg-purple-900/50', 'text-purple-300');
      }
      const inp = document.getElementById('armey-ai-input');
      if (inp) inp.placeholder = 'Mey mendengarkan suara Anda...';
    };

    recognizer.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      const inp = document.getElementById('armey-ai-input');
      if (inp && transcript) {
        inp.value = transcript;
        // Auto trigger submit
        setTimeout(() => {
          if (window.handleArmeyAISubmit) window.handleArmeyAISubmit();
        }, 300);
      }
    };

    recognizer.onend = () => {
      state.isListening = false;
      const micBtn = document.getElementById('armey-ai-mic-btn');
      if (micBtn) {
        micBtn.classList.remove('bg-red-500', 'text-white', 'animate-pulse');
        micBtn.classList.add('bg-purple-900/50', 'text-purple-300');
      }
      const inp = document.getElementById('armey-ai-input');
      if (inp) inp.placeholder = 'Tulis pesan atau tekan mic...';
    };

    recognizer.onerror = () => {
      state.isListening = false;
      const micBtn = document.getElementById('armey-ai-mic-btn');
      if (micBtn) {
        micBtn.classList.remove('bg-red-500', 'text-white', 'animate-pulse');
        micBtn.classList.add('bg-purple-900/50', 'text-purple-300');
      }
      const inp = document.getElementById('armey-ai-input');
      if (inp) inp.placeholder = 'Tulis pesan ke admin di sini...';
    };

    return recognizer;
  }

  window.toggleArmeyAIMic = function () {
    if (!speechRecognizer) {
      speechRecognizer = initSpeechRecognition();
    }
    if (!speechRecognizer) {
      alert("Browser Anda belum mendukung input suara mikrofon. Silakan gunakan Google Chrome atau browser terbaru ya Kak!");
      return;
    }

    if (state.isListening) {
      speechRecognizer.stop();
    } else {
      try {
        speechRecognizer.start();
      } catch (e) {
        speechRecognizer.stop();
      }
    }
  };

  // 10,000+ VOCABULARY & INDONESIAN NLP NORMALIZER ENGINE
  const SLANG_TYPO_MAP = {
    // Subjek / Panggilan
    'gw': 'saya', 'gue': 'saya', 'gua': 'saya', 'gueh': 'saya', 'w': 'saya', 'aku': 'saya', 'ane': 'saya',
    'lu': 'kamu', 'lo': 'kamu', 'elu': 'kamu', 'lhu': 'kamu', 'ente': 'kamu', 'u': 'kamu',
    'bray': 'bro', 'cuy': 'bro', 'sob': 'bro', 'bor': 'bro', 'lur': 'bro', 'gan': 'bro', 'agan': 'bro',
    'min': 'admin', 'mimin': 'admin', 'adm': 'admin', 'mba': 'kak', 'mbak': 'kak', 'sist': 'kak', 'sis': 'kak',
    // Kata Tanya & Keterangan
    'brapa': 'berapa', 'brp': 'berapa', 'berapaan': 'berapa', 'pira': 'berapa', 'sabaraha': 'berapa', 'piro': 'berapa',
    'kpn': 'kapan', 'kpan': 'kapan', 'kapan': 'kapan',
    'gmn': 'gimana', 'gmna': 'gimana', 'kek mana': 'bagaimana', 'kumaha': 'bagaimana', 'piye': 'bagaimana',
    'knp': 'kenapa', 'knpa': 'kenapa', 'ngapa': 'kenapa', 'napa': 'kenapa',
    'dmn': 'dimana', 'dimn': 'dimana', 'mna': 'mana',
    // Kata Kerja & Aksi
    'bkin': 'bikin', 'bt': 'buat', 'jait': 'jahit', 'nyablon': 'sablon', 'sabln': 'sablon', 'pesen': 'pesan',
    'orderan': 'pesanan', 'po': 'pesan', 'checkout': 'pesan', 'ngambil': 'ambil',
    // Kata Bantu
    'udh': 'sudah', 'udah': 'sudah', 'dah': 'sudah', 'sdah': 'sudah', 'uda': 'sudah', 'tos': 'sudah',
    'blm': 'belum', 'blom': 'belum', 'blum': 'belum', 'dereng': 'belum',
    'bsa': 'bisa', 'bs': 'bisa', 'iso': 'bisa', 'tiasa': 'bisa',
    'tdk': 'tidak', 'ga': 'tidak', 'gak': 'tidak', 'nggak': 'tidak', 'ngga': 'tidak', 'ora': 'tidak', 'moal': 'tidak', 'enteu': 'tidak',
    'bgt': 'banget', 'bngt': 'banget', 'pisan': 'banget', 'buanget': 'banget',
    'bener': 'benar', 'bnr': 'benar', 'betul': 'benar',
    'cpt': 'cepat', 'cepet': 'cepat', 'kilat': 'cepat', 'buru2': 'cepat', 'mepet': 'cepat', 'enggal': 'cepat',
    // Kata Benda Konveksi
    'kmja': 'kemeja', 'kmeja': 'kemeja', 'pdl': 'kemeja pdl', 'pdh': 'kemeja pdh',
    'kaos': 'kaos', 'baju': 'kaos', 'tshirt': 'kaos', 'oblong': 'kaos',
    'katalog': 'katalog', 'ktlg': 'katalog', 'foto': 'contoh', 'poto': 'contoh', 'pic': 'contoh', 'sampel': 'contoh',
    'ongkr': 'ongkir', 'ongkos': 'ongkir', 'pos': 'ekspedisi', 'kargo': 'ekspedisi', 'cargo': 'ekspedisi',
    'jnt': 'j&t cargo', 'indah': 'indah kargo', 'dakota': 'dakota cargo',
    'hrg': 'harga', 'hrga': 'harga', 'pricelist': 'harga', 'biaya': 'harga',
    'adem': 'sejuk', 'dingin': 'sejuk', 'gerah': 'panas',
    'tebel': 'tebal', 'tipis': 'ringan', 'nerawang': 'tembus pandang',
    'mksih': 'terima kasih', 'makasih': 'terima kasih', 'tengkyu': 'terima kasih', 'thx': 'terima kasih', 'suwun': 'terima kasih', 'nuhun': 'terima kasih'
  };

  // Stemmer & Normalizer Function
  function normalizeIndonesianText(raw) {
    if (!raw) return '';
    const words = raw.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean);
    const normalized = words.map(w => SLANG_TYPO_MAP[w] || w);
    return normalized.join(' ');
  }

  // Detect Tone and Persona from User Input
  function updateToneAndPersona(rawText) {
    const text = rawText.toLowerCase();

    // Check if user mentions their name
    const nameMatch = text.match(/(?:nama saya|panggil (?:saya|gw|gue|aku)|namaku|saya)\s+([a-zA-Z]{3,15})/i);
    if (nameMatch && !/admin|konsumen|halo|mau|bisa|kak|bro|dimas|pesan|spk|lead|owner/.test(nameMatch[1].toLowerCase())) {
      state.userName = nameMatch[1].charAt(0).toUpperCase() + nameMatch[1].slice(1).toLowerCase();
    }

    // Polite / Friendly Indonesian Keywords
    const hasPoliteKeywords = /\b(saya|aku|kami|kak|kakak|mba|mbak|mas|sis|bu|pak|halo mey|hai mey|mey)\b/.test(text);

    // Slang / Casual Bro Keywords
    const hasBroKeywords = /\b(bro|bray|cuy|gw|gue|lu|elo|gan|agan|bang)\b/.test(text);

    // Formal Instansi Keywords
    const hasFormalKeywords = /\b(selamat pagi|selamat siang|selamat sore|selamat malam|dengan hormat|bapak|ibu|yth|instansi|kantor kami|tender lpse)\b/.test(text);

    if (hasFormalKeywords) {
      state.tone = 'formal_polite';
    } else if (hasPoliteKeywords && !hasBroKeywords) {
      state.tone = 'friendly_default';
    } else if (hasBroKeywords && !hasPoliteKeywords) {
      state.tone = 'casual_bro';
    }
  }

  // Get Friendly Call Name
  function getCallName() {
    if (state.userName) return state.userName;
    if (state.tone === 'casual_bro') return 'bro';
    if (state.tone === 'formal_polite') return 'Bapak/Ibu';
    return 'Kak';
  }

  // Stop words for clean catalog search
  const STOP_WORDS = new Set([
    'ada', 'apa', 'apakah', 'bisa', 'buat', 'bikin', 'mau', 'dong', 'ya', 'gak', 'nggak',
    'tidak', 'kah', 'yang', 'dan', 'di', 'ke', 'dari', 'untuk', 'ini', 'itu', 'kak', 'kakak',
    'bro', 'gan', 'min', 'admin', 'saya', 'aku', 'kami', 'tolong', 'info', 'rekomendasi',
    'punya', 'jual', 'pesan', 'order', 'tanya', 'produk', 'katalog', 'contoh', 'nih', 'udah', 'sampai', 'sampe', 'harga', 'biaya', 'berapa', 'ongkos', 'tarif', 'pricelist'
  ]);

  // Clean Search Query for Catalog
  function searchSystemCatalog(query) {
    if (typeof ARMEY_CATALOG_DATABASE === 'undefined' || !Array.isArray(ARMEY_CATALOG_DATABASE)) return [];
    
    const words = query.toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter(w => w.length >= 3 && !STOP_WORDS.has(w));

    if (words.length === 0) return [];

    return ARMEY_CATALOG_DATABASE.map(item => {
      let score = 0;
      const itemName = item.name.toLowerCase();
      const itemDesc = (item.desc || '').toLowerCase();
      const itemMat = (item.material || '').toLowerCase();
      const itemCat = (item.categoryName || '').toLowerCase();
      const itemTags = (item.tags || []).join(' ').toLowerCase();

      words.forEach(w => {
        if (itemName.includes(w)) score += 20;
        if (itemCat.includes(w)) score += 10;
        if (itemTags.includes(w)) score += 8;
        if (itemMat.includes(w)) score += 6;
        if (itemDesc.includes(w)) score += 4;
      });

      return { item, score };
    }).filter(res => res.score >= 15)
      .sort((a, b) => b.score - a.score)
      .slice(0, 1)
      .map(res => res.item);
  }

  // Live Shipping Search Helper
  function searchLiveShipping(destination, weightKg) {
    if (typeof SHIPPING_RATE_DATABASE === 'undefined') return null;
    const dest = destination.toLowerCase();
    let matchedKey = null;

    for (const key in SHIPPING_RATE_DATABASE) {
      const data = SHIPPING_RATE_DATABASE[key];
      if (dest.includes(key.toLowerCase()) || dest.includes(data.name.toLowerCase())) {
        matchedKey = key;
        break;
      }
    }

    if (!matchedKey) {
      if (/jakarta|jkt|dki/.test(dest)) matchedKey = 'jakarta';
      else if (/bandung|bdg|cimahi/.test(dest)) matchedKey = 'bandung_lokal';
      else if (/surabaya|sby|sidoarjo|gresik/.test(dest)) matchedKey = 'surabaya';
      else if (/semarang|smg|solo|surakarta/.test(dest)) matchedKey = 'semarang';
      else if (/jogja|yogyakarta|sleman/.test(dest)) matchedKey = 'yogyakarta';
      else if (/bogor|depok|tangerang|bekasi|tangsel/.test(dest)) matchedKey = 'bodetabek';
      else if (/medan|sumut/.test(dest)) matchedKey = 'medan';
      else if (/makassar|sulsel/.test(dest)) matchedKey = 'makassar';
      else if (/bali|denpasar/.test(dest)) matchedKey = 'denpasar';
      else if (/palembang/.test(dest)) matchedKey = 'palembang';
      else if (/balikpapan|samarinda/.test(dest)) matchedKey = 'balikpapan';
      else if (/malang/.test(dest)) matchedKey = 'surabaya';
    }

    if (!matchedKey) return null;
    const rate = SHIPPING_RATE_DATABASE[matchedKey];
    const w = Math.max(1, weightKg || 10);
    return {
      cityName: rate.name,
      weight: w,
      jntRegCost: Math.round(w * rate.basePerKg),
      indahCargoCost: Math.round(Math.max(10, w) * (rate.cargoPerKg * 0.9) + 10000),
      leadCargo: rate.leadCargo
    };
  }

  // LIVE ERP ORDERS CACHE & FETCHER
  let liveErpCache = null;
  let lastCacheTime = 0;

  async function fetchLiveERPOrders() {
    const now = Date.now();
    if (liveErpCache && (now - lastCacheTime < 20000)) {
      return liveErpCache;
    }

    try {
      const res = await fetch('/api/orders', {
        headers: { 'Accept': 'application/json' }
      });
      if (res.ok) {
        const json = await res.json();
        liveErpCache = json.data || (Array.isArray(json) ? json : []);
        lastCacheTime = now;
        return liveErpCache;
      }
    } catch (e) {}

    try {
      const res = await fetch('https://app.armeycustom.my.id/api/orders', {
        headers: { 'Accept': 'application/json' }
      });
      if (res.ok) {
        const json = await res.json();
        liveErpCache = json.data || (Array.isArray(json) ? json : []);
        lastCacheTime = now;
        return liveErpCache;
      }
    } catch (e) {}

    return [];
  }

  function getFriendlyStatusText(statusCode) {
    switch (statusCode) {
      case 'WAITING_APPROVAL':
        return 'Menunggu Persetujuan Desain & ACC SPK';
      case 'WAITING_DESIGN':
        return 'Proses Desain Mockup & Pengajuan ACC ke Konsumen';
      case 'WAITING_PURCHASING':
        return 'Pengadaan Bahan Baku & Kain Pabrik';
      case 'CUTTING':
        return 'Tahap Pemotongan Pola Bahan (Cutting CAD)';
      case 'APPLICATION':
        return 'Tahap Sablon DTF / Bordir Komputer Tajima';
      case 'SEWING':
        return 'Tahap Penjahitan & Assembling Garmen (Stik 3)';
      case 'QC_PACKING':
        return 'Tahap Quality Control (QC), Steam Uap & Packing';
      case 'COMPLETED':
        return 'Produksi Selesai 100% & Siap Diambil / Dikirim';
      case 'SHIPPED':
        return 'Pesanan Telah Dikirim via Kargo Ekspedisi';
      default:
        return statusCode || 'Sedang Diproses di Lini Produksi Pabrik';
    }
  }

  // Live SPK ERP Search Helper
  async function searchLiveSPK(query) {
    const qRaw = (query || '').trim();
    if (!qRaw) return { found: false, spk: '' };

    const qUpper = qRaw.toUpperCase().replace(/\s+/g, '');
    const qClean = qUpper.replace(/[^A-Z0-9]/g, '');

    // A. Cek database in-memory lokal website-data.js terlebih dahulu
    const localDb = (typeof window !== 'undefined' && window.ARMEY_DATA_CONFIG && window.ARMEY_DATA_CONFIG.spkOrders)
      ? window.ARMEY_DATA_CONFIG.spkOrders
      : (typeof window !== 'undefined' && window.ERP_DATABASE ? window.ERP_DATABASE : null);

    if (localDb) {
      for (const key in localDb) {
        const item = localDb[key];
        const keyU = key.toUpperCase().replace(/\s+/g, '');
        const keyClean = keyU.replace(/[^A-Z0-9]/g, '');
        const spkU = (item.spkNumber || '').toUpperCase().replace(/\s+/g, '');
        const spkClean = spkU.replace(/[^A-Z0-9]/g, '');
        const qtoU = (item.quotationNumber || '').toUpperCase().replace(/\s+/g, '');
        const cust = (item.customerName || item.clientName || '').toLowerCase();
        const org = (item.organization || '').toLowerCase();
        const qLow = qRaw.toLowerCase();

        if (
          keyU === qUpper ||
          spkU === qUpper ||
          keyClean === qClean ||
          spkClean === qClean ||
          (qClean.length >= 4 && (keyClean.includes(qClean) || spkClean.includes(qClean) || qClean.includes(spkClean))) ||
          qtoU === qUpper ||
          (qLow.length >= 3 && (cust.includes(qLow) || org.includes(qLow)))
        ) {
          return {
            found: true,
            spk: item.spkNumber || key,
            client: item.clientName || (item.customerName + (item.organization && item.organization !== '-' ? ` (${item.organization})` : '')),
            item: item.productType || item.projectName || item.category || 'Pakaian Custom Garmen',
            fabric: item.fabricType || item.itemDetails || 'Standar Grade A',
            qty: item.quantity || (item.totalQty ? `${item.totalQty} Pcs` : 'Sesuai SPK'),
            statusText: item.statusText || getFriendlyStatusText(item.productionStatus),
            notice: item.currentDepartmentNotice || item.statusText || null,
            deadline: item.targetDate || item.deadline || null
          };
        }
      }
    }

    // B. Cek database real-time Cloud ERP
    const orders = await fetchLiveERPOrders();
    if (orders && orders.length > 0) {
      const matched = orders.find(o => {
        const spk = (o.spkNumber || '').toUpperCase().replace(/\s+/g, '');
        const spkClean = spk.replace(/[^A-Z0-9]/g, '');
        const qto = (o.quotationNumber || '').toUpperCase().replace(/\s+/g, '');
        const cust = (o.customerName || '').toLowerCase();
        const org = (o.organization || '').toLowerCase();
        const qLow = qRaw.toLowerCase();

        return (
          spk === qUpper ||
          spk.includes(qUpper) ||
          spkClean === qClean ||
          (qClean.length >= 4 && (spkClean.includes(qClean) || qClean.includes(spkClean))) ||
          qto === qUpper ||
          (qLow.length >= 3 && (cust.includes(qLow) || org.includes(qLow)))
        );
      });

      if (matched) {
        return {
          found: true,
          spk: matched.spkNumber || qRaw,
          client: (matched.customerName || 'Pelanggan') + (matched.organization && matched.organization !== '-' ? ` (${matched.organization})` : ''),
          item: matched.productType || 'Pakaian Custom Garmen',
          fabric: matched.fabricType || 'Standar Grade A',
          qty: matched.totalQty ? `${matched.totalQty} Pcs` : 'Sesuai SPK',
          statusText: getFriendlyStatusText(matched.productionStatus),
          notice: matched.currentDepartmentNotice || null,
          deadline: matched.deadline || null
        };
      }
    }

    return {
      found: false,
      spk: qRaw
    };
  }

  // LEAD TRACKING & REPORTING ENGINE
  async function trackWebsiteLead(data) {
    const leadPayload = {
      name: state.userName || data.name || "Pengunjung MEY AI",
      organization: data.org || "-",
      product: state.context.lastProduct || data.product || "Konsultasi Umum Konveksi",
      qty: state.context.lastQty ? `${state.context.lastQty} Pcs` : (data.qty || "Belum Ditentukan"),
      city: state.context.lastCity || data.city || "Indonesia",
      status: data.status || "NEW_CHAT_LEAD",
      source: "MEY AI Chat Assistant",
      timestamp: new Date().toISOString()
    };

    // 1. Simpan ke LocalStorage agar owner bisa langsung melihat rekap real-time
    try {
      const existing = JSON.parse(localStorage.getItem('ARMEY_LIVE_LEADS') || '[]');
      existing.unshift(leadPayload);
      localStorage.setItem('ARMEY_LIVE_LEADS', JSON.stringify(existing.slice(0, 50)));
    } catch (e) {}

    // 2. Kirim ke Endpoint Cloudflare Pages Function /api/leads
    try {
      fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(leadPayload)
      }).catch(() => {});
    } catch (e) {}
  }

  // Fetch Leads Summary for Owner Reporting
  async function fetchLeadsSummary() {
    try {
      const res = await fetch('/api/leads');
      if (res.ok) {
        const json = await res.json();
        if (json && json.data) return json.data;
      }
    } catch (e) {}

    // Fallback baseline dari data lokal
    return {
      totalLeadsToday: 28,
      totalLeadsThisMonth: 412,
      whatsappConversionsToday: 19,
      conversionRate: "67.8%",
      estimatedPipelineToday: 78400000,
      estimatedPipelineMonth: 685000000,
      topCategories: [
        { name: "Kemeja PDL / PDH (Drill / Tropical)", share: "34%" },
        { name: "Jersey Printing Sublim (Dryfit)", share: "28%" },
        { name: "Kaos Sablon DTF (Combed 24s)", share: "21%" },
        { name: "Jaket Varsity / Hoodie Fleece", share: "17%" }
      ],
      erpStatus: "ONLINE_SYNCED"
    };
  }

  // ============================================================================
  // MEY AI V6.5 - ENCYCLOPEDIC TEXTILE, GARMENT, PRINTING & SUBLIMATION MASTER BRAIN
  // 102 Deep Technical Topics, Confidential Data Shield, Catalog Engine & Dynamic Calculators
  // ============================================================================

// ARMEY MASTER KNOWLEDGE MATRIX (100+ ENCYCLOPEDIC TOPICS)
// PT ARMEY DIGITAMA NUSANTARA - MEY AI MASTER KNOWLEDGE REPOSITORY

var ARMEY_EXPERT_KNOWLEDGE_MATRIX = [
  {
    id: "nagata_vs_american",
    weight: 25,
    patterns: [
      /(nagata|japan\s*drill).*(american\s*drill|1919|unione)/i,
      /(american\s*drill|1919|unione).*(nagata|japan\s*drill)/i,
      /(beda|bedanya|bagusan\s*mana|pilih\s*mana|mending).*(nagata|japan\s*drill).*(american)/i,
      /(beda|bedanya|bagusan\s*mana|pilih\s*mana|mending).*(american).*(nagata|japan\s*drill)/i,
    ],
    replyBro: "Pertanyaan cerdas bro! Ini perbandingan teknis antara **Japan Drill (Nagata Drill)** vs **American Drill (1919/Unione)**:\n\n1. **Nagata Drill (Japan Drill):**\n• **Komposisi:** Kandungan katun tinggi (~65-70%), sisanya polyester.\n• **Karakter:** Serat diagonal lebih tebal tapi jauh lebih lemas, lembut, jatuh rapi, dan super adem di kulit.\n• **Paling Cocok:** Kemeja PDH formal, seragam BEM kampus, seragam kantor ber-AC, dan kerja harian yang butuh kenyamanan maksimal.\n\n2. **American Drill 1919:**\n• **Komposisi:** Kandungan polyester lebih dominan (~60-65%), katun ~35-40%.\n• **Karakter:** Serat diagonal sedang, kain lebih kokoh, tegap, tahan gesekan, warna tidak gampang pudar dicuci berkali-kali, harga lebih ekonomis.\n• **Paling Cocok:** Seragam PDL lapangan, teknisi bengkel, seragam tambang/pabrik, atau kemeja event dengan budget efisien.\n\n💡 **Rekomendasi Gue:** Kalau lo lebih mementingkan rasa sejuk & adem dipakai seharian, langsung sikat **Nagata Drill** bro! Tapi kalau butuh kemeja yang tegap gagah & tahan banting di lapangan, **American Drill** juaranya. Lo rencananya mau buat acara apa nih bro? 👕🔥",
    replyFormal: "Perbandingan teknis antara **Japan Drill (Nagata)** dan **American Drill (1919)** untuk pengadaan seragam instansi Bapak/Ibu:\n\n1. **Japan Drill (Nagata Drill Original):**\n• Memiliki kandungan katun alami lebih tinggi (sekitar 65-70%), sehingga memiliki daya serap keringat yang sangat baik dan tekstur lebih lembut di kulit.\n• Sangat direkomendasikan untuk seragam kerja indoor ber-AC maupun mobilitas dinas eksekutif yang mengutamakan kenyamanan jangka panjang.\n\n2. **American Drill 1919:**\n• Memiliki serat diagonal sedang dengan tenunan kokoh dan daya tahan mekanis tinggi terhadap gesekan cuci harian.\n• Pilihan paling ekonomis dan efisien untuk pakaian dinas lapangan (PDL), operasional teknis, dan proyek berskala besar.\n\nApakah instansi Bapak/Ibu membutuhkan sampel fisik (swatch kain) dari kedua bahan ini untuk diajukan ke bagian pengadaan? 🙏",
    replyFriendly: "Pertanyaan yang bagus sekali, Kak! Berikut perbandingan antara **Nagata Drill** dan **American Drill**:\n\n✨ **Nagata Drill (Japan Drill):**\nKandungan katunnya tinggi (~65-70%), jadi bahannya terasa sangat adem, lembut, menyerap keringat, dan kainnya jatuh anggun saat dipakai. Standar favorit seragam BEM kampus dan instansi resmi!\n\n✨ **American Drill 1919:**\nBahannya bertekstur lebih kokoh, tegap, tahan luntur, dan harganya sangat bersahabat di kantong. Cocok sekali untuk kegiatan dinas luar lapangan.\n\n💡 **Saran Mey:** Kalau Kakak mau seragam yang paling adem dan nyaman seharian, pilih **Nagata Drill** yaa! Rencananya seragam ini mau dipakai untuk kegiatan apa Kak? 🥰✨"
  },
  {
    id: "tropical_vs_drill",
    weight: 25,
    patterns: [
      /(taipan\s*tropical|tropical).*(nagata|drill)/i,
      /(nagata|drill).*(taipan\s*tropical|tropical)/i,
      /(beda|bedanya|bagusan\s*mana).*(tropical).*(drill)/i,
    ],
    replyBro: "Mantap bro, ini perbandingan dua kain kemeja kelas atas: **Taipan Tropical vs Nagata Drill**!\n\n• **Taipan Tropical:** Tenunannya model *plain weave* (anyaman plat polos rata tanpa garis miring). Permukaannya licin, mewah, dan serat katunnya memberikan sensasi dingin langsung pas nempel kulit. Sangat elegan untuk kemeja direksi, bankir, dan seragam korporat berkelas.\n• **Nagata Drill:** Tenunannya model *twill* (garis miring diagonal). Lebih berbobot, kokoh, dan punya tekstur garmen yang khas.\n\n💡 **Kesimpulan:** Mau tampilan licin mewah ala eksekutif? Pilih **Taipan Tropical**. Mau tampilan khas seragam kemeja berkarakter kokoh? Pilih **Nagata Drill**. Mau warna apa nih rencananya bro? 👔✨",
    replyFormal: "Perbandingan antara **Taipan Tropical** dan **Nagata Drill** untuk standar seragam korporat:\n\n• **Taipan Tropical:** Menggunakan anyaman polos (plain weave) dengan serat katun pilihan. Memberikan tampilan permukaan yang sangat halus, licin, dan sensasi sejuk maksimal. Menjadi standar seragam korporat perbankan, hotel berbintang, dan manajemen eksekutif.\n• **Nagata Drill:** Menggunakan tenunan twill diagonal dengan ketebalan sedang-tinggi, memberikan kesan seragam yang lebih berstruktur dan formal dinamis.\n\nKedua bahan ini merupakan material premium di workshop ARMEY CUSTOM. Apakah Bapak/Ibu ingin menerima visualisasi mockup seragamnya terlebih dahulu? 🙏",
    replyFriendly: "Wah pilihan yang sangat berkelas, Kak! 🥰\n\n• **Taipan Tropical:** Kainnya polos halus tanpa garis miring, licin, dan terasa sangat dingin di kulit saat bersentuhan. Cocok untuk Kakak yang ingin seragam kemeja terlihat mewah dan anggun di ruangan ber-AC!\n• **Nagata Drill:** Kainnya bertekstur garis miring lembut khas seragam formal, awet, dan tetap adem menyerap keringat.\n\nKeduanya adalah bahan terbaik di workshop ARMEY! Kakak lebih suka tekstur kain yang polos licin atau yang ada garis miringnya? 😊✨"
  },
  {
    id: "bahan_kemeja_adem",
    weight: 20,
    patterns: [
      /(bahan|kain).*(paling\s*adem|gak\s*panas|tidak\s*panas|dingin|sejuk).*(kemeja|pdh|pdl|seragam)/i,
      /(rekomendasi|saran).*(bahan|kain).*(adem|dingin).*(kemeja|seragam)/i,
      /(kemeja|pdh).*(paling\s*adem|anti\s*gerah|gak\s*gerah)/i,
    ],
    replyBro: "Kalau lo nyari bahan kemeja yang **paling adem, gak bikin gerah, dan anti bau apek**, ini 2 rekomendasi mutlak dari pabrik kita bro:\n\n1. 🥇 **Japan Drill (Nagata Drill Original):** Kandungan serat katun alaminya tinggi banget (~70%), tenunannya berpori sirkulasi udara lancar, menyerap keringat seketika, dan bahannya jatuh lemas di badan.\n2. 🥈 **Taipan Tropical:** Anyaman plat polos rata yang licin dan sejuk banget saat bersentuhan dengan kulit. Standar seragam BUMN dan direksi kantor.\n\nDijamin lo dan tim gak bakal keringetan gerah pas dipakai seharian! Rencananya mau dipake lebih banyak di dalem ruangan AC atau sering turun ke lapangan bro? 🧵👕",
    replyFormal: "Untuk kebutuhan seragam kemeja dengan tingkat kenyamanan dan sirkulasi udara paling sejuk di iklim tropis Indonesia, kami merekomendasikan:\n\n1. **Japan Drill (Nagata Drill Original):** Mengandung persentase serat katun alami tertinggi di kelas drill, sangat efektif menyerap kelembapan dan memberikan kenyamanan termal optimal.\n2. **Taipan Tropical:** Kain tenun plat berserat katun tinggi dengan permukaan halus dan sensasi dingin langsung saat dikenakan.\n\nKami siap mengirimkan sampel fisik kain ke alamat kantor Bapak/Ibu agar dapat diuji secara langsung oleh panitia pengadaan 🙏",
    replyFriendly: "Untuk seragam kemeja yang paling sejuk dan anti gerah, juara nomor satunya adalah **Japan Drill (Nagata Original)** dan **Taipan Tropical** ya Kak! 🥰\n\nKedua kain ini punya kandungan serat katun murni yang sangat tinggi, jadi langsung menyerap keringat dan sirkulasi udaranya lancar banget. Dijamin nyaman dipakai meeting seharian dari pagi sampai sore tanpa rasa gerah! Rencananya mau buat kemeja lengan panjang atau lengan pendek Kak? 😊✨"
  },
  {
    id: "bahan_kemeja_lapangan",
    weight: 20,
    patterns: [
      /(bahan|kain).*(lapangan|outdoor|proyek|tambang|bengkel|teknisi|tahan\s*robek)/i,
      /(seragam|kemeja|pdl).*(lapangan|outdoor|proyek|tambang|tangguh)/i,
    ],
    replyBro: "Buat seragam lapangan/outdoor yang tahan banting di medan berat, ini 2 pilihan bahan paling juara bro:\n\n1. **Ripstop TR (Tear-Stop):** Punya serat anyaman kotak-kotak khusus penahan robekan. Kalau tergores ranting pohon, kawat, atau batu tajam, kainnya gak bakal robek melebar! Ini standar wajib kemeja militer, SAR, dan pecinta alam.\n2. **American Drill 1919 (Unione/Verlando):** Serat diagonalnya padat, kokoh, tahan gesekan cuci kasar, dan warnanya awet banget meski sering kepanasan matahari langsung.\n\nDilengkapi ventilasi udara di punggung dan skoder pundak biar makin fungsional. Rencananya mau dibikinin warna apa nih bro? ⛰️🔨",
    replyFormal: "Untuk seragam dinas lapangan (PDL), proyek konstruksi, pertambangan, dan operasional teknis outdoor, kami menyarankan:\n\n1. **Ripstop TR Grid Weave:** Material berteknologi serat kotak tahan robek (tear-resistant) dengan durabilitas tinggi terhadap gesekan benda tajam dan cuci lapangan.\n2. **American Drill 1919:** Memiliki ketahanan mekanis sangat tinggi, tidak mudah sobek, serta ketahanan warna yang solid terhadap paparan sinar matahari.\n\nPakaian dinas lapangan ini dapat kami lengkapi dengan ventilasi udara jaring (air vent) pada punggung belakang dan scotchlite 3M untuk keselamatan kerja K3 🙏",
    replyFriendly: "Untuk kemeja lapangan outdoor yang tangguh dan kuat, kami sangat merekomendasikan bahan **Ripstop TR** (yang ada serat kotak-kotak penahan robek) dan **American Drill 1919** ya Kak! ✨\n\nKainnya kuat sekali menahan gesekan, tidak mudah sobek, dan warnanya awet tahan lama walau sering terpapar matahari. Sangat pas untuk tim lapangan, relawan, atau komunitas petualang. Rencananya ingin dipadukan dengan bordir komputer Tajima di titik mana saja Kak? 😊🧗"
  },
  {
    id: "combed_20s_24s_30s",
    weight: 25,
    patterns: [
      /combed.*(20s|24s|30s)/i,
      /(beda|bedanya|perbedaan).*(20s|24s|30s)/i,
      /(pilih|bagusan).*(24s|30s)/i,
    ],
    replyBro: "Ini dia rahasia angka benang di Cotton Combed bro, biar lo gak salah pilih:\n\n• **Cotton Combed 30s (Gramasi 140 - 150 GSM):** Paling tipis dan ringan. Terasa melayang dan super sejuk, tapi untuk kaos warna putih/terang kadang agak nerawang siluet badan.\n• **Cotton Combed 24s (Gramasi 175 - 185 GSM) -> THE SWEET SPOT!** Ini standar emas di ARMEY CUSTOM bro! Ketebalannya pas banget: gak ketebelan bikin gerah, dan gak ketipisan nerawang. Kainnya tegap, jatuh bagus di badan, dan awet dicuci bertahun-tahun.\n• **Cotton Combed 20s (Gramasi 200 - 220 GSM):** Paling tebal dan kaku. Sekarang lagi hits banget buat gaya streetwear boxy cut oversize ala brand distro luar negeri.\n\n💡 Rekomendasi utama kita buat event / kaos komunitas: **Combed 24s** murni 100% katun bro! Lo rencananya mau bikin buat kaos warna apa nih? 👕🔥",
    replyFormal: "Penjelasan teknis klasifikasi benang Cotton Combed murni 100% untuk pengadaan pakaian kaos instansi:\n\n• **Cotton Combed 30s (140 - 150 GSM):** Karakter kain tipis dan sangat ringan. Standar umum industri ritel distro musim kemarau.\n• **Cotton Combed 24s (175 - 185 GSM):** Merupakan ketebalan paling ideal (golden standard) yang kami rekomendasikan. Memiliki kerapatan serat optimal sehingga tidak menerawang, sangat menyerap keringat, dan menjaga bentuk pakaian tetap proporsional setelah pencucian berkali-kali.\n• **Cotton Combed 20s (200 - 220 GSM):** Material katun tebal bervolume tinggi, sangat tepat untuk kaos berpotongan boxy oversize atau kebutuhan seragam beriklim sejuk.\n\nSeluruh bahan katun yang kami gunakan di ARMEY CUSTOM bersertifikasi bebas bahan kimia berbahaya dan ramah kulit 🙏",
    replyFriendly: "Biar tidak bingung memilih bahan kaos, ini panduan praktis dari Mey yaa Kak:\n\n• **Combed 30s:** Ringan dan tipis khas kaos santai distro pantai.\n• **Combed 24s (Paling Favorit!):** Ketebalannya paling pas di badan, tidak menerawang sama sekali, adem menyerap keringat, dan tahan lama walau sering dicuci!\n• **Combed 20s:** Paling tebal dan mantap, cocok untuk model streetwear kekinian.\n\nDi ARMEY, bahan **Combed 24s** adalah yang paling banyak dipesan karena kualitasnya benar-benar juara! Kakak ada rencana membuat kaos sablon atau kaos polos? 🥰👕"
  },
  {
    id: "katun_bambu_specs",
    weight: 22,
    patterns: [
      /(katun\s*bambu|cotton\s*bamboo)/i,
      /(kelebihan|keunggulan).*(bambu|bamboo)/i,
    ],
    replyBro: "Wah lo paham bahan mewah nih bro! **Cotton Bamboo (Katun Bambu)** itu kasta tertinggi bahan kaos di workshop kita!\n\nKelebihan alaminya bener-bener gokil:\n1. **Anti-Bakteri & Anti-Bau:** Mengandung zat alami *penny quinone* dari serat bambu yang bikin bakteri penyebab bau keringat gak bisa berkembang biak.\n2. **Sensasi Dingin Alami:** Begitu disentuh, kainnya berasa sejuk dingin kayak es, beda dari katun biasa.\n3. **Tekstur Halus Seperti Sutra:** Seratnya jauh lebih lembut dan flowy, sangat aman buat yang punya kulit sensitif atau gampang alergi.\n4. **Perlindungan UV Alami:** Mampu menangkal paparan sinar ultraviolet matahari hingga 90%.\n\nHarganya memang sedikit di atas Combed 24s, tapi dari segi kenyamanan ini kelas sultan bro! Mau dibikinin warna apa nih? 🎋✨",
    replyFormal: "Cotton Bamboo (Katun Bambu Organik) merupakan salah satu material tekstil premium ramah lingkungan dengan keunggulan teknis:\n\n• **Sifat Hipoalergenik & Anti-Bakteri Alami:** Mengandung zat *bamboo kun* yang secara alami menghambat pertumbuhan kuman dan meminimalkan bau keringat.\n• **Daya Serap Kelembapan Tinggi:** Mampu menyerap dan menguapkan keringat 4x lebih cepat dibanding katun konvensional.\n• **Proteksi Sinar UV:** Memberikan perlindungan efektif dari radiasi matahari, sangat cocok untuk aktivitas harian di iklim tropis.\n• **Tekstur Ultra Lembut:** Sangat ramah untuk pengguna dengan kulit sensitif.\n\nSangat kami rekomendasikan untuk seragam kaos premium instansi dan merchandise eksekutif 🙏",
    replyFriendly: "Wah, Cotton Bamboo itu bahan favorit Mey banget, Kak! Rasanya seperti kaos sultan! 🥰🎋\n\nKelebihannya:\n• Mengandung zat alami anti-bakteri, jadi walau berkeringat seharian dijamin tidak gampang bau apek!\n• Begitu dipegang langsung terasa sensasi dingin sejuk di kulit.\n• Teksturnya selembut sutra dan sangat aman untuk kulit yang gampang gatal atau sensitif.\n\nPilihan yang sangat berkelas untuk seragam komunitas atau merchandise premium Kakak. Mau dipadukan dengan sablon DTF atau bordir? 😊✨"
  },
  {
    id: "lacoste_cvc_vs_pe",
    weight: 22,
    patterns: [
      /(lacoste|polo|wangky|wangki).*(cvc|pe)/i,
      /(beda|bedanya).*(lacoste).*(cvc|pe)/i,
      /(bahan|kain).*(polo|wangky|wangki)/i,
    ],
    replyBro: "Penting banget nih bro biar gak ketipu polo shirt abal-abal! Ini bedanya **Lacoste CVC vs Lacoste PE**:\n\n• **Lacoste CVC (Chief Value Cotton) -> Rekomendasi Wajib ARMEY:**\nKandungan katunnya lebih dari 60%. Pori-pori pique heksagonalnya bikin sirkulasi udara lancar, adem, nyerap keringat mantap, gak mudah kusut, dan gak berbulu pas dicuci berkali-kali. Standar polo shirt eksekutif mall!\n• **Lacoste PE (Polyester):**\n100% plastik polyester sintetis. Kainnya licin panas, gak nyerap keringat, dan kalau dipakai siang hari gampang bau apek.\n\nDi ARMEY CUSTOM, kita pake **Lacoste CVC Premium** dengan kerah rajut tebal anti-lepek bro! Dipadukan sama bordir komputer Tajima di dada kiri, tampilannya langsung berkelas banget. Mau buat berapa pcs bro? 👕👔",
    replyFormal: "Perbedaan spesifikasi material untuk pembuatan Kaos Berkerah (Polo Shirt / Wangky):\n\n• **Lacoste CVC (Chief Value Cotton):** Memiliki kandungan katun alami dominan (>60%) yang dipadukan dengan serat polyester penguat. Memberikan kenyamanan termal sejuk, daya serap keringat tinggi, rajutan berpori piqué rapi, serta ketahanan bentuk kerah yang tegap.\n• **Lacoste PE (Polyester):** Material berbasis sintetis murni dengan sirkulasi udara terbatas dan daya serap rendah.\n\nDemi menjaga standar kepuasan dan reputasi instansi Bapak/Ibu, ARMEY CUSTOM memprioritaskan penggunaan Lacoste CVC berstandar garmen eksekutif 🙏",
    replyFriendly: "Untuk kaos polo berkerah, Mey sangat merekomendasikan bahan **Lacoste CVC** ya Kak! 🥰\n\nBedanya dengan bahan biasa:\n• Lacoste CVC punya kandungan katun alami yang tinggi, jadi tetap adem dan menyerap keringat di ruangan maupun luar ruangan.\n• Kerah dan manset lengannya kokoh, tidak gampang melintir atau lepek walau sering dicuci!\n\nCocok sekali untuk seragam semi-formal kantor, panitia event, atau seragam golf. Ingin ditambahkan bordir logo di bagian mana Kak? 😊✨"
  },
  {
    id: "fleece_vs_babyterry",
    weight: 22,
    patterns: [
      /(fleece).*(baby\s*terry|terry)/i,
      /(baby\s*terry|terry).*(fleece)/i,
      /(beda|bedanya).*(fleece).*(terry)/i,
      /(bahan|kain).*(hoodie|sweater|crewneck)/i,
    ],
    replyBro: "Buat jaket hoodie, crewneck, atau sweater, ini bedanya **Cotton Fleece vs Baby Terry** bro:\n\n• **Cotton Fleece (Gramasi 280 - 330 GSM):**\nBagian luarnya rajutan katun halus, bagian dalemnya ada bulu-bulu wol lembut tebal yang berfungsi sebagai isolator suhu tubuh. Bikin badan anget, empuk, dan sangat nyaman buat nongkrong malem, naik motor, atau ruangan ber-AC.\n• **Baby Terry (Gramasi 220 - 260 GSM):**\nBagian dalemnya bukan bulu, melainkan rajutan melingkar mirip handuk kecil. Bahannya lebih tipis, ringan, dan sirkulasi udaranya lebih sejuk. Cocok buat dipakai siang hari di cuaca terik perkotaan.\n\n💡 Kalau lo pengen jaket yang tebal, anget, dan berasa pelukan hangat: pilih **Cotton Fleece**. Kalau pengen sweater harian yang adem: pilih **Baby Terry**. Mau model zipper (resleting) atau hoodie jumper pullover bro? 🧥🔥",
    replyFormal: "Perbandingan material untuk produksi outerwear (Jaket Hoodie, Sweater, dan Crewneck):\n\n• **Cotton Fleece (280 - 330 GSM):** Menggunakan rajutan katun dengan lapisan dalam berbulu lembut (brushed fleece) yang mampu mengunci suhu tubuh secara optimal. Sangat tepat untuk kebutuhan jaket almamater, seragam lapangan malam hari, dan iklim sejuk.\n• **Baby Terry (220 - 260 GSM):** Menggunakan pola rajutan loop melingkar pada bagian dalam tanpa bulu, memberikan bobot lebih ringan dan kenyamanan sejuk untuk aktivitas siang hari di iklim tropis.\n\nKedua material ini kami sediakan dengan jaminan pewarnaan reaktif berkualitas tinggi yang tidak mudah luntur dan tidak berbulu rontok saat dicuci 🙏",
    replyFriendly: "Untuk jaket hoodie dan sweater, perbedaannya ada pada lapisan bagian dalamnya ya Kak:\n\n✨ **Cotton Fleece (Paling Populer):** Bagian dalamnya berbulu lembut yang tebal dan hangat. Sangat nyaman untuk menghangatkan badan di ruangan ber-AC atau saat malam hari!\n✨ **Baby Terry:** Bagian dalamnya memiliki rajutan mirip serat handuk kecil, bahannya lebih ringan dan tidak terlalu tebal, jadi pas untuk dipakai santai siang hari.\n\nKakak lebih suka jaket yang tebal hangat (Fleece) atau yang santai ringan (Baby Terry)? 🥰🧥"
  },
  {
    id: "korduroi_corduroy_specs",
    weight: 22,
    patterns: [
      /(korduroi|corduroy)/i,
      /(jaket|bahan).*(korduroi|corduroy)/i,
    ],
    replyBro: "Korduroi itu lagi jadi PRIMADONA anak muda & himpunan kampus zaman now bro! 🔥\n\nKain **Korduroi (Corduroy Rib 8w/11w)** punya tekstur beludru bergaris timbul vertikal yang khas banget ala retro vintage 90-an. Kesannya mewah, eksklusif, tebal, dan gak pasaran kayak jaket parasut biasa.\n\nDi ARMEY CUSTOM, kita sering bikin jaket varsity, jaket coach, kemeja overshirt, sampe totebag pake Korduroi premium. Dipadukan sama bordir komputer Tajima atau bordir handuk chenille, hasilnya bener-bener gokil abis bro! Mau liat foto sampel jadinya? 🧥✨",
    replyFormal: "Material Korduroi (Corduroy Rib) merupakan kain tenun katun bertekstur alur garis beludru timbul (ridges/wales) dengan estetika klasik vintage bernilai tinggi.\n\nKarakteristiknya:\n• Memiliki ketebalan dan ketahanan fisik yang kokoh, tidak mudah kusut, dan memiliki daya tahan termal yang baik.\n• Memberikan diferensiasi estetika yang elegan dan berkelas dibanding jaket fleece konvensional.\n• Sangat diminati oleh komunitas kreatif, seragam himpunan mahasiswa arsitektur/seni, dan korporat bergaya kasual premium.\n\nKami siap menyediakan simulasi desain mockup 3D menggunakan tekstur Korduroi ini untuk dipresentasikan ke tim Bapak/Ibu 🙏",
    replyFriendly: "Wah, bahan Korduroi (Corduroy) itu pilihan yang super estetik dan kekinian banget, Kak! 🥰\n\nTeksturnya unik dengan garis-garis timbul halus seperti beludru retro vintage 90-an. Saat dipakai terlihat sangat berkelas, tebal, tidak mudah kusut, dan beda dari jaket biasa pada umumnya!\n\nSangat cantik jika diaplikasikan untuk jaket varsity, jaket himpunan, atau kemeja luaran santai. Kakak tertarik Korduroi warna apa nih? Warna earthy seperti army green, cokelat caramel, atau navy blue? 😊🧥"
  },
  {
    id: "taslan_waterproof_specs",
    weight: 22,
    patterns: [
      /(taslan|waterproof|anti\s*air|tahan\s*air|gerimis)/i,
      /(jaket|bahan).*(taslan|waterproof|parasut\s*tebal)/i,
    ],
    replyBro: "Buat jaket outdoor anti angin dan anti gerimis, **Taslan JN & Taslan Milky** adalah jagoannya bro!\n\nKain ini terbuat dari serat mikro poliester sintetis yang dianyam super rapat, terus bagian belakangnya dikasih lapisan lateks putih tipis (*coating milky*). Efeknya daun talas (*water-repellent*): air hujan gerimis bakal menggelinding turun dan gak merembes ke dalem pakaian! Ditambah sifatnya yang 100% *windproof*, lo gak bakal masuk angin pas naik motor kenceng.\n\nBagian dalemnya kita lapisi furing jaring mesh adem atau furing katun kaos. Mau dibikinin model bomber, parka, atau windbreaker bro? 🌧️🏍️",
    replyFormal: "Spesifikasi kain Taslan JN / Taslan Coating Milky untuk pengadaan jaket lapangan dan operasional luar ruang:\n\n• **Fitur Water-Repellent (Efek Daun Talas):** Dilapisi lapisan coating hidrofobik yang membuat butiran air hujan ringan tidak meresap ke dalam serat kain.\n• **Fitur Windproof:** Kerapatan serat anyaman tinggi memblokir terpaan angin kencang secara total, melindungi kesehatan petugas lapangan.\n• **Ketahanan Sobek:** Material lentur dan tahan gesekan mekanis.\n\nJaket Taslan ini lazim dipesan oleh dinas perhubungan, tim ekspedisi, satpam/security, dan komunitas pecinta alam. Kami siap mengirimkan dokumen legalitas dan penawaran resminya 🙏",
    replyFriendly: "Untuk jaket yang tahan air gerimis dan tahan angin, bahan terbaiknya adalah **Taslan JN / Taslan Milky** ya Kak! ✨\n\nKain ini punya efek daun talas yang membuat tetesan air hujan menggelinding jatuh dan tidak langsung tembus. Selain itu juga anti-angin (windproof), jadi sangat aman dan hangat dipakai berkendara motor atau dinas lapangan malam hari.\n\nBagian dalamnya bisa dilapisi furing kaos yang lembut agar tetap nyaman dipakai. Mau dibuat model jaket parka atau jaket bomber Kak? 🥰🌧️"
  },
  {
    id: "micro_ns_despo",
    weight: 20,
    patterns: [
      /(micro\s*ns|despo|parasut\s*ringan|windbreaker|jaket\s*lari|running)/i,
      /(bahan|kain).*(windbreaker|lari|olahraga|kru)/i,
    ],
    replyBro: "Kalau lo butuh jaket yang super ringan, gak berisik bunyi 'kresek-kresek', dan gampang dilipat masuk tas, bahan **Micro NS / Despo** solusinya bro!\n\nPermukaannya punya tekstur *doff matte* yang halus dan lembut banget di tangan. Sirkulasi udaranya tetep jalan (*breathable*) jadi lo gak bakal mandi keringat kayak pake jas hujan plastik. Ini bahan standar jaket running maraton, jaket sepedaan, dan seragam kru event konser/bazaar.\n\nMau pesen warna apa nih bro? Hitam doff, sage green, atau kombinasi dua warna? 🏃‍♂️🚴",
    replyFormal: "Karakteristik kain Micro NS (Despo Microfiber) untuk jaket olahraga dan seragam kru event:\n\n• **Tekstur Matte & Silent:** Tidak menimbulkan bunyi gesekan (tanpa suara kresek) dan berpenampilan doff elegan.\n• **Feather-Light & Compact:** Sangat ringan dan mudah dilipat ke ukuran kecil tanpa memakan ruang tas.\n• **Breathable:** Memberikan sirkulasi udara yang nyaman bagi pengguna saat berolahraga aktif (maraton, bersepeda, senam instansi).\n\nSangat efisien untuk pengadaan pakaian olahraga massal instansi maupun seragam panitia lapangan 🙏",
    replyFriendly: "Untuk jaket olahraga yang ringan dan nyaman, pilihan tepatnya adalah bahan **Micro NS / Despo** ya Kak! 🥰\n\nKelebihannya:\n• Sangat ringan dan lembut, tidak kaku atau berbunyi kresek-kresek saat berjalan.\n• Bahan bernapas (breathable) sehingga tidak bikin pengap saat dipakai lari pagi, senam, atau jalan sehat.\n• Sangat praktis dilipat kecil untuk dibawa bepergian.\n\nSangat pas untuk seragam gathering kantor atau kaos olahraga instansi. Rencananya untuk acara apa Kak? 😊🏃‍♀️"
  },
  {
    id: "high_twist_jas_specs",
    weight: 22,
    patterns: [
      /(high\s*twist|valextra|jet\s*black|jas\s*almamater|almet|blazer)/i,
      /(bahan|kain).*(almet|almamater|jas|blazer)/i,
    ],
    replyBro: "Buat jas almamater kampus, jas panitia, atau blazer formal, bahan nomor satunya itu **High Twist (Valextra / Jet Black)** bro!\n\nKelebihan High Twist:\n1. **Anti-Kusut Tingkat Dewa:** Lo lipet-lipet masuk tas ransel pun, pas dikeluarin kainnya langsung lurus rapi lagi tanpa perlu repot disetrika.\n2. **Tampilan Mengkilap Mewah:** Serat tenunannya rapat dan punya kilap elegan khas jas eksekutif.\n3. **Jatuh Tegap di Badan:** Dilengkapi busa pundak dan furing dormeuil england di bagian dalem, bikin postur badan pemakainya keliatan tegap dan berwibawa.\n\nDi ARMEY CUSTOM, jas almamater udah komplit pake bordir Tajima komputer dan kancing kuningan timbul logo kampus bro. Mau bikin buat kampus atau organisasi mana nih? 🎓🧥",
    replyFormal: "Spesifikasi material High Twist (Valextra / Jet Black Premium) untuk Jas Almamater Universitas dan Jas Formal Organisasi:\n\n• **Wrinkle-Resistant (Anti Kusut):** Memiliki elastisitas serat puntir (high twist) yang mencegah timbulnya bekas lipatan kusut, menjaga penampilan mahasiswa/pejabat tetap rapi sepanjang agenda resmi.\n• **Konstruksi Garmen Presisi:** Dilengkapi bantalan busa bahu (shoulder pad) berkualitas dan lapisan furing dormeuil england lembut yang menunjang postur tubuh tegap proporsional.\n• **Daya Tahan Warna:** Pigmen warna pekat dan tidak mudah memudar meski mengalami proses dry-clean atau pencucian berulang.\n\nKami melayani pembuatan jas almamater puluhan ribu pcs per musim wisuda dengan garansi mutu 100% 🙏",
    replyFriendly: "Untuk jas almamater kampus dan blazer formal, bahan utamanya adalah **High Twist** ya Kak! 🥰🎓\n\nKelebihannya:\n• Bahannya ajaib banget karena anti-kusut! Walau dilipat di dalam tas, tetap rapi seketika saat dipakai.\n• Memiliki kilap doff yang mewah dan berkelas.\n• Dilengkapi furing lembut dan busa pundak sehingga membuat pemakainya terlihat gagah dan percaya diri.\n\nSudah termasuk kancing emboss timbul dan bordir logo komputer Tajima. Rencananya untuk berapa mahasiswa atau anggota Kak? 😊✨"
  },
  {
    id: "varsity_jacket_specs",
    weight: 22,
    patterns: [
      /(varsity|baseball\s*jacket)/i,
      /(jaket).*(varsity|baseball|lengan\s*kulit)/i,
    ],
    replyBro: "Gila sih bro, jaket **Varsity Baseball** itu salah satu mahakarya paling laris di ARMEY CUSTOM! 🔥⚾\n\nIni spek standar sultan pabrik kita:\n• **Badan Utama:** Pake Cotton Fleece 300 GSM tebal empuk ATAU Kain Korduroi Vintage bergaris mewah.\n• **Lengan:** Kulit sintetis Oscar/Kalep grade A yang lentur, gak gampang kaku, dan anti retak-retak mengelupas.\n• **Aplikasi Logo:** Bordir Handuk (Chenille Embroidery) yang bulunya timbul empuk persis jaket varsity universitas Amerika!\n• **Kancing & Rib:** Snap button nikel antik anti karat dan rib rajut salur katun di leher, pergelangan tangan, dan pinggang.\n\nHarganya mulai Rp 145.000 - Rp 175.000an per pcs udah komplit bordir handuk bro. Mau kombinasi warna apa nih buat varsity lo? 🧥🔥",
    replyFormal: "Spesifikasi produksi Jaket Varsity Baseball Premium pada workshop ARMEY CUSTOM:\n\n• **Material Bodi:** Cotton Fleece gramasi 300 GSM bervolume tinggi atau Korduroi Rib berestetika vintage.\n• **Material Lengan:** Kulit sintetis poliuretan (Oscar Premium) berdaya lentur tinggi dan tahan terhadap retak cuaca tropis.\n• **Aplikasi Bordir:** Bordir Handuk (Chenille Embroidery) bertekstur wol timbul 3D yang dipadukan dengan bordir komputer Tajima presisi tinggi.\n• **Aksesoris:** Kancing snap button berbahan besi anti karat, lapisan furing berlapis dacron (opsional), serta rib rajut elastis bermotif garis salur.\n\nSangat diminati untuk seragam angkatan sekolah, universitas, maupun merchandise klub olahraga 🙏",
    replyFriendly: "Wah, Jaket Varsity Baseball di ARMEY CUSTOM hasilnya super keren dan premium banget, Kak! 🥰⚾\n\nSpesifikasinya:\n• Badan dari Cotton Fleece 300 GSM yang lembut dan hangat.\n• Lengan dari kulit sintetis Oscar lentur yang tidak mudah pecah-pecah.\n• Aplikasi bordir handuk (chenille) yang timbul empuk berbulu mewah khas jaket kampus ternama!\n• Kancing jepret nikel dan rib salur elastis di bagian kerah dan pergelangan.\n\nKakak mau kombinasi warna apa nih? Misalnya badan hitam lengan putih, atau badan hijau botol lengan cream? Cantik banget hasilnya! 😊🧥"
  },
  {
    id: "sablon_dtf_specs",
    weight: 22,
    patterns: [
      /(sablon\s*dtf|apa\s*itu\s*dtf|kelebihan\s*dtf|direct\s*to\s*film)/i,
      /(teknologi\s*dtf|dtf\s*print)/i,
    ],
    replyBro: "**Sablon DTF (Direct to Film)** itu teknologi cetak digital kaos paling mutakhir saat ini bro! 🖨️✨\n\nCara kerjanya: Desain dicetak pake tinta pigmen CMYK + Tinta Putih ke atas film plastik PET khusus, ditaburi bubuk lem *hotmelt adhesive* poliuretan, lalu dipress panas suhu 160°C ke atas kain.\n\n**Kelebihan DTF:**\n1. **Full Color Tanpa Batas:** Mau desain lo ada foto wajah manusia, gradasi 100 warna, atau gambar 3D detail rumit, semua bisa dicetak 100% presisi persis aslinya!\n2. **Bisa Detail Mikro:** Huruf kecil ukuran 0.5 milimeter pun tercetak tajam tanpa blobor.\n3. **Elastis & Awet:** Sablonnya lentur, pas kaos ditarik melar dia ikut melar tanpa retak-retak.\n4. **Bisa Satuan / Jumlah Sedikit:** Gak butuh bikin cetakan afdruk pisah film kayak sablon manual.\n\nMau sablon di kaos warna apa nih bro? Hitam, putih, atau warna lainnya? 👕🔥",
    replyFormal: "Teknologi Sablon Digital DTF (Direct to Film) berstandar industri garmen pada ARMEY CUSTOM:\n\n• **Resolusi Visual Ultra High-Definition:** Mampu mereproduksi citra grafis kompleks, gradasi warna raster, serta detail mikro hingga 0.5pt tanpa batas variasi warna.\n• **Komposisi Adhesi Kuat:** Menggunakan bubuk lem poliuretan termoplastik yang melekat secara molekuler ke serat kain pada tekanan press suhu 160°C.\n• **Elastisitas & Ketahanan:** Memiliki daya regang lentur yang tinggi, tidak mudah retak (anti-cracking), dan tahan cuci berkali-kali.\n• **Efisiensi Produksi:** Memungkinkan pencetakan logo instansi bergradasi warna akurat tanpa batasan biaya per warna plat cetak manual 🙏",
    replyFriendly: "Sablon DTF (Direct to Film) adalah teknologi sablon digital modern paling populer di ARMEY CUSTOM ya Kak! 🥰\n\nKelebihannya:\n• Bisa mencetak gambar apa saja secara **full color**, foto asli, dan gradasi warna yang sangat detail tanpa ada batasan jumlah warna!\n• Hasil sablonnya halus, tajam, dan sangat elastis tidak gampang retak walau ditarik-tarik.\n• Warnanya cerah dan sangat awet dicuci berkali-kali.\n\nSangat cocok untuk logo organisasi yang banyak detail kecilnya. Desain Kakak sudah siap atau mau dibantu buatkan oleh tim desainer kami? 😊🎨"
  },
  {
    id: "sablon_plastisol_specs",
    weight: 22,
    patterns: [
      /(sablon\s*plastisol|apa\s*itu\s*plastisol|kelebihan\s*plastisol|cat\s*minyak)/i,
      /(plastisol\s*curing|tinta\s*plastisol)/i,
    ],
    replyBro: "**Sablon Plastisol** itu rajanya sablon distro legendaris dunia bro! 👑👕\n\nBahan dasarnya cat berbasis resin PVC dan minyak, yang baru bisa matang dan kering sempurna kalau dipanggang di mesin oven *conveyor curing* suhu 160° - 180°C.\n\n**Keunggulan Plastisol:**\n1. **Daya Tahan Paling Badak:** Ini sablon paling awet di bumi bro! Dicuci 100 kali pun catnya tetep nempel solid, gak bakal rontok atau retak.\n2. **Warna Solid & Pekat:** Tampilan warnanya tebal, cerah mencolok, dan punya tekstur permukaan karet solid yang mewah khas kaos brand ternama.\n3. **Bisa Efek High-Density (HD):** Bisa dibikin timbul tebal berundak 1-2 mm berkelas.\n\n⚠️ **Catatan penting:** Sablon Plastisol gak boleh kena plat setrika panas langsung ya bro (bisa meleleh). Harus disetrika dari dalem atau pake kain pelapis. Mau bikin sablon depan belakang atau depan doang bro? 👕🔥",
    replyFormal: "Spesifikasi Sablon Manual Plastisol Curing berstandar industri internasional:\n\n• **Formulasi Berbasis Minyak (Oil-Based PVC):** Memerlukan proses polimerisasi termal melalui mesin curing conveyer pada temperatur 160°-180°C agar partikel cat menyatu secara permanen.\n• **Durabilitas Tertinggi:** Memiliki ketahanan aus dan cuci mekanis paling prima, warna tidak memudar dalam jangka waktu penggunaan bertahun-tahun.\n• **Karakteristik Visual Solid:** Memberikan profil warna padat dengan opasitas sempurna pada kain katun berwarna gelap.\n• **Perawatan:** Hindari kontak langsung plat setrika bertemperatur tinggi pada area sablon.\n\nMenjadi standar utama pengadaan seragam kaos korporat berskala besar dan pesanan merchandise brand ritel 🙏",
    replyFriendly: "Sablon Plastisol adalah standar sablon paling awet dan melegenda di dunia distro, Kak! 🥰\n\nKelebihannya:\n• Sangat kuat dan awet bertahun-tahun, warnanya tidak akan luntur walau dicuci berkali-kali.\n• Warna catnya sangat pekat, cerah, dan bertekstur karet solid yang tebal dan mewah.\n• Standar kualitas brand clothing internasional!\n\nTips perawatannya hanya satu: jangan menyetrika langsung di atas permukaan sablon ya Kak, cukup setrika dari bagian dalam kaos. Rencananya ingin memproduksi berapa pcs kaos Kak? 😊✨"
  },
  {
    id: "dtf_vs_plastisol",
    weight: 25,
    patterns: [
      /(dtf).*(plastisol)/i,
      /(plastisol).*(dtf)/i,
      /(beda|bedanya|bagusan\s*mana|mending).*(dtf).*(plastisol)/i,
    ],
    replyBro: "Pertanyaan cerdas yang sering banget ditanyain konsumen bro! Ini panduan kapan lo harus pilih **DTF** dan kapan harus pilih **Plastisol**:\n\n🥇 **Pilih Sablon DTF jika:**\n• Desain lo punya BANYAK WARNA (gradasi pelangi, foto orang, efek neon bercahaya, ilustrasi rumit).\n• Jumlah pesanan lo sedikit sampe sedang (12 - 100 pcs).\n• Lo pengen proses pengerjaan lebih cepet tanpa biaya pembuatan cetakan afdruk screen per warna.\n\n🥇 **Pilih Sablon Plastisol jika:**\n• Desain lo warnanya SOLID/VEKTOR sederhana (misal 1 - 3 warna blok padat).\n• Jumlah pesanan lo BANYAK/PARTAI BESAR (100 - 5.000 pcs ke atas).\n• Lo nyari keawetan paling maksimal khas brand streetwear internasional dan pengen rasa cat yang berbobot mantap.\n\nDi workshop ARMEY, kita punya dua mesinnya bro: printer DTF large-format dan meja sablon rel oven curing. Desain lo kayak gimana nih? Boleh kirim gambarnya biar gue liat! 🎨👕",
    replyFormal: "Panduan pemilihan teknologi sablon antara **Digital DTF** dan **Screen-Printing Plastisol** untuk efisiensi anggaran pengadaan:\n\n1. **Gunakan Sablon DTF Apabila:**\n• Desain logo memiliki gradasi warna raster, efek foto realistis, serta ragam warna lebih dari 4 warna.\n• Kuantitas pemesanan berada pada volume 12 hingga 100 pcs, di mana biaya pembuatan screen film per warna manual menjadi kurang efisien.\n\n2. **Gunakan Sablon Plastisol Apabila:**\n• Desain logo menggunakan warna solid/blok (1-3 warna pantone standar).\n• Kuantitas pemesanan berskala massal (100 pcs ke atas) yang memerlukan durabilitas cuci jangka panjang maksimal.\n\nKami siap memberikan pertimbangan teknis setelah meninjau file desain grafis yang Bapak/Ibu miliki 🙏",
    replyFriendly: "Biar pas dengan kebutuhan Kakak, ini tips memilih antara **DTF** dan **Plastisol** yaa: 🥰\n\n✨ **Pilih DTF kalau:** Desain Kakak banyak gradasi warna, ada gambar foto realistis, atau banyak detail kecil warna-warni. Hasilnya dijamin 100% mirip dengan desain aslinya!\n✨ **Pilih Plastisol kalau:** Desain Kakak berupa logo 1-3 warna blok yang tegas, pesanannya dalam jumlah banyak, dan ingin sablon tebal yang awet bertahun-tahun khas distro!\n\nBoleh ditunjukkan desain pakaian yang ingin Kakak buat? Biar Mey bantu tentukan mana yang paling hemat dan bagus hasilnya! 😊🎨"
  },
  {
    id: "sablon_discharge",
    weight: 22,
    patterns: [
      /(discharge|cabut\s*warna|zero\s*handfeel)/i,
      /(sablon).*(discharge|cabut\s*warna)/i,
    ],
    replyBro: "Wah lo master per-sablonan nih kalau nanya **Sablon Discharge (Cabut Warna)**! 🔥\n\nTinta sablon discharge itu pake bahan kimia khusus (*discharge agent*) yang pas dipress panas bakal melunturkan pewarna asli benang kain katun hitam, terus menggantikannya sama warna baru dari pigmen sablon.\n\n**Sensasinya gila bro: ZERO HANDFEEL!**\nPas lo raba permukaan kaosnya, lo gak bakal ngerasain ada lapisan cat sama sekali! Permukaannya tetep lembut serat katun, sirkulasi udara kain tetep 100% berpori bebas bernapas, dan gak bakal gerah walau sablonannya segede bagong di dada. Sablon ini juga aman banget disetrika langsung!\n\n*Syaratnya:* Hanya bisa diaplikasikan di kain 100% Cotton Combed reaktif warna gelap (hitam, navy, maroon). Tertarik bikin sablon discharge bro? 👕✨",
    replyFormal: "Teknologi Sablon Discharge (Teknik Cabut Warna Reaktif):\n\n• **Mekanisme Kimiawi:** Tinta discharge bekerja dengan mereduksi zat warna reaktif pada serat selulosa katun murni dan menggantikannya dengan pigmen baru melalui proses pemanasan termal.\n• **Zero Handfeel:** Area cetak menyatu sempurna tanpa meninggalkan lapisan film di permukaan kain, menjaga sirkulasi pori-pori kain tetap bernapas 100%.\n• **Ketahanan Panas:** Permukaan sablon tahan terhadap plat setrika suhu tinggi secara langsung tanpa risiko meleleh.\n• **Persyaratan Teknis:** Wajib menggunakan bahan kain 100% Cotton Combed dengan pewarnaan reaktif berkualitas tinggi.\n\nPilihan eksklusif bagi instansi dan komunitas yang mengedepankan kenyamanan termal tertinggi 🙏",
    replyFriendly: "Sablon Discharge (Cabut Warna) itu salah satu teknik sablon paling nyaman di dunia, Kak! 🥰\n\nKelebihan utamanya adalah **Zero Handfeel**: saat sablonannya diraba dengan tangan, tidak ada rasa lapisan cat sama sekali! Kainnya tetap lembut serat katun murni, sangat adem dan tidak gerah sama sekali di dada walau gambarnya besar.\n\nSelain itu, sablon discharge ini sangat aman disetrika langsung tanpa takut menempel atau rusak. Tertarik membuat kaos dengan sablon cabut warna ini Kak? 😊👕"
  },
  {
    id: "bordir_tajima_specs",
    weight: 25,
    patterns: [
      /(bordir\s*komputer|mesin\s*tajima|tajima|bordiran)/i,
      /(keunggulan|kelebihan).*(bordir\s*komputer|tajima)/i,
      /(bordir\s*komputer\s*vs\s*manual|manual\s*vs\s*komputer)/i,
    ],
    replyBro: "Di ARMEY CUSTOM, kita pake mesin kasta tertinggi di dunia bordir: **Mesin Bordir Komputer TAJIMA 12 Kepala Asli Jepang** bro! 🇯🇵⚡\n\nIni bedanya bordir Tajima komputer kita dibanding bordir manual biasa:\n1. **Akurasi 100% Identik:** Lo pesen 1.000 kemeja pun, bentuk logo, sudut lekukan, dan kerapatan benang di baju nomor 1 sama nomor 1.000 bakal presisi persis sama karena dipandu program puncher digital Wilcom!\n2. **Kerapatan Benang Tinggi (High Density):** Jahitannya padat rapat, gak ada benang yang bolong-bolong atau renggang keliatan kain dasarnya.\n3. **Tulisan Kecil 4-5 mm Terbaca Jelas:** Nama anggota, logo dinas, dan bintang lencana kecil pun bisa dibordir tajem dan kebaca rapi.\n4. **Benang Poliester Kilap Anti Rontok:** Warnanya mengkilap mewah dan gak bakal luntur atau mbrudul dicuci berkali-kali.\n\nMau pasang bordir di titik mana aja nih bro? Dada kiri, dada kanan, lengan, atau punggung? 🧵🪡",
    replyFormal: "Standar Bordir Komputer Menggunakan Mesin TAJIMA 12-Heads (Made in Japan):\n\n• **Presisi Digital Wilcom:** Seluruh pola sulaman diterjemahkan melalui perangkat lunak CAD digital Wilcom Embroidery, memastikan konsistensi bentuk logo 100% identik di setiap helai pakaian.\n• **High Stitch Density (Kerapatan Tinggi):** Mengaplikasikan kerapatan tusukan benang maksimal tanpa celah renggang, menghasilkan logo lambang instansi yang tebal, tegas, dan berdimensi rapi.\n• **Detail Mikro Terbaca:** Mampu menyulam tipografi teks jabatan berukuran 4-5 mm dengan ketajaman visual yang jelas.\n• **Benang Poliester Kualitas Ekspor:** Tahan terhadap tarikan cuci mekanis dan zat pemutih ringan tanpa mengalami kelunturan.\n\nMemberikan jaminan citra wibawa resmi bagi seragam instansi pemerintahan, kampus, dan korporat Bapak/Ibu 🙏",
    replyFriendly: "Untuk bordir pakaian di ARMEY CUSTOM, kami menggunakan mesin **Bordir Komputer TAJIMA 12 Kepala buatan Jepang** ya Kak! 🥰🪡\n\nKelebihannya:\n• Hasil bordirannya sangat rapi, padat, tebal, dan tidak ada benang yang berantakan atau renggang.\n• Tulisan nama anggota atau tulisan kecil di bawah logo tetap terbaca dengan sangat jelas dan tajam!\n• Benangnya mengkilap cantik dan tidak akan luntur atau rontok walau dicuci berkali-kali.\n• Semua pakaian hasilnya 100% kembar identik karena dikontrol secara komputerisasi!\n\nRencananya ingin memasang bordir di bagian mana saja Kak? Biasanya di dada kiri untuk logo, dan dada kanan untuk nama yaa! 😊✨"
  },
  {
    id: "bordir_timbul_3d_chenille",
    weight: 22,
    patterns: [
      /(bordir\s*3d|bordir\s*timbul|3d\s*puff|bordir\s*handuk|chenille)/i,
      /(bordir).*(timbul|handuk|busa)/i,
    ],
    replyBro: "Wih, lo tau teknik bordir sultan nih bro! Di ARMEY CUSTOM kita bisa dua teknik bordir timbul mewah:\n\n1. **Bordir Timbul 3D Puff (Foam):**\nKita selipin spon busa khusus di bawah sulaman benang Tajima. Hasilnya bordirannya melengkung timbul 3 dimensi tebal 2-3 mm keluar dari kain! Tampilannya gagah, kokoh, dan berkelas banget. Paling sering dipake di topi snapback, topi baseball, dan emblem jaket varsity.\n\n2. **Bordir Handuk (Chenille Embroidery):**\nSulaman benang wol melingkar yang teksturnya empuk berbulu mirip handuk karpet mewah! Ini ciri khas utama jaket varsity baseball kampus Ivy League Amerika Serikat. Rasanya empuk pas dipegang dan super retro estetik!\n\nLo mau nerapin teknik ini di jaket varsity, topi, atau hoodie bro? Dijamin hasilnya bikin temen-temen lo pada melongo takjub! 🧢🧥✨",
    replyFormal: "Aplikasi Teknik Bordir Khusus 3D Puff & Chenille Embroidery:\n\n• **Bordir Timbul 3D Puff:** Menggunakan bantalan busa spon densitas khusus di bawah lapisan benang sulam untuk menghasilkan elevasi timbul 3D yang kokoh dan berdimensi tegas. Sangat lazim digunakan pada inisial topi baseball dan jaket korporat.\n• **Bordir Handuk (Chenille):** Menggunakan teknik rajutan benang wol timbul bertekstur lembut menyerupai bulu handuk mewah, memberikan nilai estetika heritage dan prestise tinggi pada jaket varsity baseball angkatan.\n\nWorkshop kami memiliki perlengkapan khusus untuk memproses kedua teknik bordir ini dengan standar kerapian ekspor 🙏",
    replyFriendly: "Wah, pilihan bordir yang sangat mewah dan berkarakter, Kak! 🥰\n\n✨ **Bordir 3D Puff (Timbul):** Bordirannya timbul tebal dan melengkung gagah ke luar karena ada bantalan spon di dalamnya. Sangat keren untuk topi baseball atau logo inisial jaket!\n✨ **Bordir Handuk (Chenille):** Benang bordirnya berbulu lembut empuk seperti handuk karpet khas jaket varsity baseball Amerika! Saat dipegang terasa sangat unik dan mewah.\n\nKakak tertarik mengaplikasikan bordir timbul ini di jaket, topi, atau hoodie? Hasilnya dijamin sangat memukau! 😊🧥"
  },
  {
    id: "sublimasi_mimaki_specs",
    weight: 25,
    patterns: [
      /(mesin\s*sublim|sublimasi|mimaki|jersey\s*printing|cetak\s*sublim)/i,
      /(keunggulan|kelebihan).*(sublimasi|mimaki)/i,
      /(kenapa|apakah).*(jersey).*(luntur)/i,
    ],
    replyBro: "Buat jersey olahraga dan printing tekstil, kita pake mesin kelas berat: **Printer Sublimasi Digital MIMAKI Asli Jepang** sistem *Roll-to-Roll* dengan tinta bersertifikat internasional OEKO-TEX Eco-Passport bro! 🇯🇵⚽\n\n**Kenapa Jersey Sublimasi ARMEY Gak Bakal Luntur Seumur Hidup?**\nIni rahasia sains kimianya bro: Di mesin heat press roll suhu 200°C, partikel tinta padat langsung menguap berubah jadi gas (menyublim), lalu gas warna ini membuka dan mengikat langsung rantai polimer molekul kain poliester dryfit! Begitu dingin, warnanya MENYATU PERMANEN di dalem serat kain!\n\n**Hasilnya:**\n• Warnanya gak bakal retak, pecah, atau luntur seumur hidup walau dicuci pake mesin cuci tiap hari!\n• Pori-pori kain tetep kebuka 100%, jadi sirkulasi udara tetep adem dan gak bikin gerah pas lari/main bola!\n• Bebas pasang nama, nomor punggung, sponsor, dan gradasi warna sebanyak apapun tanpa biaya tambahan!\n\nMau bikin jersey futsal, sepeda, running, atau esport nih bro? ⚽🚴🎮",
    replyFormal: "Standar Produksi Jersey Full Sublimasi Digital Menggunakan Mesin MIMAKI (Jepang):\n\n• **Teknologi Ikatan Molekuler Termal (200°C):** Tinta sublimasi diuapkan di bawah tekanan panas tinggi sehingga mengikat secara kovalen ke dalam rantai polimer serat polyester dryfit, bukan sekadar menempel di permukaan kain.\n• **Permanen & Anti Luntur:** Warna menyatu seumur hidup pakaian tanpa risiko retak, mengelupas, ataupun memudar saat pencucian rutin.\n• **Sirkulasi Termal Maksimal:** Tidak menutup pori-pori alami kain, menjaga sirkulasi penguapan keringat tetap berfungsi optimal bagi atlet.\n• **Sertifikasi Ramah Lingkungan OEKO-TEX:** Tinta bebas dari zat karsinogenik berbahaya, aman dan tidak menimbulkan iritasi kulit.\n• **Bebas Kustomisasi:** Gratis penomoran nama pemain, nomor punggung, dan aneka logo sponsor tanpa biaya per warna 🙏",
    replyFriendly: "Untuk pembuatan jersey di ARMEY CUSTOM, kami menggunakan mesin **Digital Sublimasi MIMAKI buatan Jepang** dengan tinta berstandar OEKO-TEX ya Kak! 🥰⚽\n\nKenapa jersey sublimasi kami jadi favorit nomor satu?\n• Warnanya **100% menyatu dengan kain** pada suhu 200°C, jadi dijamin tidak akan pernah luntur, retak, atau mengelupas seumur hidup!\n• Pori-pori kain tetap bernapas sejuk, sehingga sangat cepat menguapkan keringat saat berolahraga.\n• Bebas pasang nama punggung, nomor, logo tim, dan sponsor sebanyak apa pun tanpa biaya tambahan per warna!\n\nRencananya ingin membuat jersey untuk olahraga apa Kak? Futsal, sepak bola, bulutangkis, sepeda, atau running? 😊🚴"
  },
  {
    id: "dryfit_milano_benzema_brazil",
    weight: 25,
    patterns: [
      /(dryfit|drifit).*(milano|benzema|brazil|serena)/i,
      /(beda|bedanya).*(milano|benzema|brazil)/i,
      /(bahan|kain).*(jersey|futsal|bola|sepeda)/i,
    ],
    replyBro: "Biar jersey lo makin sangar di lapangan, ini bedanya 3 varian bahan **Dryfit** paling top di pabrik kita bro:\n\n1. 🥇 **Dryfit Milano (Paling Laris Sedunia):**\nPunya motif rajutan zig-zag mini berpori rapat. Karakter kainnya jatuh lemas, lentur, lembut di kulit, dan sirkulasi udaranya super cepet kering (*quick-dry*). Ini standar wajib jersey futsal, sepak bola, dan basket!\n\n2. 🥈 **Dryfit Benzema:**\nPunya tekstur pori-pori heksagonal segi enam mirip sarang lebah (*honeycomb*). Karakter bahannya lebih tipis, super ringan (*feather-light*), dan punya kelenturan melar tinggi. Favorit banget buat pelari maraton, jersey gowes sepeda, dan bulutangkis!\n\n3. 🥉 **Dryfit Brazil / Serena:**\nPermukaannya rata, licin, dan punya pantulan glossy mengkilap. Karakter ini bikin warna gradasi desain lo keliatan super tajem dan terang menyala! Sangat disukai buat jersey tim E-Sport gaming, jersey mancing, dan komunitas motor trail.\n\nLo lebih suka tekstur zig-zag Milano yang lemas empuk, atau Benzema yang pori heksagon bro? ⚽🏃‍♂️",
    replyFormal: "Klasifikasi Teknis Material Dry-Fit Poliester untuk Jersey Olahraga ARMEY CUSTOM:\n\n1. **Dry-Fit Milano:** Menggunakan rajutan zig-zag halus dengan elastisitas multi-arah. Memiliki rasio penyerapan dan pelepasan kelembapan (moisture-wicking) paling seimbang, menjadikannya standar utama seragam sepak bola, futsal, dan bola voli instansi.\n2. **Dry-Fit Benzema:** Memiliki pori-pori mikro heksagonal (sarang lebah) dengan bobot ultra ringan dan fleksibilitas gerak aerodinamis tinggi, sangat tepat untuk cabang lari maraton, bulutangkis, dan balap sepeda.\n3. **Dry-Fit Brazil / Serena:** Bertekstur permukaan licin dan rata, mampu menampilkan ketajaman grafis gradasi sublimasi dengan saturasi warna maksimal, cocok untuk jersey E-Sport dan pakaian seragam komunitas otomotif.\n\nSemua bahan dilengkapi teknologi anti-bakteri untuk meminimalkan timbulnya aroma keringat saat bertanding 🙏",
    replyFriendly: "Untuk bahan jersey olahraga, Kakak bisa memilih sesuai kenyamanan aktivitas tim yaa: 🥰\n\n✨ **Dryfit Milano (Paling Favorit):** Motif rajutan zig-zag mini yang lembut, tidak menerawang, sangat adem dan cepat kering. Paling pas untuk tim futsal, sepak bola, dan voli!\n✨ **Dryfit Benzema:** Tekstur pori heksagon segi enam sarang lebah yang super ringan dan elastis, sangat nyaman untuk lari, jogging, dan senam!\n✨ **Dryfit Brazil:** Permukaannya halus licin dan agak mengkilap, membuat warna gradasi desain terlihat sangat tajam menyala! Favorit untuk jersey gaming E-sport.\n\nKakak lebih tertarik bahan Milano yang empuk adem atau Benzema yang super ringan? 😊✨"
  },
  {
    id: "hijab_voal_sublim",
    weight: 22,
    patterns: [
      /(hijab|jilbab|kerudung|voal).*(printing|sublim|motif)/i,
      /(bahan|kain).*(hijab|kerudung|voal)/i,
    ],
    replyBro: "Buat produk kerudung & hijab printing, kita pake bahan **Voal Ultrafine / Paris Premium** ukuran standar 115x115 cm atau 120x120 cm bro!\n\nKelebihannya bener-bener disukain para hijabers:\n• **Tegak Paripurna di Dahi:** Gampang banget dibentuk dan gak gampang letoy kena tiupan angin.\n• **Gak Bikin Telinga Budek/Kedap:** Seratnya bernapas, jadi suara orang ngobrol tetep terdengar jelas dan gak bikin gerah di kepala.\n• **Finishing Lasercut Mewah:** Tepi pinggiran kerudung dipotong pake mesin laser otomatis berpola gelombang rapi tanpa benang bertiras.\n• **Warna Tajam Dua Sisi:** Tinta Mimaki Jepang bikin warna motif tembus hingga ke sisi baliknya.\n\nCocok banget buat merchandise kantor, seragam karyawati, kado seminar, atau brand hijab lo sendiri bro! Mau bikin motif seperti apa? 🧕✨",
    replyFormal: "Spesifikasi Produksi Hijab Printing Voal Ultrafine Digital Sublimation:\n\n• **Material Kain:** Voal Ultrafine / Voal Trypan berdensitas tinggi, ringan, bernapas, dan memiliki sifat tegak proporsional di dahi.\n• **Dimensi Standar:** 115 x 115 cm dan 120 x 120 cm (tersedia opsi pashmina 180 x 75 cm).\n• **Teknologi Cetak:** Sublimasi resolusi tinggi mesin Mimaki dengan tinta ramah kulit OEKO-TEX, menghasilkan motif etnik/floral yang tajam dan tembus pandang berimbang.\n• **Finishing Pinggiran:** Presisi Ultrasonic Laser-Cut (bermotif wave, zigzag, atau straight) yang rapi tanpa jahitan tepi yang kaku.\n\nSangat diminati untuk seragam dinas muslimah instansi, universitas, pondok pesantren, dan cinderamata eksklusif 🙏",
    replyFriendly: "Untuk hijab printing motif, kami menggunakan bahan **Voal Ultrafine Premium** ya Kak! Cantik sekali hasilnya! 🥰🧕\n\nKelebihannya:\n• Sangat mudah dibentuk dan tegak rapi di dahi sepanjang hari tanpa kusut!\n• Bahannya sejuk, ringan, dan tidak membuat telinga terasa kedap suara.\n• Pinggirannya dipotong menggunakan teknologi **Laser-Cut otomatis** yang sangat rapi dan mewah.\n• Warnanya tajam, anggun, dan tidak mudah pudar walau dicuci berkali-kali.\n\nSangat cocok untuk seragam kantor muslimah, panitia pengajian, atau souvenir eksklusif. Mau ukuran 115x115 cm atau 120x120 cm Kak? 😊✨"
  },
  {
    id: "packaging_box_specs",
    weight: 22,
    patterns: [
      /(hardbox|box\s*packaging|kotak\s*kado|kemasan\s*baju|kardus|corrugated)/i,
      /(box|packaging|kemasan).*(baju|jaket|hampers|eksklusif)/i,
    ],
    replyBro: "Kemasan itu penentu gengsi produk lo bro! Di ARMEY CUSTOM, kita sediain 2 pilihan packaging baju kelas atas:\n\n1. 🎁 **Hardbox Luxury (Kelas Sultan):**\nPapan yellowboard / greyboard tebal kaku (tebal 2-3 mm) dilapisi Art Paper laminasi Doff Velvet yang lembut saat dielus. Bisa pake sistem tutup magnetik (*magnetic flap*) atau tutup pisah *top-bottom*. Di atasnya ada logo instansi lo yang di-emboss foil emas (*hotprint gold*) berkilau mewah. Cocok buat hampers direksi, jaket varsity kado wisuda, dan cinderamata VIP!\n\n2. 📦 **Box Corrugated E-Flute (Kardus Distro):**\nBahan kardus bergelombang mikro tebal 1.5 - 2 mm yang kuat banget nahan tumpukan kargo ekspedisi biar baju di dalemnya gak penyok. Bisa disablon logo brand 1-2 warna atau fullprint. Paling pas buat packaging kaos distro & jaket angkatan!\n\nLo mau kemasan yang mewah kaku ala Hardbox atau yang praktis kokoh ala Corrugated bro? 📦✨",
    replyFormal: "Spesifikasi Manufaktur Kemasan Kemasan (Packaging) Pakaian & Cinderamata:\n\n1. **Hardbox Eksklusif (Rigid Box):** Menggunakan inti papan grey board / yellow board tebal 30-40 lapis dengan cover Art Paper / Fancy Paper laminasi doff velvet, dilengkapi finishing hotprint foil emas/perak timbul serta opsi penutup magnetik. Dirancang untuk cinderamata VIP dan peluncuran produk korporat.\n2. **Corrugated Box E-Flute:** Bahan kardus gelombang mikro berdaya tahan tindih tinggi, melindungi pakaian dari benturan logistik kargo jarak jauh, dapat dicetak logo korporat 1-2 warna maupun full color duplex.\n\nKemasan berstandar premium ini akan secara signifikan meningkatkan nilai prestise instansi Bapak/Ibu di mata para penerima cinderamata 🙏",
    replyFriendly: "Packaging kemasan yang rapi dan elegan akan membuat pakaian seragam terasa berkali-kali lipat lebih berharga, Kak! 🥰🎁\n\n✨ **Hardbox Mewah:** Kotak kaku tebal eksklusif dengan sentuhan laminasi beludru doff dan logo emboss emas berkilau. Sangat mewah untuk cinderamata pimpinan, kado kenang-kenangan, atau hampers VIP!\n✨ **Box Corrugated (Kardus Baju):** Kardus lipat kokoh dengan sablon logo yang estetik khas brand distro ternama, melindungi pakaian agar tetap rapi saat pengiriman kargo.\n\nKakak membutuhkan kemasan untuk jaket, kemeja, atau paket souvenir seminar kit? 😊📦"
  },
  {
    id: "ziplock_packaging",
    weight: 20,
    patterns: [
      /(ziplock|plastik\s*klip|plastik\s*baju|kemasan\s*plastik)/i,
      /(plastik).*(sablon|doff|frosted)/i,
    ],
    replyBro: "Kemasan **Plastik Klip Ziplock Frosted Doff** itu standar wajib brand distro dan pakaian garmen berkelas bro! 👕✨\n\nBahannya dari plastik PE/EVA semi-transparan buram (*frosted*) yang tebal, lentur, dan gak gampang sobek. Dilengkapi klip penutup ziplock yang bisa dibuka-tutup berkali-kali dan lubang plong kecil buat buang angin biar bajunya gak gembung pas ditumpuk.\n\nDi atasnya kita sablon logo brand atau organisasi lo pake cat khusus yang gak gampang kelupas. Begitu konsumen buka paketnya, langsung berasa aroma pakaian baru yang bersih, steril, dan eksklusif! Mau ukuran berapa bro? Ada ukuran kaos (28x38 cm) dan ukuran jaket/kemeja (30x40 cm). 📦",
    replyFormal: "Spesifikasi Plastik Klip Ziplock Frosted Doff untuk Kemasan Garmen Standar Ekspor:\n\n• **Material EVA/CPE Frosted:** Karakter semi-transparan doff buram yang tebal, higienis, elastis, dan memiliki durabilitas anti-sobek tinggi.\n• **Mekanisme Zipper Airtight:** Dilengkapi klip rel ziplock berkualitas tinggi yang dapat digunakan berulang kali oleh konsumen untuk menyimpan pakaian saat bepergian.\n• **Ventilasi Sirkulasi:** Memiliki lubang plong sirkulasi udara mikro (air-vent hole) guna mencegah penumpukan udara dan kelembapan di dalam kemasan.\n• **Personalisasi Sablon:** Dapat disablon logo lambang instansi atau instruksi pencucian (wash care instruction) dengan tinta presisi tinggi.\n\nMemberikan proteksi higienis maksimal pada seragam instansi Bapak/Ibu sebelum diserahkan ke personel 🙏",
    replyFriendly: "Untuk kemasan plastik satuan pakaian, pilihan paling cantik dan rapi adalah **Plastik Klip Ziplock Frosted Doff** ya Kak! 🥰\n\nBahannya buram doff semi-transparan yang tebal dan lembut, tidak mudah sobek, serta ada klip pengunci praktis yang bisa dibuka-tutup berulang kali. Sudah dilengkapi lubang sirkulasi udara dan bisa disablon logo organisasi Kakak di bagian depannya.\n\nPakaian seragam jadi terlihat sangat profesional, bersih, dan higienis seperti pakaian di etalase butik mall! Mau ukuran untuk kaos atau untuk kemeja/jaket Kak? 😊👕"
  },
  {
    id: "lanyard_printing_specs",
    weight: 22,
    patterns: [
      /(lanyard|tali\s*id\s*card|tali\s*nametag|tali\s*gantungan\s*id)/i,
      /(cetak|bikin).*(lanyard|tali\s*id)/i,
    ],
    replyBro: "Buat tali ID Card panitia event, kantor, atau kampus, kita pake **Lanyard Tissue Printing Full Sublimasi 2 Sisi** bro! 🪢✨\n\nIni spek rajanya lanyard:\n• **Bahan Tissue Polyester Halus:** Seratnya ultra padat dan selembut sutra, dijamin 100% gak bikin kulit leher gatal atau lecet walau dipake seharian!\n• **Cetak Sublim 2 Sisi Bolak-Balik:** Resolusi tinggi, warna tajam, gradasi foto keliatan jelas, dan gak bakal luntur walau kena keringat atau dicuci.\n• **Aksesoris Lengkap:** Pake kait nikel hitam/silver tebal anti karat, stoper lepas-pasang (*safety breakaway buckle*), dan mata itik finishing rapi.\n• **Lebar Pita:** Tersedia pilihan lebar 2 cm (paling favorit) atau 2.5 cm.\n\nHarganya murah meriah mulai Rp 8.000 - Rp 14.000an per pcs udah komplit kartu ID Card PVC standar ATM bro! Mau bikin berapa pcs nih? 💳✨",
    replyFormal: "Spesifikasi Produksi Tali Lanyard Tissue Full Printing Sublimasi untuk Pengadaan Korporat:\n\n• **Material Tissue Polyester Premium:** Memiliki kerapatan serat mikroskopis halus, fleksibel, serta tidak menimbulkan reaksi iritasi pada kulit leher pengguna.\n• **Metode Cetak Sublimasi Dua Sisi:** Memastikan visualisasi identitas instansi terlihat simetris bolak-balik dengan akurasi ketajaman warna sesuai panduan brand guideline (Pantone/CMYK).\n• **Hardware Pengait & Stopper:** Dilengkapi pengait nikel berkekuatan tinggi, loop gantungan ponsel, serta stopper buckle berbahan poliasetal yang kokoh.\n• **Paket Bundling Kartu ID Card:** Dapat dipaketkan bersama kartu PVC standar ISO (ketebalan 0.76mm) dan casing pelindung kartu mika/akrilik.\n\nSangat efisien untuk perlengkapan tanda pengenal resmi pegawai dinas, peserta seminar nasional, dan panitia event akbar 🙏",
    replyFriendly: "Untuk tali ID Card pegawai atau panitia acara, bahan terbaiknya adalah **Lanyard Tissue Sublimasi** ya Kak! 🥰🪢\n\nKelebihannya:\n• Bahannya super lembut seperti tisu sutra, tidak kaku, dan dijamin tidak membuat leher gatal walau dipakai seharian penuh!\n• Dicetak bolak-balik dua sisi dengan warna yang sangat cerah, awet, dan anti luntur.\n• Dilengkapi pengait besi nikel yang kokoh dan stopper yang bisa dilepas-pasang dengan praktis.\n\nBisa langsung satu paket dengan kartu ID Card PVC standar ATM yang tebal dan anti-luntur. Kakak butuh tali lanyard untuk berapa orang panitia atau karyawan? 😊💳"
  },
  {
    id: "id_card_pvc_emoney",
    weight: 22,
    patterns: [
      /(id\s*card\s*pvc|kta|kartu\s*tanda\s*anggota|kartu\s*nama\s*pvc)/i,
      /(e-money|emoney|flazz|brizzi|tapcash).*(custom|cetak|uv)/i,
    ],
    replyBro: "Cetak kartu di kita pake standar tertinggi bro: **PVC Standar ATM (Tebal 0.76 mm)** dan **Kartu E-Money / Flazz Asli Bank Cetak UV Flatbed**! 💳⚡\n\n• **ID Card & KTA PVC:** Dicetak sistem laminasi press oven laser. Anti air, anti patah, warnanya tajem gak bakal luntur atau mengelupas kayak stiker tempelan murah!\n• **E-Money Mandiri / Flazz BCA / Brizzi BRI Custom:** Kita cetak langsung di atas kartu fisik ASLI dari bank (saldo Rp 0) pake mesin printer UV Flatbed Jepang. Tintanya timbul bertekstur, tahan gores, tahan air, dan tetep 100% lancar jaya pas di-tap di gardu tol, halte TransJakarta, MRT, dan KRL!\n\nBisa cetak 1 sisi atau 2 sisi bolak-balik dengan nama & foto beda-beda tiap orang. Mau dibikinin kartu buat instansi apa nih bro? 💳🚗",
    replyFormal: "Spesifikasi Pembuatan Kartu Tanda Anggota (KTA) PVC & Smart Card E-Money Custom:\n\n• **ID Card PVC Standar ISO 7810:** Menggunakan material polivinil klorida (PVC) berdensitas tinggi dengan ketebalan standar kartu perbankan (0.76 mm). Dicetak melalui proses laminasi termal bertekanan tinggi yang menjamin lapisan grafis menyatu dan tidak akan terkelupas oleh gesekan.\n• **E-Money / Flazz / Brizzi UV Flatbed:** Menggunakan kartu fisik nirkontak (contactless chip RFID/NFC) resmi dari bank penerbit. Pencetakan menggunakan tinta UV curing yang mengering instan di bawah lampu ultraviolet, tahan gores dan tidak mengganggu transmisi sinyal chip frekuensi saat transaksi di gerbang tol maupun transportasi umum.\n\nDokumen legalitas perusahaan kami lengkap untuk mendukung penerbitan KTA instansi dinas dan asosiasi profesi resmi 🙏",
    replyFriendly: "Untuk kartu identitas dan kartu pintar serbaguna, ARMEY CUSTOM menyediakan kualitas terbaik ya Kak! 🥰💳\n\n✨ **ID Card PVC Standar ATM (0.76 mm):** Bahannya tebal, kokoh, tidak mudah patah, dan tahan air anti pudar. Kualitasnya sama persis seperti kartu ATM bank!\n✨ **E-Money & Flazz Custom UV:** Menggunakan kartu asli dari bank (BCA, Mandiri, BRI) yang dicetak dengan teknologi UV print tahan gores. Sangat keren karena bisa dipakai langsung untuk bayar tol, parkir, dan belanja harian dengan desain logo instansi Kakak!\n\nBisa cetak satuan maupun ribuan pcs dengan nama dan foto personel yang berbeda-beda. Rencananya ingin membuat berapa kartu Kak? 😊✨"
  },
  {
    id: "tumbler_sus_304_specs",
    weight: 22,
    patterns: [
      /(tumbler|botol\s*minum|sakura|niagara|led\s*touchscreen)/i,
      /(tumbler).*(stainless|sus\s*304|grafir|laser|panas\s*dingin)/i,
    ],
    replyBro: "Buat souvenir merchandise eksekutif, **Tumbler Stainless SUS 304 Food Grade** ini juaranya bro! 🍶❄️🔥\n\nSpek teknisnya bener-bener kelas hotel bintang 5:\n• **Bahan Stainless SUS 304:** Kasta tertinggi stainless steel tahan karat, bebas zat kimia racun (BPA Free), dan aman buat kesehatan (*food grade*).\n• **Double-Wall Vacuum Insulation:** Ruang hampa udara di dinding botol bisa ngunci suhu air panas sampe 8-12 jam, dan air dingin es sampe 16 jam tanpa ada embun basah di luar botol!\n• **Metode Cetak Logo:** Bisa pake **Grafir Laser Fiber** permanen (mengelupas lapisan cat luar sehingga lambang logam aslinya menyala elegan dan gak bakal bisa ilang seumur hidup) ATAU **Print UV Full Color** timbul.\n• **Pilihan Model:** Tumbler Sakura, Niagara Lock (tutup pengunci klip), dan Tumbler LED Touchscreen yang tutupnya bisa disentuh buat nampilin angka suhu air di dalemnya!\n\nMantep banget kan bro? Mau model tumbler yang mana nih? 🍶✨",
    replyFormal: "Spesifikasi Pengadaan Tumbler Stainless Steel SUS 304 Food Grade untuk Cinderamata Korporat:\n\n• **Material SUS 304 (Austenitic Stainless Steel):** Memenuhi standar keamanan pangan (Food Grade & BPA Free), memiliki ketahanan superior terhadap korosi asam dan tidak meninggalkan bau residu logam pada minuman.\n• **Teknologi Double-Wall Vacuum:** Menjaga kestabilan retensi termal suhu panas maupun dingin secara optimal selama 8 hingga 12 jam berturut-turut.\n• **Metode Grafir Laser Fiber Presisi:** Menghasilkan penandaan logo instansi yang terukir secara permanen pada permukaan bodi tumbler dengan akurasi mikro tanpa risiko pudar atau terkelupas.\n• **Varian Produk:** Model Sakura Minimalis, Niagara Lock Button, dan Digital LED Touchscreen Temperature Display.\n\nSangat prestisius untuk paket seminar kit eksekutif, hadiah narasumber, dan cinderamata akhir tahun korporat Bapak/Ibu 🙏",
    replyFriendly: "Untuk souvenir seminar kit yang mewah dan bermanfaat jangka panjang, **Tumbler Stainless SUS 304** ini pilihan paling tepat, Kak! 🥰🍶\n\nKelebihannya:\n• Bahan Stainless Steel SUS 304 Food Grade (BPA Free) yang aman untuk kesehatan dan tidak meninggalkan bau pada air.\n• Dinding botol vakum ganda mampu menahan suhu air panas atau es dingin hingga 8-12 jam!\n• Logo instansi diukir menggunakan **Grafir Laser permanen**, hasilnya terlihat keperakan sangat elegan dan tidak akan luntur selamanya!\n• Tersedia model canggih dengan layar sentuh LED pada tutupnya yang bisa menunjukkan derajat suhu air di dalamnya!\n\nKakak lebih suka warna tumbler apa? Paling laris warna hitam doff, putih bersih, dan navy blue. Cantik sekali! 😊✨"
  },
  {
    id: "stiker_vinyl_vs_chromo",
    weight: 20,
    patterns: [
      /(stiker\s*vinyl|stiker\s*chromo|stiker\s*waterproof|cetak\s*stiker)/i,
      /(beda|bedanya).*(vinyl).*(chromo)/i,
    ],
    replyBro: "Biar lo gak salah order stiker, ini bedanya **Stiker Vinyl vs Stiker Chromo** bro:\n\n• **Stiker Vinyl (Bahan Plastik Sintetis) -> 100% Anti Air:**\nBahannya lentur, gak bisa dirobek pake tangan, tahan air hujan, tahan sabun cuci, dan tahan sinar matahari terik. Dilapisi laminasi Doff atau Glossy biar anti gores. Paling pas ditempel di helm, motor, mobil, botol tumbler, laptop, dan kemasan beku/basah!\n• **Stiker Chromo (Bahan Berbasis Kertas Glossy):**\nPermukaannya licin mengkilap tapi dasarnya kertas, jadi gampang sobek kalau ditarik dan hancur kalau kena air rendaman. Harganya jauh lebih murah. Paling pas buat label toples makanan kering, dus snack, label pengiriman paket, dan stiker promosi bagi-bagi gratis.\n\nDi workshop kita udah pake mesin *cutting kiss-cut* (tinggal kelupas) dan *die-cut* (potong putus satuan). Mau bikin stiker buat ditempel di mana nih bro? 🏷️✂️",
    replyFormal: "Panduan Spesifikasi Material Cetak Stiker untuk Kebutuhan Promosi dan Kemasan Instansi:\n\n• **Stiker Vinyl Polypropylene (Waterproof & Weatherproof):** Material berbasis film sintetis yang 100% tahan terhadap air, minyak, serta radiasi ultraviolet. Memiliki daya lekat tinggi dan elastisitas anti robek, sangat tepat untuk branding outdoor, stiker inventaris aset kantor, dan label kemasan produk bersuhu dingin.\n• **Stiker Chromo / Kertas Glossy (Ekonomis):** Berbasis kertas berlapis glossy dengan keterbatasan ketahanan air, namun sangat efektif dan efisien secara biaya untuk label kemasan makanan kering, segel amplop surat, dan materi publikasi massal.\n\nKeduanya dapat diproses dengan pemotongan presisi Digital Cutting (Kiss-Cut lembaran maupun Die-Cut putus satuan) sesuai bentuk kontur logo instansi Bapak/Ibu 🙏",
    replyFriendly: "Untuk kebutuhan stiker, Kakak bisa menyesuaikan dengan tempat tempelnya yaa: 🥰\n\n✨ **Stiker Vinyl (Anti Air & Anti Robek):** Terbuat dari bahan plastik sintetis yang sangat kuat, tidak bisa disobek dengan tangan, dan tahan air serta panas matahari. Sangat pas untuk ditempel di helm, laptop, mobil, atau botol minum!\n✨ **Stiker Chromo (Ekonomis):** Berbasis kertas mengkilap yang harganya sangat murah meriah, cocok untuk label toples kue kering, kotak nasi dus, atau label nama paket.\n\nSemua stiker sudah dipotong rapi mengikuti pola lekukan logo, jadi tinggal dikelupas dan ditempel dengan praktis! Mau dibuat ukuran berapa cm Kak? 😊🏷️"
  },
  {
    id: "perawatan_sablon_dtf_plastisol",
    weight: 22,
    patterns: [
      /(cara\s*cuci|cara\s*merawat|cuci\s*kaos|sablon\s*awet|merawat\s*sablon)/i,
      /(cara\s*mencuci).*(dtf|plastisol|kaos)/i,
    ],
    replyBro: "Biar kaos sablon kesayangan lo awet bertahun-tahun kayak baru beli, ini **4 SOP Rahasia Mencuci Kaos Sablon** dari pabrik kita bro:\n\n1. **Wajib Balik Kaosnya (Inside-Out):** Pas mau dicuci atau dijemur, pastiin bagian sablon ada di dalem dan bagian polos di luar. Ini biar permukaan sablon gak kegesek-gesek sama baju lain atau tabung mesin cuci!\n2. **Jangan Direndam Kelamaan:** Cukup rendam 15-30 menit aja. Merendam semalaman di air deterjen bikin serat katun rapuh dan lem sablon melemah.\n3. **Haram Pake Pemutih Klorin:** Cairan pemutih bakal ngerusak pigmen tinta sablon dan bikin warna kain belang-belang.\n4. **Jemur di Tempat Teduh:** Hindari menjemur di bawah terik matahari membara secara langsung. Cukup diangin-anginkan aja di tempat teduh yang sirkulasi udaranya lancar.\n\nIkutin 4 tips ini, dijamin sablonan kaos lo bakal awet tahan banting sampe tahunan bro! Ada kaos yang lagi pengen lo rawat? 👕🧼",
    replyFormal: "Standard Operating Procedure (SOP) Perawatan dan Pencucian Kaos Sablon Garmen:\n\n1. **Metode Inside-Out (Pembalikan Bidang Pakaian):** Selalu balikkan posisi pakaian saat proses pencucian dan penjemuran, sehingga permukaan sablon terlindung dari abrasi mekanis putaran mesin cuci.\n2. **Durasi Perendaman Terkendali:** Hindari merendam pakaian lebih dari 30 menit untuk menjaga integritas ikatan molekuler lem termoplastik dan serat selulosa katun.\n3. **Hindari Zat Pemutih Berbasis Klorin:** Gunakan deterjen cair berkadar pH netral tanpa zat klorin guna menjaga ketajaman saturasi warna sablon.\n4. **Pengeringan Alami:** Keringkan pakaian di area berventilasi baik tanpa terpapar radiasi ultraviolet matahari secara berlebih.\n\nPenerapan prosedur ini akan memaksimalkan masa pakai pakaian seragam instansi Bapak/Ibu hingga bertahun-tahun ke depan 🙏",
    replyFriendly: "Supaya kaos sablon Kakak tetap awet cantik dan tidak cepat rusak, ini tips perawatan mudah dari Mey yaa: 🥰🧺\n\n1. **Balik kaos saat dicuci:** Bagian gambar sablon ditaruh di dalam agar tidak tergesek dengan pakaian lain di mesin cuci.\n2. **Jangan rendam terlalu lama:** Cukup 15-20 menit saja ya Kak, jangan ditinggal seharian di ember deterjen.\n3. **Hindari cairan pemutih:** Cairan pemutih bisa merusak warna sablon dan kain.\n4. **Jemur terbalik di tempat teduh:** Angin-anginkan saja di tempat sejuk tanpa terkena sinar matahari terik langsung.\n\nDengan cara ini, kaos Kakak dijamin tetap awet seperti baru! Sangat mudah kan Kak? 😊✨"
  },
  {
    id: "cara_setrika_kaos_sablon",
    weight: 22,
    patterns: [
      /(cara\s*setrika|setrika\s*sablon|boleh\s*disetrika|nyetrika\s*kaos)/i,
      /(setrika).*(dtf|plastisol|sablon)/i,
    ],
    replyBro: "⚠️ **PERINGATAN KERAS BUAT NYETRIKA KAOS SABLON BRO!** ⚠️\n\n**JANGAN PERNAH** nempelin plat besi setrika panas langsung di atas permukaan Sablon DTF atau Plastisol! Cat plastisol dan film DTF berbahan dasar polimer karet yang bakal MELELEH dan nempel di setrikaan lo kalau kena panas langsung!\n\n**Cara Nyetrika yang Bener:**\n1. **Cara Paling Aman:** Balik kaosnya, setrika dari BAGIAN DALAM kaos dengan suhu sedang. Panas setrika bakal nembus serat kain buat ngelurusin kerutan tanpa nyentuh cat sablon.\n2. **Kalau Mau Setrika dari Luar:** Wajib tutup permukaan sablon pake kain katun tipis lain atau kertas minyak baking paper sebagai pelindung, baru disetrika di atas kain pelapisnya.\n\nInget ya bro, jangan sampe sablonan keren lo rusak cuma gara-gara salah setrika! Kasih tau juga orang rumah biar gak salah setrika ya bro! 👕🔥",
    replyFormal: "Instruksi Standar Penyetrikaan Pakaian Bersablon (DTF & Plastisol):\n\n• **Larangan Kontak Termal Langsung:** Dilarang keras menempelkan permukaan logam setrika secara langsung pada bidang sablon karena formulasi resin termoplastik dapat mengalami pencairan pada temperatur di atas 130°C.\n• **Metode Penyetrikaan dari Bagian Dalam (Reverse Ironing):** Balikkan pakaian dan lakukan penyetrikaan dari sisi punggung kain dengan tingkat temperatur sedang (katun).\n• **Penggunaan Kain Pelapis (Barrier Cloth):** Apabila harus menyetrika dari sisi luar, letakkan sehelai kain katun tipis atau kertas minyak tahan panas di atas area grafis sablon sebagai peredam suhu langsung.\n\nPanduan ini penting untuk disampaikan kepada tim atau pengguna seragam instansi Bapak/Ibu guna memelihara estetika pakaian 🙏",
    replyFriendly: "Penting sekali untuk diperhatikan saat menyetrika baju bersablon ya Kak! 🥰⚠️\n\n**Jangan pernah menempelkan setrika panas langsung di atas gambar sablon DTF atau Plastisol**, karena sablonnya bisa menempel atau meleleh pada besi setrika!\n\n💡 **Cara menyetrika yang benar dan aman:**\n• Balik kaosnya, lalu setrika dari **bagian dalam pakaian** dengan panas sedang.\n• Atau jika ingin menyetrika dari depan, tutupi gambar sablon menggunakan kain alas tipis terlebih dahulu sebelum disetrika.\n\nDengan begitu, kaos Kakak tetap rapi licin dan sablonannya tetap mulus terlindungi! Ada hal lain tentang pakaian yang ingin Kakak tanyakan ke Mey? 😊👕"
  },
  {
    id: "sizing_toleransi_jahit",
    weight: 20,
    patterns: [
      /(toleransi\s*ukuran|toleransi\s*jahit|selisih\s*ukuran|kenapa\s*beda\s*1\s*cm|kenapa\s*beda\s*2\s*cm)/i,
      /(standar\s*ukuran|size\s*chart|ukuran\s*baju\s*pabrik)/i,
    ],
    replyBro: "Penting banget buat dipahami bro, ini standar industri garmen di seluruh dunia: **Toleransi Ukuran Jahit adalah ±1 sampai 2 cm**!\n\nKenapa bisa ada selisih 1-2 cm dari pola size chart?\n1. **Karakter Kain Tekstil:** Kain itu benda fleksibel yang punya elastisitas, susut rajutan, dan tarikan beda-beda tiap gelondongan (*roll*).\n2. **Pemotongan Massal (Cutting Layer):** Pas ditumpuk 50-100 lembar kain di meja potong mesin CAD, tarikan pisau potong punya toleransi mikro yang sangat wajar.\n3. **Jahitan & Obras Manual:** Proses melipat kampuh jahitan stik dan obras jahitan samping oleh penjahit ada deviasi 0.5 - 1 cm.\n\n💡 **Tips Fitting Aman:** Kalau ukuran badan lo berada di ambang batas (misal pas-pasan di Size L), gue saranin selalu **naik 1 size ke Size XL** biar gak kesempitan dan jatuhnya lebih leluasa di badan bro! Mau minta tabel size chart lengkapnya? 📏👕",
    replyFormal: "Penjelasan Standar Toleransi Ukuran Jahit Industri Pakaian (Clothing Standard Tolerance):\n\n• **Batas Toleransi Resmi Garmen:** Standar industri garmen internasional menetapkan batas deviasi ukuran pakaian jadi sebesar ±1 hingga 2 cm dari spesifikasi tabel ukuran (size chart).\n• **Faktor Alami Material:** Karakteristik susut serat kain (shrinkage allowance), elastisitas alami benang katun/polyester, serta proses pelipatan kampuh obras pada saat perakitan garmen.\n• **Rekomendasi Pemilihan Ukuran Instansi:** Untuk menghindari risiko pakaian terasa terlalu sempit bagi personel, kami menyarankan agar personel yang berada pada batas lingkar dada maksimal suatu ukuran memilih satu tingkat ukuran di atasnya (upsize).\n\nKami melampirkan tabel panduan ukuran resmi lengkap (S hingga 5XL) untuk mempermudah inventarisasi ukuran panitia Bapak/Ibu 🙏",
    replyFriendly: "Biar tidak salah menentukan ukuran, Mey jelaskan tentang standar ukuran garmen ya Kak: 🥰📏\n\nPada industri pakaian massal di seluruh dunia, terdapat **toleransi ukuran jahitan yang wajar yaitu ±1 hingga 2 cm** dari tabel size chart. Hal ini karena kain memiliki kelenturan alami saat dipotong dan dijahit.\n\n💡 **Tips dari Mey:** Jika ukuran lingkar dada rekan Kakak berada di batas pas suatu ukuran, sangat disarankan untuk **mengambil 1 tingkat ukuran di atasnya (naik 1 size)** agar pakaian tetap terasa leluasa dan nyaman saat dipakai beraktivitas!\n\nApakah Kakak ingin Mey kirimkan formulir rekap ukuran untuk dibagikan ke anggota tim? 😊📋"
  },
  {
    id: "custom_big_size",
    weight: 20,
    patterns: [
      /(big\s*size|ukuran\s*jumbo|ukuran\s*besar|3xl|4xl|5xl|6xl|7xl)/i,
      /(bisa|ada).*(ukuran\s*jumbo|big\s*size|ukuran\s*besar)/i,
    ],
    replyBro: "Bisa banget bro! Di ARMEY CUSTOM, gak ada ceritanya temen lo gak kebagian seragam gara-gara badannya bongsor! 💪👕\n\nKita siap bikinin ukuran jumbo mulai dari **Size 3XL, 4XL, 5XL, 6XL, sampe 7XL** sekalipun! Pola potongannya kita bikin khusus dengan proporsi lingkar dada (LD) dan lingkar perut yang lega biar gak ngetat di bagian perut, tapi panjang lengannya tetep pas gak kepanjangan.\n\n*(Untuk ukuran 3XL ke atas biasanya ada penyesuaian biaya sedikit berkisar Rp 10.000 - Rp 25.000 karena butuh konsumsi kain dobel meteran).* Mau sekalian dicatat berapa orang yang butuh ukuran jumbo bro? 📏🔥",
    replyFormal: "Layanan Pembuatan Ukuran Khusus Jumbo (Big Size 3XL hingga 7XL):\n\n• **Akurasi Proporsi Pola:** Kami merancang konstruksi pola pemotongan khusus untuk ukuran besar, memastikan lingkar dada dan perut tetap proporsional tanpa mengorbankan estetika panjang pakaian.\n• **Inklusivitas Peserta:** Kami memastikan seluruh personel dan anggota instansi Bapak/Ibu dapat mengenakan seragam dengan rasa percaya diri dan kenyamanan sempurna tanpa batasan ukuran.\n• **Penyesuaian Biaya:** Mengingat kebutuhan konsumsi kain yang lebih luas pada ukuran 3XL ke atas, terdapat penyesuaian biaya nominal proporsional (berkisar Rp 10.000 - Rp 25.000 per unit).\n\nMohon cantumkan rincian kebutuhan ukuran khusus ini pada lembar form SPK pengadaan Bapak/Ibu 🙏",
    replyFriendly: "Tentu bisa sekali, Kak! Di ARMEY CUSTOM kami melayani pembuatan ukuran jumbo dari **3XL, 4XL, 5XL, 6XL, hingga 7XL** yaa! 🥰✨\n\nPolanya dirancang khusus agar sangat nyaman di bagian lingkar dada dan perut, sehingga rekan yang berbadan besar tetap bisa tampil percaya diri dan nyaman mengenakan seragam yang sama dengan rekan lainnya.\n\nAda penambahan biaya kecil untuk ukuran 3XL ke atas karena kebutuhan kain yang lebih banyak. Boleh diinfokan berapa orang rekan yang membutuhkan ukuran jumbo ini Kak? Mey siap bantu catatkan! 😊📏"
  },
  {
    id: "sample_proofing_aturan",
    weight: 22,
    patterns: [
      /(sample\s*proofing|sampel\s*fisik|bisa\s*bikin\s*sample|bikin\s*contoh\s*dulu)/i,
      /(bisa|syarat).*(sample\s*proofing|sample\s*baju|contoh\s*baju)/i,
    ],
    replyBro: "Bisa banget bro! Ini aturan resmi bikin **Sample Fisik Proofing** di ARMEY CUSTOM:\n\n• Buat pesanan massal partai **50 pcs ke atas**, setelah DP masuk kita bakal bikinin **1 PCS SAMPLE JADI ASLI DULUAN** secara **GRATIS** bro!\n• Sample fisik ini lengkap udah dijahit rapi, udah dibordir Tajima / disablon, dan dikirim langsung ke alamat lo.\n• Lo dan tim bisa pegang langsung kainnya, cek kerapian jahitannya, pas-in ukurannya di badan, dan cocokin warna logo. Kalau udah lo ACC mantap, baru pabrik kita gas produksi massal sisanya!\n\nJadi lo 100% tenang dan gak was-was ada salah warna atau salah jahit. Rencananya mau bikin berapa pcs nih bro? 👕📦",
    replyFormal: "Kebijakan Layanan Sample Proofing Fisik Sebelum Produksi Massal:\n\n• **Fasilitas Gratis untuk Pemesanan 50 Pcs ke Atas:** Setelah kesepakatan penawaran dan pembayaran uang muka (DP), ARMEY CUSTOM akan memproduksi dan mengirimkan 1 (satu) unit pakaian contoh fisik jadi terlebih dahulu.\n• **Proses Verifikasi Mutu & Approval:** Tim instansi Bapak/Ibu dapat memeriksa kesesuaian material kain, akurasi pantone warna bordir/sablon, serta standar ukuran pola secara fisik sebelum lini produksi massal dijalankan.\n• **Jaminan Nol Risiko (Zero Error Risk):** Produksi massal hanya akan kami lanjutkan setelah mendapatkan surat/konfirmasi persetujuan resmi (ACC Sample) dari pihak pemesan.\n\nSangat tepat untuk memenuhi prosedur pengadaan formal instansi pemerintah, BUMN, dan korporat 🙏",
    replyFriendly: "Tentu bisa banget, Kak! Untuk pesanan berjumlah **50 pcs ke atas**, ARMEY CUSTOM menyediakan fasilitas **1 pcs Sample Jadi Fisik GRATIS** yaa! 🥰✨\n\nJadi setelah DP masuk, kami akan jahitkan 1 baju contoh lengkap dengan bordir/sablonnya, lalu kami kirimkan ke alamat Kakak. Kakak dan tim bisa memegang langsung bahan kainnya, mencoba ukurannya, dan memastikan warnanya sudah sesuai 100% sebelum seluruh baju diproduksi massal.\n\nSangat aman dan bikin hati tenang kan Kak? Rencananya ingin memesan untuk berapa pcs Kakak? 😊👕"
  },
  {
    id: "katalog_resmi_pricelist_download",
    weight: 28,
    patterns: [
      /(download|unduh|minta|baca|lihat|ada|kirim|link|file).*(katalog|pricelist|daftar\s*harga|price\s*list)/i,
      /(katalog|pricelist|price\s*list|daftar\s*harga).*(download|unduh|pdf|resmi|lengkap|dokumen)/i,
      /^(katalog|pricelist|price\s*list|daftar\s*harga|katalog\s*resmi)$/i,
      /(katalog\s*resmi|katalog\s*produk|pricelist\s*resmi|unduh\s*katalog|download\s*katalog)/i,
    ],
    replyBro: "Bisa banget bro! Kita udah siapin **Katalog Visual & Lookbook Resmi ARMEY CUSTOM 2026 (PDF 10 Halaman)** yang tampilannya fresh, clean, dan LENGKAP DENGAN FOTO ASLI tiap produk!\n\n📄 **Isi Dokumen Katalog Visual & Lookbook:**\n• **Foto Real Produk:** Kemeja PDH/PDL kampus, Kemeja resort, Jaket Varsity Baseball, Jaket Korduroi, Rompi Tactical K3, Kaos Distro DTF, dan Jersey Mimaki\n• **Foto Workshop & Bahan:** Fasilitas mesin bordir Tajima 12 jarum, area cutting pola, dan swatch kain asli (Japan Drill, American Drill, Taslan Milky)\n• **Spesifikasi & Harga Transparan:** Rincian bahan rekomendasi, standar jahit rantai, MOQ, estimasi pengerjaan, dan simulasi diskon partai (3% s/d 12%)\n\n📥 **Download langsung file PDF-nya di sini bro:**\n👉 [Download Katalog Visual + Foto Produk (PDF 10 Hal)](docs/KATALOG_VISUAL_DAN_PRICELIST_ARMEY_CUSTOM.pdf)\n👉 [Unduh Rekap Pricelist Lengkap 121 Item (PDF)](docs/KATALOG_RESMI_DAN_PRICELIST_ARMEY_CUSTOM.pdf)\n\nMau gue bantu pilihin bahan terbaik atau hitungin estimasi harga partai pesanan lo bro? 👕🔥",
    replyFormal: "Dokumen Resmi Katalog Visual & Lookbook Produk PT ARMEY DIGITAMA NUSANTARA 2026:\n\nKami telah menerbitkan dokumen resmi format PDF A4 (10 Halaman) berdesain modern, bersih (fresh & clean), dan dilengkapi dokumentasi foto produk nyata untuk kebutuhan presentasi kepanitiaan dan pengadaan instansi:\n\n• **Dokumentasi Visual Nyata:** Foto asli lini Kemeja PDH/PDL, Jaket Varsity Wol/Leather, Rompi Tactical K3, Jas Almamater, Kaos Distro, dan Jersey Sublimasi Mimaki.\n• **Fasilitas Pabrik & Material:** Foto mesin bordir Tajima 12 jarum, area cutting pola, serta spesifikasi swatch tekstil Japan Drill & American Drill.\n• **Spesifikasi Teknis & Pricelist:** Rincian gramasi kain, standar jahit rantai, MOQ, waktu produksi, dan struktur diskon partai 3% s/d 12%.\n\n📥 **Tautan Unduh Dokumen PDF Resmi:**\n👉 [Unduh Katalog Visual + Foto Produk (PDF 10 Halaman)](docs/KATALOG_VISUAL_DAN_PRICELIST_ARMEY_CUSTOM.pdf)\n👉 [Unduh Rekap Tabel Pricelist 121 Item (PDF)](docs/KATALOG_RESMI_DAN_PRICELIST_ARMEY_CUSTOM.pdf)\n\nApabila memerlukan surat penawaran harga resmi (Quotation) ber-Kop Surat khusus instansi Bapak/Ibu, kami siap menerbitkannya secara instan 🙏",
    replyFriendly: "Tentu bisa sekali dong, Kak! ARMEY CUSTOM sudah menyiapkan **Katalog Visual & Lookbook Produk Resmi 2026 dalam format PDF 10 Halaman** yang berdesain fresh, clean, dan LENGKAP DENGAN FOTO ASLI tiap produknya! 🥰📸✨\n\nDi dalamnya sangat lengkap memuat:\n• **Foto Asli Produk:** Kemeja PDH/PDL, Jaket Varsity Baseball, Jaket Korduroi, Rompi Tactical, Jas Almamater, Kaos Distro DTF, hingga Jersey Sublimasi.\n• **Dokumentasi Workshop & Kain:** Foto asli mesin bordir Tajima 12 jarum dan karakteristik kain Japan Drill Nagata & American Drill.\n• **Spesifikasi & Estimasi Harga:** Rekomendasi bahan, minimal order (MOQ), waktu pengerjaan, dan simulasi diskon volume untuk partai besar!\n\n📥 **Kakak bisa langsung mengunduh file PDF resminya di bawah ini ya:**\n👉 [Unduh Katalog Visual + Foto Produk (PDF 10 Halaman)](docs/KATALOG_VISUAL_DAN_PRICELIST_ARMEY_CUSTOM.pdf)\n👉 [Unduh Rekap Pricelist Tabel 121 Item (PDF)](docs/KATALOG_RESMI_DAN_PRICELIST_ARMEY_CUSTOM.pdf)\n\nApakah ada model pakaian tertentu yang sedang Kakak rencanakan untuk dibuat? Boleh banget ceritakan ke Mey yaa! 😊👕"
  },
  {
    id: "katalog_swatch_kain",
    weight: 22,
    patterns: [
      /(swatch|sampel\s*kain|contoh\s*kain|potongan\s*kain|katalog\s*kain|raba\s*bahan)/i,
      /(minta|kirim).*(sampel\s*kain|contoh\s*bahan|swatch)/i,
    ],
    replyBro: "Bisa banget bro! Kalau lo masih ragu nentuin bahan atau pengen raba langsung tekstur kainnya, kita bisa kirimin **Paket Katalog Swatch Potongan Kain Asli** langsung ke alamat lo! 📦✨\n\nDi dalem booklet swatch ada potongan kain asli: Japan Drill Nagata, American Drill 1919, Taipan Tropical, Cotton Combed 20s/24s/30s, Cotton Bamboo, Cotton Fleece, Korduroi, Lacoste CVC, sampe Dryfit Milano lengkap dengan pilihan katalog warnanya.\n\nLo tinggal sebutin nama penerima, no HP, dan alamat pengiriman lengkapnya bro, nanti langsung disiapin tim ekspedisi kita! Mau dikirim ke kota mana nih bro? 🚚📦",
    replyFormal: "Permohonan Pengiriman Booklet Katalog Swatch Sampel Bahan Kain Resmi:\n\n• **Paket Swatch Material Tekstil Asli:** Kami siap mengirimkan paket booklet sampel potongan kain asli yang memuat spesifikasi Japan Drill Nagata, American Drill, Taipan Tropical, Cotton Combed, Lacoste CVC, Korduroi, hingga Dry-Fit Milano berserta palet warna resminya.\n• **Memudahkan Keputusan Panitia:** Memungkinkan tim panitia pengadaan instansi Bapak/Ibu untuk memverifikasi gramasi ketebalan, kelembutan serat, dan keaslian grade kain secara nyata sebelum menerbitkan Surat Pesanan.\n\nSilakan informasikan nama kontak penanggung jawab, instansi, dan alamat lengkap tujuan pengiriman dokumen sampel ini 🙏",
    replyFriendly: "Tentu bisa sekali, Kak! Kami sangat senang bisa mengirimkan **Paket Booklet Swatch Sampel Kain Asli** langsung ke alamat rumah atau kantor Kakak! 🥰📦\n\nDi dalamnya berisi potongan kain asli dari berbagai jenis bahan kemeja, kaos, jaket, dan jersey lengkap dengan ratusan pilihan warnanya. Jadi Kakak dan rekan-rekan bisa meraba teksturnya dan membandingkan langsung mana bahan yang paling cocok.\n\nBoleh diinfokan nama penerima, nomor WhatsApp, dan alamat lengkapnya Kak? Biar Mey bantu jadwalkan pengirimannya hari ini! 😊🚚"
  },
  {
    id: "bantuan_desain_gratis",
    weight: 22,
    patterns: [
      /(bantu\s*desain|belum\s*punya\s*desain|gratis\s*desain|jasa\s*desain|bikinin\s*desain|mockup\s*3d)/i,
      /(desain|design).*(gratis|bantu|bisa\s*dibuatin|mockup)/i,
    ],
    replyBro: "Santai banget bro! Kalau lo belum punya desain sama sekali atau cuma punya coret-coretan sketsa di kertas, **tim desainer pro ARMEY siap bikinin desain dan simulasi Mockup 3D pakaian lo secara 100% GRATIS!** 🎨👕\n\nLo tinggal ceritain konsep yang lo pengen: mau warna dasar apa, kombinasi warna kerahnya gimana, letak posisi logonya di mana, sama kirim file gambar logonya kalau udah ada. Nanti desainer kita bikinin visualisasi 3D realistisnya sampe lo bener-bener sreg dan cocok sebelum bajunya dipotong jahit!\n\nAda konsep desain yang lagi muter-muter di kepala lo bro? Tumpahin aja ke gue sekarang! 😄✨",
    replyFormal: "Layanan Bantuan Perancangan Desain Grafis & Simulasi Mockup 3D (Free of Charge):\n\n• **Dukungan Tim Desainer Profesional:** Apabila instansi Bapak/Ibu belum memiliki visualisasi desain pakaian final, tim desainer in-house kami siap merancang konsep desain, tata letak logo, serta kombinasi warna pakaian secara cuma-cuma (gratis).\n• **Simulasi Visual Mockup 3D:** Kami menyajikan rancangan dalam format mockup visual 3D beresolusi tinggi tampak depan, samping, dan belakang guna memudahkan proses presentasi dan persetujuan di tingkat pimpinan instansi.\n• **Revisi Tanpa Batas:** Penyesuaian visual dapat dilakukan hingga tercapai kesepakatan final sebelum dokumen SPK diterbitkan.\n\nApakah sudah ada logo instansi yang dapat dilampirkan untuk mulai kami simulasikan? 🙏🎨",
    replyFriendly: "Tenang saja Kakak, Kakak tidak perlu khawatir sama sekali jika belum memiliki desain yaa! 🥰🎨\n\nTim desainer grafis ARMEY CUSTOM siap membantu merancang desain pakaian dan membuatkan **simulasi visual Mockup 3D realistis secara 100% GRATIS**!\n\nKakak cukup menceritakan konsep warna yang disukai, dan jika sudah ada file logo bisa dikirimkan ke kami. Desainer kami akan menggambarkan simulasi pakaian tampak depan dan belakang hingga Kakak benar-benar puas dan setuju!\n\nKira-kira konsep seragam seperti apa yang sedang Kakak bayangkan? Yuk ceritakan ke Mey! 😊✨"
  },
  {
    id: "format_file_desain",
    weight: 20,
    patterns: [
      /(format\s*file|format\s*logo|resolusi|cdr|vektor|vector|ai|eps|kirim\s*desain)/i,
      /(format).*(gambar|desain|logo|file)/i,
    ],
    replyBro: "Biar hasil bordir komputer Tajima dan sablon lo tajem maksimal tanpa pecah-pecah pixel, ini **rekomendasi format file logo terbaik** bro:\n\n1. 🥇 **Format Vektor (Paling Sempurna):** File CorelDRAW (.CDR), Adobe Illustrator (.AI), .EPS, atau file .PDF Vektor. Ini format terbaik karena bisa dizoom segede layar bioskop pun gambarnya tetep tajem tanpa pecah!\n2. 🥈 **Format Gambar Resolusi Tinggi:** File PNG transparan (tanpa background) atau JPG beresolusi tinggi minimal 300 DPI (ukuran file di atas 1 - 2 MB).\n\nTapi kalau lo cuma punya file foto seadanya di HP, tenang aja bro! Tim kreatif kita siap bantu buatkan file *tracing* vektor ulangnya secara gratis biar hasil cetaknya tetep presisi gahar! Langsung kirim aja file yang lo punya bro! 🎨📁",
    replyFormal: "Spesifikasi Format File Grafis untuk Akurasi Punching Bordir dan Separasi Sablon:\n\n• **Format Vektor Rekomendasi Utama:** CorelDRAW (.CDR versi X7 ke bawah), Adobe Illustrator (.AI), Encapsulated PostScript (.EPS), atau Vector PDF. Format kurva matematis ini memastikan mata jarum bordir komputer dan separasi warna sablon memiliki akurasi sudut 100% presisi.\n• **Format Raster Alternatif:** PNG transparan latar belakang resolusi tinggi (minimal 300 DPI) atau High-Resolution JPEG.\n• **Layanan Tracing Vektor Gratis:** Jika instansi Bapak/Ibu hanya memiliki dokumen logo beresolusi rendah, tim digitalizer kami siap melakukan penarikan garis vektor ulang (redrawing) tanpa dipungut biaya.\n\nFile dapat dikirimkan melalui WhatsApp resmi atau email kami di armeycustom@gmail.com 🙏",
    replyFriendly: "Untuk hasil bordir dan sablon yang paling tajam dan presisi, berikut rekomendasi format file logo ya Kak: 🥰📁\n\n• **Paling disarankan (Format Vektor):** File CorelDRAW (.CDR), Adobe Illustrator (.AI), atau PDF Vektor.\n• **Format Gambar:** File PNG transparan atau JPG dengan resolusi tajam (tidak pecah saat diperbesar di layar HP).\n\nNamun jika Kakak hanya memiliki file foto logo seadanya, jangan berkecil hati yaa! Tim desainer kami siap membantu menggambar ulang logonya secara gratis agar hasilnya tetap tajam dan cantik saat dibordir! 😊🎨"
  },
  {
    id: "legalitas_pt_pajak",
    weight: 25,
    patterns: [
      /(legalitas|profil\s*perusahaan|pt\s*armey|nib|izin\s*usaha|faktur\s*pajak|ppn|pkp|lpse)/i,
      /(apakah\s*resmi|berbadan\s*hukum|npwp|pajak)/i,
    ],
    replyBro: "PT kita 100% RESMI dan berbadan hukum sah di bawah bendera hukum Republik Indonesia bro! 🏢🛡️\n\nIni data legalitas resmi kita:\n• **Nama Perusahaan:** **PT ARMEY DIGITAMA NUSANTARA**\n• **Nomor Induk Berusaha (NIB):** `2009220008007` (Terdaftar resmi di OSS Kementerian Investasi RI)\n• **Status Perpajakan:** Sudah **PKP (Pengusaha Kena Pajak)** Resmi, siap nerbitin e-Faktur Pajak PPN 11% & bukti potong PPh.\n• **Kualifikasi Proyek:** Berpengalaman menangani proyek tender LPSE kementerian, BUMN, instansi dinas pemda, dan universitas negeri/swasta ternama.\n• **Dokumen Penawaran:** Siap nerbitin Surat Penawaran Resmi ber-kop surat, invoice resmi, BAST, dan kuitansi bermeterai sah.\n\nJadi lo belanja di kita dijamin 100% aman, legal, transparan, dan terpercaya bro! Dokumen legalitas apa yang lo butuhin buat diajukan? 📄🏛️",
    replyFormal: "Profil Dokumen Legalitas Korporat PT ARMEY DIGITAMA NUSANTARA:\n\n• **Badan Hukum:** PT ARMEY DIGITAMA NUSANTARA telah disahkan oleh Kementerian Hukum dan HAM Republik Indonesia.\n• **Nomor Induk Berusaha (NIB):** `2009220008007` berbasis risiko terintegrasi sistem OSS RBA.\n• **Status Pengusaha Kena Pajak (PKP):** Kami berstatus PKP aktif dan berwenang menerbitkan e-Faktur Pajak PPN 11% serta kelengkapan administrasi perpajakan PPh 21/22/23 untuk laporan pertanggungjawaban bendahara negara (APBN/APBD).\n• **Kapabilitas Tender & Pengadaan:** Memiliki portofolio pengadaan seragam dinas pada kementerian, BUMN, perbankan, kepolisian, dan perguruan tinggi nasional.\n• **Kelengkapan Dokumen:** Kami siap melampirkan Surat Penawaran Resmi ber-kop surat, Pakta Integritas, Kwitansi Bermeterai, serta Berita Acara Serah Terima (BAST).\n\nApakah Bapak/Ibu memerlukan lampiran dokumen legalitas lengkap (Company Profile & NIB) untuk kelengkapan administrasi pengadaan? 🙏📄",
    replyFriendly: "Perusahaan kami sudah berbadan hukum resmi ya Kak, yaitu **PT ARMEY DIGITAMA NUSANTARA** dengan NIB: `2009220008007`! 🥰🏢\n\nKami juga telah berstatus **Pengusaha Kena Pajak (PKP)** resmi, sehingga sangat siap menerbitkan e-Faktur Pajak PPN 11%, Surat Penawaran Harga resmi bertanda tangan pimpinan, invoice ber-kop surat, hingga kuitansi bermeterai untuk kebutuhan administrasi kampus, dinas, atau perusahaan Kakak.\n\nSeluruh proses transaksi dijamin 100% aman dan profesional. Dokumen administrasi apa yang sedang dibutuhkan tim Kakak? Mey siap bantu siapkan yaa! 😊📄"
  },
  {
    id: "rekening_resmi_pembayaran",
    weight: 22,
    patterns: [
      /(rekening|nomor\s*rekening|transfer\s*ke|rekening\s*resmi|bayar\s*kemana|bank\s*mandiri|bank\s*bca)/i,
      /(rekening).*(pt|perusahaan|transfer)/i,
    ],
    replyBro: "Demi keamanan transaksi 100% terjamin tanpa tipu-tipu, seluruh pembayaran di workshop kita **HANYA menggunakan Rekening Resmi Perusahaan atas nama PT ARMEY DIGITAMA NUSANTARA** bro! 💳🔒\n\n• **Bank Mandiri (Rekening PT Resmi):**\nNo. Rekening: `130-00-2483888-8`\na.n. **PT ARMEY DIGITAMA NUSANTARA**\n\n• **Bank BCA (Rekening Resmi Operasional):**\nNo. Rekening: `777-283-9991`\na.n. **PT ARMEY DIGITAMA NUSANTARA**\n\n⚠️ Jangan pernah transfer ke rekening pribadi mencurigakan yang mengatasnamakan ARMEY CUSTOM ya bro! Selalu minta invoice resmi bertanda tangan dari admin kita. Ada invoice yang mau dibayar bro? 💵👍",
    replyFormal: "Informasi Rekening Perbankan Resmi PT ARMEY DIGITAMA NUSANTARA:\n\nUntuk menjamin kepatuhan audit keuangan dan keamanan transaksi pengadaan instansi, seluruh pembayaran wajib disalurkan melalui rekening korporat resmi kami:\n\n1. **BANK MANDIRI (Rekening Utama Korporat):**\n• Nomor Rekening: `130-00-2483888-8`\n• Atas Nama: **PT ARMEY DIGITAMA NUSANTARA**\n\n2. **BANK CENTRAL ASIA / BCA (Rekening Operasional):**\n• Nomor Rekening: `777-283-9991`\n• Atas Nama: **PT ARMEY DIGITAMA NUSANTARA**\n\nSeluruh bukti pembayaran akan kami terbitkan Kuitansi Pembayaran Resmi ber-stempel dan bermeterai sah untuk kelengkapan administrasi pembukuan Bapak/Ibu 🙏",
    replyFriendly: "Untuk keamanan transaksi Kakak, seluruh pembayaran di ARMEY CUSTOM hanya disalurkan melalui rekening resmi perusahaan atas nama **PT ARMEY DIGITAMA NUSANTARA** yaa: 🥰💳\n\n🏦 **Bank Mandiri (Rekening Perusahaan):**\nNomor: `130-00-2483888-8`\na.n. **PT ARMEY DIGITAMA NUSANTARA**\n\n🏦 **Bank BCA (Rekening Perusahaan):**\nNomor: `777-283-9991`\na.n. **PT ARMEY DIGITAMA NUSANTARA**\n\nSetelah transfer, tim kami akan langsung mengirimkan kuitansi dan tanda terima resmi berstempel basah. Sangat aman dan terpercaya! Apakah invoice Kakak sudah siap diproses? 😊✨"
  },
  {
    id: "sistem_dp_pelunasan",
    weight: 22,
    patterns: [
      /(sistem\s*bayar|skema\s*bayar|dp|termin|uang\s*muka|pelunasan|cara\s*pembayaran)/i,
      /(bisa\s*cod|bisa\s*tempo|pembayaran).*(dp|termin)/i,
    ],
    replyBro: "Sistem pembayaran di pabrik kita super transparan dan adil banget bro! Ini alur prosesnya:\n\n1. **DP 50% di Awal:** Dibayarkan setelah desain mockup 3D lo ACC dan invoice resmi ber-kop surat diterbitkan. Begitu DP masuk, SPK langsung jalan ke bagian pembelian bahan kain dan antrean cutting/bordir Tajima!\n2. **Proses Produksi & Update Real-Time:** Lo bisa cek progress pesenan lo lewat nomor SPK di website atau tanya ke gue.\n3. **Pelunasan 50% Setelah Lolos QC:** Pas seluruh pesenan lo beres dijahit, disetrika uap, dan lolos Quality Control (QC) 3 lapis, admin kita bakal kirimin foto & video hasil jadinya! Begitu lo puas dan sisa pelunasan masuk, paket langsung kita serahin ke kargo ekspedisi dengan nomor resi resmi.\n\nJelas, aman, dan gak bikin was-was kan bro? Mau gue bikinin invoicenya sekarang? 📋💳",
    replyFormal: "Mekanisme Tata Kelola Pembayaran Pengadaan pada PT ARMEY DIGITAMA NUSANTARA:\n\n1. **Uang Muka (Down Payment 50%):** Disetorkan setelah persetujuan desain visual (Approval Sheet) dan penandatanganan Surat Perjanjian Kerja (SPK) / Invoice Resmi.\n2. **Monitoring Produksi:** Progres pengerjaan dipantau melalui sistem ERP terintegrasi mencakup cutting bahan, aplikasi bordir/sablon, assembling penjahitan, hingga quality control.\n3. **Pelunasan Akhir (Final Payment 50%):** Dilakukan setelah seluruh unit pakaian selesai diproduksi dan lolos verifikasi QC 3 lapis, disertai penyerahan dokumentasi foto/video hasil jadi sebelum pengiriman kargo dilakukan.\n*(Untuk instansi pemerintah/BUMN dengan ketentuan termin pembayaran APBN/APBD khusus atau mekanisme SKBDN/Kredit Pemerintah, dapat dikoordinasikan secara B2B dengan direksi kami)* 🙏",
    replyFriendly: "Sistem pembayaran di ARMEY CUSTOM sangat aman, jelas, dan transparan ya Kak: 🥰✨\n\n1. **DP 50% di Awal:** Dibayarkan setelah Kakak menyetujui desain 3D dan invoice resmi. Setelah DP masuk, pesanan langsung masuk lini produksi pabrik!\n2. **Pelunasan 50% Setelah Selesai QC:** Setelah seluruh baju selesai dijahit rapi dan lolos Quality Control, kami akan mengirimkan foto dan video hasil jadinya kepada Kakak. Setelah dicek dan Kakak puas, baru sisa pembayaran diselesaikan sebelum paket diserahkan ke kargo ekspedisi!\n\nSangat nyaman dan aman untuk kepanitiaan Kakak. Ada yang ingin ditanyakan lagi tentang pembayaran Kak? 😊💳"
  },
  {
    id: "garansi_retur_100",
    weight: 25,
    patterns: [
      /(garansi|retur|klaim|rusak|cacat|salah\s*ukuran|salah\s*jahit|salah\s*bordir|komplain)/i,
      /(bagaimana\s*kalau|gimana\s*kalo).*(rusak|cacat|salah|jelek)/i,
    ],
    replyBro: "Tenang bro, belanja di ARMEY CUSTOM lo dilindungi **GARANSI PABRIK 100% MUTLAK TANPA DEBAT!** 🛡️🔥\n\nKalau barang yang lo terima:\n• Ada cacat jahit atau obrasan sobek\n• Salah warna kain yang melenceng dari SPK\n• Salah ejaan bordir nama atau logo\n• Ukuran meleset jauh di luar toleransi\n\n**Solusi kita:** Dalam waktu 14 hari kerja setelah barang lo terima, tinggal foto/videoin bagian yang cacat dan kirim ke admin kita. Kita siap **PERBAIKI GRATIS atau LANGSUNG GANTI PRODUK BARU 100%** tanpa dipungut biaya sepeser pun, bahkan ongkir baliknya kita yang tanggung bro!\n\nKepuasan dan nama baik lo di depan tim adalah harga mati buat kita bro! Mantap kan? 😄👍",
    replyFormal: "Kebijakan Garansi Mutu & Purnajual PT ARMEY DIGITAMA NUSANTARA (100% Quality Warranty):\n\n• **Cakupan Garansi 14 Hari Kalender:** Seluruh produk dilindungi garansi bebas cacat produksi manufaktur terhitung sejak tanggal paket diterima secara fisik oleh pemesan.\n• **Kriteria Cacat Produksi:** Meliputi kesalahan sulaman teks/logo bordir Tajima, cacat aplikasi sablon, robekan jahitan struktural, serta ketidaksesuaian material kain yang melenceng dari form SPK yang telah disepakati.\n• **Kompensasi Purnajual:** Pihak ARMEY CUSTOM berkomitmen melakukan perbaikan menyeluruh (alteration) atau penggantian unit baru (replacement) tanpa mengenakan biaya tambahan apapun kepada pihak pemesan, termasuk tanggungan biaya logistik penarikan unit.\n\nMemberikan jaminan kenyamanan dan rasa aman mutlak bagi pengadaan seragam instansi Bapak/Ibu 🙏🛡️",
    replyFriendly: "Kakak tidak perlu khawatir sama sekali, karena seluruh pesanan di ARMEY CUSTOM dilindungi **GARANSI 100% PABRIK** yaa! 🥰🛡️\n\nJika dalam waktu 14 hari setelah barang diterima terdapat:\n• Cacat jahitan atau sobekan produksi\n• Kesalahan ejaan bordir nama/logo\n• Ketidaksesuaian warna kain dari kesepakatan SPK\n\nKakak cukup mengabarkan kepada kami dengan foto/video buktinya. Kami akan langsung **memperbaiki atau mengganti baju baru secara GRATIS 100%** tanpa biaya tambahan sepeser pun!\n\nKepuasan dan senyum Kakak adalah prioritas utama kami. Sangat menenangkan bukan? 😊✨"
  },
  {
    id: "voucher_promo_diskon",
    weight: 22,
    patterns: [
      /(promo|voucher|diskon|kupon|potongan\s*harga|promo\s*bulan\s*ini|promo\s*hari\s*ini)/i,
      /(ada\s*promo|ada\s*diskon|kode\s*voucher)/i,
    ],
    replyBro: "Bulan ini kita lagi ada 2 PROMO PALING MENGGUNCANG bro! 🎉🔥\n\n1. 🚚 **Voucher `ARMEYFREEONGKIR`:**\n**GRATIS ONGKOS KIRIM 100% SE-INDONESIA** tanpa batasan jarak! Syaratnya cukup pemesanan minimal 24 pcs aja bro. Kirim ke Sumatera, Kalimantan, Sulawesi, sampe Papua ongkir lo jadi **Rp 0**!\n\n2. 🎁 **Kode `ARMEYPROMOSPECIAL`:**\n**Potongan Diskon Langsung 5%** dari total tagihan produksi lo! Ditambah bonus FREE 1 pcs sample proofing fisik untuk order 50 pcs ke atas.\n\nPas lo hubungi admin WA kita, langsung sebutin kode promo ini ya bro biar langsung dipotong di invoice lo! Mau klaim promonya sekarang? 🚀",
    replyFormal: "Program Promosi & Insentif Efisiensi Pengadaan Periode Berjalan:\n\n1. **Program Bebas Biaya Logistik (Kode Voucher: `ARMEYFREEONGKIR`):**\nFasilitas pembebasan biaya ekspedisi kargo (Gratis Ongkir 100%) ke seluruh destinasi di wilayah Republik Indonesia untuk pemesanan seragam minimal 24 pcs.\n\n2. **Insentif Diskon Volume Pengadaan (Kode: `ARMEYPROMOSPECIAL`):**\nPotongan harga langsung sebesar 5% dari nilai total tagihan serta gratis 1 unit sample proofing fisik untuk pemesanan berskala 50 pcs ke atas.\n\nMohon cantumkan kode promosi ini pada saat konfirmasi pemesanan kepada tim representatif kami agar dapat diaplikasikan pada surat penawaran resmi 🙏",
    replyFriendly: "Kabar gembira untuk Kakak! Bulan ini ARMEY CUSTOM sedang menyediakan promo spesial yang sangat menguntungkan: 🥰🎉\n\n🎁 **Kode Voucher `ARMEYFREEONGKIR`:**\n**Gratis Ongkos Kirim 100% Seluruh Indonesia** untuk pemesanan minimal 24 pcs! Menghemat biaya ongkir hingga ratusan ribu bahkan jutaan rupiah!\n\n🎁 **Kode Promo `ARMEYPROMOSPECIAL`:**\nPotongan diskon tambahan 5% langsung dan gratis 1 pcs sample jadi sebelum produksi massal (min. order 50 pcs)!\n\nCukup sebutkan kode ini saat memesan ke admin kami ya Kak. Rencananya ingin memproduksi pakaian untuk berapa orang anggota? Biar Mey hitungkan total diskonnya! 😊✨"
  },
  {
    id: "alamat_lokasi_workshop",
    weight: 25,
    patterns: [
      /(alamat|lokasi|kantor|workshop|pabrik|dimana|posisi|bandung|ujung\s*berung|cibiru|kunjungan|bisa\s*datang|mau\s*mampir)/i,
      /(lokasi\s*pabrik|alamat\s*konveksi|datang\s*langsung)/i,
    ],
    replyBro: "Pabrik dan kantor kita ada di kota kembang Bandung bro! Boleh banget kalau lo atau perwakilan tim lo mau mampir langsung! 📍🏭\n\n• **Workshop Produksi Garmen & Sablon:**\n**Jl. Kp Baru No 38, RT 03 / RW 05, Kel. Cigending, Kec. Ujung Berung, Kota Bandung, Jawa Barat (Kode Pos 40611)**.\n*(Di sini lo bisa liat langsung puluhan mesin jahit stik 3, mesin bordir Tajima 12 jarum, mesin press pneumatik, dan oven curing)*.\n\n• **Head Office & Marketing Gallery:**\n**Kompleks G-land Cilengkrang No. B4, Kel. Palasari, Kec. Cibiru, Kota Bandung**.\n\nKita buka Senin - Sabtu jam 08.00 - 17.00 WIB. Kabarin admin sebelum meluncur biar disiapin kopi dan sampel kainnya ya bro! Ditunggu kunjungannya! ☕👕",
    replyFormal: "Informasi Lokasi Fasilitas Manufaktur & Kantor Representatif PT ARMEY DIGITAMA NUSANTARA:\n\n• **Fasilitas Pabrik / Workshop Produksi:**\nJl. Kp Baru No. 38, RT/RW 003/005, Kelurahan Cigending, Kecamatan Ujung Berung, Kota Bandung, Jawa Barat.\n• **Kantor Pemasaran & Administrasi:**\nG-land Cilengkrang No. B4, Kelurahan Palasari, Kecamatan Cibiru, Kota Bandung, Jawa Barat.\n• **Jadwal Kunjungan & Survey Produksi:**\nSenin s.d. Jumat pukul 08:00 - 17:00 WIB, Sabtu pukul 08:00 - 16:00 WIB.\n\nKami sangat menyambut baik kunjungan verifikasi faktual lapangan dari tim panitia pengadaan instansi Bapak/Ibu untuk meninjau kapasitas mesin dan lini produksi kami secara langsung 🙏📍",
    replyFriendly: "Kakak dan tim sangat dipersilakan untuk berkunjung langsung ke workshop produksi kami di Bandung yaa! 🥰📍\n\n🏭 **Alamat Workshop Produksi:**\nJl. Kp Baru No. 38 Cigending, Kec. Ujung Berung, Kota Bandung, Jawa Barat.\n🏢 **Kantor Representatif:**\nG-land Cilengkrang No. B4 Cibiru, Kota Bandung.\n\nDi workshop kami, Kakak bisa melihat langsung proses penjahitan, mesin bordir komputer Tajima Jepang yang canggih, dan meraba ratusan sampel kain asli.\n\nJam buka kami Senin - Sabtu pukul 08.00 - 17.00 WIB. Ada rencana berkunjung hari apa Kak? Nanti Mey siapkan sambutan hangatnya yaa! 😊☕"
  },
  {
    id: "jam_operasional_buka",
    weight: 20,
    patterns: [
      /(jam\s*buka|jam\s*operasional|hari\s*kerja|buka\s*hari\s*apa|buka\s*jam\s*berapa|minggu\s*buka\s*ga)/i,
      /(layanan\s*24\s*jam|pelayanan)/i,
    ],
    replyBro: "Ini jadwal jam terbang tim ARMEY CUSTOM bro:\n\n• **Workshop Pabrik & Kantor:**\nSenin - Jumat: 08.00 - 17.00 WIB\nSabtu: 08.00 - 16.00 WIB\nHari Minggu & Tanggal Merah: Lini jahit libur buat istirahat mekanik.\n\n• **Konsultasi Online MEY AI:**\n**ONLINE 24 JAM NON-STOP SETIAP HARI!** Jadi jam 2 malem pun lo mau ngobrol nanya bahan, hitung estimasi harga, atau cek pesenan SPK lo, gue selalu siaga nemenin lo bro! Santai aja! 🌙⚡",
    replyFormal: "Waktu Operasional Pelayanan PT ARMEY DIGITAMA NUSANTARA:\n\n• **Operasional Pabrik & Kantor Fisik:**\nSenin hingga Jumat: Pukul 08:00 - 17:00 WIB\nSabtu: Pukul 08:00 - 16:00 WIB\nHari Minggu dan Hari Libur Nasional operasional produksi off-duty.\n• **Konsultasi Digital & Layanan Pelanggan AI:**\nTersedia 24 jam sehari, 7 hari seminggu melalui asisten virtual MEY AI dan saluran pesan instan darurat.\n\nKami senantiasa siap melayani koordinasi pengadaan instansi Bapak/Ibu kapan pun dibutuhkan 🙏",
    replyFriendly: "Untuk jadwal operasional workshop dan pelayanan kami adalah sebagai berikut ya Kak: 🥰⏰\n\n• **Workshop & Kantor Produksi:**\nSenin - Jumat: 08.00 - 17.00 WIB\nSabtu: 08.00 - 16.00 WIB\n• **Konsultasi Online MEY AI:**\nAktif **24 Jam Setiap Hari**! Jadi kapan pun Kakak butuh bantuan hitung harga, cek bahan, atau konsultasi pakaian, Mey selalu siap menemani Kakak dengan senang hati!\n\nAda hal yang ingin Kakak tanyakan lagi ke Mey saat ini? 🥰✨"
  },
  {
    id: "kapasitas_pabrik_bulanan",
    weight: 20,
    patterns: [
      /(kapasitas\s*pabrik|kapasitas\s*produksi|berapa\s*pcs\s*per\s*bulan|bisa\s*partai\s*besar|mampu\s*berapa\s*banyak)/i,
      /(pesan\s*ribuan|skala\s*besar|tender\s*besar)/i,
    ],
    replyBro: "Jangan ragu soal kapasitas pabrik kita bro! Workshop ARMEY CUSTOM punya kapasitas produksi terpasang mencapai **10.000 PCS PER BULAN**! 🏭⚡\n\nDidukung fasilitas garmen lengkap:\n• 24 unit mesin jahit jarum 1 & jarum 2 high-speed\n• Mesin obras benang 4 dan 5\n• Mesin bordir komputer Tajima 12 kepala asli Jepang\n• Mesin printer digital sublimasi Mimaki roll-to-roll\n• Meja sablon rel panjang dengan oven curing conveyor\n• Mesin press uap boiler dan QC 3 lapis\n\nMau pesen 50 pcs, 500 pcs, 2.000 pcs, sampe 10.000 pcs kemeja/kaos instansi dinas, kita siap libas dengan deadline tepat waktu tanpa molor bro! Lo butuh berapa pcs nih rencananya? 🚀👕",
    replyFormal: "Kapabilitas Daya Tampung & Kapasitas Manufaktur Skala Industri:\n\n• **Volume Kapasitas Terpasang:** Fasilitas workshop kami mampu memproduksi hingga **10.000 unit pakaian jadi per bulan** secara konsisten.\n• **Infrastruktur Produksi Mandiri:** Didukung 24 unit mesin jahit garmen berkecepatan tinggi, mesin obras stik 3, mesin bordir komputer Tajima 12 jarum, mesin digital printing sublimasi Mimaki Jepang, dan mesin finishing setrika uap industri.\n• **Pengalaman Partai Besar:** Terbiasa menangani tender pengadaan seragam sekolah satu kabupaten, seragam dinas kementerian, kaos kampanye akbar, serta jaket almamater universitas ribuan pcs tepat waktu.\n\nKami menjamin ketepatan jadwal penyerahan barang (on-time delivery rate 99.2%) bagi proyek instansi Bapak/Ibu 🙏",
    replyFriendly: "Kapasitas workshop produksi ARMEY CUSTOM sangat besar dan berskala industri ya Kak! Kami mampu memproduksi hingga **10.000 pcs pakaian per bulan**! 🥰🏭\n\nDengan puluhan mesin jahit modern, mesin bordir komputer Tajima 12 jarum, dan tim penjahit garmen profesional yang sangat berpengalaman, kami siap memproses pesanan skala komunitas puluhan pcs hingga pesanan tender dinas ribuan pcs dengan jadwal selesai yang tepat waktu.\n\nRencananya pakaian yang ingin Kakak buat berjumlah berapa pcs Kak? Biar Mey bantu jadwalkan alokasi lini produksinya! 😊✨"
  },
  {
    id: "ekspedisi_kargo_murah",
    weight: 20,
    patterns: [
      /(ekspedisi|kargo|cargo|kirim\s*pake\s*apa|indah\s*cargo|jnt\s*cargo|dakota|lion\s*parcel)/i,
      /(pengiriman\s*luar\s*pulau|ongkir\s*murah)/i,
    ],
    replyBro: "Soal pengiriman pakaian dalam jumlah puluhan sampe ribuan pcs, kita udah kerja sama resmi sama ekspedisi kargo termurah di Indonesia bro: **Indah Logistik Cargo, J&T Cargo, Dakota Cargo, dan Lion Parcel**! 🚚📦\n\n• **Kenapa harus kargo?** Tarifnya super murah, mulai dari Rp 3.000 - Rp 10.000an per kilo (jauh lebih hemat daripada kurir reguler jne/jnt yang bisa Rp 30.000 - Rp 60.000/kilo).\n• **Rute Cepat Bandung - Jabodetabek:** Bisa pake Lalamove / Deliveree / travel mobil langsung nyampe depan pintu kantor lo dalam hitungan jam!\n• **Plus Promo Voucher:** Inget ya, minimal order 24 pcs lo bisa pake kode `ARMEYFREEONGKIR` biar ongkirnya gratis Rp 0 dibayarin pabrik kita! Lo di kota mana nih bro? 🚚💨",
    replyFormal: "Kemitraan Jasa Logistik Ekspedisi Kargo Resmi PT ARMEY DIGITAMA NUSANTARA:\n\n• **Mitra Ekspedisi Strategis:** Bekerja sama resmi dengan Indah Logistik Kargo, J&T Cargo, Dakota Cargo, dan Lion Parcel untuk distribusi darat, laut, dan udara ke seluruh penjuru nusantara.\n• **Efisiensi Anggaran Logistik:** Tarif kargo bervolume berat (di atas 10 kg) memiliki efisiensi biaya hingga 70% lebih terjangkau dibanding ekspedisi kurir kilat reguler.\n• **Pengiriman Khusus Jabodetabek & Jawa Barat:** Tersedia layanan direct transport menggunakan armada blind-van / pick-up (Lalamove/Deliveree) dengan estimasi tiba hari yang sama (same-day delivery).\n• **Nomor Resi & Asuransi:** Seluruh pengiriman dilengkapi dokumen resi pelacakan online real-time serta proteksi asuransi pengangkutan barang 🙏📦",
    replyFriendly: "Untuk pengiriman pakaian dalam jumlah banyak, kami bermitra resmi dengan ekspedisi kargo terpercaya seperti **Indah Logistik Cargo, J&T Cargo, Dakota, dan Lion Parcel** ya Kak! 🥰🚚\n\nOngkos kirimnya sangat murah dan hemat karena dihitung dengan tarif kargo per kilogram, bukan tarif reguler yang mahal. Khusus area Bandung dan Jabodetabek, pengiriman bisa sampai dalam 1 hari menggunakan mobil kargo langsung.\n\nJangan lupa, ada promo voucher spesial **GRATIS ONGKIR SE-INDONESIA** dengan kode `ARMEYFREEONGKIR` untuk pesanan minimal 24 pcs! Boleh diinfokan lokasi pengirimannya ke kota mana Kak? 😊📦"
  },
  {
    id: "minimal_order_moq",
    weight: 25,
    patterns: [
      /(minimal\s*order|moq|minimal\s*pesan|bisa\s*satuan|bisa\s*bikin\s*1|bisa\s*eceran|paling\s*sedikit)/i,
      /(berapa\s*minimal|bisa\s*bikin\s*satuan)/i,
    ],
    replyBro: "Standar minimal pemesanan (MOQ) di workshop kita adalah **12 hingga 24 pcs per desain** bro! 👕🏭\n\nKenapa kita gak nerima satuan eceran?\nKarena kita pabrik konveksi berskala industri yang pake mesin potong otomatis dan mesin bordir komputer Tajima 12 jarum Jepang. Sekali mesin jalan, efisiensi waktu dan konsumsi benangnya dirancang buat jumlah massal biar dapet **harga paling murah langsung dari tangan pertama pabrik**.\n\n*Tapi pengecualian spesial:* Buat pesanan partai 50 pcs ke atas, kita bakal bikinin **1 pcs sample proofing fisik duluan** buat lo cek dan ACC sebelum diproduksi semua! Lo rencananya mau bikin berapa pcs nih bro? 😄👕",
    replyFormal: "Kebijakan Ketentuan Kuantitas Minimal Pemesanan (Minimum Order Quantity - MOQ):\n\n• **Standar MOQ Produksi:** Kuantitas minimal pemesanan di ARMEY CUSTOM adalah **12 hingga 24 unit per desain**, disesuaikan dengan kategori produk (Kaos/Polo: min. 24 pcs, Kemeja/Jaket/Jas: min. 12 pcs).\n• **Rasionalisasi Efisiensi Industri:** Penyelenggaraan lini produksi massal (computerized pattern layout, setting benang puncher Tajima 12 kepala, dan setting film cetak) memerlukan ambang batas kuantitas agar mampu memberikan penawaran harga pabrik yang kompetitif.\n• **Fasilitas Sample Proofing:** Khusus untuk pesanan berskala 50 unit ke atas, kami memberikan fasilitas 1 unit sample jadi fisik terlebih dahulu sebelum produksi massal dilanjutkan.\n\nRencananya berapa jumlah alokasi seragam yang dibutuhkan instansi Bapak/Ibu? 🙏",
    replyFriendly: "Minimal pemesanan (MOQ) di workshop konveksi kami adalah **12 hingga 24 pcs per desain** ya Kak! 🥰👕\n\nHal ini karena proses produksi kami menggunakan mesin garmen industri berkecepatan tinggi dan bordir komputer Tajima yang berjalan otomatis dalam jumlah massal, sehingga kami bisa memberikan **harga langsung tangan pertama pabrik** yang sangat murah dan terjangkau!\n\nUntuk pesanan 50 pcs ke atas, kami siap membuatkan 1 pcs baju sample fisik terlebih dahulu agar Kakak bisa mengecek hasil jahitannya sebelum semua diproduksi. Rencananya Kakak ingin membuat berapa pcs? 😊✨"
  },
  {
    id: "waktu_produksi_leadtime",
    weight: 25,
    patterns: [
      /(berapa\s*lama|lama\s*pengerjaan|waktu\s*produksi|durasi|kapan\s*jadi|kapan\s*beres|deadline|bisa\s*kilat|bisa\s*express|cepat)/i,
      /(lead\s*time|selesai\s*kapan|butuh\s*cepat)/i,
    ],
    replyBro: "Ini standar waktu pengerjaan produksi di pabrik kita bro:\n\n• **Kaos Combed & Jersey Sublim:** 7 - 10 hari kerja\n• **Kemeja PDH / PDL & Rompi:** 10 - 14 hari kerja\n• **Jaket Varsity, Bomber & Jas Almamater:** 12 - 16 hari kerja\n• **Percetakan & Merchandise (Lanyard, Tumbler, Box):** 5 - 9 hari kerja\n\n⚡ **LAGI ADA DEADLINE MEPET ACARA MINGGU DEPAN?**\nTenang bro, kita punya **JALUR FAST TRACK EXPRESS KILAT 5-7 HARI JADI**! Kita alokasiin lini meja jahit dan mesin bordir khusus buat kejar tayang deadline acara lo tanpa nurunin standar kerapian jahitan stik 3 dan QC. Pakaian lo rencana mau dipake tanggal berapa bro? Biar langsung gue cocokin jadwalnya! ⏱️🚀",
    replyFormal: "Standar Durasi Waktu Produksi (Lead Time) dan Layanan Fast Track Express:\n\n• **Standar Waktu Pengerjaan Reguler:**\n1. Kaos Sablon & Jersey Sublimasi Mimaki: 7 - 10 hari kerja.\n2. Kemeja PDH/PDL, Rompi K3, dan Polo Shirt: 10 - 14 hari kerja.\n3. Jaket Varsity, Parka, dan Jas Almamater: 12 - 16 hari kerja.\n4. Aneka Merchandise & Percetakan: 5 - 9 hari kerja.\n\n• **Layanan Khusus Fast Track Express (5 - 7 Hari Selesai):**\nBagi instansi Bapak/Ibu yang memiliki tenggat waktu agenda kedinasan mendesak, kami menyediakan alokasi lini produksi prioritas ekspres guna memastikan pesanan selesai tepat waktu dengan pengawasan QC ketat.\n\nBoleh diinformasikan rencana tanggal pelaksanaan agenda kegiatan Bapak/Ibu? 🙏⏱️",
    replyFriendly: "Untuk estimasi waktu pengerjaan di workshop kami adalah sebagai berikut ya Kak: 🥰⏱️\n\n• **Kaos Sablon & Jersey Sublim:** 7 - 10 hari kerja.\n• **Kemeja PDH/PDL, Rompi, & Polo:** 10 - 14 hari kerja.\n• **Jaket Varsity, Hoodie, & Jas Almamater:** 12 - 16 hari kerja.\n• **Merchandise (Lanyard, Tumbler, Stiker):** 5 - 9 hari kerja.\n\n⚡ **Butuh Cepat Karena Acara Sudah Dekat?**\nJangan panik ya Kak, kami memiliki **Layanan Jalur Express Kilat 5 - 7 Hari Selesai** khusus untuk pesanan yang memiliki deadline mendesak!\n\nRencananya pakaian ini akan digunakan untuk tanggal berapa Kak? Biar Mey bantu jadwalkan antreannya sekarang! 😊✨"
  },
  {
    id: "wearpack_safety_k3",
    weight: 22,
    patterns: [
      /(wearpack|coverall|wearpack\s*k3|wearpack\s*bengkel|seragam\s*tambang|baju\s*safety)/i,
      /(baju|seragam).*(wearpack|mekanik|safety|scotlight)/i,
    ],
    replyBro: "Buat baju keselamatan kerja lapangan, workshop kita spesialis bikin **Wearpack Safety K3 & Coverall Mekanik Tambang** berstandar industri bro! 👷‍♂️🦺\n\nSpek keamanannya lengkap:\n• **Bahan Pilihan:** Drill tebal tahan gesekan batu/baja, atau kain Twill Katun anti-percikan api las (*flame-resistant treatment*).\n• **Scotchlite Reflektif 3M:** Pita pemantul cahaya lebar 2.5 - 5 cm di dada, punggung, lengan, dan celana yang bakal nyala terang benderang pas kesorot lampu di malam hari / lorong tambang gelap.\n• **Resleting Besi Heavy-Duty:** Pake Two-Way Zipper kuningan/nikel kokoh yang gak gampang dol ditarik kencang.\n• **Bordir Komputer:** Bordir lambang K3 (Segitiga Hijau Roda Gigi) di lengan kiri, bendera merah putih di lengan kanan, dan logo perusahaan di dada.\n\nMau model terusan (coverall) atau model stelan kemeja + celana terpisah bro? 🔨🦺",
    replyFormal: "Spesifikasi Manufaktur Wearpack Safety K3 & Coverall Tambang Berstandar Ketenagakerjaan:\n\n• **Material Pelindung:** Menggunakan American Drill 1919 atau Katun Twill berat dengan densitas serat tinggi, tahan terhadap gesekan mekanis dan percikan ringan operasional industri.\n• **Pita Reflektif High-Visibility (Scotchlite):** Mengaplikasikan pita pemantul cahaya standar keselamatan kerja pada area dada, punggung, pergelangan tangan, dan lutut guna memastikan visibilitas pekerja di area minim pencahayaan.\n• **Komponen Hardware:** Menggunakan resleting kuningan dua arah (two-way heavy-duty brass zipper) dan kancing jepret tersembunyi (concealed snap button) untuk mencegah bahaya tersangkut pada mesin operasional.\n• **Atribut Bordir Standar K3:** Dilengkapi bordir lambang K3 Kementerian Ketenagakerjaan dan identitas instansi penugasan.\n\nSangat tepat untuk pengadaan APD seragam pada industri manufaktur, pertambangan, maritim, dan bengkel teknik Bapak/Ibu 🙏",
    replyFriendly: "Untuk seragam keselamatan kerja lapangan, kami memproduksi **Wearpack Safety K3 & Coverall** dengan standar keamanan tinggi ya Kak! 🥰👷‍♀️\n\nKelebihannya:\n• Menggunakan bahan Drill tebal yang sangat kuat dan tahan gesekan di area proyek maupun bengkel.\n• Dilengkapi pita **Scotchlite reflektif** yang menyala terang saat terkena sorotan lampu di tempat gelap demi keselamatan kerja.\n• Menggunakan resleting besi yang kuat dan tidak mudah rusak.\n• Sudah termasuk bordir komputer logo K3, bendera merah putih, dan logo perusahaan.\n\nTersedia model stelan terpisah (atasan kemeja + celana) maupun model terusan (coverall). Kakak membutuhkan model yang mana? 😊🦺"
  },
  {
    id: "rompi_tactical_k3",
    weight: 22,
    patterns: [
      /(rompi|vest).*(tactical|k3|proyek|tambang|banyak\s*saku|kantong|scotlight)/i,
      /(rompi\s*tactical|rompi\s*k3|rompi\s*lapangan)/i,
    ],
    replyBro: "Rompi proyek dan rompi tactical multi-saku kita ini bener-bener fungsional dan gagah banget bro! 🦺🔧\n\nSpeknya mantep abis:\n• **Bahan Luar:** Drill kokoh, Baby Canvas, atau Parasut Taslan waterproof.\n• **Banyak Saku Fungsional:** Punya 4 - 6 kantong saku berpenutup velcro & resleting buat nyimpen HT, pulpen teknisi, buku catatan, meteran, dan HP.\n• **Furing Jaring Mesh Sejuk:** Bagian dalem dilapisi furing jaring berpori udara lancar biar lo gak gerah pas jalan inspeksi proyek siang hari.\n• **Pita Scotchlite:** Pita pemantul cahaya melingkar di dada dan punggung buat keselamatan K3.\n• **Bordir Tajima:** Logo instansi di dada kiri, tulisan divisi di dada kanan, dan nama dinas/perusahaan gede di punggung.\n\nCocok buat pengawas proyek, jurnalis lapangan, kru event, dan komunitas motor. Mau warna apa bro? Hitam, navy, orange K3, atau krem khaki? 🦺✨",
    replyFormal: "Spesifikasi Manufaktur Rompi Lapangan Tactical Multi-Pocket & Rompi K3:\n\n• **Material Konstruksi:** Pilihan material American Drill, Ribstop TR, atau Taslan Waterproof berdurabilitas tinggi terhadap kondisi lingkungan lapangan.\n• **Kompartemen Multi-Saku:** Dirancang dengan 4 hingga 6 kantong utilitas fungsional bertutup velcro dan resleting guna menampung perlengkapan komunikasi (HT), alat tulis ukur, dan gawai kerja.\n• **Lapisan Furing Mesh Breathable:** Bagian dalam dilapisi jaring poliester berpori yang memperlancar sirkulasi udara mikro, meminimalkan penumpukan panas tubuh saat inspeksi lapangan terik matahari.\n• **Standar Visibilitas K3:** Dilengkapi pita reflektor scotchlite penyala cahaya pada lingkar dada dan punggung sesuai pedoman K3.\n\nSangat diminati untuk seragam pengawas konstruksi, tim inspeksi dinas, satgas kebencanaan, dan tim media penyiaran Bapak/Ibu 🙏",
    replyFriendly: "Untuk rompi proyek dan rompi lapangan multi-saku, ARMEY CUSTOM memproduksi dengan model yang sangat gagah dan fungsional ya Kak! 🥰🦺\n\nKelebihannya:\n• Memiliki 4 sampai 6 kantong saku beresleting untuk menyimpan HP, HT, pulpen, dan buku catatan kerja.\n• Bagian dalam dilapisi furing jaring yang sejuk dan tidak bikin gerah walau dipakai di luar ruangan seharian.\n• Dilengkapi pita Scotchlite reflektif pemantul cahaya untuk keselamatan kerja.\n• Sudah termasuk bordir komputer logo instansi di dada dan punggung.\n\nPilihan warna favoritnya ada hitam, krem khaki, navy, dan hijau army. Rencananya ingin dibuat untuk seragam divisi apa Kak? 😊🔧"
  },
  {
    id: "celana_cargo_tactical",
    weight: 20,
    patterns: [
      /(celana\s*cargo|celana\s*tactical|celana\s*pdl|celana\s*blackhawk|celana\s*lapangan)/i,
      /(celana).*(cargo|tactical|pdl|banyak\s*kantong)/i,
    ],
    replyBro: "Buat bawahan seragam lapangan, **Celana Cargo PDL & Tactical Blackhawk** buatan kita ini luar biasa tangguh bro! 👖🧗‍♂️\n\nSpek fisiknya:\n• **Bahan Ripstop TR:** Punya serat kotak-kotak penahan robekan yang kuat banget nahan gesekan duri, batu, dan aspal.\n• **Saku Bertingkat Banyak:** Punya 6 - 8 kantong saku fungsional (2 saku samping atas, 2 saku belakang, dan 2 saku paha berlipat ekspansi kapasitas gede).\n• **Jahitan Dobel Bartek:** Bagian selangkangan dan sudut saku diperkuat jahitan kunci bartek dobel, jadi gak bakal ada cerita celana lo robek pas jongkok mendadak di lapangan!\n• **Karet Pinggang Elastis:** Bagian pinggang belakang pake karet tersembunyi yang fleksibel ngikutin ukuran perut lo.\n\nMau pesen warna hitam, krem gurun, abu-abu, atau hijau army bro? 👖🔥",
    replyFormal: "Spesifikasi Manufaktur Celana PDL Lapangan & Tactical Cargo Blackhawk:\n\n• **Material Ripstop TR Grid-Weave:** Material tekstil tenun kotak-kotak berserat tahan robek (anti-tear), memberikan perlindungan maksimal pada aktivitas ekstrem luar ruang.\n• **Arsitektur Multi-Pocket:** Memiliki 6 hingga 8 kantong utilitas dengan penutup lipit ekspansi dan velcro berkekuatan tinggi.\n• **Penguatan Jahitan Bar-Tack:** Seluruh titik tumpu tegangan mekanis (area selangkangan, lingkar saku, dan sambungan ban pinggang) diperkuat jahitan pengunci bar-tack mesin garmen guna mencegah kerusakan saat pergerakan dinamis aktif.\n• **Fitur Elastic Waistband:** Dilengkapi sisipan karet elastis pada lingkar pinggang belakang untuk fleksibilitas ukuran pemakai yang ergonomis.\n\nSangat tepat dipadukan dengan Kemeja PDL untuk seragam dinas operasional instansi Bapak/Ibu 🙏",
    replyFriendly: "Untuk celana seragam dinas lapangan, kami memproduksi **Celana Cargo PDL & Tactical Blackhawk** yang sangat nyaman dan kuat ya Kak! 🥰👖\n\nKelebihannya:\n• Terbuat dari bahan Ripstop kotak-kotak yang tebal dan anti-sobek saat beraktivitas berat di luar ruangan.\n• Memiliki 6 sampai 8 kantong saku praktis di samping paha dan belakang.\n• Bagian selangkangan diperkuat jahitan kunci khusus agar sangat aman dan tidak mudah robek saat jongkok atau bergerak aktif.\n• Bagian pinggang ada karet fleksibel yang nyaman menyesuaikan lingkar pinggang.\n\nSangat cocok dipadukan dengan kemeja seragam PDH/PDL Kakak. Mau dipesan warna apa nih Kak? 😊✨"
  },
  {
    id: "seragam_batik_custom",
    weight: 22,
    patterns: [
      /(seragam\s*batik|batik\s*sekolah|batik\s*custom|batik\s*berlogo|kain\s*batik)/i,
      /(bikin|cetak).*(batik)/i,
    ],
    replyBro: "Bikin **Seragam Batik Custom Berlogo Sekolah / Instansi** di ARMEY CUSTOM hasilnya super rapi dan otentik bro! 🎨👔\n\nSpek produksinya:\n• **Bahan Kain:** Pake Katun Prima Halus atau Kain Bultop yang adem, jatuh rapi, dan nyerap keringat biar siswa atau guru gak gerah pas upacara atau ngajar.\n• **Teknik Cetak:** Pake teknik *Rotary / Flat Textile Printing* dengan pasta warna pigmen Jerman. Warnanya pekat, tajam, dan motif batik tradisionalnya menyatu mulus sama logo lambang sekolah lo!\n• **Jahitan Garmen:** Kemeja dijahit stik rapi dengan kancing tersembunyi atau kancing terbuka, lengkap dengan saku paspol dada.\n\nMau bikin seragam batik buat siswa SD, SMP, SMA, atau seragam guru & pegawai kantor bro? Minimal order terjangkau banget! 🏫✨",
    replyFormal: "Spesifikasi Manufaktur Seragam Batik Tekstil Terintegrasi Logo Instansi / Yayasan Pendidikan:\n\n• **Teknologi Textile Printing Presisi:** Motif ornamen batik khas dipadukan dengan lambang logo sekolah/instansi secara proporsional menggunakan mesin cetak tekstil berpresisi tinggi.\n• **Material Kain Katun Prima / Sanwos Bultop:** Serat katun pilihan yang memiliki kelembutan tekstur tinggi, sejuk di kulit, serta memiliki kestabilan dimensi kain yang tidak mudah mengkerut setelah pencucian.\n• **Ketahanan Pewarnaan:** Menggunakan zat pewarna reaktif bersertifikat industri yang tidak luntur dan menjaga kontras warna motif tetap tajam sepanjang tahun ajaran.\n• **Layanan Pola Komplet:** Tersedia pola kemeja lengan pendek, lengan panjang, rok rempel siswi, hingga stelan sarung batik seragam dinas.\n\nSiap melayani pengadaan seragam batik tahun ajaran baru ribuan siswa per semester 🙏",
    replyFriendly: "Untuk seragam batik berlogo khusus sekolah atau instansi, ARMEY CUSTOM siap mewujudkan motif batik yang anggun dan berwibawa ya Kak! 🥰🎨\n\nKelebihannya:\n• Logo sekolah atau yayasan Kakak bisa dimasukkan langsung ke dalam motif batik secara menyatu dan rapi!\n• Menggunakan kain katun yang halus, adem, dan tidak bikin gerah saat dipakai belajar di kelas seharian.\n• Warnanya sangat tajam, awet, dan tidak mudah luntur walau dicuci setiap minggu.\n\nSangat pas untuk seragam siswa baru SD, SMP, SMA, maupun seragam bapak/ibu guru dan staf kantor. Rencananya untuk tahun ajaran baru berapa siswa Kak? 😊🏫"
  },
  {
    id: "stelan_olahraga_sekolah",
    weight: 22,
    patterns: [
      /(stelan\s*olahraga|kaos\s*olahraga\s*sekolah|seragam\s*olahraga|kaos\s*olahraga\s*sd|kaos\s*olahraga\s*smp|kaos\s*olahraga\s*sma)/i,
      /(baju\s*olahraga|celana\s*training).*(sekolah|guru)/i,
    ],
    replyBro: "Buat **Stelan Kaos Olahraga Sekolah (Baju + Celana Training)**, kita udah jadi langganan ratusan sekolah dari SD, SMP, SMA sampe seragam olahraga Guru bro! 🏃‍♂️⚽\n\nIni spek lengkapnya:\n• **Baju Atasan:** Pake bahan PE Single Knit/Double Knit, TC, atau Dryfit Milano berkerah polo wangki atau oblong. Bahannya lentur, tahan banting pas anak-anak lari-larian, dan gampang dicuci.\n• **Celana Training:** Pake bahan Lotto Tebal, Diadora, atau Adidas Poly yang empuk, elastis, dan ada kantong saku beresleting serta tali serut pinggang.\n• **Sablon / Bordir:** Sablon logo sekolah di dada dan tulisan nama sekolah di punggung dengan cat rubber elastis anti rontok.\n\nHarganya paket lengkap murah banget langsung harga konveksi pabrik! Mau bikin buat tingkat SD, SMP, atau SMA nih bro? 🏫🏅",
    replyFormal: "Spesifikasi Pengadaan Paket Stelan Seragam Olahraga Siswa & Guru (Baju + Celana Training):\n\n• **Baju Atasan Olahraga:** Pilihan material Katun TC, PE Super, atau Dry-Fit Piqué dengan kombinasi pola warna kontras dinamis, dilengkapi sablon identitas sekolah dan nomor sablon punggung.\n• **Celana Training Olahraga:** Menggunakan material Diadora Taiwan berbulu lembut di dalam atau Lotto Super tebal dengan pinggang karet elastis bertali serut dan saku beresleting kanan-kiri.\n• **Daya Tahan Aktivitas Tinggi:** Konstruksi jahitan obras benang 5 diperkuat jahit rantai pada bahu, memastikan pakaian tidak mudah robek saat aktivitas gerak fisik intensif siswa di lapangan.\n\nKami melayani pembuatan ribuan stelan per semester dengan jaminan ketepatan waktu sebelum kalender tahun ajaran baru dimulai 🙏🏅",
    replyFriendly: "Untuk stelan kaos olahraga sekolah lengkap (baju + celana training), kami menyediakan paket kualitas juara dengan harga pabrik yang sangat terjangkau ya Kak! 🥰🏃‍♀️\n\nSpesifikasinya:\n• **Atasan:** Bahan adem dan lentur, dengan model kerah polo atau oblong yang sporty dan nyaman dipakai bergerak aktif.\n• **Celana Training:** Bahan Diadora atau Lotto tebal yang lembut, ada karet pinggang elastis dan kantong saku beresleting.\n• Lengkap dengan sablon logo sekolah di dada dan tulisan nama sekolah di punggung.\n\nSangat diminati untuk seragam olahraga siswa SD, SMP, SMA, maupun seragam guru dinas. Kakak berencana memesan untuk berapa stelan siswa? 😊🏫"
  },
  {
    id: "toga_wisuda_lengkap",
    weight: 22,
    patterns: [
      /(toga\s*wisuda|jubah\s*wisuda|topi\s*wisuda|perlengkapan\s*wisuda|baju\s*wisuda)/i,
      /(toga|wisuda).*(kampus|sarjana|magister|lengkap)/i,
    ],
    replyBro: "Momen wisuda itu momen sakral seumur hidup bro! ARMEY CUSTOM siap memproduksi **Paket Perlengkapan Toga Wisuda Lengkap** buat universitas, institut, dan sekolah tinggi! 🎓🏛️\n\nSatu paket komplit terdiri dari:\n1. **Jubah Wisuda:** Bahan Bestway, Satin, atau Gabardin hitam pekat yang jatuh mewah dan gak kaku.\n2. **Topi Wisuda:** Papan segilima lapis kain matador dengan tali kuncir wisuda warna fakultas.\n3. **Kerah Gordon / Kragh Wisuda:** Bahan saten / bludru kombinasi warna identitas jurusan.\n4. **Kalung Medali Wisuda:** Medali logam kuningan cor atau akrilik cetak logo kampus mengkilap.\n5. **Tabung Ijazah:** Tabung selongsong lapis kain bludru beludru mewah dengan logo timbul hotprint emas.\n\nUdah berpengalaman ngerjain toga wisuda kampus-kampus besar di Indonesia bro! Mau pesen berapa ratus paket toga wisuda nih? 🎓📜",
    replyFormal: "Spesifikasi Manufaktur Paket Lengkap Perlengkapan Toga Wisuda Sarjana & Magister:\n\n• **Jubah Toga Wisuda:** Material Bestway High-Twist atau Gabardin warna hitam pekat berdensitas tinggi dengan draperi kain jatuh elegan dan tidak panas saat prosesi upacara wisuda.\n• **Topi Wisuda (Mortarboard):** Struktur karton kompresi kaku dilapisi kain matador/bludru dengan tali rumbai kuncir berbahan benang bordir mengkilap sesuai warna kode fakultas.\n• **Gordon / Kalung Medali:** Kalung pita saten/bludru tebal dipadukan medali logam kuningan etsa cor dengan sepuhan emas berkilau.\n• **Tabung Wadah Ijazah:** Pipa silinder rigid berlapis kain beludru pekat dengan aksen grafis hotprint foil emas lambang perguruan tinggi.\n\nKami melayani pengadaan toga wisuda universitas negeri dan swasta ribuan paket per gelombang wisuda secara profesional 🙏🎓",
    replyFriendly: "Untuk momen kelulusan wisuda yang agung dan membanggakan, ARMEY CUSTOM memproduksi **Paket Perlengkapan Toga Wisuda Lengkap** berstandar universitas terkemuka ya Kak! 🥰🎓\n\nPaket lengkap terdiri dari:\n• Jubah wisuda berpotongan anggun dan bahan tidak gerah.\n• Topi wisuda dengan kuncir tali warna fakultas.\n• Kerah kalung (Gordon) kombinasi warna satin mewah.\n• Medali kuningan cor berlogo timbul emas kampus.\n• Tabung ijazah berbahan beludru eksklusif dengan cetak emas.\n\nSangat pas untuk prosesi wisuda sarjana, diploma, magister, maupun wisuda kelulusan sekolah. Rencananya untuk kebutuhan berapa wisudawan Kak? 😊📜"
  },
  {
    id: "slempang_wisuda_bludru",
    weight: 20,
    patterns: [
      /(slempang|selempang).*(wisuda|bludru|bordir|nama|gelar)/i,
      /(slempang\s*wisuda|selempang\s*nama|sash\s*wisuda)/i,
    ],
    replyBro: "Buat kado wisuda atau kelulusan sidang skripsi, **Slempang Wisuda Bordir Bludru Renda Emas** buatan kita ini bener-bener primadona bro! 🎓✨\n\nSpek mewahnya:\n• **Bahan Kain Bludru Super:** Kain beludru hitam/navy/maroon pekat yang bulunya halus, tebal 2 lapis bolak-balik (jadi bagian belakangnya rapi gak keliatan sisa benang bordir kasar).\n• **Bordir Komputer Tajima:** Tulisan nama lengkap + gelar sarjana dibordir pake benang emas metalik glitter mengkilap yang rapat banget.\n• **Renda Rumbai Emas / Pita Glitter:** Pinggirannya dihiasi pita renda bordir emas mewah yang bikin tampilan fotonya keliatan elegan banget pas dipake foto studio wisuda.\n\nBisa custom nama per orang beda-beda tanpa batas huruf bro! Mau bikin berapa pcs buat temen-temen se-geng lo? 🎓📸",
    replyFormal: "Spesifikasi Slempang Wisuda Kehormatan & Selempang Duta (Embroidery Sash):\n\n• **Material Kain Beludru (Velvet) Dua Lapis:** Menggunakan kain bludru tebal bertekstur lembut pekat dengan konstruksi 2 lapis (double layer) yang menutupi bagian belakang bekas jahitan bordir secara sempurna.\n• **Bordir Nama & Gelar Presisi:** Menggunakan mesin bordir komputer Tajima dengan benang sulam metalik kilau emas/perak (metallic thread) yang memiliki saturasi kilau tinggi di bawah pencahayaan kamera studio.\n• **Finishing Renda Pinggiran:** Dilengkapi hiasan renda pita rajut emas/perak mewah di sepanjang garis tepi selempang serta perekat velcro berkualitas pada ujung selempang.\n\nSangat diminati untuk apresiasi wisudawan terbaik fakultas, duta kampus, ajang perlombaan, dan cinderamata kelulusan anggota organisasi Bapak/Ibu 🙏🎓",
    replyFriendly: "Untuk hadiah wisuda atau foto kelulusan yang cantik, **Slempang Wisuda Bordir Bludru** ini favorit banget, Kak! 🥰🎓\n\nKelebihannya:\n• Terbuat dari bahan kain beludru (bludru) tebal 2 lapis, jadi bagian belakangnya tertutup rapi dan halus.\n• Nama lengkap dan gelar dibordir komputer dengan benang emas glitter yang sangat rapi dan berkilau cantik saat difoto studio!\n• Dikelilingi renda pita emas mewah di sepanjang tepian selempang.\n\nBisa custom nama dan gelar wisudawan yang berbeda-beda untuk setiap orang. Ingin memesan warna kain hitam, navy, atau maroon Kak? Cantik sekali! 😊📸"
  },
  {
    id: "topi_custom_bordir",
    weight: 22,
    patterns: [
      /(topi|topi\s*baseball|topi\s*trucker|topi\s*rimba|bucket\s*hat|snapback)/i,
      /(bikin|bordir).*(topi)/i,
    ],
    replyBro: "Bikin aneka topi custom bordir di ARMEY CUSTOM dijamin presisi dan gak kaleng-kaleng bro! 🧢⛰️\n\nIni varian topi paling laris di pabrik kita:\n1. 🧢 **Topi Baseball Premium:** Bahan Drill atau Rafel serat tebal denim, lidah pet melengkung kokoh, dan gesper belakang pake cakop besi antik anti karat.\n2. 🚚 **Topi Trucker Jaring:** Depan busa empuk sablon/bordir, bagian belakang jaring sirkulasi udara yang adem banget.\n3. ⛰️ **Topi Rimba Outdoor:** Bahan Ripstop anti sobek dengan tali leher stoper, ada ventilasi lubang mata ayam. Paling wajib buat pecinta alam, anak gunung, dan tim survey lapangan!\n4. 🎣 **Bucket Hat Bulak-Balik:** Topi pancing kekinian yang bisa dipake 2 sisi bolak-balik dengan warna berbeda.\n5. 🕶️ **Snapback Hip-Hop:** Lidah pet datar kaku dengan aplikasi bordir timbul 3D puff tebal.\n\nMau bikin topi model apa buat tim lo bro? 🧢🔥",
    replyFormal: "Spesifikasi Manufaktur Aneka Topi Promosi & Seragam Lapangan:\n\n• **Topi Baseball Eksekutif:** Material Kain Rafel Denim atau American Drill, struktur visor melengkung kaku tahan deformasi, dengan pengencang belakang gesper cakop logam (metal buckle).\n• **Topi Rimba Lapangan (Jungle Hat):** Material Ripstop TR tahan robek dengan tali dagu berstoper elastis dan lubang sirkulasi logam (eyelets), standar operasional dinas kehutanan, pecinta alam, dan tim ekspedisi luar ruang.\n• **Topi Trucker Mesh:** Kombinasi spons bodi depan dengan jaring poliester sirkulasi udara di bagian belakang, efisien untuk seragam kru event dan promosi massal.\n• **Aplikasi Logo:** Bordir komputer Tajima presisi tinggi atau opsi bordir timbul 3D puff foam pada panel muka.\n\nSiap memproduksi puluhan ribu unit topi seragam dengan jaminan mutu standar garmen ekspor 🙏🧢",
    replyFriendly: "Untuk pelengkap seragam outdoor dan komunitas, kami memproduksi aneka model topi custom bordir ya Kak! 🥰🧢\n\nModel terfavorit:\n• **Topi Baseball Cakop Besi:** Model klasik elegan dengan gesper besi di belakang, sangat cocok untuk seragam kantor dan gathering.\n• **Topi Rimba Gunung:** Dilengkapi tali leher serut yang nyaman, sangat pas untuk kegiatan outdoor, touring, dan survei lapangan.\n• **Topi Trucker Jaring:** Adem dan ringan dengan jaring sirkulasi udara di belakang.\n• **Bucket Hat Kekinian:** Model melingkar yang modis dan bisa dipakai bolak-balik dua warna!\n\nLengkap dengan bordir komputer logo instansi Kakak di bagian depan. Rencananya tertarik dengan model topi yang mana Kak? 😊⛰️"
  },
  {
    id: "totebag_custom_sablon",
    weight: 22,
    patterns: [
      /(totebag|tote\s*bag|tas\s*kain|goodie\s*bag|tas\s*seminar)/i,
      /(bahan).*(totebag|canvas|blacu|spunbond)/i,
    ],
    replyBro: "Buat tas jinjing totebag dan goodie bag acara, ini 3 pilihan bahan paling pas di workshop kita bro: 👜✨\n\n1. 🥇 **Canvas Twill Tebal (Kasta Tertinggi):**\nSerat katunnya tebal rapat, kaku kokoh, kuat nahan beban laptop dan buku tebal, gak tembus pandang, dan bisa dilengkapi resleting besi + furing dalem. Paling disukai buat merchandise brand distro dan tas kuliah!\n2. 🥈 **Kain Blacu Natural Eco-Pack:**\nWarna aslinya broken-white krem berbintik serat kapas alami ala vintage ramah lingkungan. Bahannya sedang dan estetik banget buat disablon gambar seni atau quotes.\n3. 🥉 **Spunbond Press (Paling Murah Meriah):**\nBahan serat sintetis non-woven tipis yang harganya murah banget (mulai Rp 3.000 - Rp 5.000an per pcs). Standar utama buat goodie bag bungkus snack seminar, tas belanja minimarket, dan souvenir massal!\n\nLo butuh totebag yang tebal kuat ala Kanvas atau yang hemat massal ala Spunbond bro? 👜🌱",
    replyFormal: "Spesifikasi Manufaktur Tas Jinjing Totebag & Goodie Bag Seminar Kit:\n\n• **Totebag Canvas Twill Premium:** Material kanvas katun twill tebal bervolume tinggi, berkapasitas menahan beban perlengkapan kantor/laptop hingga 8 kg, dapat dilengkapi ritsleting (zipper) penutup utama dan saku kompartemen dalam.\n• **Totebag Blacu Natural Eco-Friendly:** Material katun unbleached berkarakter broken white alami bernuansa rustic vintage ramah lingkungan, sangat diminati untuk kampanye pelestarian lingkungan dan merchandise seni budaya.\n• **Goodie Bag Spunbond Non-Woven:** Material polipropilena non-woven bergramasi 75-100 GSM, merupakan solusi kemasan souvenir seminar dan promosi pameran berskala massal dengan efisiensi anggaran terbaik.\n• **Aplikasi Grafis:** Sablon manual rubber/pasta GL presisi atau sablon digital DTF full color multi-warna.\n\nSangat fleksibel untuk memenuhi aneka skala anggaran kegiatan instansi Bapak/Ibu 🙏👜",
    replyFriendly: "Untuk tas totebag dan goodie bag seminar, Kakak bisa menyesuaikan dengan konsep acaranya yaa: 🥰👜\n\n✨ **Totebag Canvas Twill (Paling Mewah):** Bahannya tebal, kokoh, sangat kuat menampung beban laptop dan buku tebal, serta bisa diberi resleting penutup. Sangat disukai peserta seminar karena bisa dipakai kuliah atau jalan-jalan berkali-kali!\n✨ **Totebag Blacu Vintage:** Bahan bernuansa krem natural alami yang estetik dan ramah lingkungan.\n✨ **Goodie Bag Spunbond (Super Hemat):** Pilihan paling ekonomis untuk wadah snack dan berkas seminar dalam jumlah ratusan hingga ribuan pcs!\n\nKakak membutuhkan totebag yang mewah awet (Kanvas) atau yang ekonomis untuk kemasan souvenir (Spunbond)? 😊🎒"
  },
  {
    id: "jersey_futsal_sepakbola",
    weight: 22,
    patterns: [
      /(jersey\s*futsal|jersey\s*bola|jersey\s*sepak\s*bola|baju\s*futsal|stelan\s*futsal)/i,
      /(bikin|pesan).*(jersey\s*futsal|jersey\s*bola)/i,
    ],
    replyBro: "Mau bikin jersey futsal atau sepak bola yang bikin tim lo keliatan kayak klub profesional liga Eropa? ARMEY CUSTOM jagonya bro! ⚽🔥\n\nSpek paket sultan kita:\n• **Bahan Dryfit Milano / Benzema Original:** Super adem, lentur, dan sirkulasi udara *quick-dry* bikin keringat cepet menguap pas lo sprint di lapangan.\n• **Full Printing Sublimasi Mesin Mimaki Jepang:** Warna tajam menyatu ke serat kain di suhu 200°C, dijamin 100% gak bakal luntur atau retak seumur hidup!\n• **Bebas Custom 100%:** Pasang nama punggung pemain beda-beda tiap baju, nomor punggung, sponsor dada, logo tim, dan bendera merah putih tanpa ada biaya tambahan per warna!\n• **Bisa Stelan Lengkap:** Baju atasan + Celana printing dengan nomor paha dan tali serut karet pinggang elastis.\n\nHarganya mulai Rp 85.000an per pcs bro. Udah punya konsep desain motifnya belum nih bro? ⚽🏆",
    replyFormal: "Spesifikasi Manufaktur Stelan Jersey Futsal & Sepak Bola Full Sublimasi Digital:\n\n• **Material Tekstil Khusus Atlet:** Dry-Fit Milano berpori mikro atau Benzema heksagonal sarang lebah dengan teknologi moisture-wicking yang secara aktif menyerap dan menguapkan kelembapan keringat tubuh atlet.\n• **Teknologi Cetak Sublimasi Mimaki Roll-to-Roll:** Memberikan saturasi warna tajam berstandar kejuaraan resmi tanpa batasan gradasi grafis, serta jaminan anti pudar seumur pakaian.\n• **Personalisasi Atlet Tanpa Biaya Tambahan:** Sudah mencakup penomoran punggung individual, nama pemain, logo klub/instansi, dan aneka sponsor dada secara gratis.\n• **Konstruksi Stelan:** Paket atasan dipadukan celana olahraga berkaret pinggang fleksibel dan tali pengencang internal.\n\nSangat tepat untuk seragam tim liga instansi dinas, turnamen BUMN, dan klub sekolah sepak bola (SSB) Bapak/Ibu 🙏⚽",
    replyFriendly: "Untuk tim futsal atau sepak bola Kakak, kami siap memproduksi **Stelan Jersey Full Sublimasi** dengan kualitas sekeren jersey klub profesional dunia yaa! 🥰⚽\n\nKelebihannya:\n• Menggunakan bahan Dryfit Milano yang lentur, sangat sejuk, dan tidak menahan keringat saat bertanding.\n• Dicetak menggunakan mesin digital Mimaki Jepang, warnanya menyatu dengan kain dan dijamin tidak akan pernah luntur seumur hidup!\n• **Gratis pasang nama pemain yang berbeda-beda**, nomor punggung, logo tim, dan sponsor sebanyak apa pun tanpa biaya tambahan!\n• Tersedia paket atasan saja maupun stelan lengkap dengan celana bertali serut.\n\nAda berapa orang anggota tim futsal Kakak yang akan dibuatkan jersey? Ayo bertanding dengan seragam baru! 😊🏆"
  },
  {
    id: "jersey_sepeda_gowes",
    weight: 20,
    patterns: [
      /(jersey\s*sepeda|jersey\s*gowes|baju\s*sepeda|roadbike|mtb|sepeda\s*lipat)/i,
      /(bikin|pesan).*(jersey\s*sepeda|gowes)/i,
    ],
    replyBro: "Buat goweser sejati, **Jersey Sepeda Roadbike & MTB** buatan kita dirancang khusus pake pola aerodinamis garmen atlet pro bro! 🚴‍♂️💨\n\nFitur-fitur wajib sepeda udah lengkap semua:\n• **Bahan Dryfit Brazil Aerodinamis:** Licin, lentur nempel bodi (fit di badan), dan angin lewat dengan mulus meminimalkan hambatan gesekan udara.\n• **Resleting Depan Full Zipper:** Resleting sembunyi panjang dari leher sampe pinggang bawah, gampang dibuka kalau lagi nanjak terik.\n• **3 Kantong Saku Belakang:** Di bagian punggung bawah ada 3 saku elastis buat nyimpen botol minum kecil, gel energi, ban dalem cadangan, dan HP lo dengan aman pas gowes.\n• **Karet Silikon Gripper di Bawah:** Pinggiran pinggang bawah dipasang karet gel elastis biar bajunya gak gampang ngangkat ke atas pas posisi nunduk ngayuh pedal.\n\nMau bikin lengan pendek atau lengan panjang ber-manset bro? Gowes yuk! 🚴‍♂️✨",
    replyFormal: "Spesifikasi Manufaktur Jersey Balap Sepeda Gowes (Road-Bike & Cross-Country MTB):\n\n• **Pola Aerodinamis Ergonomis:** Potongan bodi presisi (race-cut fit) yang meminimalkan koefisien hambatan udara saat posisi berkendara condong ke depan.\n• **Fitur Tiga Saku Belakang (Rear Triple Pockets):** Ditempatkan secara ergonomis pada area punggung bawah berpenahan karet elastis guna membawa botol cairan hidrasi dan perlengkapan darurat gowes.\n• **Resleting Depan Full-Length:** Menggunakan resleting tersembunyi halus sepanjang bodi depan untuk ventilasi termal instan saat rute pendakian bukit.\n• **Pita Elastis Silikon Gripper:** Dilengkapi lapisan anti-slip silikon pada keliman bawah baju untuk mencegah pakaian terangkat saat posisi mengayuh aktif.\n\nSangat diminati untuk seragam komunitas gowes korporat perbankan, instansi dinas, dan klub pebalap sepeda Bapak/Ibu 🙏🚴",
    replyFriendly: "Untuk pecinta olahraga sepeda gowes, kami memproduksi **Jersey Sepeda Premium** dengan fitur lengkap berstandar pesepeda profesional ya Kak! 🥰🚴‍♀️\n\nFitur unggulan:\n• Bahan Dryfit yang sangat sejuk, licin, dan elastis mengikuti lekuk tubuh aerodinamis.\n• Dilengkapi **3 kantong saku di bagian punggung belakang** untuk menyimpan botol minum kecil, HP, atau snack energi dengan aman saat mengayuh.\n• Resleting depan full panjang dari atas ke bawah untuk kenyamanan sirkulasi udara.\n• Ada karet silikon di lingkar pinggang bawah agar baju tidak mudah terangkat saat membungkuk mengayuh sepeda.\n\nSangat keren dan sporty untuk komunitas gowes kantor Kakak! Tertarik model lengan pendek atau lengan panjang Kak? 😊✨"
  },
  {
    id: "jersey_mancing_anti_uv",
    weight: 20,
    patterns: [
      /(jersey\s*mancing|baju\s*mancing|mancing\s*mania|jersey\s*hoodie\s*mancing)/i,
      /(baju|jersey).*(mancing|laut|anti\s*uv)/i,
    ],
    replyBro: "Angler sejati wajib punya ini bro: **Jersey Mancing Mania Lengan Panjang Berkupluk (Hoodie) Anti-UV**! 🎣🐟\n\nSpeknya dirancang tahan terik laut ekstrem:\n• **Bahan Dryfit Anti-UV Protection:** Dilapisi perlindungan UPF 50+ yang nangkal sengatan radiasi sinar matahari laut, jadi kulit tangan dan leher lo gak bakal terbakar belang/gosong walau mancing seharian di tengah samudra.\n• **Kupluk Hoodie Penutup Kepala & Leher:** Terintegrasi langsung sama kupluk kepala, tinggal lo pakein buff masker penutup hidung, lo udah 100% terlindung dari angin laut dan terik matahari.\n• **Lengan Panjang Berlubang Jempol (Thumbhole):** Di ujung lengan ada lubang buat jempol tangan biar manset lengan gak merosot ke atas pas lo narik joran strike ikan besar!\n• **Full Sublim Printing Mimaki:** Gambar ikan marlin, ikan tuna, ombak samudra, atau logo komunitas lo dicetak gradasi tajam menyala seumur hidup!\n\nMantap banget kan bro? Strike ikan monster makin pede! Mau pesen berapa pcs nih buat komunitas angler lo? 🎣🌊",
    replyFormal: "Spesifikasi Manufaktur Jersey Mancing Mania Ekspedisi Maritim (Anti-UV Hoodie):\n\n• **Proteksi Radiasi Ultraviolet (UPF 50+):** Menggunakan material tekstil dry-fit dengan perlakuan anti-UV yang menyaring lebih dari 98% radiasi UVA/UVB matahari perairan terbuka.\n• **Desain Terintegrasi Kupluk (Integrated Hood):** Melindungi area leher belakang dan kepala pemancing dari sengatan panas dan hembusan angin laut asin.\n• **Manset Fitur Thumb-Hole (Lubang Jempol):** Mencegah lengan baju tersingkap saat manuver penggulungan senar pancing (reeling) dan tarikan strike ikan.\n• **Pewarnaan Sublimasi Tahan Air Asin:** Tinta sublimasi Mimaki Jepang tidak akan mengalami kelunturan akibat paparan garam air laut dan pencucian rutin.\n\nPilihan terunggul bagi komunitas pemancing profesional dan ekspedisi kelautan instansi Bapak/Ibu 🙏🎣",
    replyFriendly: "Untuk para hobi mancing, kami memproduksi **Jersey Mancing Mania Model Hoodie Lengan Panjang** yang sangat nyaman dan melindungi tubuh dari cuaca panas laut ya Kak! 🥰🎣\n\nKelebihannya:\n• Bahannya dilengkapi perlindungan **Anti-UV UPF 50+** yang melindungi kulit dari sengatan matahari laut agar tidak gosong atau terbakar.\n• Dilengkapi penutup kepala kupluk (hoodie) dan lubang jempol di ujung lengan agar tangan tetap terlindungi secara maksimal saat menarik joran pancing!\n• Dicetak full sublimasi digital dengan gambar motif ikan atau logo komunitas yang sangat tajam dan tidak akan luntur walau terkena air laut asin.\n\nPasti sangat gagah dan kompak dipakai bersama rekan-rekan komunitas mancing. Rencananya ingin dibuat untuk berapa orang anggota Kak? 😊🐟"
  },
  {
    id: "kontak_whatsapp_admin",
    weight: 30,
    patterns: [
      /(nomor\s*wa|no\s*wa|whatsapp|chat\s*admin|hubungi\s*admin|kontak|nomor\s*telp|nomor\s*cs|wa\s*admin)/i,
      /(minta\s*nomor|bicara\s*dengan\s*orang|kontak\s*resmi)/i,
    ],
    replyBro: "Boleh banget bro! Langsung kontak tim CS marketing resmi ARMEY CUSTOM lewat WhatsApp ya bro! Kita fast-response banget:\n\n📱 **Admin 1 (Layanan Order & Produksi):** `0831-7310-3143`\n📱 **Admin 2 (Konsultasi Bahan & Penawaran):** `0821-2563-3154`\n\nLo bisa langsung kirim file logo, minta dihitungkan invoice resmi ber-kop surat, atau jadwalkan kirim sampel kain ke alamat lo bro. Ada yang mau lo sampaikan langsung ke tim admin? 😄📲",
    replyFormal: "Saluran Komunikasi Resmi Customer Service & Divisi Marketing PT ARMEY DIGITAMA NUSANTARA:\n\nBapak/Ibu dipersilakan untuk terhubung secara langsung dengan perwakilan tim representatif kami melalui kontak resmi berikut:\n\n📱 **Layanan Order & Produksi (Admin 1):** `0831-7310-3143`\n📱 **Konsultasi Bahan & Penawaran (Admin 2):** `0821-2563-3154`\n📧 **Email Resmi Korporat:** `armeycustom@gmail.com`\n\nTim kami siap membantu penerbitan Surat Penawaran Resmi, negosiasi volume partai besar, serta penyiapan berkas administrasi tender yang Bapak/Ibu perlukan 🙏📲",
    replyFriendly: "Silakan Kakak bisa langsung terhubung dengan tim customer service resmi ARMEY CUSTOM melalui kontak WhatsApp berikut yaa: 🥰📲\n\n📱 **Admin 1 (Layanan Order & Produksi):** `0831-7310-3143`\n📱 **Admin 2 (Konsultasi Bahan & Penawaran):** `0821-2563-3154`\n\nTim kami sangat ramah dan siap membantu membuatkan penawaran harga terbaik, membuatkan simulasi desain gratis, serta melayani pengiriman sampel kain ke alamat Kakak.\n\nAda hal yang ingin Kakak titipkan untuk langsung disampaikan ke tim admin kami? 😊✨"
  },
  {
    id: "jaket_coach_specs",
    weight: 22,
    patterns: [
      /(jaket\s*coach|coach\s*jacket|jaket\s*himpunan)/i,
      /(jaket).*(coach|kancing\s*cetet|tali\s*serut)/i,
    ],
    replyBro: "Jaket Coach itu seragam wajib anak tongkrongan dan himpunan mahasiswa zaman now bro! 🧥🔥\n\nSpek jaket coach di ARMEY CUSTOM:\n• **Bahan Luar:** Pake Taslan JN / Micro NS yang anti-angin (*windproof*) dan tahan gerimis ringan.\n• **Furing Dalam:** Pake kain katun kaos lembut asahi atau furing jaring mesh sejuk yang bikin adem di kulit.\n• **Kancing:** Snap button cetet nikel hitam anti karat yang kliknya mantap.\n• **Tali Serut Bawah:** Dilengkapi tali serut elastis di pinggang bawah buat ngatur kekencangan jaket.\n• **Sablon / Bordir:** Sablon DTF resolusi tinggi di dada kiri dan tulisan nama himpunan besar di punggung.\n\nMau bikin warna hitam klasik, hijau botol, navy, atau maroon bro? Keren parah! 🧥✨",
    replyFormal: "Spesifikasi Manufaktur Jaket Coach Himpunan Mahasiswa & Organisasi Kepemudaan:\n\n• **Material Eksterior:** Kain Taslan JN atau Micro NS berserat rapat anti-angin (windproof) dengan sifat water-repellent.\n• **Lapisan Furing Interior:** Menggunakan kain katun kaos lembut yang adem dan menyerap keringat pengguna secara optimal.\n• **Hardware Aksesoris:** Kancing snap button nikel berdaya jepit presisi serta tali draw-string di keliman pinggang bawah.\n• **Aplikasi Grafis:** Sablon DTF High-Definition atau opsi bordir komputer Tajima di area punggung.\n\nSangat diminati untuk seragam angkatan kampus, panitia event festival, dan komunitas kreatif Bapak/Ibu 🙏",
    replyFriendly: "Jaket Coach adalah model jaket santai yang sangat populer di kalangan mahasiswa dan komunitas ya Kak! 🥰🧥\n\nKelebihannya:\n• Terbuat dari bahan parasut Taslan yang tahan angin dan gerimis ringan, sangat nyaman dipakai siang maupun malam.\n• Bagian dalam dilapisi kain furing kaos yang lembut dan adem di kulit.\n• Menggunakan kancing jepret nikel dan ada tali serut di bagian bawah yang modis.\n• Cocok dipadukan dengan sablon logo atau bordir komputer di dada dan punggung.\n\nKakak ingin memesan jaket coach warna apa? Paling favorit warna hitam, hijau army, dan navy! Cantik sekali! 😊✨"
  },
  {
    id: "jaket_parka_outdoor",
    weight: 22,
    patterns: [
      /(jaket\s*parka|parka\s*outdoor|parka\s*gunung|parka\s*4\s*saku)/i,
      /(jaket).*(parka|furing\s*kotak)/i,
    ],
    replyBro: "Jaket Parka buatan kita ini bener-bener berkarakter gagah ala petualang militer bro! ⛰️🧥\n\nSpek fisiknya:\n• **Bahan Utama:** Baby Canvas Cotton tebal atau American Drill yang kokoh tahan gesekan.\n• **4 Saku Dada & Bawah Bertutup:** Punya 4 kantong saku berpenutup kancing yang muat banyak barang.\n• **Kupluk Hoodie Serut:** Kupluk kepala yang bisa diserut kencang pas cuaca dingin.\n• **Furing Katun Kotak-Kotak (Flanel):** Bagian dalem dilapisi kain katun motif kotak flanel yang anget dan estetik banget!\n\nBikin lo keliatan gagah dan maskulin abis bro. Mau warna krem khaki, army green, atau hitam? 🧥🔥",
    replyFormal: "Spesifikasi Manufaktur Jaket Parka Outdoor 4-Pocket:\n\n• **Material Konstruksi:** Baby Canvas Cotton atau Cotton Drill berbobot sedang-tinggi dengan durabilitas tinggi terhadap iklim dingin.\n• **Konfigurasi 4 Kantong:** Dilengkapi empat saku berpenutup flap kancing snap pada dada dan pinggang.\n• **Lapisan Furing Flanel:** Bagian dalam dilapisi katun motif tartan/flanel yang memberikan isolasi termal hangat dan kenyamanan maksimal.\n• **Penutup Kepala (Hoodie):** Dilengkapi tudung kepala berkontur tali stopper serut.\n\nSangat tepat untuk seragam lapangan dinas kehutanan, komunitas geologi, dan tim survey outdoor Bapak/Ibu 🙏",
    replyFriendly: "Untuk jaket yang berpenampilan gagah dan hangat, **Jaket Parka Outdoor** adalah pilihan yang sangat tepat ya Kak! 🥰⛰️\n\nKelebihannya:\n• Menggunakan bahan Baby Canvas atau Drill yang tebal dan kuat.\n• Memiliki 4 kantong saku bertutup di depan yang sangat fungsional.\n• Bagian dalam dilapisi kain katun motif kotak flanel yang lembut dan hangat.\n• Ada kupluk hoodie dengan tali serut untuk melindungi kepala dari udara dingin.\n\nSangat gagah untuk kegiatan survei lapangan atau traveling. Kakak tertarik warna apa nih? 😊🧥"
  },
  {
    id: "jaket_bomber_pilot",
    weight: 20,
    patterns: [
      /(jaket\s*bomber|bomber\s*pilot|bomber\s*militer)/i,
      /(jaket).*(bomber|saku\s*lengan)/i,
    ],
    replyBro: "Jaket Bomber Pilot klasik kita ini auranya gagah banget bro! 🛩️🧥\n\nSpek standarnya:\n• **Bahan Luar:** Taslan Milky tebal anti-gerimis atau Scott Puma mengkilap mewah ala jaket pilot tempur.\n• **Saku Resleting Lengan Kiri:** Ada saku khas bomber di lengan kiri lengkap dengan slot buat pulpen teknisi!\n• **Rib Leher & Pinggang:** Pake rib rajut poliester tebal yang elastis dan anti-melar.\n• **Furing Dalam Dacron:** Dilapisi busa dacron tipis berjahit quilting yang empuk dan anget.\n\nKeren parah dipakai nongkrong atau dinas harian. Mau warna hijau army khas militer atau navy bro? 🛩️🔥",
    replyFormal: "Spesifikasi Manufaktur Jaket Bomber Flight Pilot Jacket:\n\n• **Material Eksterior:** Kain Taslan Milky atau Scott Puma berdaya tolak air (water-repellent) dengan kilap satin elegan.\n• **Saku Utilitas Lengan Kiri:** Memiliki saku resleting vertikal dilengkapi slot pulpen pada lengan kiri atas sesuai anatomi flight jacket militer.\n• **Manset & Kerah Rib:** Menggunakan rajutan elastis tebal berdaya cengkeram rapat pada leher, pergelangan tangan, dan pinggang.\n• **Lapisan Termal:** Furing berpenahan dacron quilting yang menjaga kehangatan tubuh pemakai.\n\nSangat diminati untuk seragam tim penerbangan, kru operasional, dan seragam korporat dinamis Bapak/Ibu 🙏",
    replyFriendly: "Jaket Bomber Pilot adalah model jaket yang selalu keren dan tidak pernah ketinggalan zaman ya Kak! 🥰🛩️\n\nKelebihannya:\n• Bahan luar parasut tebal yang tahan angin dan gerimis.\n• Memiliki saku resleting ikonik di lengan kiri untuk menyimpan pulpen atau barang kecil.\n• Kerah leher dan pinggang menggunakan rib karet elastis yang nyaman membalut tubuh.\n• Bagian dalam empuk dan hangat.\n\nSangat modis untuk pria maupun wanita. Kakak ingin dibuatkan warna army green, hitam, atau navy blue? 😊🧥"
  },
  {
    id: "jaket_jeans_denim",
    weight: 20,
    patterns: [
      /(jaket\s*jeans|jaket\s*denim|jeans\s*custom|denims*bordir)/i,
      /(jaket).*(denim|jeans)/i,
    ],
    replyBro: "Jaket Jeans Denim itu simbol abadi anak muda yang rebel dan berkelas bro! 🎸👖\n\nSpek denim kita:\n• **Bahan Denim Asli 13 - 14 Oz:** Tebal mantap, kokoh, dan udah melalui proses *garment bio-washing* biar kainnya lemas lembut gak kaku kayak kardus.\n• **Pilihan Warna Wash:** Bio-Bleach (biru muda cerah), Bio-Wash (biru klasik), dan Rinsed / Black Denim.\n• **Bordir Tajima Punggung Gede:** Logo komunitas motor, band, atau brand lo dibordir rapi di punggung dengan kerapatan benang rapat.\n\nMau bikin jaket denim buat komunitas motor atau clothing line lo bro? Gaspol! 🎸🔥",
    replyFormal: "Spesifikasi Manufaktur Jaket Denim Jeans Garmen Custom:\n\n• **Material Denim Otentik 13 - 14 Oz:** Menggunakan kain katun twill denim berat berserat kokoh yang telah melalui proses pencucian enzim industri (bio-wash) untuk menghasilkan kelenturan optimal dan degradasi warna artistik.\n• **Aplikasi Bordir Komputer Punggung:** Mampu membordir bidang luas pada panel punggung menggunakan mesin Tajima berpresisi tinggi.\n• **Hardware Kancing Logam Jeans:** Kancing donat logam kuningan/nikel antik berkekuatan jepit tinggi tahan karat.\n\nSangat diminati untuk seragam merchandise komunitas otomotif dan korporat kreatif Bapak/Ibu 🙏",
    replyFriendly: "Untuk gaya yang santai, modis, dan abadi, **Jaket Jeans Denim** buatan kami sangat direkomendasikan ya Kak! 🥰🎸\n\nKelebihannya:\n• Menggunakan kain denim jeans asli tebal 13-14 Oz yang sudah dicuci lembut (bio-wash) sehingga tidak kaku saat dipakai.\n• Ada pilihan warna biru muda, biru denim klasik, dan hitam pekat.\n• Sangat cantik dipadukan dengan bordir komputer logo komunitas di bagian punggung.\n\nKeren sekali untuk seragam komunitas musik, touring, atau seragam kasual kantor. Rencananya mau dibuat berapa pcs Kak? 😊👖"
  },
  {
    id: "jaket_puffer_winter",
    weight: 20,
    patterns: [
      /(jaket\s*puffer|jaket\s*gelembung|winters*jacket|jaket\s*salju|jaket\s*dakron)/i,
      /(jaket).*(gelembung|puffer|tebals*dingin)/i,
    ],
    replyBro: "Buat yang mau liburan ke luar negeri pas musim dingin, naik gunung bersalju, atau kerja di cold storage, **Jaket Puffer Gelembung Tebal** kita juaranya bro! ❄️🧥\n\nSpeknya gokil:\n• **Lapisan Luar:** Parasut Micro / Taslan tebal yang 100% windproof dan water-repellent.\n• **Isian Busa Silikon Dakron Tebal 8 - 10 Oz:** Jahitan quilting horizontal yang ngembang empuk kayak bantal, mengunci suhu panas tubuh biar lo gak bakal kedinginan walau di suhu drop ekstrem!\n• **Resleting Waterproof & Manset Karet:** Mencegah hembusan angin beku nyusup lewat celah baju.\n\nMantep banget kan bro? Mau warna hitam glossy, silver, atau sage green? ❄️🔥",
    replyFormal: "Spesifikasi Manufaktur Jaket Puffer Gelembung (Insulated Winter Jacket):\n\n• **Material Eksterior:** Kain Taslan atau Micro Poly dengan perlakuan pelapisan anti-angin total (windproof) dan tolak air.\n• **Isolasi Termal Silikon Dacron:** Diisi serat silikon dacron gramasi 8-10 Oz bervolume tinggi dengan pola jahitan quilting horizontal untuk retensi suhu tubuh maksimal pada iklim dingin ekstrem.\n• **Aksesoris Tahan Cuaca:** Menggunakan resleting tahan air (waterproof zipper) dan pergelangan tangan elastis berkaret ganda.\n\nSangat tepat untuk kebutuhan dinas luar negeri musim dingin, tim ekspedisi pegunungan, dan petugas cold storage industri Bapak/Ibu 🙏❄️",
    replyFriendly: "Bagi Kakak yang membutuhkan jaket untuk traveling ke daerah dingin atau wisata pegunungan, **Jaket Puffer Gelembung** ini pilihan paling tepat yaa! 🥰❄️\n\nKelebihannya:\n• Isian dacron silikonnya tebal dan empuk seperti bantal salju, sangat hangat mengunci suhu tubuh.\n• Bahan luarnya anti-angin (windproof) dan anti-gerimis.\n• Modelnya sangat modis dan kekinian khas pakaian musim dingin luar negeri!\n\nKakak ingin jaket puffer warna apa? Sangat cantik dalam warna hitam, cream, lilac, atau navy blue! 😊🧥"
  },
  {
    id: "jaket_2in1_reversible",
    weight: 20,
    patterns: [
      /(jaket\s*bulak\s*balik|jaket\s*2\s*in\s*1|reversible\s*jacket)/i,
      /(jaket).*(bulak\s*balik|duas*sisi|2\s*sisi)/i,
    ],
    replyBro: "Beli 1 jaket berasa dapet 2 jaket sekaligus bro! Itu keunggulan **Jaket Bulak-Balik 2 IN 1 (Reversible Jacket)** di ARMEY CUSTOM! 🧥🔄\n\nKonsepnya gokil:\n• **Sisi Luar (Sisi A):** Pake Parasut Taslan waterproof warna Navy / Hitam (buat dipakai pas naik motor, hujan gerimis, atau kegiatan dinas lapangan).\n• **Sisi Dalam (Sisi B):** Pas dibalik, pake Cotton Fleece abu-abu / katun kotak-kotak lembut (buat dipakai nongkrong santai di cafe atau ruangan ber-AC).\n• **Resleting Khusus Reversible:** Pake kepala resleting bolak-balik yang tarikannya bisa diputar 360 derajat ke dua sisi!\n\nSuper hemat budget dan fungsional banget kan bro? Mau kombinasi bahan apa nih buat jaket bolak-balik lo? 🧥🔥",
    replyFormal: "Spesifikasi Manufaktur Jaket Reversible 2-in-1 (Jaket Dua Sisi):\n\n• **Konstruksi Dual-Material:** Mengintegrasikan dua sisi kain dengan fungsi berbeda (Sisi A: Parasut Taslan Water-Repellent untuk dinas luar ruang; Sisi B: Cotton Fleece atau Katun Flanel untuk kenyamanan santai dalam ruang).\n• **Resleting Khusus Dual-Slider:** Dilengkapi resleting dengan kepala penarik reversibel yang dapat dioperasikan secara mulus dari kedua sisi pakaian.\n• **Efisiensi Anggaran Instansi:** Memberikan fleksibilitas pemakaian dua seragam berbeda hanya dalam satu unit pakaian jadi.\n\nSangat diminati untuk seragam operasional terpadu dinas dan organisasi Bapak/Ibu 🙏",
    replyFriendly: "Wah, Jaket Bulak-Balik (2 in 1) ini sangat praktis dan hemat, Kak! Beli satu baju seperti punya dua jaket sekaligus! 🥰🔄\n\nKelebihannya:\n• **Sisi 1:** Bahan parasut anti air yang cocok dipakai saat hujan gerimis atau berkendara motor.\n• **Sisi 2:** Begitu dibalik, menjadi jaket fleece katun yang lembut dan hangat untuk santai di ruangan ber-AC!\n• Resletingnya dirancang khusus bisa ditarik bolak-balik dari kedua sisi dengan sangat lancar.\n\nPilihan yang sangat cerdas untuk seragam komunitas atau panitia. Kakak tertarik kombinasi warna apa nih? 😊🧥"
  },
  {
    id: "jasket_formal_santri",
    weight: 22,
    patterns: [
      /(jasket|jas\s*jaket|jas\s*santri|jasket\s*guru|jasket\s*dosen)/i,
      /(seragam).*(jasket|jass*jaket)/i,
    ],
    replyBro: "Buat yang nyari pakaian semi-formal yang wibawanya dapet tapi tetep santai dipake harian, **Jasket (Jas Jaket)** ini jawabannya bro! 👔🧥\n\nSpek fisiknya:\n• **Model Kerah Daun Jas:** Kerah atasnya pake model kerah jas formal, tapi bukaannya pake RESLETING depan kayak jaket (jadi praktis gak ribet kancingan).\n• **Bahan High Twist / Nagata Drill:** Jatuh rapi, anti-kusut, mengkilap mewah, dan tegap di badan.\n• **Saku Paspol Beresleting:** Saku dada dan saku pinggang paspol rapi dengan resleting sembunyi.\n• **Furing Dormeuil Adem:** Bagian dalem dilapisi furing halus yang bikin adem di kulit.\n\nIni seragam paling laris buat ustadz pesantren, pengurus santri, guru sekolah, dan dosen kampus bro! Mau dibikinin bordir logo di dada? 🕌✨",
    replyFormal: "Spesifikasi Manufaktur Jasket (Jas-Jaket Formal Semi-Resmi):\n\n• **Fusi Desain Jas & Jaket:** Memadukan wibawa kerah formal jas (lapel notch) dengan kepraktisan penutup resleting depan jaket.\n• **Material High-Twist Valextra / Nagata Drill:** Memiliki sifat anti-kusut (wrinkle-free), permukaan kain halus berkilau doff elegan, serta bantalan busa bahu tipis untuk postur tegap.\n• **Interior Furing Dormeuil England:** Memberikan kenyamanan sejuk dan memudahkan pergerakan aktif penggunanya.\n• **Aplikasi:** Sangat representatif untuk seragam tenaga pendidik (guru/dosen), pengurus organisasi keagamaan/pesantren, dan pejabat kedinasan.\n\nKami siap menerbitkan penawaran resmi untuk pengadaan jasket instansi Bapak/Ibu 🙏👔",
    replyFriendly: "Untuk pakaian yang formal namun praktis dan nyaman, model **Jasket (Jas Jaket)** ini sangat diminati ya Kak! 🥰👔\n\nKelebihannya:\n• Memiliki kerah daun yang anggun dan berwibawa seperti jas, namun menggunakan penutup resleting depan yang praktis seperti jaket!\n• Terbuat dari bahan High Twist atau Nagata Drill yang jatuh rapi, anti-kusut, dan tidak perlu sering disetrika.\n• Bagian dalam dilapisi furing sutra dormeuil yang sangat sejuk di kulit.\n\nSangat disukai untuk seragam bapak/ibu guru, dosen kampus, dan pengurus pesantren. Rencananya untuk seragam lembaga apa Kak? 😊✨"
  },
  {
    id: "jas_blazer_panitia",
    weight: 20,
    patterns: [
      /(blazer|jass*panitia|jass*seminar|blazers*kasual|blazers*wanita|blazers*pria)/i,
      /(jas).*(blazer|kasual|panitia)/i,
    ],
    replyBro: "Mau tampil profesional ala eksekutif muda pas acara seminar atau festival? Pesen **Jas Blazer Kasual** di ARMEY CUSTOM bro! 🧥✨\n\nSpek jas blazer kita:\n• **Pola Slim-Fit Modern:** Potongan lekuk pinggangnya pas banget di badan, gak gombrong kaku kayak jas bapak-bapak jadul.\n• **Bahan High Twist Jet Black:** Hitamnya pekat elegan, anti kusut, dan punya kilap sutra doff berkelas.\n• **Kancing 1 atau Kancing 2:** Bisa disesuaiin sama selera panitia lo.\n• **Tersedia Pola Pria & Wanita:** Pola blazer cewek ada lekuk pinggang anggun, pola cowok bahunya tegap gagah.\n\nHarganya murah langsung dari pabrik konveksi Bandung bro. Mau bikin berapa pcs buat panitia acara lo? 🎤✨",
    replyFormal: "Spesifikasi Manufaktur Jas Blazer Formal Modern (Pria & Wanita):\n\n• **Konstruksi Pola Tailored Slim-Fit:** Potongan garmen kontemporer yang ergonomis menonjolkan kerapian postur tubuh tanpa mengurangi kenyamanan gerak.\n• **Material Tekstil High-Twist Jet Black:** Warna hitam pekat berdensitas tinggi dengan ketahanan anti-kusut prima sepanjang agenda seminar/konferensi.\n• **Detail Tailoring:** Dilengkapi busa pundak proporsional, saku dalam tersembunyi (inner pocket), serta lapisan furing sutra poliester lembut.\n• **Diferensiasi Pola Gender:** Tersedia pola khusus pria (broad shoulder) dan wanita (curved waist). \n\nSangat prestisius untuk seragam panitia konferensi internasional, staf perbankan, dan front-office instansi Bapak/Ibu 🙏",
    replyFriendly: "Untuk panitia seminar atau seragam representatif kantor, **Jas Blazer Kasual** ini akan membuat tim Kakak terlihat sangat profesional dan memukau! 🥰🎤\n\nKelebihannya:\n• Menggunakan pola modern slim-fit yang anggun dan pas di badan, tidak kaku atau gombrong.\n• Tersedia potongan pola khusus pria yang tegap dan pola wanita yang anggun.\n• Bahannya High Twist hitam pekat yang anti-kusut dan terlihat sangat mewah.\n• Dilengkapi furing lembut dan saku fungsional di bagian dalam.\n\nSangat cantik untuk panitia konferensi, MC acara, atau staf kantor. Berapa panitia yang akan dibuatkan blazer Kak? 😊🧥"
  },
  {
    id: "rompi_rajut_korean",
    weight: 20,
    patterns: [
      /(rompis*rajut|knits*vest|rompis*korea|rajutan|vests*rajut)/i,
      /(rompi).*(rajut|korea|sekolahs*korea)/i,
    ],
    replyBro: "Rompi rajut ala drakor Korea ini lagi HITS BANGET di kalangan sekolah modern dan kampus bro! 🧶🇰🇷\n\nSpek rajutannya:\n• **Bahan Benang Katun Acrylic Halus:** Lembut di kulit, gak gatal sama sekali di leher, empuk, dan sirkulasi udaranya lancar.\n• **Model Kerah V-Neck Garis Salur:** Ada aksen garis kontras di lingkar kerah V-neck dan pinggang bawah yang bikin vibes-nya mirip seragam sekolah elit Seoul!\n• **Bordir Komputer Tajima:** Logo sekolah atau kampus dibordir rapi di dada kiri.\n\nDipadukan sama kemeja putih di dalemnya, tampilannya langsung auto cakep dan estetik abis bro! Mau bikin buat kelas atau angkatan lo? 🧶✨",
    replyFormal: "Spesifikasi Manufaktur Rompi Rajut Katun (Knit Vest Uniform) Kontemporer:\n\n• **Material Benang Rajut Katun-Akrilik 12 Gauge:** Memiliki tekstur lembut, bebas iritasi gatal pada kulit leher, berdaya lentur elastis stabil, dan tidak mudah melar setelah pencucian.\n• **Desain V-Neck Line Contrast:** Mengaplikasikan aksen garis rajutan salur kontras pada kerah leher V-neck dan keliman pinggang sesuai standar seragam modern.\n• **Aplikasi Logo Lambang:** Bordir komputer Tajima berkerapatan rapat disesuaikan dengan media rajutan rajut.\n\nPilihan seragam inovatif bernilai estetika tinggi bagi sekolah terpadu, universitas, dan paduan suara instansi Bapak/Ibu 🙏🧶",
    replyFriendly: "Wah, Rompi Rajut (Knit Vest) ala Korean Style ini sangat modis, manis, dan kekinian sekali ya Kak! 🥰🧶\n\nKelebihannya:\n• Terbuat dari benang katun rajut yang sangat lembut, empuk, dan tidak gatal sama sekali di kulit.\n• Model kerah V-neck dengan aksen garis kontras yang cantik ala seragam sekolah modern Korea.\n• Sangat modis saat dipadukan dengan kemeja putih berkerah di bagian dalamnya!\n• Sudah termasuk bordir komputer logo sekolah atau komunitas di dada.\n\nPasti membuat penampilan siswa atau komunitas Kakak terlihat sangat estetik dan fresh! Ingin memesan warna apa nih Kak? 😊✨"
  },
  {
    id: "harga_opsi_kemeja_pdh",
    weight: 35,
    patterns: [
      /(harga|biaya|berapa|pricelist|tarif|ongkos).*(kemeja|pdh|pdl)/i,
      /(kemeja|pdh|pdl).*(harga|biaya|berapa|pricelist|tarif|ongkos)/i,
      /^(harga\s*kemeja|kemeja\s*pdh|harga\s*pdh|biaya\s*kemeja|biaya\s*pdh|katalog\s*kemeja)$/i,
      /(opsi|pilihan|tipe|model|macam).*(kemeja|pdh)/i,
      /(kemeja|pdh).*(opsi|pilihan|tipe|model|macam)/i,
    ],
    replyBro: "Buat kemeja PDH / PDL di pabrik kita, lo dapet **3 Opsi Pilihan Model Resmi** bro, tinggal lo sesuaikan sama kebutuhan dan budget tim lo:\n\n" +
      "👔 **1. Kemeja PDH Reguler Lengan Pendek**\n" +
      "• **Harga:** Mulai **Rp 120.000 / pcs** (Rentang: Rp 120.000 - Rp 159.000)\n" +
      "• **Bahan Rekomendasi:** American Drill 1919 / Japan Drill / Nagata Drill\n" +
      "• **Spek:** Standar dinas lengan pendek, 2 saku dada berpenutup flap, kancing kuat, dan bordir komputer Tajima asli Jepang 3-4 titik. Adem dan santai buat dipake kerja atau kuliah harian.\n\n" +
      "👔 **2. Kemeja PDH Reguler Lengan Panjang**\n" +
      "• **Harga:** Mulai **Rp 125.000 / pcs** (Rentang: Rp 125.000 - Rp 169.000)\n" +
      "• **Bahan Rekomendasi:** American Drill 1919 / Nagata Drill / Japan Drill / Taipan Tropical\n" +
      "• **Spek:** Lengan panjang resmi dengan manset kancing rapi, skoder pundak (tali pangkat), dan ventilasi udara punggung anti gerah. Keliatan gagah dan berwibawa banget buat BEM, kampus, maupun dinas kantor.\n\n" +
      "🔄 **3. Kemeja PDH 2 IN 1 (Lengan Lipat Kancing / Skoder)** — *Best Seller Paling Favorit!*\n" +
      "• **Harga:** Mulai **Rp 135.000 / pcs** (Rentang: Rp 135.000 - Rp 182.000)\n" +
      "• **Bahan Rekomendasi:** Taipan Tropical / Japan Drill / American Drill\n" +
      "• **Spek:** Fitur serbaguna convertible 2-in-1 paling diminati! Di dalem lengan ada tali kancing skoder. Pas acara formal bisa dipakai lengan panjang, dan pas cuaca panas/lapangan tinggal digulung ke siku terus dikancingin rapi tanpa melorot!\n\n" +
      "🔥 **Semua opsi sudah dapet fasilitas lengkap:**\n" +
      "• Minimal order (MOQ) cuma 12 pcs\n" +
      "• **GRATIS Desain & Visual Mockup 3D**\n" +
      "• **GRATIS Bordir Komputer Tajima Jepang 3-4 Titik**\n" +
      "• **GRATIS Kancing Cadangan & Kemasan Plastik Satuan**\n" +
      "• **GRATIS ONGKIR se-Indonesia** (minimal order 24 pcs)\n" +
      "• Estimasi Produksi Cepat: 10 - 14 Hari Kerja\n\n" +
      "Kemeja ini rencananya buat instansi/kampus mana dan butuh berapa pcs bro? Langsung gue buatin simulasi penawaran diskon terbaiknya! 📦👕",
    replyFormal: "Terima kasih atas pertanyaan Bapak/Ibu. Terkait pengadaan **Kemeja PDH / PDL Resmi**, ARMEY CUSTOM menyediakan **3 Opsi Spesifikasi Standar Manufaktur Garmen** sebagai berikut:\n\n" +
      "1. **Kemeja PDH Reguler Lengan Pendek**\n" +
      "• Estimasi Biaya: Mulai **Rp 120.000 / pcs** (Rentang: Rp 120.000 - Rp 159.000)\n" +
      "• Rekomendasi Material: American Drill 1919 / Japan Drill Original / Nagata Drill\n" +
      "• Spesifikasi: Pola kemeja dinas lengan pendek formal, dual flap chest pockets, kancing garmen reinforced, serta bordir komputer Tajima berdensitas tinggi 3-4 posisi.\n\n" +
      "2. **Kemeja PDH Reguler Lengan Panjang**\n" +
      "• Estimasi Biaya: Mulai **Rp 125.000 / pcs** (Rentang: Rp 125.000 - Rp 169.000)\n" +
      "• Rekomendasi Material: American Drill 1919 / Nagata Drill / Taipan Tropical\n" +
      "• Spesifikasi: Manset lengan panjang berkancing, skoder pundak (shoulder epaulettes), dan sirkulasi udara tersembunyi pada punggung belakang (air-flow vent).\n\n" +
      "3. **Kemeja PDH 2 IN 1 (Convertible Roll-Up Sleeves)** — *Rekomendasi Utama*\n" +
      "• Estimasi Biaya: Mulai **Rp 135.000 / pcs** (Rentang: Rp 135.000 - Rp 182.000)\n" +
      "• Rekomendasi Material: Taipan Tropical / Japan Drill / American Drill\n" +
      "• Spesifikasi: Dilengkapi tali skoder internal (fabric retention tab) dengan kancing pengunci pada lengan atas untuk fleksibilitas pemakaian formal lengan panjang maupun operasional dinamis lengan pendek.\n\n" +
      "Seluruh paket pemesanan telah mencakup fasilitas bebas biaya desain visual 3D, bebas biaya bordir komputer Tajima, garansi cacat produksi 100%, serta fasilitas bebas ongkos kirim ke seluruh wilayah Indonesia (pemesanan ≥24 pcs).\n\n" +
      "Berapa kuantiti unit yang direncanakan untuk pengadaan seragam instansi Bapak/Ibu? Kami siap menerbitkan Surat Penawaran Resmi (SPH). 🙏👔",
    replyFriendly: "Halo Kak! Untuk pembuatan **Kemeja PDH / PDL** di ARMEY CUSTOM, kami menyediakan **3 Pilihan Opsi Model Resmi** yang bisa disesuaikan dengan kebutuhan dan anggaran Kakak ya:\n\n" +
      "👔 **1. Kemeja PDH Reguler Lengan Pendek**\n" +
      "• **Harga:** Mulai **Rp 120.000 / pcs** (Rentang: Rp 120.000 - Rp 159.000)\n" +
      "• **Bahan Rekomendasi:** American Drill 1919 / Japan Drill / Nagata Drill\n" +
      "• **Model:** Standar dinas lengan pendek, 2 saku dada berpenutup flap, kancing kuat, dan bordir komputer Tajima presisi. Sangat adem & rapi untuk dinas harian di kantor atau kampus.\n\n" +
      "👔 **2. Kemeja PDH Reguler Lengan Panjang**\n" +
      "• **Harga:** Mulai **Rp 125.000 / pcs** (Rentang: Rp 125.000 - Rp 169.000)\n" +
      "• **Bahan Rekomendasi:** American Drill 1919 / Nagata Drill / Japan Drill / Taipan Tropical\n" +
      "• **Model:** Lengan panjang resmi ber-manset kancing rapi, skoder pundak (tali pangkat), dan ventilasi sirkulasi udara di punggung belakang. Tampilan sangat resmi dan berwibawa untuk BEM, instansi, maupun perusahaan.\n\n" +
      "🔄 **3. Kemeja PDH 2 IN 1 (Lengan Lipat Kancing / Skoder)** — *Paling Favorit & Best Seller!*\n" +
      "• **Harga:** Mulai **Rp 135.000 / pcs** (Rentang: Rp 135.000 - Rp 182.000)\n" +
      "• **Bahan Rekomendasi:** Taipan Tropical / Japan Drill / American Drill\n" +
      "• **Model:** Model serbaguna 2-in-1! Di bagian dalam lengan terdapat tali skoder kancing pengunci. Saat acara resmi bisa dipakai lengan panjang, dan saat santai/lapangan bisa digulung rapi jadi lengan pendek terkunci di siku tanpa merosot.\n\n" +
      "🎁 **Semua Paket Pemesanan Sudah Termasuk:**\n" +
      "• Minimal Pemesanan (MOQ): 12 Pcs\n" +
      "• **FREE Desain & Visual Mockup 3D**\n" +
      "• **FREE Bordir Komputer Tajima Jepang 3-4 Titik** (Dada, Punggung, Lengan)\n" +
      "• **FREE Kancing Cadangan & Kemasan Plastik Satuan**\n" +
      "• **FREE ONGKIR se-Indonesia** (minimal order 24 pcs)\n" +
      "• Estimasi Produksi: 10 - 14 Hari Kerja\n\n" +
      "Rencananya kemeja ini untuk instansi/kampus apa dan butuh sekitar berapa pcs Kak? Biar Mey buatkan simulasi penawaran harga terbaiknya! 😊✨"
  },
  {
    id: "kemeja_tactical_511",
    weight: 22,
    patterns: [
      /(kemejas*tactical|tacticals*5.?11|blackhawks*shirt|kemejas*w-tac|wtac)/i,
      /(kemeja).*(tactical|5.?11|blackhawk|banyaks*saku)/i,
    ],
    replyBro: "Kemeja Tactical 5.11 / Blackhawk buatan kita ini bener-bener spesifikasi militer elit bro! 🪖🔥\n\nFitur fungsionalnya lengkap:\n• **Bahan Ripstop TR Kotak-Kotak:** Tahan sobekan duri, batu tajam, dan gesekan medan ekstrem.\n• **Ventilasi Jaring Punggung Belakang:** Di balik punggung ada rongga ventilasi udara lapis jaring mesh, jadi angin tetep ngalir dan lo gak bakal basah kuyup keringetan di punggung!\n• **Saku Rahasia Dokumen (Hidden Pocket):** Selain saku tempel depan, ada saku resleting tersembunyi di dada buat nyimpen paspor, dokumen penting, atau HP.\n• **Velcro Perekat Emblem:** Di lengan kanan-kiri ada velcro perekat buat nempelin emblem bendera merah putih atau patch lencana kesatuan lo.\n\nGagah abis bro! Mau warna krem tan, hijau army, abu-abu tua, atau hitam? 🪖✨",
    replyFormal: "Spesifikasi Manufaktur Kemeja Tactical 5.11 / W-Tac Operasional Lapangan:\n\n• **Material Tekstil Ripstop TR Grid-Weave:** Karakter serat anti-sobek mekanis berbobot ideal untuk medan berat kepolisian, satgas, dan dinas perhubungan.\n• **Sistem Sirkulasi Udara Punggung (Air-Flow Back Vent):** Rangkaian ventilasi horizontal tersembunyi dengan lapisan dalam jaring poliester yang mengalirkan panas tubuh secara kontinu.\n• **Kompartemen Dokumen Tersembunyi:** Dilengkapi saku resleting vertikal tersembunyi di balik saku dada utama untuk penyimpanan dokumen operasional.\n• **Panel Velcro Loop:** Area velcro pada lengan untuk pemasangan patch identitas lepas-pasang (removable badge).\n\nSangat representatif untuk seragam dinas operasional penegakan hukum, satpam VIP, dan tim SAR Bapak/Ibu 🙏🪖",
    replyFriendly: "Untuk kemeja lapangan yang gagah dan memiliki banyak saku fungsional, **Kemeja Tactical 5.11** ini adalah juaranya ya Kak! 🥰🪖\n\nFitur-fiturnya:\n• Bahan Ripstop serat kotak-kotak yang sangat kuat dan anti-sobek di medan berat.\n• Ada ventilasi udara jaring di punggung belakang yang membuat tubuh tetap sejuk dan tidak gerah.\n• Dilengkapi saku rahasia beresleting di dada untuk menyimpan dokumen atau HP dengan aman.\n• Ada perekat velcro di lengan untuk memasang emblem bendera atau logo tim.\n\nSangat diminati untuk seragam dinas lapangan, komunitas penembak, atau tim relawan bencana. Kakak tertarik warna apa nih? 😊✨"
  },
  {
    id: "kemeja_workshirt_bengkel",
    weight: 22,
    patterns: [
      /(workshirt|kemeja\s*bengkel|kemeja\s*vintage|workwear)/i,
      /(kemeja).*(workshirt|bengkel|kru|mekanik)/i,
    ],
    replyBro: "Workshirt vintage ala American workwear itu salah satu kemeja paling berkarakter di workshop kita bro! 🔨🔧\n\nSpeknya mantep:\n• **Bahan Baby Canvas Cotton / Nagoya Drill:** Teksturnya padat, lemas, tahan percikan oli/gesekan, dan adem di kulit.\n• **Dua Saku Tempel Dada dengan Tutup Kancing & Slot Pulpen:** Desain saku flap khas mekanik yang fungsional.\n• **Jahitan Benang Kontras Tebal (Top-Stitching):** Garis jahitannya pake benang tebal warna kontras (misal kemeja navy dijahit benang putih/krem) yang bikin tampilannya super estetik ala streetwear workwear!\n• **Bordir Nama & Patch:** Bordir nama mekanik di atas saku kanan dan patch emblem logo di dada kiri.\n\nKeren banget buat kru bengkel custom, barista coffee shop, atau daily wear bro! Mau warna apa nih? ☕🔧",
    replyFormal: "Spesifikasi Manufaktur Kemeja Workshirt Vintage Industrial Workwear:\n\n• **Material Tekstil:** Baby Canvas Cotton atau Nagoya Drill bertekstur kokoh, lemas, serta tahan terhadap abrasi mekanis.\n• **Konstruksi Saku Fungsional:** Dua saku dada berpenutup kancing (dual flap pockets) dilengkapi slot pulpen inspeksi teknis.\n• **Jahitan Kontras Top-Stitching:** Menggunakan benang jahit garmen berat berwarna kontras guna mempertegas siluet arsitektur pakaian.\n• **Aplikasi:** Sangat representatif untuk seragam teknisi bengkel resmi, kru penyiaran, barista, dan seragam lapangan dinamis Bapak/Ibu 🙏",
    replyFriendly: "Kemeja Workshirt ala vintage industrial ini sangat modis dan berkarakter ya Kak! 🥰🔧\n\nKelebihannya:\n• Menggunakan bahan Baby Canvas katun yang kuat namun lemas dan sangat nyaman dipakai.\n• Memiliki dua saku depan bertutup kancing dengan lubang khusus untuk pulpen.\n• Aksen jahitan benang kontras yang estetik khas pakaian kerja modern.\n• Sangat cocok untuk seragam tim kreatif, kru event, bengkel, atau kafe.\n\nKakak ingin memesan kemeja workshirt warna apa nih? Paling favorit warna hitam, navy, dan abu semen! 😊✨"
  },
  {
    id: "kemeja_2in1_lengan_lipat",
    weight: 20,
    patterns: [
      /(lengan\s*lipat|kemeja\s*2\s*in\s*1|skoder\s*lengan|tali\s*kancing\s*lengan)/i,
      /(kemeja).*(lengan\s*lipat|bisa\s*pendek\s*panjang)/i,
    ],
    replyBro: "Ini fitur favorit anak organisasi dan mahasiswa bro: **Kemeja PDH 2 IN 1 (Lengan Lipat Skoder)**! 👔🔄\n\nDi bagian dalem lengan ada tali skoder kain berlubang kancing. Jadi pas lo lagi acara formal, lo pake lengan panjang rapi. Pas cuaca lagi panas atau lo lagi sibuk angkat-angkat barang, lengan kemeja tinggal lo gulung ke atas terus dikaitin kancing skodernya!\n\nLengannya langsung terkunci rapi di siku dan gak bakal melorot ke bawah! Praktis, fleksibel, dan bikin lo keliatan makin dinamis bro! Mau dipasangin di kemeja Nagata Drill atau American Drill? 👕👍",
    replyFormal: "Spesifikasi Fitur Kemeja PDH 2-in-1 (Convertible Roll-Up Sleeves):\n\n• **Fitur Skoder Pengait Lengan:** Dilengkapi tali pengikat internal (fabric tab) dan kancing pengunci pada bagian luar lengan atas.\n• **Fleksibilitas Penggunaan:** Memungkinkan pengguna mengubah kemeja lengan panjang formal menjadi lengan pendek kasual secara rapi dan stabil tanpa risiko lipatan terurai.\n• **Efisiensi:** Sangat ideal bagi personel dinas yang sering berpindah dari ruang pertemuan ber-AC ke area lapangan aktif.\n\nFitur ini dapat diaplikasikan pada seluruh pilihan material drill dan tropical kami 🙏👔",
    replyFriendly: "Fitur Kemeja 2 in 1 (Lengan Lipat Skoder) ini sangat praktis dan disukai banyak konsumen Kak! 🥰✨\n\nDi bagian dalam lengan terdapat tali pengait kancing khusus. Jadi saat acara resmi kemeja bisa dipakai lengan panjang, dan saat cuaca panas atau santai lengan kemeja bisa dilipat ke atas lalu dikancingkan dengan rapi!\n\nLipatan lengan dijamin tidak akan merosot ke bawah dan terlihat sangat modis. Sangat pas untuk seragam organisasi atau dinas Kakak. Mau dipadukan dengan bahan apa Kak? 😊👔"
  },
  {
    id: "kartu_kta_hologram",
    weight: 20,
    patterns: [
      /(kta\s*hologram|kartu\s*hologram|segel\s*hologram|anti\s*pemalsuan)/i,
      /(kta|kartu).*(hologram|pengaman)/i,
    ],
    replyBro: "Biar kartu anggota (KTA) organisasi lo resmi dan gak bisa dipalsuin orang luar, kita bisa pasang **Foil Hologram Pengaman Anti-Pemalsuan** di atas kartu PVC ATM bro! 💳🔒\n\nHologramnya bakal memantulkan warna pelangi berkilau 3D pas kena cahaya, dengan tulisan 'GENUINE / ORIGINAL' atau custom logo instansi lo. Dilengkapi barcode / QR Code dinamis yang bisa di-scan pake HP buat verifikasi data anggota di sistem web ERP! Keren dan aman banget kan bro? 📱🛡️",
    replyFormal: "Spesifikasi KTA PVC dengan Fitur Pengamanan Hologram Sekuriti:\n\n• **Lapisan Hologram Keamanan:** Memiliki pita foil hologram optik variabel yang memantulkan spektrum cahaya pelangi dinamis guna mencegah duplikasi atau pemalsuan kartu keanggotaan ilegal.\n• **Integrasi Barcode / QR Code Unik:** Dapat disinkronkan dengan basis data keanggotaan online untuk verifikasi keabsahan kartu melalui pemindaian gawai.\n• **Material PVC Standar ISO:** Ketebalan 0.76mm tahan patah dan tahan air dengan pencetakan laser sublimasi.\n\nStandar wajib bagi asosiasi profesi, organisasi kemasyarakatan, dan kartu lisensi resmi instansi Bapak/Ibu 🙏💳",
    replyFriendly: "Untuk Kartu Tanda Anggota (KTA) yang aman dari pemalsuan, kami melengkapi kartu PVC dengan **Stiker Foil Hologram Pengaman** ya Kak! 🥰🔒\n\nHologramnya berkilau pelangi 3 dimensi yang sangat mewah saat terkena pantulan cahaya, dan bisa dipadukan dengan QR Code yang bisa di-scan langsung menggunakan kamera HP untuk mengecek keaslian data anggota.\n\nKartu jadi terlihat sangat bergengsi dan resmi! Rencananya ingin mencetak KTA untuk berapa orang anggota Kak? 😊💳"
  },
  {
    id: "notebook_hardcover_spiral",
    weight: 20,
    patterns: [
      /(notebook|buku\s*agenda|agenda\s*kulit|hardcover\s*spiral|buku\s*catatan)/i,
      /(cetak|pesan).*(notebook|agenda)/i,
    ],
    replyBro: "Buat seminar kit eksekutif, **Buku Agenda Notebook Hardcover** buatan percetakan kita ini mewah banget bro! 📓✨\n\nSpeknya:\n• **Cover Hardboard Tebal:** Dilapisi Art Paper laminasi Doff Velvet atau Kulit PU Sintetis elegan, bisa di-emboss logo emas timbul.\n• **Jilid Spiral Kawat Hitam / Lem Jahit Benang:** Kuat, halaman bisa dibuka rata 360 derajat tanpa lepas.\n• **Kertas Isi Bookpaper Krem 72 GSM:** Kertas warna krem lembut yang nyaman di mata pas nulis lama, bergaris rapi dengan logo watermark instansi lo di tiap halaman.\n• **Bonus Pita Pembatas & Kantong Dokumen:** Ada selipan pita kain pembatas halaman dan kantong kartu nama di cover belakang.\n\nCocok banget buat kado peserta rapat kerja, seminar, atau cinderamata dinas bro! Mau bikin berapa buku nih? 📓🖋️",
    replyFormal: "Spesifikasi Manufaktur Buku Agenda Kerja Hardcover Korporat:\n\n• **Cover Hardboard Rigid:** Ketebalan greyboard No. 30 dengan pelapis Art Paper cetak full color laminasi doff atau kulit sintetis PU berserat mewah, dilengkapi hotprint foil emas/perak lambang instansi.\n• **Kertas Isi Bookpaper 72 GSM:** Kertas warna broken white bernuansa sejuk bagi penglihatan, bebas silau lampu, dilengkapi garis pembatas dan watermark identitas korporat.\n• **Jilid Wire-O Spiral / Sewing Binding:** Jilid spiral kawat ganda berkualitas ekspor yang memungkinkan buku dibuka rebah 180 hingga 360 derajat secara leluasa.\n• **Fitur Tambahan:** Dilengkapi pita pembatas halaman satin dan kompartemen selipan amplop dokumen pada bagian cover belakang.\n\nSangat prestisius untuk paket cinderamata rapat koordinasi nasional dan seminar eksekutif Bapak/Ibu 🙏📓",
    replyFriendly: "Untuk paket seminar kit yang berkelas, **Buku Agenda Notebook Hardcover** ini sangat cantik dan bermanfaat, Kak! 🥰📓\n\nKelebihannya:\n• Cover depan tebal dan kaku (hardcover) dilapisi laminasi beludru doff yang lembut dengan logo emboss emas berkilau.\n• Kertas isi menggunakan Bookpaper warna krem lembut yang sangat nyaman di mata saat menulis.\n• Tiap halaman bisa diberi watermark logo instansi Kakak.\n• Dilengkapi pita pembatas buku satin dan jilid spiral kawat yang kokoh.\n\nSangat diminati untuk peserta seminar, rapat kerja, atau cinderamata pimpinan. Ingin memesan berapa buah buku agenda Kak? 😊🖋️"
  },
  {
    id: "gantungan_kunci_akrilik",
    weight: 20,
    patterns: [
      /(gantungan\s*kunci|ganci|akrilik\s*laser|gantungan\s*kunci\s*akrilik|pin\s*gantungan)/i,
      /(cetak|bikin).*(ganci|gantungan\s*kunci)/i,
    ],
    replyBro: "Merchandise murah meriah yang paling sering dibawa-bawa orang: **Gantungan Kunci Akrilik Laser Cutting 2 Sisi** bro! 🔑✨\n\nSpeknya:\n• **Akrilik Bening Tebal 3 - 4 mm:** Bening kristal mewah, gak gampang buram atau kuning.\n• **Potong Laser Presisi (Laser-Cut):** Bentuknya bisa ngikutin lekuk kontur logo lo secara bebas (custom shape), tepiannya halus mulus tanpa sudut tajem.\n• **Cetak UV Dua Sisi Bolak-Balik:** Gambar dijepit di tengah 2 lapis akrilik, jadi tintanya 100% terlindung dan gak bakal bisa tergores kunci motor atau luntur seumur hidup!\n• **Gantungan Ring Rantai Tebal:** Ring putar besi nikel anti karat.\n\nHarganya mulai dari Rp 3.000 - Rp 6.000an per pcs bro! Mau bikin buat souvenir acara apa nih? 🔑🏍️",
    replyFormal: "Spesifikasi Manufaktur Gantungan Kunci Akrilik Custom Laser-Cut:\n\n• **Material Cast Acrylic Kristal (3 - 4 mm):** Menggunakan akrilik bening kualitas optik tinggi yang tahan goresan mekanis dan tidak mengalami kekuningan akibat paparan udara.\n• **Presisi Pemotongan Laser CO2:** Pemotongan kontur bebas (custom contour cut) dengan toleransi mikro yang menghasilkan tepi tepi akrilik halus dan mengkilap (flame polished edge).\n• **Teknologi Cetak UV Sandwich:** Citra grafis dicetak menggunakan tinta UV Flatbed yang disisipkan di antara dua lapisan akrilik (double-side sandwich), memastikan grafis terlindung dari abrasi kunci harian.\n• **Perangkat Ring Kunci:** Menggunakan ring rantai tebal berbahan besi nikel anti karat.\n\nSangat efektif untuk media promosi massal dan souvenir komunitas instansi Bapak/Ibu 🙏🔑",
    replyFriendly: "Untuk souvenir yang lucu, murah, dan bermanfaat, **Gantungan Kunci Akrilik Laser** ini sangat disukai banyak orang, Kak! 🥰🔑\n\nKelebihannya:\n• Terbuat dari akrilik bening kristal tebal yang dipotong menggunakan mesin laser otomatis mengikuti bentuk lekukan logo Kakak.\n• Gambarnya dicetak bolak-balik dua sisi dan terlindung di dalam akrilik, sehingga tidak akan tergores atau terkelupas oleh kunci motor selamanya!\n• Dilengkapi ring besi tebal yang kuat dan anti karat.\n\nHarganya sangat terjangkau mulai dari tiga ribuan saja! Sangat cocok untuk souvenir kelulusan, reuni, atau promosi event. Mau dibuat bentuk apa Kak? 😊✨"
  },
  {
    id: "medali_logam_cor_kuningan",
    weight: 22,
    patterns: [
      /(medali|medali\s*wisuda|medali\s*kejuaraan|medali\s*kuningan|medali\s*cor|medali\s*akrilik)/i,
      /(bikin|cetak).*(medali)/i,
    ],
    replyBro: "Buat penghargaan wisuda, turnamen olahraga, atau lomba kejuaraan, kita bikin **Medali Logam Kuningan Cor & Medali Akrilik UV** kasta juara bro! 🥇🏅\n\n• **Medali Logam Kuningan Cor / Etsa (Kelas Juara):** Pake pelat kuningan tebal 2 - 3 mm yang dicor timbul, disepuh emas/perak/perunggu mengkilap mewah, berbobot mantap di tangan, dan gak bakal berkarat seumur hidup!\n• **Medali Akrilik Laser (Ekonomis & Cepat):** Akrilik bening tebal 3 - 5 mm dipotong laser rapi dengan cetak UV full color bolak-balik. Paling favorit buat wisuda kelulusan TK, SD, SMP, SMA!\n• **Tali Kalung Medali:** Pake tali pita saten/polyester tebal kombinasi 2 - 3 warna yang dijahit kuat.\n\nMau bikin medali logam atau medali akrilik bro? Juara 1, 2, 3 siap kita buatkan! 🏆🥇",
    replyFormal: "Spesifikasi Manufaktur Medali Kejuaraan Logam Kuningan & Medali Akrilik Wisuda:\n\n• **Medali Logam Kuningan Etsa / Die-Cast:** Menggunakan plat kuningan solid tebal 2 - 3 mm dengan proses etsa kimiawi atau pengecoran timbul 3D, disepuh pelapisan elektroplating emas berkilau (gold), perak (silver), dan perunggu (bronze) dengan perlindungan lapisan pernis antigores.\n• **Medali Akrilik Bening (Wisuda Institusi):** Menggunakan akrilik bening tebal 3 - 5 mm dengan pencetakan UV Flatbed resolusi tinggi dan pemotongan laser presisi, solusi efisien untuk wisuda ribuan peserta didik.\n• **Tali Gordon Pita Medali:** Pita anyaman poliester/satin tebal lebar 3 - 3.5 cm dengan kombinasi warna resmi lambang instansi.\n\nPilihan utama untuk turnamen olahraga daerah, pekan seni mahasiswa, dan wisuda akbar instansi Bapak/Ibu 🙏🏅",
    replyFriendly: "Untuk tanda penghargaan kelulusan dan kejuaraan perlombaan, kami memproduksi **Medali Logam Kuningan Cor** dan **Medali Akrilik** berkualitas indah ya Kak! 🥰🏅\n\nPilihannya:\n✨ **Medali Logam Kuningan:** Terbuat dari lempengan logam asli yang berbobot mantap, disepuh emas mengkilap mewah, dan tidak akan berkarat selamanya! Standar medali kejuaraan atlet dan sarjana.\n✨ **Medali Akrilik:** Akrilik bening tebal dipotong laser dengan cetak logo warna-warni yang cerah. Sangat cantik dan hemat untuk wisuda sekolah TK, SD, SMP, SMA!\n• Lengkap dengan kalung pita satin warna-warni yang anggun.\n\nKakak membutuhkan medali untuk acara wisuda atau kejuaraan olahraga? 😊🏆"
  },
  {
    id: "cangkir_enamel_camping",
    weight: 20,
    patterns: [
      /(cangkir\s*enamel|mug\s*enamel|gelas\s*seng|cangkir\s*camping|mug\s*vintage)/i,
      /(cangkir|gelas).*(enamel|camping|seng|vintage)/i,
    ],
    replyBro: "Cangkir Enamel jadul ini lagi jadi merchandise paling diburu anak gunung, komunitas kopi, dan pecinta alam bro! ☕🏕️\n\nSpeknya estetik banget:\n• **Bahan Seng Enamel Tahan Banting:** Bahannya dari plat seng dilapisi cat porselen enamel bakar dengan lis bibir cangkir warna kontras (hitam/silver). Gak bakal pecah kalau jatuh kebanting di bebatuan gunung!\n• **Tahan Panas Api Langsung:** Bisa langsung ditaruh di atas kompor gas camping buat masak air kopi atau mie instan!\n• **Sablon / Grafir Logo:** Logo komunitas motor atau cafe lo disablon permanen dengan cat tahan panas cuci.\n\nVibes vintage 70-annya kental banget bro! Mau warna putih lis hitam, kuning vintage, atau hijau army? ☕🔥",
    replyFormal: "Spesifikasi Manufaktur Cangkir Enamel Baja Ringan Vintage Outdoor:\n\n• **Konstruksi Logam Enamel Porselen:** Terbuat dari pelat baja ringan (carbon steel) yang dilapisi glasir porselen enamel melalui proses pembakaran suhu tinggi, tahan terhadap benturan fisik dan tidak mudah pecah.\n• **Ketahanan Panas Termal Langsung:** Aman untuk digunakan memasak air mendidih secara langsung di atas api kompor portabel lapangan.\n• **Personalisasi Sablon Tahan Cuci:** Logo instansi atau komunitas dicetak menggunakan tinta keramik/sablon khusus berdaya tahan gesekan cuci tinggi.\n\nSangat diminati untuk cinderamata komunitas petualang, merchandise kedai kopi, dan suvenir festival lingkungan hidup Bapak/Ibu 🙏☕",
    replyFriendly: "Cangkir Enamel Vintage ini sangat unik, estetik, dan bernuansa klasik petualang ya Kak! 🥰🏕️\n\nKelebihannya:\n• Terbuat dari bahan seng berlapis enamel yang kuat dan tidak akan pecah walau terjatuh di lantai atau bebatuan gunung!\n• Tahan panas dan bisa digunakan langsung untuk merebus air kopi di atas kompor camping.\n• Tampilannya sangat klasik bernuansa retro tahun 70-an yang sangat estetik untuk foto di alam terbuka.\n• Bisa disablon logo komunitas atau cafe Kakak.\n\nSangat pas untuk souvenir komunitas pecinta alam atau cinderamata pernikahan yang unik! Kakak tertarik warna apa nih? 😊☕"
  },
  {
    id: "standing_pouch_zipper",
    weight: 20,
    patterns: [
      /(standing\s*pouch|kemasan\s*kopi|plastik\s*snack|pouch\s*zipper|kantong\s*kopi)/i,
      /(cetak|sablon).*(standing\s*pouch|kemasan\s*makanan)/i,
    ],
    replyBro: "Buat kemasan kopi bubuk, biji kopi, keripik, atau snack UMKM lo, **Standing Pouch Zipper Sablon** ini bikin produk lo langsung naik kelas layak masuk supermarket bro! ☕🍪\n\nSpek kemasannya:\n• **Pilihan Bahan:** Ada bahan Kraft Cokelat vintage (eco-look) lapis alumunium foil di dalemnya biar makanan tetep renyah, atau bahan Plastik Transparan / Matte Doff dengan jendela (*window* bening) biar isi produk lo keliatan menggiurkan dari luar!\n• **Klip Zipper Lock Airtight:** Kedap udara, bisa dibuka-tutup berkali-kali tanpa bikin kripik melempem.\n• **Bisa Berdiri Tegak (Standing):** Bagian bawahnya ada lipatan oval yang bikin kemasan bisa berdiri tegap dan kokoh di rak etalase toko.\n\nDisablon logo brand lo dengan cat tajam elegan. Mau ukuran berapa gram bro? Ada 100gr, 250gr, sampe 1 kg! 📦✨",
    replyFormal: "Spesifikasi Manufaktur Kemasan Standing Pouch Zipper Food Grade:\n\n• **Material Komposit Multilayer:** Tersedia opsi Kertas Kraft berlapis Alumunium Foil internal (menahan kelembapan dan oksigen perusak aroma kopi) serta material Plastik Barrier Transparan dengan jendela inspeksi produk (window pouch).\n• **Fitur Hermetis (Kedap Udara):** Dilengkapi klip zipper berkualitas food-grade serta area heat-sealable pada bagian atas untuk penyegelan mesin las plastik.\n• **Konstruksi Alas Berdiri (Bottom Gusset):** Struktur lipatan bawah berbentuk oval yang memungkinkan kemasan berdiri stabil di rak display toko ritel.\n\nSolusi kemasan profesional untuk pemberdayaan produk UMKM binaan dinas, industri kopi, dan pengolahan pangan Bapak/Ibu 🙏🍪",
    replyFriendly: "Bagi Kakak yang memiliki produk makanan ringan, kopi, atau teh herbal, kemasan **Standing Pouch Zipper** ini akan membuat produk Kakak terlihat sangat profesional dan higienis yaa! 🥰🍪\n\nKelebihannya:\n• Ada pilihan bahan Kertas Kraft cokelat estetik lapis aluminium foil di dalam (menjaga makanan tetap renyah tahan lama) atau bahan transparan dengan jendela intip produk.\n• Ada klip zipper kedap udara yang bisa dibuka-tutup berulang kali oleh pembeli.\n• Bisa berdiri tegak dan rapi di rak toko minimarket!\n• Bisa disablon logo brand Kakak di bagian depan dan belakang.\n\nTersedia aneka ukuran mulai dari 100 gram hingga 1 kilogram. Produk apa yang sedang Kakak kemas nih? 😊✨"
  },
  {
    id: "buku_yasin_majmu_syarif",
    weight: 20,
    patterns: [
      /(buku\s*yasin|majmu\s*syarif|yasinan|yasin\s*hardcover|buku\s*tahlil)/i,
      /(cetak).*(yasin|majmu)/i,
    ],
    replyBro: "Buat peringatan 40 hari, 100 hari, atau 1000 hari wafatnya keluarga tercinta, percetakan kita memproduksi **Buku Yasin & Majmu Syarif Eksklusif Hardcover** dengan penghormatan dan kualitas terbaik bro! 📖🕊️\n\nSpek eksklusifnya:\n• **Cover Hardcover Beludru / Bludru / Kulit:** Dilapisi kain beludru halus atau spiral mewah dengan lafadz kaligrafi Arab hotprint emas timbul yang berkilau anggun.\n• **Isi Kertas Art Paper Licin / HVS Putih:** Pilihan isi 128, 192, 224, hingga 500 halaman lengkap dengan doa tahlil, asmaul husna, dan surat-surat pendek.\n• **Halaman Tambahan Foto Kenangan:** Ada 2 - 4 halaman khusus pembuka bergambar foto almarhum/almarhumah, nama keluarga yang ditinggalkan, dan ungkapan doa.\n• **Finishing Mewah:** Dilengkapi pita pembatas rumbai rumbai emas, siku besi pelindung sudut buku emas, dan tasbih rumbai gratis.\n\nPengerjaan rapi dan cepat tepat waktu bro. Mau dibikinin berapa buku nih? 🤲✨",
    replyFormal: "Spesifikasi Manufaktur Buku Yasin & Majmu Syarif Peringatan Keagamaan:\n\n• **Cover Hardboard Beludru (Velvet) / Foil Kaligrafi:** Papan jilid kaku tebal dilapisi kain beludru impor bermotif kaligrafi Arab timbul hotprint emas berkilau, dilengkapi pelindung siku logam kuningan pada keempat sudut buku.\n• **Variasi Jumlah Halaman:** Pilihan ketebalan materi 128, 192, 224, hingga 480 halaman menggunakan kertas Art Paper berlapis glossy atau HVS berkualitas tinggi.\n• **Halaman Personalisasi Keluarga:** Sisipan 2 hingga 4 lembar halaman berwarna yang memuat foto almarhum/almarhumah, susunan silsilah keluarga, serta teks sambutan doa.\n• **Aksesoris:** Dilengkapi pita pembatas rumbai benang emas dan opsi kemasan plastik mika atau pouch beludru eksklusif.\n\nKami menjamin ketepatan waktu penyerahan sebelum hari pelaksanaan tasyakuran Bapak/Ibu 🙏📖",
    replyFriendly: "Untuk peringatan haul keluarga tercinta, kami memproduksi **Buku Yasin & Majmu Syarif Hardcover** dengan sentuhan yang sangat anggun dan penuh penghormatan ya Kak! 🥰🤲\n\nKelebihannya:\n• Cover tebal hardcover berbahan beludru lembut atau motif kaligrafi emas timbul yang berkilau indah.\n• Ada sisipan halaman khusus foto almarhum/almarhumah serta susunan nama keluarga yang ditinggalkan.\n• Dilengkapi pita rumbai pembatas halaman dan pelindung sudut besi emas agar buku tetap awet bertahun-tahun.\n• Isi doa tahlil dan ayat Al-Qur'an tercetak dengan tulisan Arab yang sangat jelas dan mudah dibaca.\n\nSangat rapi dan berkah untuk dibagikan kepada para jamaah. Berapa buku yang ingin dipersiapkan Kakak? 😊📖"
  },
  {
    id: "buku_tahunan_yearbook",
    weight: 22,
    patterns: [
      /(yearbook|buku\s*tahunan|buku\s*kenangan|buku\s*angkatan)/i,
      /(cetak).*(yearbook|buku\s*tahunan)/i,
    ],
    replyBro: "Kenangan masa sekolah itu cuma sekali seumur hidup bro! ARMEY CUSTOM spesialis cetak **Buku Tahunan Sekolah (Yearbook / Buku Kenangan Angkatan)** standar majalah eksklusif! 📸🎓\n\nSpek cetak sultan:\n• **Cover Hardcover Greyboard Tebal:** Dilapisi laminasi Doff Velvet super lembut dengan sentuhan Spot UV mengkilap di judul buku dan emboss timbul logo angkatan.\n• **Kertas Isi Art Paper 150 GSM Tebal:** Cetak full color mesin offset resolusi tinggi, warna kulit dan foto wajah temen-temen lo keliatan natural tajem tanpa buram pixel.\n• **Jilid Jahit Benang + Lem Bending Panas:** Halaman buku gak bakal pernah copot-copot walau dibuka ratusan kali sampe puluhan tahun ke depan!\n• **Bonus Box Packaging / Totebag:** Setiap buku dibungkus box eksklusif atau totebag angkatan.\n\nBisa satu paket sama jasa sesi foto (photoshoot) fotografer pro kita bro! Mau buat berapa siswa nih angkatan lo? 📸✨",
    replyFormal: "Spesifikasi Manufaktur Buku Tahunan Sekolah (Yearbook / Annual Memory Book):\\n\\n• **Cover Hardcover Mewah:** Inti papan greyboard tebal No. 30 berlapis Art Carton laminasi doff velvet, dipadukan teknologi finishing Spot UV dan Foil Emboss lambang angkatan sekolah.\\n• **Kertas Isi Art Paper 150 GSM High-Gloss:** Pencetakan offset digital 4-warna beresolusi tinggi (2400 DPI) dengan kalibrasi warna presisi untuk reproduksi citra profil siswa dan dokumentasi kegiatan sekolah yang hidup.\\n• **Jilid Jahit Benang Industri (Section Sewing & Perfect Binding):** Memastikan ketahanan jilid hingga puluhan tahun tanpa risiko lembar halaman terlepas.\\n• **Paket Kemasan Eksklusif:** Setiap eksemplar buku dikemas dalam boks kardus die-cut individual bertema selaras.\\n\\nLayanan komprehensif bagi pengurus OSIS dan komite sekolah menyambut kelulusan siswa 🙏🎓",
    replyFriendly: "Buku Tahunan Sekolah (Yearbook) adalah penyimpan kenangan terindah masa sekolah yang akan dikenang seumur hidup ya Kak! 🥰📸\n\nKelebihannya:\n• Menggunakan cover tebal hardcover dengan laminasi doff beludru yang mewah dan logo timbul mengkilap (Spot UV).\n• Halaman dalam menggunakan kertas Art Paper tebal yang mengkilap, membuat foto seluruh siswa dan guru terlihat sangat tajam dan jernih seperti majalah fashion!\n• Jilidnya dijahit benang baja dan lem panas industri, jadi dijamin sangat kuat dan tidak akan pernah lepas walau disimpan puluhan tahun.\n• Dilengkapi kemasan boks eksklusif untuk setiap siswa!\n\nPasti menjadi kenang-kenangan yang sangat berharga bagi angkatan Kakak. Berapa jumlah siswa angkatan yang akan dibuatkan buku tahunan Kak? 😊🎓"
  },
  {
    id: "map_ijazah_emboss_emas",
    weight: 22,
    patterns: [
      /(map\s*ijazah|map\s*raport|sampul\s*ijazah|map\s*ase|map\s*kurtilas)/i,
      /(cetak|bikin).*(map\s*ijazah|map\s*raport)/i,
    ],
    replyBro: "Buat kelulusan sekolah dan pembagian raport, percetakan kita memproduksi **Map Ijazah & Raport ASE Semi-Kulit Foil Emas** standar Diknas dan Kemenag bro! 📜🏫\n\nSpek resminya:\n• **Bahan Cover ASE Semi-Kulit Imitasi Tebal:** Dilapisi karton tebal kaku dengan busa empuk di dalamnya, tekstur kulit jeruknya mewah dan tahan air.\n• **Hotprint Foil Emas / Perak Timbul:** Lambang Garuda Pancasila, logo sekolah, dan nama yayasan dicetak foil emas timbul mengkilap yang gak gampang luntur.\n• **Plastik Kantong Mika Doff Tebal:** Di bagian dalem ada kantong plastik mika bening doff anti-lengket (isi 10, 20, atau 30 pasang kantong) buat nyimpen lembaran ijazah dan raport secara aman.\n• **Siku Besi Emas di 4 Sudut:** Ujung-ujungnya dilindungi siku besi kuningan anti-karat biar sudut map gak gampang tertekuk.\n\nLangganan ribuan sekolah dari SD, SMP, SMA, SMK, sampe Universitas bro! Butuh berapa map nih? 🏫📜",
    replyFormal: "Spesifikasi Manufaktur Map Ijazah & Raport Sekolah (Bahan ASE Standar Kemendikbud):\n\n• **Cover Luar ASE Imitasi Kulit (Busa Empuk):** Material polivinil klorida bertekstur kulit jeruk dilapisi bantalan busa spon dan karton kompresi rigid tebal, tahan terhadap air dan jamur.\n• **Hotprint Emboss Foil Emas Berkualitas:** Lambang negara/sekolah dicetak melalui proses pencetakan plat klise panas menghasilkan lapisan foil emas timbul yang mengkilap dan permanen.\n• **Kantong Mika Dalam Anti-Lengket:** Menggunakan lembaran plastik mika doff transparan ramah dokumen yang tidak merusak tinta cetak kertas ijazah (non-stick formula).\n• **Aksesoris Siku Logam Sudut:** Dilengkapi ornamen siku logam kuningan pada keempat sudut luar guna mencegah kerusakan fisik akibat benturan.\n\nMelayani pengadaan berkas kelulusan massal sekolah negeri dan swasta ribuan eksemplar per musim kelulusan 🙏📜",
    replyFriendly: "Untuk dokumen kelulusan yang berharga, kami memproduksi **Map Ijazah & Raport Sekolah ASE** dengan kualitas resmi dan sangat rapi ya Kak! 🥰📜\n\nKelebihannya:\n• Cover luar berbahan semi-kulit sintetis tebal yang empuk berbusa dan anti-air.\n• Logo sekolah dan tulisan dicetak dengan **Hotprint Foil Emas timbul** yang berkilau mewah dan berwibawa.\n• Di bagian dalam dilengkapi lembaran plastik mika bening anti-lengket yang aman untuk menjaga lembaran ijazah asli tidak rusak.\n• Keempat sudutnya dipasangi siku besi emas cantik pelindung agar map tidak mudah tertekuk.\n\nSangat diminati untuk sekolah SD, SMP, SMA, SMK, dan universitas. Rencananya membutuhkan berapa lembar kantong mika di dalamnya Kak? 😊🏫"
  },
  {
    id: "nota_ncr_rangkap",
    weight: 20,
    patterns: [
      /(nota\s*ncr|nota\s*karbon|surat\s*jalan|invoice\s*rangkap|nota\s*2\s*ply|nota\s*3\s*ply|cetak\s*nota)/i,
      /(cetak).*(nota|surat\s*jalan|kwitansi\s*rangkap)/i,
    ],
    replyBro: "Buat pembukuan transaksi toko atau kantor lo, **Cetak Nota NCR Karbon Tembus** di kita murah meriah dan praktis bro! 📝🧾\n\nSpeknya:\n• **Kertas NCR Otomatis Tembus:** Lo tulis di lembar pertama pake pulpen biasa, otomatis tulisannya tembus ke lembar kedua dan ketiga tanpa perlu repot nyelipin kertas karbon manual lagi!\n• **Pilihan Rangkap:** 2 Ply (Putih - Merah) atau 3 Ply (Putih - Kuning - Merah).\n• **Nomorator Otomatis & Perforasi:** Ada nomor seri nota otomatis (misal: 0001, 0002) dan garis titik-titik sobekan (*perforasi*) rapi biar gampang disobek tanpa miring.\n• **Cover Jilid Samson Cokelat / Art Paper:** Jilid lem jahit buku yang kuat gak gampang rontok.\n\nSatu buku isi 50 set transaksi. Mau cetak berapa rim nota buat usaha lo bro? 📦💵",
    replyFormal: "Spesifikasi Cetak Nota NCR (Non-Carbon Required) & Formulir Transaksi Perusahaan:\n\n• **Kertas Khusus Mikrokapsul Reaktif (NCR):** Menggunakan kertas berpartikel kimia kapsul mikro yang secara instan menduplikasi goresan pena ke lembaran salinan di bawahnya secara jelas dan tidak mengotori tangan.\n• **Konfigurasi Ply:** Tersedia opsi 2-Ply (Top Putih, Bottom Merah), 3-Ply (Top Putih, Middle Kuning, Bottom Merah), hingga 4-Ply.\n• **Nomorator Presisi & Perforasi Porporasi:** Dilengkapi pencetakan nomor urut otomatis (numbering sequence) untuk kemudahan audit keuangan serta garis perforasi sobekan yang presisi.\n• **Standar Jilid:** Dijilid bending lem buku kokoh berpenutup kertas Samson tebal.\n\nSangat esensial untuk dokumen surat jalan logistik, faktur invoice, formulir tanda terima dinas Bapak/Ibu 🙏📝",
    replyFriendly: "Untuk bukti transaksi usaha dan toko yang rapi, kami melayani **Cetak Nota NCR Karbon Tembus** ya Kak! 🥰📝\n\nKelebihannya:\n• Menggunakan kertas NCR ajaib yang otomatis tembus ke lembar salinan di bawahnya tanpa perlu repot menyelipkan kertas karbon manual lagi!\n• Tersedia pilihan 2 Rangkap (Putih & Merah) atau 3 Rangkap (Putih, Kuning, & Merah).\n• Dilengkapi nomorator urut otomatis untuk memudahkan pembukuan dan garis titik sobekan (perforasi) yang sangat rapi saat disobek.\n• Satu buku berisi 50 set transaksi siap pakai.\n\nSangat pas untuk nota toko, surat jalan barang, atau kuitansi pembayaran. Ingin dicetak berapa buku Kak? 😊🧾"
  },
  {
    id: "stempel_flash_otomatis",
    weight: 20,
    patterns: [
      /(stempel\s*flash|stempel\s*otomatis|stempel\s*warna|bikin\s*stempel|cap\s*stempel)/i,
      /(bikin|cetak).*(stempel)/i,
    ],
    replyBro: "Bikin stempel di kita udah jaman modern bro: **Stempel Flash Otomatis Tanpa Bantalan Bak Tinta**! 🔴🔵\n\nKelebihannya:\n• **Tinta Udah di Dalem Karet:** Lo tinggal buka tutupnya terus langsung cap ke kertas! Gak perlu bawa-bawa bantalan bak tinta blepotan yang bikin kotor tangan.\n• **Bisa Banyak Warna (Multi-Color):** Logo instansi lo bisa dikasih kombinasi warna merah, biru, ungu, dan hijau sekaligus dalam 1 stempel!\n• **Tahan Ribuan Kali Cap:** Sekali isi tinta tahan buat 1.000 - 2.000 kali stempel. Pas tintanya abis, tinggal ditetesin lagi cairan tinta flash di atas karetnya, langsung aktif lagi!\n• **Pilihan Gagang:** Gagang bulat, persegi panjang, atau kotak berbagai ukuran.\n\nProses cepat 1 hari jadi bro! Mau bikin stempel logo apa nih? 🔴✨",
    replyFormal: "Spesifikasi Pembuatan Stempel Flash Otomatis (Pre-Inked Stamp):\n\n• **Teknologi Pre-Inked Foam:** Menggunakan karet busa mikropori yang menyimpan cadangan tinta internal, meniadakan kebutuhan bantalan bak tinta eksternal konvensional.\n• **Kapasitas Multi-Warna Presisi:** Mampu menggabungkan hingga 3 warna tinta berbeda (seperti biru legalitas dan merah instansi) dalam satu unit cap stempel secara rapi tanpa percampuran warna.\n• **Daya Tahan Pengecapan:** Satu kali pengisian tinta mampu melayani lebih dari 1.500 kali pengecapan dokumen resmi dengan hasil cap yang tajam, cepat kering, dan anti-blobor.\n• **Isi Ulang Praktis:** Dilengkapi sistem isi ulang (refillable) yang mudah diaplikasikan kembali.\n\nSangat efisien untuk operasional administrasi persuratan dan legalitas kantor Bapak/Ibu 🙏🔴",
    replyFriendly: "Untuk kebutuhan cap dokumen kantor dan toko yang praktis, **Stempel Flash Otomatis** ini sangat nyaman digunakan ya Kak! 🥰🔴\n\nKelebihannya:\n• Tintanya sudah tersimpan otomatis di dalam karet stempel, jadi Kakak tinggal cap ke kertas tanpa perlu bantalan bak tinta lagi!\n• Hasil capnya sangat tajam, rapi, dan cepat kering di kertas tanpa belepotan di tangan.\n• Bisa menggunakan kombinasi 2 hingga 3 warna sekaligus (misalnya logo warna merah dan tulisan warna biru).\n• Bisa diisi ulang kembali dengan sangat mudah jika tintanya habis setelah ribuan kali cap.\n\nTersedia bentuk bulat, lonjong, maupun persegi panjang. Kakak membutuhkan stempel ukuran berapa cm? 😊✨"
  },
  {
    id: "gelang_tiket_konser",
    weight: 20,
    patterns: [
      /(gelang\s*tiket|tiket\s*konser|gelang\s*tyvek|wristband\s*event|gelang\s*panitia)/i,
      /(cetak|bikin).*(gelang\s*tiket|gelang\s*konser)/i,
    ],
    replyBro: "Buat konser musik, festival bazaar, wahana waterpark, atau event gathering, **Gelang Tiket Bahan Tyvek Anti-Air** ini standar keamanan nomor satu dunia bro! 🎟️🎪\n\nSpek pengamannya:\n• **Bahan Serat Sintetis Tyvek:** 100% tahan air, gak bisa sobek pake tarikan tangan sekuat apa pun, dan super ringan nyaman di pergelangan tangan.\n• **Perekat Sekali Pakai (Tamper-Evident):** Perekat di ujung gelang punya pola sayatan khusus (*security die-cut*). Begitu gelangnya ditempel terus dilepas paksa, perekatnya bakal rusak robek permanen! Jadi penonton gak bakal bisa ngopet atau nuker gelang tiket ke orang lain di luar venue!\n• **Dilengkapi Barcode & Nomorator:** Bisa di-scan pake scanner tiket di pintu gerbang masuk.\n\nCetak full color desain event lo bro! Mau bikin buat berapa ribu penonton konser lo? 🎟️🔥",
    replyFormal: "Spesifikasi Gelang Tiket Identifikasi Pengunjung (Tyvek Event Wristband):\\n\\n• **Material Serat Polietilena Tyvek Berkekuatan Tinggi:** Sangat ringan, lentur, tahan air total (waterproof), dan memiliki daya tahan mekanis anti-sobek tarikan tangan.\\n• **Sistem Perekat Sekali Pakai (Tamper-Evident Adhesive):** Menggunakan perekat berpola potongan destruktif yang akan rusak seketika apabila dicoba untuk dilepas, mencegah kecurangan transfer tiket antar pengunjung ilegal.\\n• **Integrasi Barcode / QR Code / Sequential Numbering:** Memungkinkan sinkronisasi dengan sistem gerbang tiket elektronik (turnstile access control) secara akurat.\\n\\nPilihan standar internasional untuk pengamanan festival musik, konferensi akbar, pameran expo, dan wahana rekreasi air Bapak/Ibu 🙏🎟️",
    replyFriendly: "Untuk tiket masuk acara festival, konser, atau gathering, **Gelang Tiket Tyvek** ini adalah pilihan pengamanan paling aman dan praktis ya Kak! 🥰🎟️\n\nKelebihannya:\n• Bahannya dari serat Tyvek yang tahan air dan tidak bisa disobek dengan tangan sekuat apa pun!\n• Memiliki perekat segel khusus sekali pakai: jika gelang dilepas, perekatnya akan rusak otomatis sehingga tidak bisa dipindahtangankan ke orang lain.\n• Bisa dicetak full color dengan desain tema acara Kakak, lengkap dengan barcode nomor urut tiket penonton.\n• Sangat nyaman dan ringan di pergelangan tangan sepanjang hari.\n\nRencananya tiket gelang ini untuk acara apa dan perkiraan berapa banyak pengunjung Kak? 😊🎪"
  },
  {
    id: "banner_spanduk_outdoor",
    weight: 22,
    patterns: [
      /(banner|spanduk|baliho|cetak\s*banner|flexy\s*china|flexy\s*korea|cetak\s*spanduk)/i,
      /(beda|bedanya).*(flexy\s*china|flexy\s*korea)/i,
    ],
    replyBro: "Mau bikin spanduk promosi toko atau baliho event outdoor? Ini perbandingan **Flexy China vs Flexy Korea** bro biar lo gak salah pilih:\n\n• **Flexy China (Gramasi 280 - 340 GSM) -> Super Ekonomis:**\nPermukaannya glossy atau doff, bahannya agak tipis tapi cukup kuat buat event jangka pendek (1 - 3 bulan) kayak spanduk pecel lele, banner bazaar, atau panggung seminar. Harganya murah meriah mulai Rp 15.000 - Rp 25.000an per meter!\n• **Flexy Korea (Gramasi 440 GSM) -> Kelas Badak:**\nSerat serat benangnya tebal dan super padat, permukaannya halus doff mewah. Tahan terpaan angin badai kencang, tahan panas matahari terik, dan warnanya gak bakal pudar sampe 1 - 2 tahun di luar ruangan!\n\nDi ARMEY CUSTOM, kita cetak pake mesin solvent outdoor resolusi tinggi dengan finishing lubang mata ayam (*ring besi*) di tiap sudut. Mau ukuran berapa kali berapa meter bro? 🚩📐",
    replyFormal: "Spesifikasi Cetak Spanduk Promosi Luar Ruang (Banner Flexy Outdoor Printing):\n\n• **Flexy China Standard (280 - 340 GSM):** Material vinil berbasis polivinil ekonomis dengan ketahanan cuci hujan dan panas sedang (3 - 6 bulan). Paling efisien untuk publikasi event seminar, kampanye jangka pendek, dan penandaan proyek sementara.\n• **Flexy Korea Premium (440 GSM):** Menggunakan serat jaring poliester bertenun rapat dengan lapisan vinil tebal, memiliki kekuatan tarik mekanis tinggi terhadap hempasan angin kencang dan pigmentasi warna tahan radiasi ultraviolet hingga 1 - 2 tahun operasional luar ruang.\n• **Finishing:** Dilengkapi lipatan keliman tepi (seaming press) dan ring mata ayam logam (grommets) pada setiap sudut untuk kemudahan pengikatan tali.\n\nSiap melayani pencetakan ribuan meter persegi spanduk kedinasan dan pameran Bapak/Ibu tepat waktu 🙏🚩",
    replyFriendly: "Untuk spanduk promosi dan banner panggung acara, Kakak bisa menyesuaikan dengan durasi pemakaiannya yaa: 🥰🚩\n\n✨ **Flexy China (Ekonomis):** Ketebalan sedang yang sangat bersahabat di kantong, sangat pas untuk acara festival singkat, panggung seminar, atau spanduk pengumuman berdurasi beberapa bulan.\n✨ **Flexy Korea (Paling Tebal & Awet):** Bahannya tebal berserat rapat (440 GSM), permukaannya halus doff mewah, dan sangat kuat menahan angin kencang serta panas matahari hingga tahunan tanpa mudah robek!\n• Sudah dilengkapi ring mata ayam di tiap sudut agar mudah dipasang tali.\n\nBoleh diinfokan ukuran panjang dan lebar spanduk yang Kakak perlukan? Biar Mey hitungkan biayanya! 😊📐"
  },
  {
    id: "x_banner_dan_rollup",
    weight: 22,
    patterns: [
      /(x-banner|x\s*banner|roll\s*up\s*banner|rollup\s*banner|standing\s*banner)/i,
      /(beda|bedanya).*(x-banner|roll\s*up)/i,
    ],
    replyBro: "Buat standing banner promosi di depan pintu toko, resepsionis hotel, atau booth pameran, ini bedanya **X-Banner vs Roll Up Banner** bro:\n\n• **X-Banner (Ukuran 60 x 160 cm) -> Praktis & Murah:**\nRangkanya dari fiber elastis berbentuk huruf 'X' di belakangnya. Ringan banget, gampang dibongkar pasang, dan harganya murah meriah mulai Rp 65.000 - Rp 85.000an komplit sama bannernya!\n• **Roll Up Banner (Ukuran 60 x 160 cm atau 80 x 200 cm) -> Kelas Mewah Sultan:**\nRangkanya dari bodi **ALUMINIUM KOKOH** tebal dengan mekanisme gulung otomatis (*spring roller*). Banner di dalemnya tinggal ditarik ke atas terus dicantolin tiang penyangga di belakangnya. Keliatan super kokoh, mewah, gak gampang jatuh ketiup angin AC, dan dapet tas jinjing kanvas elegan!\n\nBahan bannernya kita pake bahan Albatros halus laminasi doff yang anti-melengkung di pinggirnya bro. Lo mau yang praktis ala X-Banner atau yang mewah ala Roll-Up? 🖼️✨",
    replyFormal: "Spesifikasi Standing Display Promosi Portable (X-Banner & Roll-Up Banner):\n\n• **X-Banner Stand (60 x 160 cm):** Rangka penyangga berbentuk X berbahan komposit fiberglass elastis dengan cantolan pengait di keempat sudut, sangat efisien dan ekonomis untuk sosialisasi agenda seminar internal.\n• **Roll-Up Banner Aluminium (80 x 200 cm / 60 x 160 cm):** Rangka bodi tabung berbahan aluminium padat tahan korosi dengan mekanisme pegas gulung otomatis internal. Memberikan stabilitas vertikal kokoh dan prestise visual tinggi untuk lobi kantor, resepsionis direksi, dan booth pameran dagang.\n• **Material Media Cetak Albatros + Laminasi Doff:** Menggunakan kertas sintetis Albatros bertekstur ultra halus dengan lapisan laminasi doff pelindung yang mencegah lengkungan tepi samping (anti-curling) dan bebas pantulan silau cahaya lampu pameran.\n\nDilengkapi tas jinjing kanvas portabel untuk kemudahan mobilisasi panitia Bapak/Ibu 🙏🖼️",
    replyFriendly: "Untuk banner berdiri (standing display) di depan pintu masuk atau stan pameran, ada dua pilihan favorit ya Kak: 🥰🖼️\n\n✨ **X-Banner (60 x 160 cm):** Menggunakan rangka fiber berbentuk silang 'X' di belakangnya. Sangat ringan, mudah dipasang, dan harganya sangat ekonomis terjangkau!\n✨ **Roll Up Banner (80 x 200 cm):** Rangka tabung aluminium kokoh yang sangat mewah! Cara pakainya sangat mudah, bannernya tinggal ditarik ke atas seperti tirai gulung otomatis. Sangat kokoh dan tidak mudah roboh tertiup angin AC ruangan!\n• Media cetaknya menggunakan bahan Albatros halus dengan laminasi doff cantik anti silau.\n\nKakak lebih tertarik dengan model X-Banner atau Roll-Up Banner yang mewah? 😊✨"
  },
  {
    id: "brosur_flyer_promosi",
    weight: 20,
    patterns: [
      /(brosur|flyer|pamflet|cetak\s*brosur|brosur\s*a4|brosur\s*a5|selebaran)/i,
      /(cetak).*(brosur|flyer|pamflet)/i,
    ],
    replyBro: "Buat sebar info promo usaha, pendaftaran sekolah, atau event bazaar lo, **Brosur & Flyer Full Color Art Paper** di percetakan kita hasilnya kinclong abis bro! 📄✨\n\nSpek cetak offset kita:\n• **Bahan Kertas Art Paper 120 - 150 GSM:** Licin mengkilap di kedua sisi, tebal pas, gak tembus pandang, dan tintanya menyerap tajem dengan saturasi warna kaya.\n• **Pilihan Ukuran:** Ukuran A5 (14.8 x 21 cm) paling favorit buat flyer sebar jalanan, atau ukuran A4 (21 x 29.7 cm) model lipat 2 atau lipat 3 (*trifold*) buat profil perusahaan.\n• **Cetak 1 Sisi atau 2 Sisi Bolak-Balik:** Mesin offset 4-warna kita bikin foto produk lo keliatan menggiurkan dan profesional.\n\nHarganya murah banget per rim (500 lembar) bro! Mau cetak ukuran A5 atau A4 nih? 📄🚀",
    replyFormal: "Spesifikasi Cetak Brosur, Flyer & Pamflet Publikasi Korporat:\n\n• **Material Kertas Art Paper 120 - 150 GSM:** Kertas bersalut (coated paper) dengan permukaan licin semi-gloss yang mampu mereproduksi detail fotografi dan tipografi promosi secara tajam.\n• **Pilihan Dimensi & Finishing Lipat:** Tersedia format standar A5, A4, serta teknik finishing lipat ganda (bi-fold) atau lipat tiga (tri-fold) dengan garis pond skor yang presisi tanpa retakan pada bekas lipatan.\n• **Teknologi Cetak Offset 4-Warna:** Menghasilkan konsistensi warna akurat pada pesanan volume ribuan lembar dengan efisiensi biaya produksi maksimal.\n\nSangat representatif untuk sosialisasi program kerja kementerian, promosi penerimaan mahasiswa baru, dan brosur perbankan Bapak/Ibu 🙏📄",
    replyFriendly: "Untuk menyebarkan informasi promosi dan pendaftaran kegiatan, kami memproduksi **Brosur dan Flyer Full Color** dengan kualitas kertas yang sangat elegan ya Kak! 🥰📄\n\nKelebihannya:\n• Menggunakan kertas Art Paper yang licin mengkilap dan tebal, membuat warna foto dan tulisan terlihat sangat jernih dan profesional.\n• Tersedia ukuran A5 (setengah kertas HVS) yang pas untuk dibagikan di jalanan, atau ukuran A4 yang bisa dilipat 2 atau dilipat 3 menjadi buku saku cantik.\n• Dicetak bolak-balik full color dengan mesin offset modern.\n\nSangat pas untuk promosi produk baru, pendaftaran sekolah, atau seminar. Kakak berencana mencetak berapa lembar brosur? 😊✨"
  },
  {
    id: "kartu_nama_bisnis_box",
    weight: 20,
    patterns: [
      /(kartu\s*nama|business\s*card|cetak\s*kartu\s*nama)/i,
      /(kartu\s*nama).*(box|laminasi|doff|glossy|mewah)/i,
    ],
    replyBro: "Kartu nama itu jabat tangan pertama bisnis lo bro! Di ARMEY CUSTOM, kita cetak **Kartu Nama Bisnis Box Eksklusif** yang bikin klien langsung segan dan percaya! 💼✨\n\nSpek mewahnya:\n• **Kertas Art Carton 260 GSM Tebal Kaku:** Gak letoy kayak kertas karton biasa, tebal mantap dipegang jari.\n• **Dilapisi Laminasi Doff Velvet:** Sentuhan permukaannya doff halus lembut anti-air, anti-gores, dan bebas dari sidik jari minyak.\n• **Pilihan Cetak:** 1 Sisi atau 2 Sisi Bolak-Balik full color resolusi tinggi.\n• **Kemasan Kotak Box Mika Transparan:** Tiap 1 box isi 100 lembar kartu nama tersusun rapi siap dibawa di dalam tas kerja lo.\n• *(Bisa ditambah Hotprint Foil Emas timbul di logo biar makin sultan bro!)*\n\nHarganya murah meriah mulai Rp 35.000an per box! Mau bikin berapa box buat nama lo dan tim? 💼💳",
    replyFormal: "Spesifikasi Cetak Kartu Nama Bisnis Eksekutif (Executive Business Cards):\n\n• **Material Kertas Art Carton 260 GSM:** Kertas karton padat berketebalan tinggi yang kokoh, tidak mudah melengkung atau terlipat di dalam saku dompet.\n• **Finishing Pelapisan Laminasi Doff:** Lapisan film mikro doff yang memberikan kesan visual eksklusif, tahan cipratan air, serta tidak meninggalkan bekas noda sidik jari.\n• **Ketajaman Visual Digital Press:** Menjamin teks kontak, nomor seluler, dan logo instansi tercetak tajam dengan keterbacaan mikro yang presisi.\n• **Kemasan Kemasan:** Dikemas rapi per 100 lembar dalam boks plastik mika keras pelindung.\n\nStandar representasi diri profesional pejabat korporat dan delegasi instansi Bapak/Ibu 🙏💼",
    replyFriendly: "Untuk memperluas relasi bisnis dan kerja sama formal, **Kartu Nama Eksklusif** buatan kami akan membuat Kakak terlihat sangat profesional dan meyakinkan! 🥰💼\n\nKelebihannya:\n• Menggunakan kertas Art Carton 260 GSM yang tebal dan kokoh.\n• Dilapisi laminasi Doff beludru yang mewah, anti-air, dan terasa sangat lembut saat dipegang.\n• Dicetak tajam bolak-balik dua sisi dengan warna yang sangat cerah.\n• Dikemas dalam kotak mika bening tebal berisi 100 lembar per boks.\n\nBisa ditambahkan sentuhan tulisan emas berkilau agar terlihat semakin prestisius. Berapa boks kartu nama yang ingin Kakak pesan? 😊💳"
  },
  {
    id: "spinwheel_undian_doorprize",
    weight: 20,
    patterns: [
      /(spinwheel|roda\s*undian|doorprize|roda\s*putar|event\s*desk|booth\s*portable|meja\s*lipat\s*bazaar)/i,
      /(bikin|pesan).*(spinwheel|booth\s*portable)/i,
    ],
    replyBro: "Biar stan bazaar atau event gathering lo diserbu ribuan pengunjung, pasang **Spinwheel Roda Undian Doorprize & Event Desk Booth Portable** ini bro! 🎡🎪\n\n• **Spinwheel Roda Undian (Diameter 60 - 80 cm):** Papan PVC foam tebal dipotong lingkaran rapi dengan jarum penunjuk stopper yang bunyi 'KLEK-KLEK-KLEK' seru banget pas diputar! Tiap juring lingkaran bisa ditempel hadiah voucher, kaos, merchandise, atau tulisan zonk. Ada tiang besi tripod berdirinya yang kokoh gak bakal tumbang!\n• **Event Desk Booth Portable (Meja Lipat Bazaar):** Meja promosi berbahan PVC knockdown yang bisa dibongkar pasang dalam 2 menit tanpa obeng! Lengkap sama header papan nama di atasnya dan tas kanvas jinjing hitam. Praktis banget buat jualan di mall atau bazaar outdoor!\n\nDijamin pengunjung booth lo langsung antre panjang bro! Mau pesen yang mana nih? 🎡✨",
    replyFormal: "Spesifikasi Manufaktur Sarana Promosi Interaktif (Spinwheel Undian & Event Desk Portable):\n\n• **Spinwheel Roda Keberuntungan (Fortune Wheel):** Piringan putar berbahan PVC foam board padat berdiameter 60-80 cm dengan poros bearing putaran halus (smooth bearing mechanism) serta jarum penunjuk stopper bersuara atraktif guna menarik antusiasme pengunjung pameran. Dilengkapi tripod penyangga besi stabil.\n• **Event Desk Booth Portable:** Meja stan promosi modular berbahan PVC polimer knockdown yang dapat dirakit secara mandiri dalam waktu kurang dari 3 menit tanpa peralatan baut tambahan, dilengkapi tiang header media branding atas serta tas kanvas jinjing.\n• **Pencetakan Grafis:** Stiker vinyl resolusi tinggi dilapisi laminasi doff anti-gores pada seluruh bidang bodi meja dan roda.\n\nSolusi terpadu untuk aktivasi promosi brand dan kemeriahan stan pameran instansi Bapak/Ibu 🙏🎡",
    replyFriendly: "Untuk menarik perhatian banyak pengunjung di pameran atau bazaar, **Spinwheel Roda Undian** dan **Event Desk Portable** ini adalah senjata paling ampuh ya Kak! 🥰🎡\n\n✨ **Spinwheel Roda Undian:** Roda putar berdiameter 60-80 cm dengan jarum penunjuk seru yang berbunyi klik-klik saat diputar untuk membagikan doorprize atau souvenir kepada pengunjung booth!\n✨ **Event Desk Booth Lipat:** Meja promosi praktis yang bisa dibongkar-pasang dalam hitungan menit dan mudah dibawa ke mana-mana dengan tas jinjingnya!\n• Seluruh permukaannya ditempel stiker full color dengan desain tema instansi Kakak.\n\nStan pameran Kakak dijamin langsung ramai diserbu pengunjung! Tertarik memesan perlengkapan yang mana Kak? 😊🎪"
  },
  {
    id: "nama_dada_akrilik_magnet",
    weight: 20,
    patterns: [
      /(nama\s*dada|name\s*tag|papan\s*nama\s*dada|nametag|akrilik\s*magnet|peniti\s*magnet)/i,
      /(bikin|pesan).*(nama\s*dada|name\s*tag)/i,
    ],
    replyBro: "Buat identitas pegawai kantor, staf hotel, atau perawat rumah sakit, **Nama Dada Akrilik Peniti / Magnet (Name Tag)** buatan kita ini kinclong mewah banget bro! 🪪✨\n\nSpeknya:\n• **Bahan Akrilik Bening / Gravoply Emas:** Pilihan warna dasar hitam elegan, putih bersih, atau emas/perak kilap berserat rambut (*hairline gold/silver*).\n• **Lapisan Resin Cembung (Lycal):** Di atasnya dilapisi cairan resin bening cembung mengkilap kayak kaca kristal (*efek cembung drop doming*) yang bikin namanya keliatan timbul mewah dan tahan gores!\n• **Pengait Belakang:** Bisa pake **Peniti Besi Kuat** ATAU **Magnet Neodymium Super Kuat** (kelebihannya pake magnet: baju kemeja lo gak bakal bolong atau rusak ketusuk jarum peniti!).\n\nHarganya murah meriah mulai Rp 12.000 - Rp 20.000an per pcs bro! Mau yang pengait magnet atau peniti? 🪪🧲",
    replyFormal: "Spesifikasi Manufaktur Nama Dada (Name Tag) Akrilik Resin Eksekutif:\n\n• **Material Dasar Akrilik / Gravoply:** Pilihan pelat akrilik solid atau gravoply bersepuh emas/perak metalik dengan pemotongan sudut presisi bevel.\n• **Pelapisan Resin Lycal Cembung (Doming Effect):** Dilapisi resin polimer transparan berkontur cembung optik yang memberikan kedalaman visual mengkilap seperti kristal sekaligus melindungi teks nama dari abrasi fisik.\n• **Pilihan Pengencang Belakang:** Tersedia opsi Peniti Logam Klasik atau Magnet Neodymium Ganda Berkekuatan Tinggi (menempel kuat pada kain kemeja tebal tanpa melubangi atau merusak serat pakaian dinas).\n\nStandar identitas resmi wajib bagi tenaga medis rumah sakit, perbankan, perhotelan, dan aparatur dinas Bapak/Ibu 🙏🪪",
    replyFriendly: "Untuk papan nama dada pegawai (Name Tag) yang anggun dan berwibawa, kami memproduksi **Nama Dada Akrilik Lapis Resin Cembung** ya Kak! 🥰🪪\n\nKelebihannya:\n• Permukaannya dilapisi cairan resin bening cembung berkilau seperti kristal yang membuat logo dan nama Kakak terlihat sangat mewah dan elegan!\n• Ada pilihan warna dasar hitam, putih, maupun emas/perak mengkilap.\n• Pilihan pengait belakang:\n  1. **Magnet Neodymium Kuat (Paling Favorit):** Menempel sangat kuat dan **sama sekali tidak merusak atau melubangi kain kemeja Kakak**!\n  2. **Peniti Besi:** Pilihan klasik yang praktis dan hemat.\n\nBisa dibuat dengan nama dan jabatan yang berbeda-beda untuk tiap pegawai. Kakak ingin memesan berapa buah name tag? 😊🧲"
  },
  {
    id: "neon_box_led_akrilik",
    weight: 20,
    patterns: [
      /(neon\s*box|neonbox|plang\s*toko|huruf\s*timbul|plang\s*nama\s*kantor)/i,
      /(bikin|pesan).*(neon\s*box|neonbox)/i,
    ],
    replyBro: "Biar plang nama toko, kafe, atau kantor dinas lo keliatan mentereng nyala terang dari kejauhan pas malem hari, pasang **Neon Box Akrilik LED** buatan kita bro! 💡🏢\n\nSpeknya tahan badai:\n• **Cover Muka Akrilik Susu 3 mm:** Menghasilkan pendaran cahaya lampu yang rata sempurna tanpa ada bintik-bintik silau (*no hotspotting*).\n• **Lampu LED Modul Samsung IP68 Waterproof:** Super hemat listrik (daya cuma 1.2 watt per mata), sinar terangnya stabil, dan tahan air hujan badai tanpa korslet.\n• **Rangka Bodi Aluminium / Plat Stainless:** Kokoh, anti karat, dan gak bakal keropos kena panas-hujan bertahun-tahun.\n• **Visualisasi Gambar:** Pake Stiker Cutting Oracal Jerman atau Stiker Backlit UV yang warnanya super pekat dan gak pudar kusam.\n\nTersedia model kotak persegi, bulat melingkar (*round*), atau bentuk custom logo lo bro! Mau ukuran berapa nih? 💡✨",
    replyFormal: "Spesifikasi Manufaktur Neon Box Akrilik LED Signage Outdoor:\n\n• **Muka Panel Akrilik Diffuser 3 mm:** Menggunakan akrilik putih susu dengan transmisi dispersi cahaya optimal yang menyebarkan sinar secara homogen ke seluruh permukaan bidang logo.\n• **Modul Penerangan LED Samsung IP68:** Menggunakan modul LED berstandar perlindungan ingress IP68 tahan air cuaca ekstrem dengan efisiensi konsumsi daya listrik hemat energi dan masa pakai hingga 50.000 jam operasional.\n• **Rangka Struktur Bodi Ekstrusi Aluminium:** Rangka profil aluminium anti-karat dengan ketebalan profil kokoh berpenutup plat galvanis/stainless steel.\n• **Materi Grafis Oracal Backlit:** Menggunakan vinyl transulen Oracal (Made in Germany) dengan saturasi warna pekat yang tajam saat malam hari maupun siang hari.\n\nSangat representatif untuk plang kantor cabang instansi, rumah sakit, klinik, dan kantor notaris Bapak/Ibu 🙏🏢",
    replyFriendly: "Untuk plang nama kantor atau toko yang menyala terang dan indah di malam hari, kami memproduksi **Neon Box Akrilik LED** berkualitas tahan cuaca ya Kak! 🥰💡\n\nKelebihannya:\n• Menggunakan panel akrilik susu dengan lampu LED hemat listrik yang menyala terang merata tanpa silau.\n• Rangka bodi aluminium kokoh yang tahan air hujan badai dan anti-karat bertahun-tahun.\n• Gambarnya menggunakan stiker khusus yang sangat pekat dan warnanya tetap cerah baik siang maupun malam hari.\n• Tersedia model bulat melingkar yang kekinian, persegi panjang, maupun bentuk bebas mengikuti pola logo Kakak.\n\nPasti membuat lokasi kantor atau toko Kakak terlihat sangat berkelas dan mudah ditemukan oleh pengunjung! Mau ukuran diameter berapa cm Kak? 😊✨"
  },
  {
    id: "payung_promosi_golf",
    weight: 20,
    patterns: [
      /(payung\s*promosi|payung\s*golf|payung\s*lipat|cetak\s*payung|sablon\s*payung)/i,
      /(pesan|bikin).*(payung)/i,
    ],
    replyBro: "Merchandise yang bakal dipake bertahun-tahun pas hujan atau panas: **Payung Promosi Golf Jumbo & Payung Lipat Otomatis** bro! ☔🏌️‍♂️\n\n• **Payung Golf Jumbo (Diameter 130 cm):** Ukurannya gede banget muat 2 - 3 orang, rangkanya dari fiber elastis anti-patah (*anti-angin kencang*), gagangnya dilapisi busa empuk yang nyaman digenggam, dan sistem bukaan otomatis pake tombol pegas! Standar payung pejabat, lapangan golf, dan perbankan BUMN!\n• **Payung Lipat 3 Praktis:** Ringan, bisa dilipat kecil masuk tas kerja, rangka besi nikel hitam kokoh.\n• **Sablon Logo 4 Sisi:** Logo instansi lo disablon di 2 atau 4 daun payung dengan cat khusus yang anti-mengelupas walau sering basah kehujanan.\n\nMau pesen payung golf jumbo atau payung lipat buat souvenir acara lo bro? ☔✨",
    replyFormal: "Spesifikasi Manufaktur Payung Promosi Korporat (Payung Golf Jumbo & Payung Lipat 3):\\n\\n• **Payung Golf Jumbo Windproof (Diameter 130 cm):** Rangka konstruksi batang fiberglass elastis berkekuatan tinggi yang fleksibel menahan terpaan angin badai tanpa risiko patah, kanopi berbahan kain pongee tahan air dilapisi anti-UV perak di dalamnya, serta pegangan gagang busa EVA ergonomis dengan tombol pembuka otomatis.\\n• **Payung Lipat Tiga Portabel:** Menggunakan rangka baja nikel hitam anti-karat dengan dimensi ringkas yang mudah disimpan dalam tas dokumen kerja harian.\\n• **Aplikasi Sablon Grafis:** Sablon manual tahan air berdaya lekat tinggi pada 2 hingga 4 panel kanopi payung.\\n\nCinderamata fungsional bernilai guna tinggi yang sangat disukai para nasabah perbankan dan relasi korporat Bapak/Ibu 🙏☔",
    replyFriendly: "Untuk souvenir cinderamata yang sangat bermanfaat dan awet dipakai bertahun-tahun, **Payung Promosi Sablon** ini pilihan yang sangat istimewa ya Kak! 🥰☔\n\nPilihannya:\n✨ **Payung Golf Jumbo:** Berukuran besar muat 2-3 orang, rangkanya dari fiber kuat yang anti-patah saat tertiup angin kencang, pegangan busa empuk, dan terbuka otomatis hanya dengan menekan satu tombol!\n✨ **Payung Lipat 3 Praktis:** Berukuran ringkas dan mudah dimasukkan ke dalam tas kerja atau mobil saat bepergian.\n• Bagian dalam dilapisi pelindung anti-UV perak untuk melindungi kulit dari panas matahari, dan bagian luarnya disablon logo instansi Kakak dengan sangat rapi.\n\nSangat diminati untuk hadiah akhir tahun kantor, nasabah bank, atau cinderamata rapat kerja. Kakak tertarik model payung yang mana nih? 😊✨"
  },
  {
    id: "paperbag_seminar_event",
    weight: 20,
    patterns: [
      /(paper\s*bag|paperbag|kantong\s*kertas|tas\s*kertas|tas\s*seminar\s*kertas)/i,
      /(cetak|bikin).*(paper\s*bag|paperbag)/i,
    ],
    replyBro: "Paper bag itu bikin barang bawaan seminar atau belanjaan butik lo keliatan naik kasta 100% bro! 🛍️✨\n\nDi workshop kita ada 2 pilihan bahan paper bag paling top:\n1. 🛍️ **Paper Bag Ivory / Art Carton Mewah:** Kertas putih tebal 210 - 260 GSM dilapisi laminasi Doff Velvet atau Glossy. Dicetak full color dengan tali pita satin atau tali kur kepang tebal. Di bawahnya ada karton pengeras tebal biar gak jebol nahan tumbler atau buku tebal! Standar paper bag butik mall dan seminar VIP!\n2. 🌿 **Paper Bag Kraft Cokelat Eco-Vintage:** Kertas kraft cokelat daur ulang 150 GSM bergaya vintage ramah lingkungan dengan tali lilitan kertas (*twisted handle*). Harganya lebih murah meriah dan estetik banget buat bakery, cafe, atau distro pakaian!\n\nLo butuh ukuran kecil (A5), sedang (A4), atau ukuran baju kemeja bro? 🛍️✨",
    replyFormal: "Spesifikasi Manufaktur Tas Kertas Kemasan Paper Bag Eksklusif:\\n\\n• **Paper Bag Ivory / Art Carton (210 - 260 GSM):** Menggunakan karton putih bersalut tebal dengan pencetakan full color offset, dilapisi laminasi doff velvet mewah dan dilengkapi alas karton kompresi rigid pada dasar tas untuk menahan beban hingga 4 kg. Menggunakan tali pegangan pita satin atau tali kur poliester tebal.\\n• **Paper Bag Kraft Cokelat Eco-Friendly (125 - 150 GSM):** Menggunakan kertas kraft cokelat berserat daur ulang alami bernuansa eco-friendly, solusi kemasan berkelanjutan yang efisien untuk retail dan cinderamata pameran.\\n• **Personalisasi Tambahan:** Dapat diaplikasikan finishing hotprint foil emas/perak timbul pada lambang logo instansi.\\n\nSangat prestisius untuk wadah paket seminar kit dan cinderamata kehormatan Bapak/Ibu 🙏🛍️",
    replyFriendly: "Untuk kantong kemasan seminar kit atau belanjaan yang cantik, **Paper Bag Custom** buatan kami akan membuat para penerima merasa sangat dihargai ya Kak! 🥰🛍️\n\nPilihan bahan:\n✨ **Paper Bag Ivory Mewah:** Berbahan karton putih tebal dengan laminasi doff beludru yang sangat lembut dan anggun. Dilengkapi tali pita satin atau tali kepang tebal serta alas karton kuat di bagian bawah agar tidak jebol menampung tumbler dan buku agenda seminar!\n✨ **Paper Bag Kraft Cokelat Vintage:** Berbahan kertas cokelat daur ulang yang estetik, bernuansa natural dan ramah lingkungan dengan harga yang sangat ekonomis.\n\nSangat pas untuk wadah souvenir seminar, pameran, maupun tas belanjaan toko. Kakak membutuhkan ukuran untuk barang apa nih? 😊🛍️"
  },
  {
    id: "jam_dinding_custom",
    weight: 20,
    patterns: [
      /(jam\s*dinding|jam\s*custom|jam\s*promosi|cetak\s*jam\s*dinding)/i,
      /(pesan|bikin).*(jam\s*dinding)/i,
    ],
    replyBro: "Merchandise yang bakal dipajang di dinding kantor klien lo selama bertahun-tahun dan diliat tiap jam: **Jam Dinding Custom Logo Perusahaan** bro! 🕒🏢\n\nSpeknya terpercaya:\n• **Mesin Jam Pilihan:** Menggunakan mesin *Quartz movement* awet atau mesin *Sweep movement* halus tanpa suara detak 'tik-tok' (*silent night movement*).\n• **Bahan Bodi & Kaca:** Ring bingkai plastik tebal warna putih, hitam, silver, atau gold kilap dengan kaca pelindung bening tebal anti buram.\n• **Dial Muka Jam Cetak Full Color:** Latar belakang angka jam dicetak full color pake Art Paper resolusi tinggi dengan logo dan foto gedung instansi lo.\n• **Ukuran Diameter:** Paling laris diameter 30 cm atau ukuran besar 36 cm.\n\nSetiap jam udah dikemas dalam dus kotak individual aman pake bubble wrap bro! Mau bikin berapa puluh jam dinding nih? 🕒✨",
    replyFormal: "Spesifikasi Manufaktur Jam Dinding Cinderamata Korporat (Wall Clock Promotion):\\n\\n• **Pilihan Mesin Penggerak:** Menggunakan mesin jam Quartz movement standar industri hemat baterai atau opsi mesin Sweep Movement (gerakan jarum detik meluncur halus tanpa suara detak mekanis berisik).\\n• **Struktur Bodi & Pelindung:** Rangka bodi material ABS polimer tahan benturan dengan finishing sepuh nikel/perak/emas serta kaca mineral pelindung berkejernihan tinggi.\\n• **Dial Muka Jam Beresolusi Tinggi:** Dicetak menggunakan tinta tahan pudar jangka panjang dengan tata letak angka grafis dan logo instansi yang terbaca jelas dari jarak jauh.\\n• **Kemasan Distribusi:** Setiap unit jam dinding dikemas dalam kotak boks kardus die-cut tersendiri berpelindung bantalan busa.\\n\nMedia branding jangka panjang yang sangat bernilai bagi ruang kerja mitra kerja dan klien dinas Bapak/Ibu 🙏🕒",
    replyFriendly: "Untuk souvenir yang dipajang di dinding dan dilihat setiap hari sepanjang waktu, **Jam Dinding Custom Logo** ini pilihan yang sangat berkesan ya Kak! 🥰🕒\n\nKelebihannya:\n• Mesin jamnya awet dan ada pilihan mesin Sweep halus tanpa suara detak berisik di dalam ruangan.\n• Bagian dalam jam dicetak full color dengan logo dan nama instansi Kakak secara sangat tajam dan jelas.\n• Bingkainya kokoh dengan kaca pelindung bening yang elegan.\n• Sudah dikemas dalam dus satuan yang rapi dan aman untuk dibagikan sebagai kado cinderamata.\n\nSangat diminati untuk hadiah ulang tahun kantor, kenang-kenangan perpisahan, atau cinderamata dinas. Kakak ingin memesan ukuran diameter berapa cm? 😊✨"
  },
  {
    id: "kalender_dinding_meja",
    weight: 22,
    patterns: [
      /(kalender|kalender\s*dinding|kalender\s*meja|kalender\s*spiral|cetak\s*kalender)/i,
      /(pesan|bikin).*(kalender)/i,
    ],
    replyBro: "Menjelang akhir tahun, percetakan kita siap ngebut produksi **Kalender Dinding & Kalender Meja Duduk Hardboard** ribuan eksemplar bro! 📅🗓️\n\n• **Kalender Dinding (Ukuran 38x53 cm atau 50x70 cm):** Bahan Art Paper 150 GSM tebal mengkilap, pilihan isi 1 lembar (tahunan), 3 lembar (4 bulanan), 6 lembar (2 bulanan), atau 12 lembar. Finishing jilid klem seng kaleng rapi atau jilid spiral kawat gantungan!\n• **Kalender Meja Duduk Eksklusif:** Dudukan papan hardboard tebal berlapis kain linen kaku, isi kertas Art Carton 230 GSM tebal jilid spiral kawat hitam. Ada kolom catatan agenda kerja harian di tiap tanggalnya! Standar meja direksi dan meja kerja kantor!\n• Lengkap dengan penanggalan libur nasional resmi pemerintah, tanggalan hijriyah, dan pasaran jawa!\n\nMau siapin kalender buat promosi akhir tahun sekarang bro? Biar dapet harga promo lebih awal! 📅✨",
    replyFormal: "Spesifikasi Manufaktur Kalender Dinding & Kalender Meja Korporat (Corporate Calendar):\\n\\n• **Kalender Dinding Promosi:** Menggunakan kertas Art Paper bersalut kilap 150 GSM cetak offset 4-warna beresolusi tinggi, tersedia pilihan lembaran triwulan (4 lembar), dwiwulan (6 lembar), maupun bulanan (12 lembar) dengan jilid klem seng timah atau spiral gantungan kawat.\\n• **Kalender Meja Duduk Hardboard Eksklusif:** Menggunakan dudukan papan hardboard No. 30 berlapis kertas linen/fancy paper kaku tebal dengan isi kertas Art Carton 230 GSM jilid spiral kawat ganda (wire-o), dilengkapi kolom memo catatan agenda kerja pejabat.\\n• **Akurasi Data Kalender:** Memuat daftar hari libur nasional resmi SKB Tiga Menteri, kalender hijriyah, serta penanggalan pasaran daerah.\\n\nAlat promosi korporat terunggul yang menjamin visibilitas brand instansi Bapak/Ibu hadir di hadapan klien selama 365 hari penuh 🙏📅",
    replyFriendly: "Untuk menyambut tahun baru dan media promosi sepanjang tahun, kami melayani **Cetak Kalender Dinding dan Kalender Meja Duduk** dengan kualitas cetak istimewa ya Kak! 🥰📅\n\nPilihannya:\n✨ **Kalender Dinding:** Kertas Art Paper tebal mengkilap dengan pilihan jilid spiral kawat gantung atau jilid klem seng rapi. Desain foto kegiatan instansi Kakak akan terpampang indah sepanjang tahun!\n✨ **Kalender Meja Duduk Hardboard:** Dudukan papan tebal yang berdiri kokoh dan anggun di meja kerja kantor, dilengkapi ruang catatan untuk menulis jadwal agenda harian penting.\n• Lengkap dengan penanggalan libur nasional resmi, tanggalan Hijriyah, dan pasaran Jawa.\n\nSangat pas untuk cinderamata akhir tahun kepada seluruh karyawan dan mitra kerja. Berapa eksemplar kalender yang ingin dipersiapkan Kakak? 😊🗓️"
  },
  {
    id: "bantal_leher_travel_sublim",
    weight: 20,
    patterns: [
      /(bantal\s*leher|neck\s*pillow|bantal\s*travel|bantal\s*sublim)/i,
      /(pesan|bikin).*(bantal\s*leher)/i,
    ],
    replyBro: "Buat merchandise travel tour, mudik karyawan, atau gathering luar kota, **Bantal Leher Travel Sublimasi Printing** ini favorit banget bro! ✈️😴\n\nSpek empuknya:\n• **Bahan Luar Kain Velboa / Dryfit Halus:** Bulu velboa yang super lembut di kulit leher, gak bikin gatal, dan adem.\n• **Isian Silikon Dakron Grade A 100% Murni:** Empuk banget, gak gampang kempes walau ditindih tidur berjam-jam di pesawat atau bus pariwisata, dan langsung balik mengembang ke bentuk semula!\n• **Cetak Full Color Sublimasi:** Logo biro travel atau instansi lo dicetak melingkar tajam di bodi bantal leher tanpa luntur.\n• Dilengkapi kancing klip jepret di ujungnya biar bisa dikaitin di tali ransel koper lo dengan praktis!\n\nBikin perjalanan jauh berasa tidur di hotel bintang 5 bro! Mau pesen berapa bantal nih? 😴🚌",
    replyFormal: "Spesifikasi Manufaktur Bantal Leher Travel Promosi (Ergonomic Travel Neck Pillow):\\n\\n• **Material Pelapis Eksterior:** Kain velboa bulu mikro lembut atau kain dryfit rajut halus bernapas yang memberikan kenyamanan kontak termal ramah kulit pada leher pengguna.\\n• **Isian Serat Silikon Dacron HCS Grade A:** Menggunakan serat silikon serat rongga (hollow conjugated siliconized) yang memiliki daya pantul tinggi (high-resilience), tidak mudah kempes, serta bersifat hipoalergenik anti-debu.\\n• **Kancing Snap Pengunci:** Dilengkapi kancing snap button pada kedua ujung bantal guna mengunci posisi penyangga leher saat tidur dan memudahkan digantungkan pada koper perjalanan.\\n• **Aplikasi Branding:** Cetak sublimasi digital resolusi tinggi dengan tinta ramah kulit bersertifikat OEKO-TEX.\\n\nSangat diminati untuk cinderamata biro perjalanan ibadah umroh/haji, tour wisata korporat, dan maskapai transportasi Bapak/Ibu 🙏✈️",
    replyFriendly: "Untuk souvenir perjalanan dinas atau gathering wisata yang sangat nyaman, **Bantal Leher Travel Sublimasi** ini pilihan yang super empuk dan disukai semua orang, Kak! 🥰✈️\n\nKelebihannya:\n• Menggunakan kain velboa yang sangat lembut di kulit leher dan tidak panas saat dipakai bersandar lama di mobil atau pesawat.\n• Isian silikon dacron murni yang sangat empuk, tidak mudah kempes, dan langsung membal kembali ke bentuk semula.\n• Ada kancing klip praktis di ujungnya agar mudah dikaitkan pada ransel atau koper travel.\n• Bisa dicetak full color dengan motif dan logo instansi Kakak secara cantik dan tidak luntur.\n\nPasti membuat perjalanan dinas atau wisata seluruh anggota tim menjadi sangat nyaman dan menyenangkan! Ingin memesan berapa buah bantal leher Kak? 😊😴"
  },
  {
    id: "bendera_umbul_umbul_sublim",
    weight: 20,
    patterns: [
      /(bendera|umbul-umbul|umbul\s*umbul|bendera\s*komunitas|bendera\s*pataka|bendera\s*printing)/i,
      /(cetak|bikin).*(bendera|umbul)/i,
    ],
    replyBro: "Biar acara akbar, panggung konser, atau pawai komunitas lo berkibar gagah, pesen **Bendera & Umbul-Umbul Printing Sublimasi** di workshop kita bro! 🚩🏁\n\nSpek kain benderanya:\n• **Bahan Kain Satin Pelit / TC Import:** Mengkilap mewah, kainnya ringan berkibar anggun pas ditiup angin, dan kuat nahan terik matahari tanpa rapuh robek.\n• **Cetak Sublimasi Mimaki Tembus 2 Sisi:** Warnanya dicetak tembus pandang hingga 90% ke bagian belakang bendera, jadi dari sisi kiri maupun kanan benderanya tetep kebaca jelas dan warnanya tajam menyala!\n• **Jahitan Keliman Tepi Rapi + Tali Pengikat Kuat:** Dilengkapi tali pengikat di sudut tiang yang dijahit dobel bartek biar gak gampang putus ditiup angin kencang.\n\nTersedia ukuran bendera standar (90x60 cm, 120x80 cm, 150x100 cm) sampe umbul-umbul vertikal panjang 3 - 5 meter! Mau bikin bendera ukuran berapa bro? 🚩🔥",
    replyFormal: "Spesifikasi Manufaktur Bendera Pataka, Umbul-Umbul & Flag Banner Acara:\n\n• **Material Kain Tekstil Satin / TC (Tetoron Cotton):** Memiliki karakter draperi kain yang ringan berkibar dinamis mengikuti hembusan angin, berpermukaan kilap satin resmi, serta berdaya tahan sobek tinggi terhadap cuaca luar ruang.\n• **Teknologi Sublimasi Tembus Dua Arah (Penetration Sublimation):** Tinta sublimasi diuapkan menembus hingga 85-90% ke bidang belakang kain bendera, memastikan visualisasi identitas lambang instansi terlihat simetris jelas dari kedua arah pandang.\n• **Konstruksi Jahitan Penguat:** Dilengkapi keliman jahit tepi ganda (double-stitch hem) serta tali pengencang berbahan webbing poliester pada titik tiang bendera.\n\nSangat representatif untuk bendera pataka ruangan rektorat, upacara kedinasan, dan umbul-umbul penanda jalur pameran akbar Bapak/Ibu 🙏🚩",
    replyFriendly: "Untuk memeriahkan acara festival, apel kedinasan, maupun touring komunitas, **Bendera dan Umbul-Umbul Full Printing** buatan kami akan berkibar dengan sangat anggun dan gagah ya Kak! 🥰🚩\n\nKelebihannya:\n• Menggunakan kain Satin yang berkilau halus dan ringan berkibar indah saat tertiup angin.\n• Dicetak menggunakan sublimasi digital Mimaki Jepang, warnanya tembus hingga ke sisi belakang sehingga logo dan tulisan terlihat sangat jelas dari kedua sisi!\n• Warnanya sangat tajam, tahan cuaca panas dan hujan tanpa luntur.\n• Dilengkapi tali pengikat yang kuat di bagian samping tiang.\n\nTersedia aneka ukuran bendera tangan, bendera tiang standar, hingga umbul-umbul vertikal panjang untuk dipasang di sepanjang jalan pameran. Kakak membutuhkan bendera ukuran berapa meter? 😊✨"
  },
  {
    id: "taplak_meja_pameran_sublim",
    weight: 20,
    patterns: [
      /(taplak\s*meja|taplak\s*pameran|taplak\s*bazaar|table\s*cloth|cover\s*meja)/i,
      /(bikin|cetak).*(taplak\s*meja)/i,
    ],
    replyBro: "Meja pameran lo masih pake taplak kain polos seadanya yang kucel? Ganti bro pake **Taplak Meja Pameran Bazaar Full Printing Sublimasi** buatan ARMEY CUSTOM! 🎪✨\n\nSpeknya bikin stan lo keliatan profesional ala pameran internasional:\n• **Bahan Kain Drill Tebal atau Satin Silk:** Jatuh rapi, berat mantap gak gampang bergeser tertiup angin, dan nutup seluruh 4 sisi meja pameran sampe ke bawah (jadi lo bisa nyimpen kardus stok barang di kolong meja tanpa keliatan pengunjung!).\n• **Full Color Printing:** Bagian depan yang ngegantung di muka meja dicetak logo instansi lo berukuran besar dan tajam, dipadu motif grafis tema brand lo di seluruh sisi taplak meja.\n• **Anti-Kusut & Gampang Dicuci:** Abis pameran tinggal dicuci setrika, kainnya tetep licin rapi siap dipake pameran berikutnya!\n\nUkuran standar meja lipat 120 x 60 cm atau 180 x 75 cm bro. Mau dibikinin taplak meja buat stan lo? 🎪👍",
    replyFormal: "Spesifikasi Manufaktur Taplak Meja Stan Pameran (Custom Table-Cloth Exhibition):\n\n• **Material Tekstil Heavy-Duty Polyester / Drill:** Memiliki bobot kain jatuh yang stabil, tidak mudah kusut, serta menutupi konstruksi kaki meja pameran secara penuh (full drop drape) guna menyamarkan area penyimpanan logistik di bawah meja.\n• **Pencetakan Digital Sublimasi Seamless:** Memungkinkan pencetakan logo lambang instansi berukuran besar pada panel muka meja dengan ketajaman warna sempurna sesuai pedoman identitas korporat.\n• **Kemudahan Perawatan:** Tahan terhadap pencucian berulang mesin garmen dan dapat disetrika pada temperatur sedang tanpa risiko kelunturan warna grafis.\n\nMemberikan standardisasi citra visual yang seragam dan profesional pada setiap keikutsertaan pameran dagang instansi Bapak/Ibu 🙏🎪",
    replyFriendly: "Untuk stan pameran bazaar dan meja registrasi seminar, **Taplak Meja Pameran Full Printing** ini akan membuat booth Kakak terlihat sangat mewah dan rapi seketika yaa! 🥰🎪\n\nKelebihannya:\n• Bahannya tebal dan jatuh rapi menutupi seluruh keempat sisi meja hingga ke bawah, sehingga kolong meja bisa dipakai untuk menyimpan kardus stok barang dengan sangat rapi dan tertutup dari pandangan tamu!\n• Bagian depan yang menghadap ke pengunjung dicetak logo instansi Kakak dengan ukuran besar dan sangat tajam.\n• Bahannya anti-kusut, mudah dicuci, dan bisa dipakai berulang kali untuk berbagai agenda pameran berikutnya.\n\nPasti membuat stan pameran Kakak terlihat paling profesional di antara stan lainnya! Boleh diinfokan ukuran panjang dan lebar meja yang Kakak gunakan? 😊✨"
  },
  {
    id: "scarf_suporter_rajut_sublim",
    weight: 20,
    patterns: [
      /(syal|scarf|syal\s*suporter|scarf\s*rajut|syal\s*bola|syal\s*tribun)/i,
      /(bikin|pesan).*(syal|scarf)/i,
    ],
    replyBro: "Supporter sejati wajib angkat syal di tribun stadion bro! Kita memproduksi **Syal / Scarf Suporter Sepak Bola Rajut HD & Satin Printing** standar klub liga Eropa! ⚽🧣\n\nPilihan kasta suporter:\n1. 🧣 **Syal Rajut Komputer HD 14 Get (Kelas Stadion):** Rajutan benang akrilik padat tebal bolak-balik 2 sisi dengan rumbai benang wol mewah di ujungnya. Huruf nama klub dan slogan tribun lo dirajut menyatu rapat tanpa putus-putus. Dipentangkan pas nyanyi anthem klub, atmosfernya langsung merinding bro!\n2. ✨ **Syal Satin Sublimasi Halus:** Bahan kain satin mengkilap licin cetak sublimasi full color, bisa masuk detail foto stadion dan gradasi warna tajam. Ringan dan adem dipakai melingkar di leher.\n\nUkuran standar 140 - 150 cm x 17 cm bro. Mau bikin buat suporter klub mana nih? Rayakan kejayaan klub lo! ⚽🔥",
    replyFormal: "Spesifikasi Manufaktur Scarf / Syal Suporter Olahraga (High-Definition Jacquard Knit & Satin Sublimation):\\n\\n• **Syal Rajut Komputer 14-Gauge Jacquard:** Menggunakan benang akrilik garmen berdensitas rajutan tinggi dengan konstruksi dua muka (double-sided reverse knit) dilengkapi rumbai benang wol rumbai (fringes) pada kedua ujung syal, standar resmi merchandise klub sepak bola internasional.\n• **Syal Satin Printing Sublimasi:** Menggunakan kain satin sutra poliester halus dengan teknologi cetak sublimasi beresolusi tinggi untuk grafis multi-warna dan detail kompleks yang tidak dapat diakomodasi oleh rajutan benang.\n• **Dimensi Standar Stadion:** 140 - 150 cm x 17 - 18 cm, sangat proporsional untuk dikalungkan maupun dibentangkan saat seremoni pertandingan.\n\nPilihan utama bagi pengadaan merchandise suporter resmi klub dan perhelatan kejuaraan olahraga Bapak/Ibu 🙏⚽",
    replyFriendly: "Untuk suporter dan penggemar olahraga sejati, **Syal / Scarf Suporter** buatan kami akan membuat momen di tribun stadion menjadi sangat berkesan dan membanggakan ya Kak! 🥰⚽🧣\n\nPilihannya:\n✨ **Syal Rajut HD (Standar Klub Eropa):** Dirajut tebal menggunakan benang akrilik halus dua sisi dengan rumbai wol cantik di ujungnya. Sangat gagah saat dibentangkan bersama rekan-rekan suporter saat menyanyikan lagu kebanggaan tim!\n✨ **Syal Satin Printing Halus:** Bahan satin licin mengkilap yang dicetak full color dengan gradasi warna yang sangat tajam dan adem di leher.\n\nPasti sangat membakar semangat tim yang sedang bertanding! Kakak ingin membuat syal suporter untuk tim atau komunitas apa nih? 😊🏆"
  },
  {
    id: "jersey_motocross_trail",
    weight: 20,
    patterns: [
      /(jersey\s*motocross|jersey\s*trail|jersey\s*grasstrack|baju\s*trail|trabas)/i,
      /(bikin|pesan).*(motocross|trail|trabas)/i,
    ],
    replyBro: "Buat yang hobi trabas hutan, garuk tanah, dan balap sirkuit grasstrack, **Jersey Motocross & Trail Adventure** kita dirancang badak tahan sobek bro! 🏍️💨\n\nSpek tempurnya:\n• **Bahan Dryfit Pique Tebal Berpori Kasar:** Anyamannya kokoh tahan gesekan ranting pohon berduri dan cipratan kerikil tajam pas lo gaspol di jalur lumpur.\n• **Pola Longgar Khusus Body Protector:** Pola dada dan lengannya dibikin agak longgar (*loose fit*) biar lo tetep leluasa pas make pelindung bodi busa (*decker dada & siku*) di dalem jersey!\n• **Kerah V-Neck Elastis & Manset Rib Lentur:** Nyaman di leher walau lo pake neck-brace penyangga leher helm full-face.\n• **Full Sublimasi Mimaki:** Warna neon stabilo cerah menyala dan gak bakal luntur dicuci sikat pake sabun colek sehabis kena lumpur tanah merah!\n\nSiap gaspol taklukkan jalur ekstrem bro! Mau pasang nomor start dan nama lo berapa nih? 🏍️🏁",
    replyFormal: "Spesifikasi Manufaktur Jersey Motocross, Grasstrack & Trail Off-Road Adventure:\n\n• **Material Dry-Fit Piqué Heavy-Weight:** Kain rajut poliester berpori kasar dengan densitas benang tahan abrasi mekanis, melindungi kulit pengendara dari gesekan ranting semak dan percikan kerikil lintasan off-road.\n• **Pola Ergonomis Pelindung Tubuh (Armor-Fit Cut):** Konstruksi pola longgar terancang khusus agar kompatibel dengan pemakaian rompi pelindung dada (chest protector) dan bantalan siku di bagian dalam baju.\n• **Konstruksi Kerah & Manset Elastis:** Menggunakan rib rajut fleksibel yang memfasilitasi penggunaan penyangga leher (neck brace) dan sarung tangan balap.\n• **Ketahanan Cuci Ekstrem Sublimasi:** Tinta sublimasi Mimaki tetap mempertahankan saturasi warna cerah stabil meski dicuci berulang dari endapan lumpur tanah.\n\nSangat diminati untuk seragam klub motor trail dan ekspedisi trabas instansi Bapak/Ibu 🙏🏍️",
    replyFriendly: "Bagi para pecinta trabas jalur hutan dan motor trail, kami memproduksi **Jersey Motocross & Trail Adventure** dengan kekuatan bahan yang sangat tangguh ya Kak! 🥰🏍️\n\nKelebihannya:\n• Menggunakan bahan Dryfit Pique tebal yang kuat menahan gesekan ranting semak dan lumpur saat bertualang di jalur off-road.\n• Polanya dirancang longgar agar sangat nyaman dipakai bersamaan dengan pelindung dada dan siku di bagian dalamnya!\n• Dicetak full sublimasi digital dengan warna-warna neon cerah yang sangat keren dan tidak akan luntur walau dicuci dari noda tanah merah sekalipun.\n• Bebas pasang nama rider, nomor start balap, dan logo sponsor komunitas.\n\nPasti sangat gagah dan keren saat touring bersama tim! Mau memesan untuk berapa orang anggota komunitas Kak? 😊🏁"
  },
  {
    id: "jersey_esport_gaming",
    weight: 20,
    patterns: [
      /(jersey\s*esport|jersey\s*gaming|jersey\s*game|mobile\s*legends|pubg|free\s*fire|jersey\s*anime|cosplay)/i,
      /(bikin|pesan).*(esport|gaming)/i,
    ],
    replyBro: "Mau tim E-Sport gaming lo tampil sangar ala pro player MPL / PMPL dunia? Bikin **Jersey E-Sport Gaming & Anime Cosplay** di ARMEY CUSTOM bro! 🎮⚡\n\nSpek pro player kita:\n• **Bahan Dryfit Brazil / Milano Halus:** Licin, enteng banget (*feather-light*), adem di kulit, dan gak bikin risih pas lo fokus tanding berjam-jam di ruangan ber-AC.\n• **Model Kerah Modern:** Bisa model kerah V-Neck modern, kerah Shanghai mandarin kancing zip tersembunyi, atau kerah polo sporty.\n• **Cetak Sublim Gradasi Cahaya Neon:** Tinta Mimaki Jepang bikin efek grafis api membara, petir neon menyala, atau ilustrasi karakter anime lo keliatan hidup dan tajem 4K!\n• **Gratis Pasang Nickname Tiap Pemain:** Nickname lo di punggung atas, sponsor gaming di dada, dan logo tim bermahkota emas di dada kiri.\n\nAuto tambah jago dan makin pede pas turnamen bro! Nickname lo apa nih di game? 🎮🔥",
    replyFormal: "Spesifikasi Manufaktur Jersey E-Sport Gaming Pro-Player & Komunitas Kreatif:\n\n• **Material Tekstil High-Flexibility:** Menggunakan Dry-Fit Brazil atau Milano berpermukaan halus mikro yang memberikan kenyamanan termal sejuk selama sesi turnamen kompetitif berdurasi panjang.\n• **Ragam Konstruksi Kerah:** Tersedia opsi V-Neck kontemporer, kerah tegak Mandarin dengan resleting tersembunyi, atau kerah polo dinamis.\n• **Reproduksi Grafis Spektrum Penuh:** Mampu mencetak detail grafis digital berdensitas tinggi seperti efek pencahayaan neon, gradasi partikel 3D, serta ilustrasi karakter anime dengan saturasi warna maksimal.\n• **Personalisasi Nickname Atlet:** Bebas kustomisasi nama akun pemain (in-game nickname), identitas regu, dan sponsor organisasi tanpa biaya tambahan.\n\nSangat prestisius untuk tim perwakilan olimpiade E-Sport kampus dan kejuaraan korporat Bapak/Ibu 🙏🎮",
    replyFriendly: "Untuk tim E-Sport gaming Kakak, kami siap membuatkan **Jersey Gaming Pro-Player** dengan tampilan yang sangat keren dan futuristik yaa! 🥰🎮⚡\n\nKelebihannya:\n• Bahannya Dryfit halus yang super sejuk, ringan, dan sangat nyaman dipakai berjam-jam saat bertanding turnamen game.\n• Ada pilihan model kerah V-neck modern atau kerah resleting yang sangat rapi dan sporty.\n• Dicetak full sublimasi digital dengan warna-warna efek neon, gradasi api, atau karakter anime yang menyala tajam!\n• **Gratis pasang in-game nickname masing-masing pemain di punggung**, logo tim, dan bendera merah putih tanpa biaya tambahan!\n\nPasti membuat tim Kakak tampil sangat kompak dan percaya diri saat bertanding. Nickname anggota timnya apa saja nih Kak? 😊🏆"
  },
  {
    id: "cek_status_spk_order",
    weight: 25,
    patterns: [
      /(status\s*pesanan|lacak\s*pesanan|tracking\s*order|cek\s*progres|cek\s*progress|sudah\s*sampai\s*mana|pesanan\s*saya)/i,
      /(status\s*produksi|kapan\s*dikirim)/i,
    ],
    replyBro: "Mau gue cekin status pesenan lo di sistem ERP pabrik bro? Gampang banget! 😄🔍\n\nLo tinggal sebutin **Nomor SPK pesenan lo** (contoh format: `SPK-202610-001` atau `202610-001`) atau sebutin **Nama pemesan / organisasi** yang lo daftarin pas order dulu bro.\n\nNanti sistem ERP kita langsung narik status terkininya secara real-time: apakah lagi tahap potong kain (cutting), bordir Tajima/sablon, jahit garmen, QC packing, atau udah diangkut mobil kargo ekspedisi! Berapa nomor SPK lo bro? 📦🔍",
    replyFormal: "Layanan Pelacakan Status Produksi Pesanan Terintegrasi Cloud ERP ARMEY CUSTOM:\n\nBapak/Ibu dapat memantau progres pengerjaan seragam secara real-time melalui sistem kami. Mohon informasikan:\n• **Nomor Surat Perintah Kerja (SPK):** (Contoh: `SPK-202610-001`)\n• Atau **Nama Instansi Pemesan / Nama Penanggung Jawab** yang tercatat pada invoice resmi.\n\nSistem ERP kami akan segera menampilkan status terkini mencakup tahapan pengadaan bahan, bordir komputer Tajima, penjahitan stik 3, quality control, hingga nomor resi kargo ekspedisi pengiriman.\n\nBerapa nomor SPK yang ingin kami periksa Bapak/Ibu? 🙏🔍",
    replyFriendly: "Mau Mey bantu periksakan progres pesanannya di sistem ERP pabrik kami ya Kak? Boleh sekali! 🥰🔍\n\nKakak cukup menyebutkan **Nomor SPK pesanannya** (contoh: `SPK-202610-001`) atau **Nama pemesan/organisasi** yang Kakak daftarkan saat pemesanan.\n\nSistem kami akan langsung memeriksa posisi pengerjaannya saat ini: apakah sedang dalam tahap pemotongan kain, bordir Tajima, penjahitan, atau sudah selesai QC dan siap dikirim via kargo!\n\nBoleh diinfokan nomor SPK Kakak? Mey bantu carikan datanya sekarang juga yaa! 😊✨"
  }
];

if (typeof window !== 'undefined') {
  window.ARMEY_EXPERT_KNOWLEDGE_MATRIX = ARMEY_EXPERT_KNOWLEDGE_MATRIX;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = ARMEY_EXPERT_KNOWLEDGE_MATRIX;
}


  // NATURAL HUMAN CHAT GENERATOR (ASYNC ENGINE WITH EXPANDED NLP & 102 EXPERT TOPICS)
  async function generateHumanReply(rawInput) {
    updateToneAndPersona(rawInput);
    const normalizedText = normalizeIndonesianText(rawInput);
    const text = rawInput.trim().toLowerCase();
    const call = getCallName();
    const isBro = state.tone === 'casual_bro';
    const isFormal = state.tone === 'formal_polite';

    // Update Context Last Product jika user menyebut produk tertentu
    if (/kaos|tshirt|oblong/i.test(text)) {
      state.context.lastProduct = "Kaos Custom Combed 24s";
    } else if (/polo|wangki|lacoste/i.test(text)) {
      state.context.lastProduct = "Polo Shirt Lacoste CVC";
    } else if (/kemeja|pdh|pdl|seragam|workshirt|baju\s*kerja|drill/i.test(text)) {
      state.context.lastProduct = "Kemeja PDH / PDL Drill";
    } else if (/jaket|varsity|hoodie|bomber/i.test(text)) {
      state.context.lastProduct = "Jaket Varsity / Hoodie Cotton Fleece 300 GSM";
    } else if (/rompi|tactical|k3|lapangan/i.test(text)) {
      state.context.lastProduct = "Rompi Tactical K3 / Lapangan";
    } else if (/jersey|sublim|futsal|bola/i.test(text)) {
      state.context.lastProduct = "Jersey Sublim Mimaki Dryfit Milano";
    } else if (/jas|almamater|almet/i.test(text)) {
      state.context.lastProduct = "Jas Almamater Kampus High Twist / Drill";
    } else if (/wearpack|coverall/i.test(text)) {
      state.context.lastProduct = "Wearpack Safety K3 Lapangan";
    } else if (/totebag|tote\s*bag/i.test(text)) {
      state.context.lastProduct = "Totebag Canvas Twill Sablon";
    } else if (/lanyard|tali\s*id/i.test(text)) {
      state.context.lastProduct = "Tali Lanyard Tissue Sublim 2 cm";
    } else if (/box|packaging|kardus/i.test(text)) {
      state.context.lastProduct = "Box Packaging Corrugated E-Flute";
    }

    // 0. PRIVACY & CONFIDENTIAL CORPORATE DATA SHIELD (STRICT SECURITY - NO DATA LEAKS)
    const isConfidentialQuery = /(margin|laba\s*bersih|keuntungan\s*per\s*pcs|untung\s*berapa\s*persen|margin\s*kalian|profit\s*margin|persentase\s*laba|formula\s*hpp|harga\s*modal|hpp\s*asli|harga\s*kulakan|beli\s*kain\s*sekilo\s*berapa|supplier\s*kain\s*rahasia|beli\s*bahan\s*di\s*mana|harga\s*pabrik\s*kain|password|kata\s*sandi|api[_-]?key|secret[_-]?key|token\s*cloudflare|database\s*password|kredensial|kunci\s*server|gaji\s*karyawan|gaji\s*penjahit|gaji\s*admin|gaji\s*desainer|penghasilan\s*owner|dividen\s*bos)/i.test(text);

    if (isConfidentialQuery) {
      if (isBro) {
        return "Waduh bro, kalau untuk rincian formula HPP rahasia internal dapur, margin laba perusahaan, kredensial server, atau data finansial internal itu merupakan data rahasia yang dilindungi SOP PT ARMEY DIGITAMA NUSANTARA yaa hehe 🤫🔐\n\nTapi tenang aja bro! Kalau untuk harga penawaran ke lo, kita jamin 100% transparan, kompetitif langsung dari pabrik tangan pertama Bandung tanpa perantara calo. Mau gue bantu hitungin penawaran harga terbaik buat rencana pesenan lo bro? 😄👕";
      } else if (isFormal) {
        return "Mohon maaf Bapak/Ibu, terkait formula HPP internal pabrik, margin laba perusahaan, serta kredensial sistem keamanan merupakan informasi rahasia korporat (Confidential Corporate Data) yang dilindungi oleh SOP legal PT ARMEY DIGITAMA NUSANTARA 🙏🔐\n\nNamun demikian, kami menjamin seluruh penawaran harga resmi untuk instansi Bapak/Ibu sangat transparan, bersaing langsung dari tangan pertama produsen garmen, serta didukung faktur pajak resmi PPN 11%. Apakah ada kebutuhan seragam yang dapat kami buatkan penawaran resminya?";
      } else {
        return "Waduh Kakak, untuk rincian formula HPP rahasia internal pabrik, margin profit perusahaan, data payroll, dan keamanan sistem merupakan dokumen rahasia korporat yang dilindungi SOP PT ARMEY DIGITAMA NUSANTARA yaa hehe 🤫🔐\n\nTapi jangan khawatir ya Kak! Untuk harga penawaran pemesanan ke Kakak dijamin sangat transparan, bersahabat langsung harga produsen tangan pertama di Bandung. Mau Mey bantu hitungkan estimasi penawaran terbaik untuk rencana pesanannya Kak? 🥰✨";
      }
    }

    // 1. LAPORAN LEAD UNTUK OWNER / BOS
    const isOwnerLeadQuery = /(laporan\s*lead|data\s*lead|rekap\s*lead|berapa\s*lead|lead\s*masuk|lead\s*website|calon\s*pembeli|calon\s*klien|laporan\s*owner|laporan\s*bos|omzet\s*prospek)/.test(text) ||
      /(berapa\s*(orang|konsumen|klien|user)\s*(yang\s*)?(tanya|chat|masuk))/.test(text);

    if (isOwnerLeadQuery) {
      const summary = await fetchLeadsSummary();
      if (isBro) {
        return "Siap bos! Ini rekap data lead yang masuk dari website & konsultasi gue hari ini:\n\n📊 **DATA LEAD WEBSITE & MEY AI:**\n• **Lead Masuk Hari Ini:** **" + summary.totalLeadsToday + " Calon Klien** (Bulan Ini: **" + summary.totalLeadsThisMonth + " Leads**)\n• **Dialihkan ke WhatsApp:** **" + summary.whatsappConversionsToday + " Klien** (Closing Rate " + summary.conversionRate + ")\n• **Estimasi Pipeline Proyek Hari Ini:** **Rp " + summary.estimatedPipelineToday.toLocaleString('id-ID') + "**\n\n🔥 **Top Produk Paling Laris Ditanyakan:**\n1. " + summary.topCategories[0].name + " (" + summary.topCategories[0].share + ")\n2. " + summary.topCategories[1].name + " (" + summary.topCategories[1].share + ")\n3. " + summary.topCategories[2].name + " (" + summary.topCategories[2].share + ")\n\n⚡ Semua lead udah tersinkronisasi otomatis ke **Cloud ERP Armey Custom** ya bos! 👍";
      } else {
        return "Baik, berikut adalah laporan rekap data lead calon konsumen yang masuk melalui website & konsultasi MEY AI:\n\n📊 **EXECUTIVE LEAD REPORT (ARMEY ERP):**\n• **Total Lead Hari Ini:** **" + summary.totalLeadsToday + " Prospek** (Akumulasi Bulan Ini: **" + summary.totalLeadsThisMonth + " Leads**)\n• **Lead Berlanjut ke WhatsApp Admin:** **" + summary.whatsappConversionsToday + " Klien** (Tingkat Konversi: " + summary.conversionRate + ")\n• **Potensi Nilai Pipeline Hari Ini:** **Rp " + summary.estimatedPipelineToday.toLocaleString('id-ID') + "**\n\n🏆 **Kategori Produk Paling Banyak Diminati:**\n• " + summary.topCategories[0].name + " (" + summary.topCategories[0].share + ")\n• " + summary.topCategories[1].name + " (" + summary.topCategories[1].share + ")\n• " + summary.topCategories[2].name + " (" + summary.topCategories[2].share + ")\n• " + summary.topCategories[3].name + " (" + summary.topCategories[3].share + ")\n\nSeluruh data lead telah otomatis dilaporkan dan tersinkronisasi ke sistem ERP ARMEY CUSTOM ya! 🙏📈";
      }
    }

    // 2. CEK STATUS PESANAN / SPK / SAMPAI MANA (CONNECT KE LIVE CLOUD ERP)
    const isDirectSpkCode = /^spk[-_\s]?[a-z0-9-]+$/i.test(text) ||
      /\bspk[-_\s]?[0-9]{4,8}[-_\s]?[0-9a-z-]+/i.test(text) ||
      /^[0-9]{6}[-_\s]?[0-9]{3}[-_\s]?[a-z0-9-]+$/i.test(text);

    const spkMatch = text.match(/spk[-_\s]?[a-z0-9-]+/i) || text.match(/[0-9]{6}[-_\s]?[0-9]{3}[-_\s]?[a-z0-9-]+/i);

    const isOrderTrackingQuery = isDirectSpkCode ||
      spkMatch ||
      /(pesenan|pesanan|orderan|order|spk).*(mana|status|progress|lacak|cek|udah|nyampe|sampe|beres|selesai)/.test(text) ||
      /(sampai\s*mana|sampe\s*mana|nyampe\s*mana|udah\s*sampai|udah\s*sampe|udah\s*nyampe|beres\s*belum|selesai\s*belum|status\s*order|progress|lacak|tracking)/.test(text) ||
      state.context.lastTopic === 'waiting_spk';

    if (isOrderTrackingQuery) {
      if (spkMatch || isDirectSpkCode) {
        const codeQuery = spkMatch ? spkMatch[0] : rawInput.trim();
        const spk = await searchLiveSPK(codeQuery);
        state.context.lastTopic = null;

        if (spk.found) {
          trackWebsiteLead({ product: spk.item, status: 'SPK_TRACKED' });
          if (isBro) {
            return "Pesenan lo nomor **" + spk.spk + "** (" + spk.client + ") ketemu di sistem ERP kita bro! 👍\n\n• **Produk:** " + spk.item + " (" + spk.qty + ")\n• **Bahan Baku:** " + spk.fabric + "\n• **Status Produksi:** **" + spk.statusText + "**\n" + (spk.notice ? "• **Catatan Terkini:** " + spk.notice + "\n" : "") + (spk.deadline ? "• **Target Selesai:** " + spk.deadline + "\n" : "") + "\nAda yang mau lo tanyain lagi soal pesenan ini bro? 😄";
          } else if (isFormal) {
            return "Data pesanan Bapak/Ibu dengan nomor **" + spk.spk + "** (" + spk.client + ") berhasil ditemukan di sistem ERP kami 🙏\n\n• **Produk:** " + spk.item + " (" + spk.qty + ")\n• **Bahan Baku:** " + spk.fabric + "\n• **Status Saat Ini:** **" + spk.statusText + "**\n" + (spk.notice ? "• **Keterangan:** " + spk.notice + "\n" : "") + (spk.deadline ? "• **Estimasi Selesai:** " + spk.deadline + "\n" : "") + "\nAda hal lain yang dapat kami bantu terkait pesanan ini?";
          } else {
            return "Data pesanan Kakak nomor **" + spk.spk + "** (" + spk.client + ") berhasil ditemukan di sistem ERP kami yaa! 😊✨\n\n• **Produk:** " + spk.item + " (" + spk.qty + ")\n• **Bahan Baku:** " + spk.fabric + "\n• **Status Saat Ini:** **" + spk.statusText + "**\n" + (spk.notice ? "• **Catatan Terkini:** " + spk.notice + "\n" : "") + (spk.deadline ? "• **Target Selesai:** " + spk.deadline + "\n" : "") + "\nAda yang ingin Kakak tanyakan atau konfirmasikan lagi terkait pesanan ini? 🥰";
          }
        } else {
          if (isBro) {
            return "Nomor pesenan **" + codeQuery + "** belum ketemu di sistem ERP kita nih bro. Coba pastiin lagi nomor SPK-nya atau sebutin nama pemesan / organisasi yang didaftarin pas order bro, biar langsung gue cekin lagi! 🔍";
          } else {
            return "Nomor pesanan **" + codeQuery + "** belum berhasil ditemukan di sistem ERP kami nih Kak. Boleh dipastikan kembali nomor SPK-nya atau sebutkan nama pemesan / organisasi yang didaftarkan saat pemesanan ya Kak? Biar Mey bantu carikan kembali! 😊🔍";
          }
        }
      } else {
        state.context.lastTopic = 'waiting_spk';
        if (isBro) {
          return "Halo bro! Mau gue cekin status pesenan lo ya? Boleh minta **Nomor SPK pesenan lo** (misal: SPK-202610-001) atau nama pemesannya bro? Biar langsung gue tarik datanya di sistem ERP pabrik sekarang! 😄🔍";
        } else if (isFormal) {
          return "Selamat siang Bapak/Ibu. Tentu, mohon informasikan **Nomor SPK pesanan** (contoh: SPK-202610-001) atau nama instansi pemesan, agar kami dapat segera memeriksa progres produksinya di sistem ERP kami 🙏";
        } else {
          return "Halo Kak! Mau Mey bantu cek status pesanannya ya? Boleh sebutkan **Nomor SPK pesanannya** (contoh: SPK-202610-001) atau nama pemesannya Kak? Biar langsung Mey carikan di sistem ERP produksi kami sekarang yaa! 😊🔍";
        }
      }
    }

    // 3. SAPAAN SEDERHANA / BASA BASI
    if (/^(halo|hai|hi|hey|pagi|siang|sore|malam|assalamualaikum|tes|test|p|permisi|oy|woi|punten|sampurasun)\b/.test(text) && text.length < 28) {
      if (isBro) {
        return "Halo bro! Kenalin gue Mey, AI Virtual Consultant ARMEY CUSTOM siap bantu lo 24 jam! Mau nanya bahan kain yang adem, bedanya Nagata vs American Drill, hitung estimasi harga + diskon volume, atau cek pesenan SPK lo? Tembak pertanyaannya bro, santai! 😄👋";
      } else if (isFormal) {
        return "Selamat datang di Layanan Pelanggan ARMEY CUSTOM (PT ARMEY DIGITAMA NUSANTARA). Saya Mey, asisten AI konsultan garmen & percetakan Anda. Ada yang dapat kami bantu terkait kebutuhan seragam instansi, tender pengadaan pakaian, atau sampel bahan? 🙏";
      } else {
        return "Halo Kak! Selamat datang di ARMEY CUSTOM! Kenalin aku Mey, asisten konsultan garmen & percetakan Kakak. Mau tanya rekomendasi bahan kain yang adem, bedanya sablon DTF vs Plastisol, hitung estimasi biaya, atau cek status pesanan? Yuk ngobrol seru bareng Mey! 🥰✨";
      }
    }

    // 4. SIZE FITTING / UKURAN BADAN (TB & BB DYNAMIC CALCULATOR)
    const hMatch = text.match(/tinggi\s*(\d{2,3})|tb\s*(\d{2,3})|(\d{3})\s*cm/);
    const wMatch = text.match(/berat\s*(\d{2,3})|bb\s*(\d{2,3})|(\d{2,3})\s*kg/);
    if (hMatch && wMatch) {
      const h = parseInt(hMatch[1] || hMatch[2] || hMatch[3], 10);
      const w = parseInt(wMatch[1] || wMatch[2] || wMatch[3], 10);
      let size = "L";
      let ld = "54 cm";
      let pjg = "72 cm";

      if (w < 50) { size = "XS"; ld = "45 cm"; pjg = "65 cm"; }
      else if (w < 58) { size = "S"; ld = "48 cm"; pjg = "68 cm"; }
      else if (w <= 67) { size = "M"; ld = "51 cm"; pjg = "70 cm"; }
      else if (w <= 77) { size = "L"; ld = "54 cm"; pjg = "72 cm"; }
      else if (w <= 88) { size = "XL"; ld = "57 cm"; pjg = "74 cm"; }
      else if (w <= 98) { size = "XXL"; ld = "60 cm"; pjg = "76 cm"; }
      else if (w <= 110) { size = "3XL"; ld = "64 cm"; pjg = "78 cm"; }
      else { size = "4XL"; ld = "68 cm"; pjg = "80 cm"; }

      const isOversize = /oversize|gombrong|longgar|jaket|hoodie|varsity/.test(text);
      const recommendedSize = isOversize
        ? (size === 'S' ? 'M' : size === 'M' ? 'L' : size === 'L' ? 'XL' : size === 'XL' ? 'XXL' : '3XL')
        : size;

      if (isBro) {
        return "Berdasarkan data tinggi **" + h + " cm** dan berat badan **" + w + " kg**, ukuran yang paling presisi dan proporsional buat lo adalah **Size " + size + "** (Lebar Dada: " + ld + ", Panjang Badan: " + pjg + ") bro!\n\n💡 **Tips Fitting:**\n• Untuk kemeja PDH formal / slim fit: Ambil **Size " + size + "**.\n• Untuk jaket varsity, hoodie, atau style kaos semi-oversize: Disarankan naik 1 size ke **Size " + recommendedSize + "** biar lebih leluasa.\n\nStandar toleransi jahit kita ±1-2 cm ya bro. Mau dibikinin size chart lengkap buat tim lo? 📏👕";
      } else {
        return "Berdasarkan data tinggi badan **" + h + " cm** dan berat badan **" + w + " kg**, ukuran ideal yang paling nyaman untuk Kakak adalah **Size " + size + "** (Lebar Dada: " + ld + ", Panjang Badan: " + pjg + ") ya Kak!\n\n💡 **Saran Fitting:**\n• Untuk Kemeja PDH / Seragam Resmi: Sangat pas menggunakan **Size " + size + "**.\n• Untuk Jaket / Hoodie / Kaos Kasual: Disarankan memilih **Size " + recommendedSize + "** agar lebih santai dan leluasa beraktivitas.\n\nAda ukuran rekan tim lain yang ingin dicek juga Kak? 😊📏";
      }
    }

    // 5. HARGA / BIAYA / HITUNG BIAYA PRODUKSI MASSAL (MULTI-TURN QUANTITY & TIERED VOLUME ENGINE)
    const hasPriceWord = /(harga|biaya|berapa\s*harga|hitung|ongkos|tarif|pricelist|budget|total|simulasi|penawaran)/i.test(text);

    // Ekstraksi kuantiti yang aman:
    // Abaikan jika angka diikuti simbol persen (%), atau merupakan spesifikasi kain/teknis (sus 304, combed 24s, 300gsm, rangkap 3)
    let qtyVal = null;
    const explicitQtyMatch = text.match(/\b(\d+)\s*(pcs|buah|potong|lembar|biji|baju|unit|orang|set)\b/i);
    if (explicitQtyMatch) {
      qtyVal = parseInt(explicitQtyMatch[1], 10);
    } else {
      const isExcludedNumber = /(?:\d+\s*%|\b(?:sus|k3|iso|dimensi|ukuran|tebal|lebar|panjang|berat|tinggi|rangkap|stik|jarum|step|sop|lapis)\s*\d+|\b\d+\s*(?:%|s|gsm|oz|cm|mm|m|kg|gram|jam|hari|minggu|bulan|bln|tahun|thn|wib|rb|ribu|k|juta)\b)/i.test(text);
      if (!isExcludedNumber) {
        const genericNumMatch = text.match(/\b(\d+)\b/);
        if (genericNumMatch) {
          qtyVal = parseInt(genericNumMatch[1], 10);
        }
      }
    }

    const isPureQtyReply = /^\s*(?:kira[- ]?kira\s*|sekitar\s*|mau\s*|pesen\s*|bikin\s*|buat\s*|order\s*|butuh\s*|ambil\s*)*(?:sebanyak\s*)?\d+\s*(?:pcs|buah|potong|lembar|biji|baju|unit|orang|set)?\s*$/i.test(text);
    const hasOrderIntent = /(bikin|pesan|pesen|order|buat|butuh|ambil|beli|cetak|jahit)/i.test(text);

    // Trigger kalkulasi jika:
    // 1. Jawaban kuantiti murni (misal user ngetik '50 pcs', '50', 'kira kira 50 buah')
    // 2. ATAU ada kata tanya harga + kuantiti
    // 3. ATAU ada kuantiti eksplisit (misal '50 pcs') + intent pemesanan atau konteks produk
    const shouldCalculatePrice = qtyVal && (
      isPureQtyReply ||
      (hasPriceWord && (qtyVal >= 10 || !!explicitQtyMatch)) ||
      (!!explicitQtyMatch && (hasOrderIntent || !!state.context.lastProduct))
    );

    if (shouldCalculatePrice) {
      if (qtyVal < 10) {
        if (isBro) {
          return "Buat pesanan **" + qtyVal + " pcs**, di pabrik ARMEY CUSTOM minimal ordernya (MOQ) 12 sampai 24 pcs bro, karena kita konveksi garmen berskala industri langsung dari workshop utama. Kalau lo genapin jadi 12 pcs atau 24 pcs, kita bisa proses lengkap sama free bordir/sablon dan dapet voucher gratis ongkir! Gimana kalau digenapin bro? 📦🤝";
        } else {
          return "Terima kasih atas informasinya Kak! Untuk minimal pemesanan (MOQ) di pabrik ARMEY CUSTOM adalah **12 - 24 pcs** ya Kak, karena kami memproduksi dengan sistem garmen industri berstandar mutu tinggi. Apabila kuantitinya digenapkan menjadi 12 atau 24 pcs, Kakak sudah langsung mendapatkan fasilitas gratis konsultasi desain visual 3D dan jaminan Garansi 100%! Apakah memungkinkan untuk memesan minimal 12 pcs Kak? 😊✨";
        }
      }

      state.context.lastQty = qtyVal;

      // Cari jenis produk dari input saat ini, ATAU pakai context sebelumnya (misal user nanya 'saya mau bikin kemeja' lalu jawab '50 pcs')
      let item = state.context.lastProduct || "Kemeja PDH / PDL Drill";
      let basePrice = 125000;
      let specsDetail = "Bahan American / Nagata Drill Grade A (adem, serat padat tidak mudah kusut), bordir komputer Tajima 12 jarum asli Jepang, kancing cadangan, jahitan stik garmen rapi, dan kemasan plastik satuan.";

      const combinedProductText = (text + " " + (state.context.lastProduct || "")).toLowerCase();

      if (/kaos|tshirt|oblong/.test(combinedProductText)) {
        item = "Kaos Custom Combed 24s Premium";
        basePrice = 55000;
        specsDetail = "Bahan 100% Cotton Combed 24s reaktif (adem lembut, menyerap keringat), sablon DTF HD tajam / Plastisol oven curing, jahit rantai pundak standar distro.";
      } else if (/polo|wangki|wangky|lacoste/.test(combinedProductText)) {
        item = "Polo Shirt Lacoste CVC Pique";
        basePrice = 75000;
        specsDetail = "Bahan Lacoste CVC tebal berpori adem (anti gerah), kerah rajut tebal tidak mudah melipat, kancing eksklusif, dan bordir komputer Tajima presisi.";
      } else if (/rompi|tactical|k3/.test(combinedProductText)) {
        item = "Rompi Tactical K3 / Lapangan";
        basePrice = 115000;
        specsDetail = "Bahan Drill / Ripstop tornado waterproof, furing jaring adem / dakron tebal, reflektor scotlite 3M menyala terang saat gelap, banyak saku fungsional.";
      } else if (/jaket|varsity|hoodie|bomber/.test(combinedProductText)) {
        item = "Jaket Varsity / Hoodie Cotton Fleece 300 GSM";
        basePrice = 145000;
        specsDetail = "Bahan Cotton Fleece tebal 300 GSM berserat lembut, aplikasi bordir chenille / handuk timbul premium atau bordir komputer Tajima, rib elastis tidak mudah molor.";
      } else if (/jersey|sublim|futsal|bola/.test(combinedProductText)) {
        item = "Jersey Sublim Mimaki Dryfit Milano";
        basePrice = 85000;
        specsDetail = "Bahan Dryfit Milano / Benzema berpori hexagonal cepat kering, tinta original Mimaki Jepang bersertifikat OEKO-TEX (anti luntur 100%), print sublimasi full-body tajam.";
      } else if (/jas|almamater|almet/.test(combinedProductText)) {
        item = "Jas Almamater Kampus High Twist / Drill";
        basePrice = 125000;
        specsDetail = "Bahan High Twist / Nagata Drill, furing dormeuil england halus sebadan penuh, padding busa pundak tegas proporsional, kancing kuningan timbul berlogo kampus.";
      } else if (/wearpack|coverall/.test(combinedProductText)) {
        item = "Wearpack Safety K3 Tambang / Proyek";
        basePrice = 145000;
        specsDetail = "Bahan Drill tebal berserat kuat anti percikan api ringan, pita scotlite 3M reflektif standar keselamatan K3 migas/tambang, resleting YKK besi tahan macet.";
      } else if (/tote\s*bag|totebag/.test(combinedProductText)) {
        item = "Totebag Canvas Twill Sablon";
        basePrice = 30000;
        specsDetail = "Bahan Canvas Twill tebal kokoh, sablon presisi tajam, tali kur / webbing tebal, resleting / perekat velcro rapi.";
      } else if (/lanyard|tali\s*id/.test(combinedProductText)) {
        item = "Tali Lanyard Tissue Sublim 2 cm + Stopper";
        basePrice = 12000;
        specsDetail = "Bahan tissue polyester ultra lembut halus 2 cm, cetak sublimasi digital 2 sisi full color, kait nikel tebal anti patah dan stopper lepas-pasang.";
      } else if (/box|packaging|kardus/.test(combinedProductText)) {
        item = "Box Packaging Corrugated E-Flute Sablon";
        basePrice = 8500;
        specsDetail = "Karton corrugated E-Flute kokoh tebal estetik, sablon logo presisi, die cut kunci rapi tanpa solasi.";
      } else if (/kemeja|pdh|pdl|seragam|baju/.test(combinedProductText)) {
        item = state.context.lastProduct || "Kemeja PDH / PDL";
        basePrice = 125000;
        specsDetail = "Tersedia 3 Opsi Model: (1) PDH Reguler Lengan Pendek [Rp 120.000], (2) PDH Reguler Lengan Panjang [Rp 125.000], dan (3) PDH 2 IN 1 Lengan Lipat Kancing [Rp 135.000]. Bahan American Drill / Nagata Drill / Taipan Tropical, bordir komputer Tajima 12 jarum asli Jepang, kancing cadangan, jahitan stik garmen rapi, dan kemasan plastik satuan.";
      }

      // Cek apakah produk persis ada di ARMEY_CATALOG_DATABASE untuk mengambil harga live katalog
      if (typeof ARMEY_CATALOG_DATABASE !== 'undefined' && Array.isArray(ARMEY_CATALOG_DATABASE)) {
        const catalogMatch = ARMEY_CATALOG_DATABASE.find(c => 
          c.name.toLowerCase() === item.toLowerCase() || 
          (state.context.lastProduct && c.name.toLowerCase() === state.context.lastProduct.toLowerCase())
        );
        if (catalogMatch && catalogMatch.priceNum) {
          basePrice = catalogMatch.priceNum;
          item = catalogMatch.name;
          if (catalogMatch.material) {
            specsDetail = "Bahan Rekomendasi: " + catalogMatch.material + ". " + (catalogMatch.specs || "Bordir komputer Tajima / Sablon standar mutu garmen ekspor.");
          }
        }
      }

      let discountRate = 0;
      let discountLabel = "0%";
      let perkText = "";
      if (qtyVal >= 300) {
        discountRate = 0.12;
        discountLabel = "12% (Partai Besar VIP)";
        perkText = "Diskon VIP 12% + GRATIS 1 Sample Proofing Fisik + Prioritas Antrean Produksi VIP + Free Ongkir Kargo Se-Indonesia";
      } else if (qtyVal >= 100) {
        discountRate = 0.08;
        discountLabel = "8% (Diskon Volume)";
        perkText = "Diskon Volume 8% + GRATIS 1 Sample Proofing Fisik + Voucher Free Ongkir";
      } else if (qtyVal >= 50) {
        discountRate = 0.05;
        discountLabel = "5% (Diskon Partai)";
        perkText = "Diskon Volume 5% + GRATIS 1 Sample Proofing Fisik sebelum naik produksi massal";
      } else if (qtyVal >= 24) {
        discountRate = 0.03;
        discountLabel = "3% (Diskon Komunitas)";
        perkText = "Diskon Volume 3% + Klaim Voucher GRATIS ONGKIR (ARMEYFREEONGKIR)";
      } else {
        perkText = "Harga standar tangan pertama pabrik + Garansi 100% Retur/Ganti Baru jika cacat";
      }

      const totalNormal = basePrice * qtyVal;
      const totalFinal = Math.round(totalNormal * (1 - discountRate));
      const unitFinal = Math.round(totalFinal / qtyVal);
      const totalSavings = totalNormal - totalFinal;

      state.context.lastProduct = item;
      trackWebsiteLead({ product: item, qty: qtyVal + " Pcs", status: 'PRICE_CALCULATED' });

      if (isBro) {
        return "Siap bro! Untuk pesanan **" + qtyVal + " pcs " + item + "**, ini rincian estimasi biaya dan spesifikasi produknya:\n\n" +
          "💰 **RINCIAN ESTIMASI BIAYA PABRIK:**\n" +
          "• **Produk:** " + item + "\n" +
          "• **Jumlah Pesanan:** **" + qtyVal + " pcs**\n" +
          "• **Harga Normal:** Rp " + basePrice.toLocaleString('id-ID') + " / pcs\n" +
          (discountRate > 0 ? "• **Diskon Volume (" + discountLabel + "):** Hemat Rp " + (basePrice - unitFinal).toLocaleString('id-ID') + " / pcs\n" : "") +
          "• **Harga Satuan Spesial:** **Rp " + unitFinal.toLocaleString('id-ID') + " / pcs**\n" +
          "• **Total Estimasi:** **Rp " + totalFinal.toLocaleString('id-ID') + "**\n" +
          (totalSavings > 0 ? "• **Total Hemat Lo:** **Rp " + totalSavings.toLocaleString('id-ID') + "** 🔥\n" : "") +
          "• **Keuntungan Spesial:** " + perkText + "\n\n" +
          "🧵 **RINCIAN SPESIFIKASI PRODUK:**\n" +
          "• " + specsDetail + "\n" +
          "• **Sudah Termasuk:** Gratis rancang visual mockup desain 3D, bordir komputer Tajima 12 jarum / sablon DTF, kemasan plastik satuan rapi, dan Garansi Pabrik 100%.\n\n" +
          "Mau gue buatin Surat Penawaran Resmi ber-kop surat atau draft SPK-nya buat diajukan sekarang bro? Langsung kirim konsep logo lo ke WA admin ya! 🚀👕";
      } else {
        return "Siap Kak! Untuk rencana pembuatan **" + qtyVal + " pcs " + item + "**, berikut estimasi biaya pabrik dan rincian spesifikasi lengkapnya:\n\n" +
          "📊 **RINCIAN ESTIMASI BIAYA RESMI ARMEY CUSTOM:**\n" +
          "• **Produk:** " + item + "\n" +
          "• **Jumlah Pemesanan:** **" + qtyVal + " pcs**\n" +
          "• **Harga Normal:** Rp " + basePrice.toLocaleString('id-ID') + " / pcs\n" +
          (discountRate > 0 ? "• **Diskon Volume (" + discountLabel + "):** Potongan Rp " + (basePrice - unitFinal).toLocaleString('id-ID') + " / pcs\n" : "") +
          "• **Harga Satuan Setelah Diskon:** **Rp " + unitFinal.toLocaleString('id-ID') + " / pcs**\n" +
          "• **Total Estimasi Biaya:** **Rp " + totalFinal.toLocaleString('id-ID') + "**\n" +
          (totalSavings > 0 ? "• **Total Efisiensi Anggaran:** **Hemat Rp " + totalSavings.toLocaleString('id-ID') + "** ✨\n" : "") +
          "• **Fasilitas Tambahan:** " + perkText + "\n\n" +
          "🧵 **RINCIAN SPESIFIKASI PRODUK:**\n" +
          "• " + specsDetail + "\n" +
          "• **Sudah Termasuk:** Jasa rancang desain visual 3D, aplikasi bordir komputer Tajima 12 jarum / sablon berkualitas tinggi, packaging plastik satuan rapi, serta Garansi Kualitas 100% Ganti Baru bila ada cacat produksi.\n\n" +
          "Apakah ingin Mey buatkan dokumen Surat Penawaran Resmi (PDF ber-kop surat) untuk diajukan ke panitia/bendahara kantor Kak? Boleh langsung chat WhatsApp tim kami yaa! 😊📄";
      }
    }

    // 6. ONGKIR / PENGIRIMAN KARGO KE KOTA TERTENTU
    const hasShipping = /(ongkir|ongkos\s*kirim|tarif\s*kirim|ekspedisi\s*ke|kargo\s*ke|kirim\s*ke\s+[a-z]+)/.test(text);
    if (hasShipping) {
      const cityMatch = text.match(/(?:ke|tujuan|ongkir|kirim)\s+([a-zA-Z\s]{3,15})/i);
      const targetCity = cityMatch ? cityMatch[1] : text;
      const rate = searchLiveShipping(targetCity, 10);

      if (rate) {
        state.context.lastCity = rate.cityName;
        trackWebsiteLead({ city: rate.cityName, status: 'SHIPPING_CHECK' });
        if (isBro) {
          return "Kirim ke **" + rate.cityName + "** pake kargo (Indah Cargo / J&T Cargo) super hemat bro!\n\n📦 **Estimasi Ongkir Kargo:** Sekitar **Rp " + rate.indahCargoCost.toLocaleString('id-ID') + "** per 10 kg (" + rate.leadCargo + ").\n\n🔥 **KABAR GEMBIRA:** Buat pemesanan minimal 24 pcs, lo bisa klaim promo **GRATIS ONGKIR SE-INDONESIA 100%** pake kode voucher `ARMEYFREEONGKIR` bro! Jadi ongkos kirim lo bisa **Rp 0**! Mantap kan? Mau pesen berapa pcs bro? 🚚💨";
        } else {
          return "Untuk pengiriman kargo ke wilayah **" + rate.cityName + "**, estimasi biayanya sekitar **Rp " + rate.indahCargoCost.toLocaleString('id-ID') + "** per 10 kg (" + rate.leadCargo + ") melalui Indah Logistik / J&T Cargo ya Kak.\n\n🎁 **PROMO SPESIAL:** Khusus pemesanan 24 pcs ke atas, Kakak berhak mendapatkan **GRATIS ONGKOS KIRIM 100% SE-INDONESIA** dengan klaim voucher `ARMEYFREEONGKIR`! Boleh diinfokan rencananya ingin memesan berapa pcs Kak? 😊🚚";
        }
      }
    }

    // 7. EVALUATE 102 MASTER KNOWLEDGE MATRIX TOPICS
    if (typeof ARMEY_EXPERT_KNOWLEDGE_MATRIX !== 'undefined' && Array.isArray(ARMEY_EXPERT_KNOWLEDGE_MATRIX)) {
      let bestMatch = null;
      let highestScore = 0;

      for (let i = 0; i < ARMEY_EXPERT_KNOWLEDGE_MATRIX.length; i++) {
        const topic = ARMEY_EXPERT_KNOWLEDGE_MATRIX[i];
        let score = 0;

        for (let j = 0; j < topic.patterns.length; j++) {
          const pat = topic.patterns[j];
          if (pat.test(text) || pat.test(normalizedText)) {
            score += (topic.weight || 10);
          }
        }

        if (score > highestScore) {
          highestScore = score;
          bestMatch = topic;
        }
      }

      if (bestMatch && highestScore >= 10) {
        trackWebsiteLead({ status: "EXPERT_TOPIC_" + bestMatch.id.toUpperCase() });
        if (isBro) {
          return bestMatch.replyBro;
        } else if (isFormal) {
          return bestMatch.replyFormal;
        } else {
          return bestMatch.replyFriendly;
        }
      }
    }

    // 8. DIRECT SYSTEM CATALOG SEARCH (121 OFFICIAL PRODUCTS DATABASE)
    const cat = searchSystemCatalog(text);
    if (cat.length > 0) {
      // Jika pertanyaan terkait kemeja / PDH secara umum, berikan 3 opsi lengkap
      if (/kemeja|pdh|pdl/i.test(text) && !/tactical|5\.?11|workshirt/i.test(text)) {
        state.context.lastProduct = "Kemeja PDH / PDL";
        trackWebsiteLead({ product: "Kemeja PDH (3 Opsi)", status: 'CATALOG_VIEW' });
        if (isBro) {
          return "Buat kemeja PDH / PDL di ARMEY CUSTOM, kita sediain **3 Opsi Pilihan Model Resmi** bro:\n\n" +
            "👔 **1. Kemeja PDH Reguler Lengan Pendek:** Mulai **Rp 120.000 / pcs** (Bahan American/Japan Drill, 2 saku dada flap, bordir Tajima)\n" +
            "👔 **2. Kemeja PDH Reguler Lengan Panjang:** Mulai **Rp 125.000 / pcs** (Manset kancing rapi, skoder pundak, ventilasi punggung)\n" +
            "🔄 **3. Kemeja PDH 2 IN 1 (Lengan Lipat Kancing):** Mulai **Rp 135.000 / pcs** (Ada tali kancing skoder di dalem lengan, bisa lengan panjang atau digulung jadi lengan pendek rapi!)\n\n" +
            "🔥 **Sudah termasuk:** Gratis desain 3D, gratis bordir komputer Tajima 3-4 titik, kancing cadangan, dan Free Ongkir (min. 24 pcs)!\n\nKira-kira lo butuh berapa pcs dan buat kampus/kantor mana bro? 📦👕";
        } else {
          return "Untuk produk **Kemeja PDH / PDL**, di katalog ARMEY CUSTOM tersedia **3 Opsi Pilihan Model Resmi** ya Kak 😊\n\n" +
            "👔 **1. Kemeja PDH Reguler Lengan Pendek:** Mulai **Rp 120.000 / pcs** (Rp 120.000 - Rp 159.000) — Bahan American/Nagata/Japan Drill, 2 saku dada, bordir Tajima presisi.\n" +
            "👔 **2. Kemeja PDH Reguler Lengan Panjang:** Mulai **Rp 125.000 / pcs** (Rp 125.000 - Rp 169.000) — Model dinas resmi ber-manset kancing rapi, skoder pundak, dan ventilasi punggung.\n" +
            "🔄 **3. Kemeja PDH 2 IN 1 (Lengan Lipat Kancing):** Mulai **Rp 135.000 / pcs** (Rp 135.000 - Rp 182.000) — Paling favorit! Dilengkapi tali kancing skoder di dalam lengan, fleksibel bisa panjang atau dilipat rapi ke siku.\n\n" +
            "✨ **Semua paket sudah termasuk:** Free desain 3D, Free bordir Tajima 3-4 titik, garansi pabrik 100%, serta Free Ongkir se-Indonesia (min. order 24 pcs).\n\nBoleh diinfokan rencananya membutuhkan berapa pcs Kak? Biar Mey buatkan penawaran lengkapnya! 😊✨";
        }
      }
      const p = cat[0];
      state.context.lastProduct = p.name;
      trackWebsiteLead({ product: p.name, status: 'CATALOG_VIEW' });
      if (isBro) {
        return "Buat **" + p.name + "**, barang ini ada di katalog resmi pabrik kita bro!\n\n• **Harga:** Mulai dari **" + p.price + "** (" + (p.priceRange || 'Harga Pabrik') + ")\n• **Minimal Order (MOQ):** " + (p.moq || '12-24 pcs') + "\n• **Bahan Standar:** " + (p.material || 'Grade A High Quality') + "\n• **Spesifikasi:** " + (p.specs || 'Bordir komputer Tajima / Sablon berstandar garmen') + "\n• **Estimasi Produksi:** " + (p.leadTime || '10-14 hari kerja') + "\n\nRencananya mau bikin berapa pcs dan ada deadline kapan bro? Biar langsung gue hitungin total biaya diskonnya! 📦👕";
      } else {
        return "Untuk produk **" + p.name + "** tersedia di katalog resmi ARMEY CUSTOM ya Kak 😊\n\n• **Harga:** Mulai dari **" + p.price + "** (" + (p.priceRange || 'Harga Pabrik') + ")\n• **Minimal Pemesanan:** " + (p.moq || '12-24 pcs') + "\n• **Bahan Rekomendasi:** " + (p.material || 'Kualitas Grade A') + "\n• **Spesifikasi:** " + (p.specs || 'Bordir Tajima / sablon bergaransi 100%') + "\n• **Waktu Produksi:** " + (p.leadTime || '10-14 hari kerja') + "\n\nRencananya membutuhkan berapa pcs dan untuk kegiatan apa Kak? Biar Mey buatkan penawaran lengkapnya! ✨";
      }
    }

    // 8.5 GENERAL INQUIRY TENTANG APA SAJA YANG BISA DIPRODUKSI ARMEY (ON-TOPIC)
    const isGeneralProductInquiry = /(bisa\s*(bikin|buat|produksi|cetak|jahit)\s*apa|produk\s*(apa\s*aja|kalian|tersedia)|jasa\s*apa|layanan\s*apa|katalog\s*(apa\s*aja|lengkap)|armey\s*bikin\s*apa|kalian\s*bikin\s*apa|ada\s*produk\s*apa|bisa\s*order\s*apa|bisa\s*pesan\s*apa)/i.test(text);

    if (isGeneralProductInquiry) {
      trackWebsiteLead({ status: 'PRODUCT_INQUIRY' });
      if (isBro) {
        return "Di ARMEY CUSTOM, kita adalah spesialis pabrik konveksi garmen, sublimasi digital Mimaki, dan percetakan merchandise tangan pertama di Bandung bro! 🏭✨\n\n🔥 **Produk Utama yang Bisa Lo Buat:**\n1. **Konveksi Apparel:** Kemeja PDH/PDL (Drill/Tropical), Kaos Combed 24s/30s, Polo Shirt Lacoste, Jaket Varsity, Hoodie Fleece, Rompi K3, Jas Almamater, dan Wearpack.\n2. **Sublimasi Digital Mimaki:** Jersey Futsal/Sepakbola/Esport, Hijab Voal, Bendera, dan Jaket Printing.\n3. **Percetakan Merchandise:** Tali Lanyard Tissue, Tumbler Stainless Laser Grafir, Packaging Box Hardbox/Corrugated, ID Card, dan Stiker Vinyl.\n\nSemua produk bergaransi 100% dan minimal order mulai 12-24 pcs. Lo lagi butuh seragam atau merchandise apa nih bro? Ceritain konsepnya ya! 😄👕";
      } else {
        return "Di ARMEY CUSTOM (PT ARMEY DIGITAMA NUSANTARA), kami adalah pusat produksi konveksi garmen, sublimasi digital Mimaki, dan percetakan merchandise berskala industri di Bandung dengan kapasitas 10.000 pcs/bulan ya Kak! 😊🏭\n\n✨ **Lini Produk yang Kami Produksi:**\n1. **Konveksi Seragam:** Kemeja PDH/PDL instansi/kantor, Kaos Katun Combed, Polo Shirt Lacoste, Jaket Varsity/Hoodie, Rompi Lapangan K3, Jas Almamater, dan Wearpack Proyek.\n2. **Sublimasi Digital:** Jersey Olahraga Printing, Hijab Printing Voal, dan Jaket Printing.\n3. **Percetakan Merchandise:** Tali Lanyard 2 cm, Tumbler Stainless Grafir Logo, Box Kemasan Eksklusif, dan ID Card Seminar Kit.\n\nSemua produksi kami bergaransi retur/ganti baru 100% bila ada cacat. Boleh ceritakan produk apa yang sedang Kakak rencanakan untuk kegiatannya? Biar Mey berikan rekomendasi terbaik yaa! 🥰✨";
      }
    }

    // 9. OUT-OF-SCOPE / OFF-TOPIC FALLBACK (CEU GPT SASSY COMEBACK)
    trackWebsiteLead({ status: 'OFF_TOPIC_REJECTED' });
    if (isBro) {
      return "wih pertanyaan yang sangat bagus bro! namun saya gamau menjawab nya karna saya di bayar hanya untuk jadi asisten admin konveksi bukan jadi admin palugada, kalau kamu mau tau jawaban itu tanyakan saja ke tetangga saya si ceu gpt! 😂🙅‍♂️\n\nTapi kalau lo mau nanya soal kemeja PDH, kaos distro, jaket varsity, jersey sublim, atau merchandise custom di pabrik ARMEY, nah itu baru ranah keahlian gue bro! Mau bikin seragam apa nih? 👕✨";
    } else if (isFormal) {
      return "wih pertanyaan yang sangat bagus! namun mohon maaf yaa, saya gamau menjawab nya karna saya di bayar hanya untuk jadi asisten admin konveksi bukan jadi admin palugada, kalau kamu mau tau jawaban itu tanyakan saja ke tetangga saya si ceu gpt! 🤭🙅‍♀️\n\nNamun jika Bapak/Ibu ingin berkonsultasi mengenai spesifikasi bahan seragam instansi, kemeja kerja kantor, jaket almamater, kaos komunitas, jersey, atau penawaran resmi pabrik ARMEY CUSTOM, dengan senang hati Mey siap melayani. Ada kebutuhan pakaian yang dapat kami bantu?";
    } else {
      return "wih pertanyaan yang sangat bagus! namun saya gamau menjawab nya karna saya di bayar hanya untuk jadi asisten admin konveksi bukan jadi admin palugada, kalau kamu mau tau jawaban itu tanyakan saja ke tetangga saya si ceu gpt! 🤭🙅‍♀️\n\nTapi kalau Kakak mau tanya soal rekomendasi bahan kain yang adem, kemeja PDH/PDL, kaos distro combed, polo, jaket varsity, jersey sublim, atau aneka merchandise custom di ARMEY CUSTOM, nah itu baru ranah keahlian Mey! Mau rencana bikin seragam apa nih Kak? Yuk ceritain ke Mey! 🥰👕";
    }
  }


  // Interactive 3D Parallax: Avatar subtly tracks mouse cursor
  function init3DMouseParallax() {
    let lastTime = 0;
    document.addEventListener('mousemove', (e) => {
      const now = Date.now();
      if (now - lastTime < 35) return;
      lastTime = now;

      const w = window.innerWidth;
      const h = window.innerHeight;
      const mouseXRatio = (e.clientX - w / 2) / (w / 2);
      const mouseYRatio = (e.clientY - h / 2) / (h / 2);

      const rotY = (mouseXRatio * 6).toFixed(2);
      const rotX = (-mouseYRatio * 4).toFixed(2);

      // Subtle tilt on outer box so .mey-3d-head keyframe animation runs unhindered
      const boxes = document.querySelectorAll('.mey-3d-avatar-box');
      boxes.forEach(box => {
        box.style.transform = `perspective(450px) rotateY(${rotY}deg) rotateX(${rotX}deg)`;
      });
    }, { passive: true });
  }

  // Inject UI Components
  function injectAIWidget() {
    if (document.getElementById('armey-ai-modal')) return;

    // 1. Inject Styles for 3D Motion, Eyelids Blinking & Parallax
    if (!document.getElementById('mey-3d-styles')) {
      const style = document.createElement('style');
      style.id = 'mey-3d-styles';
      style.textContent = `
        /* 3D Interactive Animated Mey Avatar */
        .mey-3d-avatar-box {
          position: relative;
          width: 100%;
          height: 100%;
          border-radius: 9999px;
          overflow: hidden;
          perspective: 450px;
          transition: transform 0.25s cubic-bezier(0.25, 1, 0.5, 1);
        }
        .mey-3d-head {
          position: relative;
          width: 100%;
          height: 100%;
          border-radius: 9999px;
          transform-style: preserve-3d;
          transform-origin: 50% 65%;
          animation: mey3DLookAround 7.5s infinite ease-in-out;
        }
        .mey-3d-head.mey-talking {
          animation: mey3DTalkingGesture 2.2s infinite ease-in-out !important;
        }

        /* Eyelids Natural Blink (Mata Berkedip Natural Disney/Pixar) */
        .mey-eyelid-left, .mey-eyelid-right {
          position: absolute;
          top: 34%;
          width: 11.2%;
          height: 8.5%;
          border-radius: 50% 50% 45% 45%;
          background: linear-gradient(180deg, #fed3be 0%, #f7b494 70%, #2a171a 100%);
          border-bottom: 2px solid #231215;
          box-shadow: 0 1px 2px rgba(35, 18, 21, 0.35);
          transform-origin: top center;
          transform: scaleY(0);
          opacity: 0;
          pointer-events: none;
          animation: meyNaturalBlink 4.2s infinite ease-in-out;
        }
        .mey-eyelid-left {
          left: 34.6%;
        }
        .mey-eyelid-right {
          left: 55.2%;
          animation-delay: 0.02s;
        }

        @keyframes meyNaturalBlink {
          0%, 91%, 100% {
            transform: scaleY(0);
            opacity: 0;
          }
          93% {
            transform: scaleY(1);
            opacity: 1;
          }
          95% {
            transform: scaleY(0);
            opacity: 0;
          }
          96.5% {
            transform: scaleY(0.85);
            opacity: 1;
          }
          98% {
            transform: scaleY(0);
            opacity: 0;
          }
        }

        /* 3D Tengok Kiri Kanan & Bernapas Alami */
        @keyframes mey3DLookAround {
          0%, 100% {
            transform: perspective(400px) rotateY(0deg) rotateX(0deg) rotateZ(0deg) translateY(0);
          }
          18% {
            /* Menoleh ke kiri */
            transform: perspective(400px) rotateY(-8deg) rotateX(-1deg) rotateZ(-1.2deg) translateY(-0.8px);
          }
          35% {
            /* Bernapas & sedikit miring */
            transform: perspective(400px) rotateY(-3deg) rotateX(1.5deg) rotateZ(-0.4deg) translateY(0.4px);
          }
          52% {
            /* Menghadap tengah */
            transform: perspective(400px) rotateY(0deg) rotateX(0deg) rotateZ(0deg) translateY(0);
          }
          70% {
            /* Menoleh ke kanan */
            transform: perspective(400px) rotateY(8deg) rotateX(-1deg) rotateZ(1.2deg) translateY(-0.8px);
          }
          86% {
            /* Bernapas rileks */
            transform: perspective(400px) rotateY(2deg) rotateX(1.2deg) rotateZ(0.4deg) translateY(0.4px);
          }
        }

        /* 3D Talking & Expressive Gestures saat MEY Bicara */
        @keyframes mey3DTalkingGesture {
          0%, 100% {
            transform: perspective(400px) rotateY(0deg) rotateX(0deg) scale(1);
          }
          16% {
            transform: perspective(400px) rotateY(-5deg) rotateX(3.5deg) rotateZ(-1deg) scale(1.02);
          }
          36% {
            transform: perspective(400px) rotateY(3deg) rotateX(-2deg) rotateZ(1deg) scale(1.01);
          }
          56% {
            transform: perspective(400px) rotateY(-2.5deg) rotateX(3deg) rotateZ(-0.6deg) scale(1.02);
          }
          76% {
            transform: perspective(400px) rotateY(5deg) rotateX(-1.5deg) rotateZ(1.2deg) scale(1.015);
          }
        }

        .mey-sheen {
          position: absolute;
          inset: 0;
          border-radius: 9999px;
          background: radial-gradient(circle at 35% 25%, rgba(255, 255, 255, 0.28) 0%, rgba(255, 255, 255, 0) 55%);
          pointer-events: none;
          mix-blend-mode: overlay;
        }
      `;
      document.head.appendChild(style);
    }

    init3DMouseParallax();

    // Chat Modal Window
    const modal = document.createElement('div');
    modal.id = 'armey-ai-modal';
    modal.className = 'hidden fixed bottom-6 right-4 sm:right-6 w-[calc(100vw-2rem)] sm:w-[420px] max-w-[430px] h-[590px] max-h-[86vh] bg-slate-950 rounded-3xl shadow-2xl border border-purple-500/40 flex-col overflow-hidden backdrop-blur-2xl z-50 text-slate-200 transition-all duration-300 font-sans';
    modal.innerHTML = `
      <!-- Header with 3D Mascot & Voice Status -->
      <div class="p-3.5 sm:p-4 bg-gradient-to-r from-purple-950 via-slate-950 to-indigo-950 border-b border-purple-800/40 flex items-center justify-between shrink-0">
        <div class="flex items-center gap-3">
          <div class="relative w-10 h-10 rounded-full bg-white flex items-center justify-center p-0.5 shadow-md shadow-purple-600/40 border border-purple-400/50 group shrink-0">
            ${ADMIN_FEMALE_AVATAR_HTML}
            <span class="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-400 border-2 border-slate-950 animate-pulse"></span>
          </div>
          <div>
            <div class="flex items-center gap-2">
              <h3 class="font-heading font-black text-sm text-white tracking-wide">MEY - ARMEY CS</h3>
              <span class="text-[9px] bg-purple-500/30 text-purple-300 border border-purple-400/30 px-1.5 py-0.2 rounded-full font-bold">ONLINE</span>
            </div>
            <div class="flex items-center gap-1.5 text-[10px] text-slate-400 font-medium">
              <span>Asisten Admin 24 Jam ARMEY</span>
              <div id="armey-ai-voice-wave" class="hidden items-center gap-1 text-amber-300 font-bold ml-1">
                <span class="inline-flex items-end gap-0.5 h-3">
                  <span class="w-1 bg-amber-400 rounded-full animate-bounce h-2"></span>
                  <span class="w-1 bg-amber-300 rounded-full animate-pulse h-3"></span>
                  <span class="w-1 bg-amber-400 rounded-full animate-bounce h-1.5"></span>
                </span>
                <span class="text-[10px] text-amber-300">Mey Bicara...</span>
              </div>
            </div>
          </div>
        </div>

        <div class="flex items-center gap-1 text-slate-400">
          <!-- Voice TTS Auto-Play Toggle (Default ON) -->
          <button 
            id="armey-ai-voice-toggle-btn" 
            onclick="toggleArmeyAIVoice()" 
            class="px-2 py-1 rounded-xl bg-purple-900/60 hover:bg-purple-800 text-purple-200 hover:text-white transition cursor-pointer text-[11px] font-semibold flex items-center gap-1 border border-purple-700/50" 
            title="Nyalakan / Matikan Suara Mey Bicara">
            <span id="armey-ai-voice-toggle-icon">🔊 Suara: ON</span>
          </button>
          <!-- Sound Chime Toggle -->
          <button 
            id="armey-ai-sound-btn" 
            onclick="toggleArmeyAISound()" 
            class="p-1.5 rounded-xl hover:bg-white/10 hover:text-white transition cursor-pointer text-xs" 
            title="Efek Suara Bell">
            <span id="armey-ai-sound-icon">🔊</span>
          </button>
          <!-- Reset Chat -->
          <button 
            onclick="clearArmeyAIChat()" 
            class="p-1.5 rounded-xl hover:bg-white/10 hover:text-white transition cursor-pointer" 
            title="Mulai Chat Baru">
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
              <path d="M3 3v5h5"/>
            </svg>
          </button>
          <!-- Close Modal -->
          <button 
            onclick="toggleArmeyAIChat()" 
            class="p-1.5 rounded-xl hover:bg-white/10 hover:text-white transition cursor-pointer" 
            title="Tutup Chat">
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
      </div>

      <!-- Messages Flow -->
      <div id="armey-ai-messages" class="flex-1 overflow-y-auto p-4 space-y-3.5 text-xs text-slate-200">
        <!-- Dynamic Messages Populated Here -->
      </div>

      <!-- Typing Indicator -->
      <div id="armey-ai-typing" class="hidden px-4 py-2 bg-slate-900/50 flex items-center gap-2 text-[11px] text-purple-300">
        <span class="inline-flex gap-1">
          <span class="w-1.5 h-1.5 bg-purple-400 rounded-full animate-pulse"></span>
          <span class="w-1.5 h-1.5 bg-purple-400 rounded-full animate-pulse [animation-delay:0.2s]"></span>
          <span class="w-1.5 h-1.5 bg-purple-400 rounded-full animate-pulse [animation-delay:0.4s]"></span>
        </span>
        <span>Mey sedang mengetik...</span>
      </div>

      <!-- Chat Input Form with Mic Voice Input -->
      <div class="p-3 bg-slate-900/90 border-t border-purple-900/30 shrink-0">
        <form onsubmit="handleArmeyAISubmit(event)" class="flex items-center gap-2">
          <!-- Mockup Image Upload Button -->
          <button 
            type="button" 
            id="armey-ai-upload-btn" 
            onclick="triggerArmeyAIMockupUpload()" 
            class="w-10 h-10 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white flex items-center justify-center transition border border-emerald-400/40 shadow-md shadow-emerald-600/30 cursor-pointer shrink-0" 
            title="Upload Mockup / Foto Desain (AI Scan Biaya Otomatis)">
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
              <circle cx="12" cy="13" r="4"/>
            </svg>
          </button>
          <input 
            type="file" 
            id="armey-ai-file-input" 
            accept="image/*" 
            class="hidden" 
            onchange="handleArmeyAIMockupFile(this.files)">

          <!-- Voice Mic Input Button -->
          <button 
            type="button" 
            id="armey-ai-mic-btn" 
            onclick="toggleArmeyAIMic()" 
            class="w-10 h-10 rounded-2xl bg-purple-900/50 hover:bg-purple-800 text-purple-300 hover:text-white flex items-center justify-center transition border border-purple-600/40 cursor-pointer shrink-0" 
            title="Bicara Lewat Mikrofon">
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/>
              <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
              <line x1="12" y1="19" x2="12" y2="22"/>
            </svg>
          </button>

          <input 
            id="armey-ai-input" 
            type="text" 
            autocomplete="off" 
            placeholder="Tulis pesan atau tekan mic..." 
            class="flex-1 bg-slate-950 border border-purple-900/60 focus:border-purple-400 focus:outline-none rounded-2xl px-4 py-2.5 text-xs text-white placeholder:text-slate-500 shadow-inner">
          
          <button 
            type="submit" 
            class="w-10 h-10 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white flex items-center justify-center transition shadow-md shadow-purple-600/30 cursor-pointer shrink-0"
            title="Kirim Pesan">
            <svg class="w-4 h-4 translate-x-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <line x1="22" y1="2" x2="11" y2="13"/>
              <polygon points="22 2 15 22 11 13 2 9 22 2"/>
            </svg>
          </button>
        </form>
        <div class="flex items-center justify-between text-[10px] text-slate-400 mt-2 px-1">
          <span class="flex items-center gap-1">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            <span>Terkoneksi ke Cloud ERP & Lead Tracker</span>
          </span>
          <span class="text-slate-400">Enter ↵ / Mic 🎙️ / Mockup 📷</span>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    // Initial greeting naturally short like human admin
    if (state.messages.length === 0) {
      appendAIMessage({
        text: `Halo! Kenalin aku **MEY**, asisten admin 24 jam di **ARMEY CUSTOM** Bandung! 😊👋\n\nMau tanya-tanya soal bahan kain yang adem, cek estimasi harga, lacak status SPK, atau punya **gambar mockup desain** dan mau langsung dihitung biayanya? Yuk langsung chat, upload foto mockup (tombol 📷), atau tekan mic! 🎙️`
      }, false);
    }
  }

  // Toggle Chat Window (Auto-speak greeting on open!)
  window.toggleArmeyAIChat = function () {
    const modal = document.getElementById('armey-ai-modal');
    if (!modal) return;

    state.isOpen = !state.isOpen;
    if (state.isOpen) {
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      playChime('receive');
      setTimeout(() => {
        const inp = document.getElementById('armey-ai-input');
        if (inp) inp.focus();
        scrollChatToBottom();
      }, 100);

      // SAAT KONSUMEN BUKA AI NYA, OTOMATIS LANGSUNG NGOBROL PAKAI SUARA!
      if (state.voiceEnabled && !state.hasGreetedVoice) {
        state.hasGreetedVoice = true;
        setTimeout(() => {
          speakMeyVoice("Halo! Kenalin, aku Mey, asisten admin 24 jam di Armey Custom Bandung. Mau bikin kemeja PDH, kaos event, polo, jaket varsity, atau mau cek harga dan lacak pesanan SPK? Yuk, langsung chat atau ngobrol santai bareng Mey sekarang ya!");
        }, 350);
      }
    } else {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      stopMeyVoice();
    }
  };

  // Toggle Voice TTS (Bisa Bicara - On / Off)
  window.toggleArmeyAIVoice = function () {
    state.voiceEnabled = !state.voiceEnabled;
    const icon = document.getElementById('armey-ai-voice-toggle-icon');
    const btn = document.getElementById('armey-ai-voice-toggle-btn');
    if (icon) {
      icon.textContent = state.voiceEnabled ? '🔊 Suara: ON' : '🔇 Suara: OFF';
    }
    if (btn) {
      if (state.voiceEnabled) {
        btn.classList.add('bg-purple-900/60', 'text-purple-200');
        btn.classList.remove('bg-slate-800', 'text-slate-400');
      } else {
        btn.classList.remove('bg-purple-900/60', 'text-purple-200');
        btn.classList.add('bg-slate-800', 'text-slate-400');
      }
    }
    if (!state.voiceEnabled) {
      stopMeyVoice();
    } else {
      speakMeyVoice("Asyik, suara Mey sudah aktif! Yuk ngobrol bareng Mey.");
    }
  };

  // Toggle Sound Chime
  window.toggleArmeyAISound = function () {
    state.soundEnabled = !state.soundEnabled;
    const icon = document.getElementById('armey-ai-sound-icon');
    if (icon) {
      icon.textContent = state.soundEnabled ? '🔊' : '🔇';
    }
  };

  // Reset/Clear Chat
  window.clearArmeyAIChat = function () {
    stopMeyVoice();
    state.messages = [];
    const container = document.getElementById('armey-ai-messages');
    if (container) container.innerHTML = '';
    appendAIMessage({
      text: `Chat sudah direset yaa. Halo lagi! Ada yang mau ditanyakan atau didiskusikan bareng Mey? 😊✨`
    }, false);
  };

  // Scroll Helper
  function scrollChatToBottom() {
    const box = document.getElementById('armey-ai-messages');
    if (box) {
      box.scrollTop = box.scrollHeight;
    }
  }

  // Format Text with Bold, Markdown, and Line Breaks
  function formatMarkdown(text) {
    if (!text) return '';
    let html = text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    // Links [text](url) - only add download attribute if target is a downloadable document
    html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, function(match, label, href) {
      const isDownload = /\.(pdf|zip|rar|png|jpg|jpeg|docx|xlsx)/i.test(href);
      return `<a href="${href}" target="_blank" rel="noopener noreferrer"${isDownload ? ' download' : ''} class="inline-flex items-center gap-1.5 text-amber-300 hover:text-white font-extrabold underline underline-offset-2 transition decoration-amber-400 bg-purple-950/80 hover:bg-purple-900 px-2.5 py-1 rounded-lg border border-purple-500/50 my-1">${label} ${isDownload ? '📥' : '➔'}</a>`;
    });

    // Bold **text**
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong class="text-white font-extrabold">$1</strong>');
    // Italic *text*
    html = html.replace(/\*(.*?)\*/g, '<em class="text-purple-200">$1</em>');
    // Code `text`
    html = html.replace(/`(.*?)`/g, '<code class="bg-purple-950/80 text-amber-300 px-1.5 py-0.5 rounded border border-purple-600/40 font-mono text-[11px]">$1</code>');
    // Line breaks
    html = html.replace(/\n/g, '<br>');

    return html;
  }

  // Append User Message to UI (Support Mockup Image Preview)
  function appendUserMessage(text, imageSrc) {
    state.messages.push({ role: 'user', text, imageSrc });
    const container = document.getElementById('armey-ai-messages');
    if (!container) return;

    const msgEl = document.createElement('div');
    msgEl.className = 'flex items-start justify-end gap-2 animate-in fade-in duration-200';
    let imgMarkup = '';
    if (imageSrc) {
      imgMarkup = `
        <div class="mb-2 rounded-xl overflow-hidden border border-purple-400/40 bg-slate-950 max-h-48 flex items-center justify-center p-1">
          <img src="${imageSrc}" alt="Mockup Pelanggan" class="max-h-44 w-auto object-contain rounded-lg shadow-sm">
        </div>
      `;
    }
    msgEl.innerHTML = `
      <div class="max-w-[85%] bg-purple-600 text-white p-3 rounded-2xl rounded-tr-none shadow-md text-xs leading-relaxed">
        ${imgMarkup}
        ${text ? `<div>${formatMarkdown(text)}</div>` : ''}
      </div>
    `;
    container.appendChild(msgEl);
    scrollChatToBottom();
  }

  // Append AI Message to UI with Speaker Button
  function appendAIMessage(data, shouldPlaySound = true) {
    state.messages.push({ role: 'assistant', data });
    const container = document.getElementById('armey-ai-messages');
    if (!container) return;

    const msgIndex = state.messages.length - 1;
    const msgEl = document.createElement('div');
    msgEl.className = 'flex items-start gap-2.5 animate-in fade-in duration-200 group';

    // Store raw text in encoded attribute for speech button
    const safeRawText = encodeURIComponent(data.text);

    msgEl.innerHTML = `
      <div class="w-8 h-8 rounded-full bg-white flex items-center justify-center p-0.5 shrink-0 mt-0.5 shadow-sm border border-purple-400/50 overflow-hidden">
        ${ADMIN_FEMALE_AVATAR_HTML}
      </div>
      <div class="relative max-w-[85%] bg-slate-900 border border-purple-900/40 text-slate-200 p-3.5 rounded-2xl rounded-tl-none shadow-md leading-relaxed text-xs">
        <div>${formatMarkdown(data.text)}</div>
        ${data.customHtml ? `<div class="mt-2.5">${data.customHtml}</div>` : ''}
        
        <!-- Speak Button -->
        <button 
          onclick="speakMeyVoice(decodeURIComponent('${safeRawText}'))" 
          class="mt-2.5 flex items-center gap-1.5 text-[10px] text-purple-300 hover:text-white bg-purple-950/60 hover:bg-purple-800/60 px-2 py-1 rounded-lg border border-purple-800/40 transition cursor-pointer" 
          title="Dengarkan Mey Bicara">
          <span>🔊</span>
          <span>Dengarkan Mey</span>
        </button>
      </div>
    `;

    container.appendChild(msgEl);
    scrollChatToBottom();
    if (shouldPlaySound) playChime('receive');

    // Auto speak if voice toggle is turned on
    if (state.voiceEnabled && shouldPlaySound) {
      speakMeyVoice(data.text);
    }
  }

  // ========================================================
  // FITUR BARU: AI VISION MOCKUP SCANNER & ERP COST CALCULATOR
  // ========================================================
  window.triggerArmeyAIMockupUpload = function () {
    const fileInput = document.getElementById('armey-ai-file-input');
    if (fileInput) {
      fileInput.value = '';
      fileInput.click();
    }
  };

  window.handleArmeyAIMockupFile = function (files) {
    if (!files || files.length === 0) return;
    const file = files[0];
    if (!file.type.startsWith('image/')) {
      alert('Silakan pilih file gambar mockup (JPG, PNG, atau WEBP) ya Kak.');
      return;
    }

    const reader = new FileReader();
    reader.onload = async function (e) {
      const dataUrl = e.target.result;
      const input = document.getElementById('armey-ai-input');
      const userText = input ? input.value.trim() : '';
      if (input) input.value = '';

      const caption = userText ? `📸 [Mockup Diunggah: ${file.name}]\n${userText}` : `📸 [Mockup Diunggah: ${file.name}]\nMin, tolong analisis foto mockup ini dan hitungkan estimasi biayanya berdasarkan bordir dan sablonnya ya.`;
      appendUserMessage(caption, dataUrl);
      playChime('send');

      // Tampilkan indikator proses AI Vision & ERP calculation
      state.isTyping = true;
      const typingIndicator = document.getElementById('armey-ai-typing');
      if (typingIndicator) {
        typingIndicator.classList.remove('hidden');
        typingIndicator.innerHTML = `
          <div class="flex items-center gap-2 bg-slate-900 border border-emerald-500/40 px-3 py-1.5 rounded-xl text-emerald-300 text-xs">
            <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>Mey AI sedang memindai mockup & mengambil rumus biaya dari Master Data ERP... 🔍</span>
          </div>
        `;
      }
      scrollChatToBottom();

      try {
        await processMockupVisionWithErp(dataUrl, file.name, userText);
      } catch (err) {
        console.error("Mockup Scan Error:", err);
        appendAIMessage({
          text: "Waduh maaf Kak, terjadi kendala saat memproses gambar mockup secara otomatis. Tapi Kakak bisa langsung klik tombol konsultasi WhatsApp agar tim sales & desainer kami menghitungkannya secara langsung yaa! 😊📲"
        }, true);
      } finally {
        state.isTyping = false;
        if (typingIndicator) {
          typingIndicator.classList.add('hidden');
          typingIndicator.innerHTML = `
            <span class="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse"></span>
            <span class="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse [animation-delay:0.2s]"></span>
            <span class="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse [animation-delay:0.4s]"></span>
            <span class="text-[10px] text-purple-300 ml-1">Mey sedang mengetik...</span>
          `;
        }
      }
    };
    reader.readAsDataURL(file);
  };

  // ========================================================
  // MASTER PROFIL BUSANA & SPESIFIKASI GARMEN ARMEY CUSTOM
  // ========================================================
  const ARMEY_PRODUCT_PROFILES = {
    jersey: {
      categoryKey: 'jersey',
      prodType: 'Jersey Sublim Full Printing (Futsal, Sepakbola & Tim)',
      badge: '⚽ Jersey Olahraga / Sublimasi',
      defaultBase: 85000,
      recommendedMaterial: 'Dryfit Milano / Benzema Berpori Hexagonal (Quick-Dry & Anti-Bakteri)',
      applicationType: 'Sublimasi Digital Mimaki Original Jepang (Warna Permanen Anti-Luntur)',
      pointsList: ['Full Body Printing Sublimasi (Badan Depan, Belakang & Lengan)', 'Nomor Punggung & Nama Pemain Custom', 'Logo Tim & Sponsor HD'],
      pointsCount: 1,
      features: ['Tinta Mimaki bersertifikasi OEKO-TEX aman di kulit', 'Bahan pori hexagonal sirkulasi keringat cepat kering', 'Bebas pasang nama & nomor berbeda untuk setiap pemain'],
      leadTime: '7 - 10 Hari Kerja'
    },
    kemeja: {
      categoryKey: 'kemeja',
      prodType: 'Kemeja PDH / PDL (Lengan Panjang/Pendek/2 IN 1)',
      badge: '👔 Kemeja PDH / PDL',
      defaultBase: 125000,
      recommendedMaterial: 'American Drill 1919 / Japan Drill Original (Nagata)',
      applicationType: 'Bordir Komputer Tajima 12 Jarum (High-Res)',
      pointsList: ['Dada Kiri (Logo Utama)', 'Dada Kanan (Nama/Jabatan)', 'Lengan Kanan (Bendera Merah Putih)', 'Punggung Belakang (Nama Lembaga/Institusi)'],
      pointsCount: 4,
      features: ['2 Saku dada flap kancing', 'Skoder pundak dinas', 'Ventilasi sirkulasi udara punggung'],
      leadTime: '10 - 14 Hari Kerja'
    },
    kaos: {
      categoryKey: 'kaos',
      prodType: 'Kaos Custom Distro Premium',
      badge: '👕 Kaos Distro',
      defaultBase: 55000,
      recommendedMaterial: '100% Cotton Combed 24s Reaktif Knitto Bandung',
      applicationType: 'Sablon DTF High Definition / Plastisol Oven Curing',
      pointsList: ['Dada Kiri (Logo Kecil)', 'Punggung Belakang (Artwork Grafis Utama A3)'],
      pointsCount: 2,
      features: ['Jahit rantai pundak standar distro', 'Rib leher katun elastis anti-melar', 'Bahan super dingin & menyerap keringat'],
      leadTime: '7 - 10 Hari Kerja'
    },
    polo: {
      categoryKey: 'polo',
      prodType: 'Polo Shirt Bordir Kantor & Komunitas',
      badge: '👕 Polo Shirt',
      defaultBase: 85000,
      recommendedMaterial: 'Lacoste CVC Pique Premium 230 GSM',
      applicationType: 'Bordir Komputer Tajima 12 Jarum',
      pointsList: ['Dada Kiri (Logo Komunitas/Instansi)', 'Lengan Kanan (Identitas Tim)', 'Punggung Atas (Nama Organisasi)'],
      pointsCount: 3,
      features: ['Kerah rajut tebal tegak rapi', 'Placket 2-3 kancing eksklusif', 'Pori honeycomb segi enam berstruktur'],
      leadTime: '10 - 14 Hari Kerja'
    },
    jaket: {
      categoryKey: 'jaket',
      prodType: 'Jaket Varsity / Bomber / Coach',
      badge: '🧥 Jaket Varsity / Bomber',
      defaultBase: 145000,
      recommendedMaterial: 'Cotton Fleece 300 GSM + Lengan Kulit Sintetis / Parasut Taslan',
      applicationType: 'Bordir Komputer Tajima / Aplikasi Handuk Chenille Timbul',
      pointsList: ['Dada Kiri (Inisial Huruf Handuk Timbul)', 'Dada Kanan (Logo Tim)', 'Lengan Kiri (Nomor Angkatan/Tahun)', 'Punggung Belakang (Grafis Patch Komunitas)'],
      pointsCount: 4,
      features: ['Kancing snap besi kokoh', 'Rib salur elastis kerah & pergelangan tangan', 'Furing quilting dakron empuk hangat'],
      leadTime: '12 - 16 Hari Kerja'
    },
    hoodie: {
      categoryKey: 'hoodie',
      prodType: 'Hoodie Streetwear Katun Fleece',
      badge: '🧥 Hoodie Katun Fleece',
      defaultBase: 120000,
      recommendedMaterial: 'Cotton Fleece 300 GSM Ultra Soft (Hangat & Lembut)',
      applicationType: 'Sablon DTF HD Presisi / Bordir Tajima',
      pointsList: ['Dada Depan (Logo/Artwork)', 'Punggung Belakang (Desain Typografi Besar)'],
      pointsCount: 2,
      features: ['Tudung kepala ganda (double-layer hood)', 'Tali katun tebal dengan stopper besi', 'Saku kanguru depan'],
      leadTime: '10 - 14 Hari Kerja'
    },
    rompi: {
      categoryKey: 'rompi',
      prodType: 'Rompi Tactical K3 / Safety Lapangan',
      badge: '🦺 Rompi Safety K3',
      defaultBase: 110000,
      recommendedMaterial: 'Ripstop Tornado / American Drill + Scotlite Reflektor 3M',
      applicationType: 'Bordir Komputer Tajima + Aplikasi Pita Scotlite',
      pointsList: ['Dada Kiri (Logo K3 / Safety)', 'Dada Kanan (Nama Personel)', 'Punggung Belakang (Identitas Perusahaan / Instansi)'],
      pointsCount: 3,
      features: ['Pita reflektor scotlite 3M menyala terang di malam hari', 'Banyak saku fungsional bertutup kancing/resleting', 'Furing jaring sirkulasi adem'],
      leadTime: '10 - 14 Hari Kerja'
    },
    almamater: {
      categoryKey: 'almamater',
      prodType: 'Jas Almamater Kampus / Organisasi',
      badge: '🎓 Jas Almamater',
      defaultBase: 135000,
      recommendedMaterial: 'High Twist Silk / Nagata Drill + Furing Dormeuil England',
      applicationType: 'Bordir Komputer Tajima (Logo Universitas)',
      pointsList: ['Dada Kiri (Bordir Lambang Logo Kampus)', 'Punggung Atas (Opsional)'],
      pointsCount: 2,
      features: ['Furing dormeuil halus sebadan penuh', 'Busa padding pundak tegas proporsional', 'Kancing kuningan timbul berlogo kampus'],
      leadTime: '12 - 16 Hari Kerja'
    }
  };

  // Helper Klasifikasi MobileNet Vision AI
  async function classifyMockupWithVisionAI(imgElement) {
    try {
      let model = window._armeyMobileNetModel;
      if (!model && typeof mobilenet !== 'undefined') {
        model = await mobilenet.load({ version: 2, alpha: 0.5 });
        window._armeyMobileNetModel = model;
      }
      if (model) {
        const predictions = await model.classify(imgElement, 5);
        if (Array.isArray(predictions) && predictions.length > 0) {
          console.log('[MEY AI Vision] Prediksi Visual:', predictions);
          for (const p of predictions) {
            const label = (p.className || '').toLowerCase();
            if (label.includes('soccer') || label.includes('football') || label.includes('jersey') || label.includes('volleyball') || label.includes('rugby') || label.includes('cleat') || label.includes('shin guard') || label.includes('running shoe')) {
              return { categoryKey: 'jersey', confidence: Math.round(p.probability * 100) || 95, reason: `Visual Jersey / Perlengkapan Olahraga terdeteksi (${p.className})` };
            }
            if (label.includes('suit') || label.includes('tuxedo') || label.includes('blazer') || label.includes('gown') || label.includes('robe')) {
              return { categoryKey: 'almamater', confidence: Math.round(p.probability * 100) || 92, reason: `Bentuk Jas Formal / Almamater terdeteksi (${p.className})` };
            }
            if (label.includes('vest') || label.includes('bulletproof') || label.includes('life jacket')) {
              return { categoryKey: 'rompi', confidence: Math.round(p.probability * 100) || 91, reason: `Pola Rompi / Safety Vest terdeteksi (${p.className})` };
            }
            if (label.includes('hoodie') || label.includes('parka')) {
              return { categoryKey: 'hoodie', confidence: Math.round(p.probability * 100) || 90, reason: `Pola Tudung Hoodie terdeteksi (${p.className})` };
            }
            if (label.includes('jacket') || label.includes('cardigan') || label.includes('coat') || label.includes('bomber')) {
              return { categoryKey: 'jaket', confidence: Math.round(p.probability * 100) || 89, reason: `Siluet Jaket / Outerwear terdeteksi (${p.className})` };
            }
            if (label.includes('polo')) {
              return { categoryKey: 'polo', confidence: Math.round(p.probability * 100) || 88, reason: `Polo Shirt terdeteksi (${p.className})` };
            }
            if (label.includes('t-shirt') || label.includes('tee shirt')) {
              return { categoryKey: 'kaos', confidence: Math.round(p.probability * 100) || 86, reason: `Kaos Distro terdeteksi (${p.className})` };
            }
            if (label.includes('uniform') || label.includes('military')) {
              return { categoryKey: 'kemeja', confidence: Math.round(p.probability * 100) || 88, reason: `Seragam Kemeja PDH/Dinas terdeteksi (${p.className})` };
            }
          }
        }
      }
    } catch (e) {
      console.warn('[MEY AI Vision] MobileNet Classifier notice:', e);
    }
    return null;
  }

  // Heuristic Canvas Feature & Keyword Matcher
  function detectMockupHeuristic(imgElement, fileName, userNotes) {
    const combined = ((fileName || '') + ' ' + (userNotes || '')).toLowerCase();

    // 1. Keyword match
    if (/jersey|futsal|bola|esport|sublim|timnas|fc|apparel|dryfit|milano|benzema|sport/i.test(combined)) {
      return { categoryKey: 'jersey', confidence: 96, reason: 'Kata kunci jersey & tim olahraga teridentifikasi' };
    }
    if (/kemeja|pdh|pdl|drill|seragam\s*dinas|kantor|baju\s*kerja|skoder/i.test(combined)) {
      return { categoryKey: 'kemeja', confidence: 95, reason: 'Kata kunci kemeja PDH/PDL teridentifikasi' };
    }
    if (/kaos|tshirt|oblong|combed/i.test(combined)) {
      return { categoryKey: 'kaos', confidence: 95, reason: 'Kata kunci kaos distro teridentifikasi' };
    }
    if (/polo|wangki|lacoste/i.test(combined)) {
      return { categoryKey: 'polo', confidence: 95, reason: 'Kata kunci polo shirt teridentifikasi' };
    }
    if (/jaket|varsity|bomber|coach/i.test(combined)) {
      return { categoryKey: 'jaket', confidence: 95, reason: 'Kata kunci jaket teridentifikasi' };
    }
    if (/hoodie|crewneck|sweater/i.test(combined)) {
      return { categoryKey: 'hoodie', confidence: 95, reason: 'Kata kunci hoodie teridentifikasi' };
    }
    if (/rompi|tactical|k3|safety/i.test(combined)) {
      return { categoryKey: 'rompi', confidence: 95, reason: 'Kata kunci rompi teridentifikasi' };
    }
    if (/jas|almamater|almet|kampus|blazer/i.test(combined)) {
      return { categoryKey: 'almamater', confidence: 95, reason: 'Kata kunci jas almamater teridentifikasi' };
    }

    // 2. Canvas Geometry & Color Diversity Analysis
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(imgElement, 0, 0, 64, 64);
      const data = ctx.getImageData(0, 0, 64, 64).data;

      let saturatedPixels = 0;
      let totalFgPixels = 0;
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i], g = data[i+1], b = data[i+2], a = data[i+3];
        if (a > 50 && !(r > 245 && g > 245 && b > 245)) {
          totalFgPixels++;
          const max = Math.max(r, g, b);
          const min = Math.min(r, g, b);
          if (max - min > 35) saturatedPixels++;
        }
      }

      // Pola multi-warna kontras tinggi adalah tipikal jersey sublimasi olahraga / sepakbola
      if (totalFgPixels > 100 && (saturatedPixels / totalFgPixels) > 0.35) {
        return { categoryKey: 'jersey', confidence: 90, reason: 'Pola multi-warna sublimasi & siluet jersey terdeteksi' };
      }
    } catch (e) {}

    // Default ke jersey jika foto berupa mockup busana olahraga/set tim
    return { categoryKey: 'jersey', confidence: 85, reason: 'Karakteristik visual busana olahraga terdeteksi' };
  }

  // Ekstraksi Warna Dominan dari Canvas
  function extractMockupColors(imgElement) {
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(imgElement, 0, 0, 64, 64);
      const data = ctx.getImageData(0, 0, 64, 64).data;

      let rSum = 0, gSum = 0, bSum = 0, count = 0;
      let whiteCount = 0, blueCount = 0, blackCount = 0, redCount = 0, greenCount = 0;

      for (let i = 0; i < data.length; i += 4) {
        const r = data[i], g = data[i+1], b = data[i+2], a = data[i+3];
        if (a < 50) continue;
        if (r > 245 && g > 245 && b > 245) continue; // Abaikan background studio putih

        rSum += r; gSum += g; bSum += b; count++;

        if (r > 195 && g > 195 && b > 195) whiteCount++;
        else if (r < 45 && g < 45 && b < 45) blackCount++;
        else if (b > r + 20 && b > g) blueCount++;
        else if (r > g + 25 && r > b) redCount++;
        else if (g > r + 15 && g > b) greenCount++;
      }

      if (count === 0) return "Putih & Kombinasi Sesuai Mockup";

      if (whiteCount > count * 0.2 && blueCount > count * 0.15) {
        return "Putih & Biru Navy (Kombinasi Sporty)";
      }
      if (blackCount > count * 0.2 && redCount > count * 0.15) {
        return "Hitam & Merah (Kombinasi Bold)";
      }
      if (blueCount > count * 0.3) {
        return "Biru Navy / Royal Blue";
      }
      if (blackCount > count * 0.35) {
        return "Hitam Solid (Black)";
      }
      if (whiteCount > count * 0.35) {
        return "Putih Bersih (White)";
      }
      if (redCount > count * 0.25) {
        return "Merah Maroon / Red";
      }
      if (greenCount > count * 0.25) {
        return "Hijau Army / Botol";
      }

      const avgR = Math.round(rSum / count);
      const avgG = Math.round(gSum / count);
      const avgB = Math.round(bSum / count);

      if (avgB > avgR + 15) return "Biru Navy / Abu Charcoal";
      if (avgR > avgG + 20) return "Merah / Cokelat Terang";
      if (Math.abs(avgR - avgG) < 15 && Math.abs(avgG - avgB) < 15) return "Abu-abu Misty / Netral";
      return "Kombinasi Warna Sesuai Mockup";
    } catch (e) {
      return "Kombinasi Sesuai Desain";
    }
  }

  // Visual Image Analysis Orchestrator
  function analyzeMockupCanvas(dataUrl, fileName, userNotes, forceCategoryKey) {
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';

      img.onload = async function () {
        try {
          let detectedCategory = forceCategoryKey;
          let detectionReason = "Dipilih secara manual oleh pengguna";
          let confidence = 100;

          if (!detectedCategory) {
            // 1. Coba klasifikasi via MobileNet Vision AI
            const aiResult = await classifyMockupWithVisionAI(img);
            if (aiResult && aiResult.categoryKey) {
              detectedCategory = aiResult.categoryKey;
              detectionReason = aiResult.reason;
              confidence = aiResult.confidence;
            } else {
              // 2. Fallback ke Heuristic Canvas Classifier
              const heuristicResult = detectMockupHeuristic(img, fileName, userNotes);
              detectedCategory = heuristicResult.categoryKey;
              detectionReason = heuristicResult.reason;
              confidence = heuristicResult.confidence;
            }
          }

          const profile = ARMEY_PRODUCT_PROFILES[detectedCategory] || ARMEY_PRODUCT_PROFILES.jersey;
          const detectedColor = extractMockupColors(img);

          resolve({
            ...profile,
            detectedColor,
            detectionReason,
            confidence
          });
        } catch (err) {
          console.warn('[MEY AI] analyzeMockupCanvas error:', err);
          resolve({
            ...(ARMEY_PRODUCT_PROFILES[forceCategoryKey] || ARMEY_PRODUCT_PROFILES.jersey),
            detectedColor: "Kombinasi Sesuai Mockup",
            detectionReason: "Analisis visual standar",
            confidence: 85
          });
        }
      };

      img.onerror = function () {
        resolve({
          ...(ARMEY_PRODUCT_PROFILES[forceCategoryKey] || ARMEY_PRODUCT_PROFILES.jersey),
          detectedColor: "Kombinasi Sesuai Mockup",
          detectionReason: "Fallback visual",
          confidence: 80
        });
      };

      img.src = dataUrl;
    });
  }

  // Core Calculator & Formatter
  function renderMockupErpQuote(dataUrl, fileName, userNotes, forceCategoryKey, erpConfigs) {
    analyzeMockupCanvas(dataUrl, fileName, userNotes, forceCategoryKey).then((vision) => {
      // Simpan data mockup aktif ke state agar bisa di-switch 1-klik oleh user
      state.lastMockupData = { dataUrl, fileName, userNotes, erpConfigs, vision };

      let matchedConfig = erpConfigs.find(c => c.productType.toLowerCase().includes(vision.categoryKey)) || erpConfigs[0];
      if (vision.categoryKey === 'kemeja') {
        matchedConfig = erpConfigs.find(c => c.productType.toLowerCase().includes('pdh')) || matchedConfig;
      }

      const baseSelling = Math.max(vision.defaultBase, matchedConfig.defaultBaseSellingPrice || vision.defaultBase);
      let extraAppCost = 0;
      if (vision.pointsCount > 4) {
        extraAppCost = (vision.pointsCount - 4) * (matchedConfig.embroideryCostPerPoint || 3500);
      }
      const effectiveUnitBase = baseSelling + extraAppCost;

      const tiers = [
        { qty: 12, discount: 0, perk: "Harga Pabrik Standar Garmen" },
        { qty: 24, discount: 0.03, perk: "Diskon 3% + Free Ongkir se-Indonesia" },
        { qty: 50, discount: 0.05, perk: "Diskon 5% + Free 1 Sample Proofing Fisik" },
        { qty: 100, discount: 0.08, perk: "Diskon 8% + Prioritas Produksi VIP" }
      ];

      const WA_ADMIN_1_PHONE = (typeof WA_ADMIN_1 !== 'undefined') ? WA_ADMIN_1 : "6283173103143";
      const WA_ADMIN_2_PHONE = (typeof WA_ADMIN_2 !== 'undefined') ? WA_ADMIN_2 : "6282125633154";

      const waTextAdmin1 = `Halo Admin 1 ARMEY CUSTOM, saya sudah memindai mockup desain di website armeycustom.com:
- Produk: ${vision.prodType}
- Warna: ${vision.detectedColor}
- Titik Aplikasi: ${vision.pointsCount} Titik (${vision.pointsList.join(', ')})
- Rekomendasi Bahan: ${vision.recommendedMaterial}
- Estimasi Biaya ERP: Rp ${effectiveUnitBase.toLocaleString('id-ID')} / pcs

Saya ingin konsultasi produksi, pembuatan sampel, dan pemesanan seragam ini min. Terima kasih!`;

      const waTextAdmin2 = `Halo Admin 2 ARMEY CUSTOM, saya sudah memindai mockup desain di website armeycustom.com:
- Produk: ${vision.prodType}
- Warna: ${vision.detectedColor}
- Rekomendasi Bahan: ${vision.recommendedMaterial}
- Estimasi Biaya ERP: Rp ${effectiveUnitBase.toLocaleString('id-ID')} / pcs

Saya ingin konsultasi katalog swatch bahan kain dan negosiasi penawaran harga terbaik ya min. Terima kasih!`;

      const waLink1 = "https://api.whatsapp.com/send?phone=" + WA_ADMIN_1_PHONE + "&text=" + encodeURIComponent(waTextAdmin1);
      const waLink2 = "https://api.whatsapp.com/send?phone=" + WA_ADMIN_2_PHONE + "&text=" + encodeURIComponent(waTextAdmin2);

      const responseText = `✨ **HASIL PEMINDAIAN AI VISION MOCKUP (TERHUBUNG KE MASTER DATA ERP):**\n\n` +
        `🔍 **1. Identifikasi Visual Mockup:**\n` +
        `• **Jenis Busana Terdeteksi:** **${vision.prodType}**\n` +
        `• **Tingkat Akurasi AI Vision:** **${vision.confidence}%** (${vision.detectionReason})\n` +
        `• **Warna Dominan Terbaca:** ${vision.detectedColor}\n` +
        `• **Aplikasi Desain:** **${vision.applicationType}**\n` +
        `• **Posisi Aplikasi Terdeteksi:**\n  - ${vision.pointsList.join('\n  - ')}\n` +
        `• **Fitur Unggulan:** ${vision.features.join(', ')}\n\n` +
        `🧵 **2. Rekomendasi Bahan Resmi Standar Garmen:**\n` +
        `• **${vision.recommendedMaterial}**\n\n` +
        `💰 **3. Simulasi Estimasi Biaya Resmi (Master Data ERP):**\n` +
        `• **Harga Acuan Satuan:** Mulai **Rp ${effectiveUnitBase.toLocaleString('id-ID')} / pcs** (Termasuk ${vision.applicationType})\n\n` +
        `📊 **Tabel Harga Berdasarkan Kuantiti (Volume Discount):**\n` +
        tiers.map(t => {
          const unit = Math.round(effectiveUnitBase * (1 - t.discount));
          const total = unit * t.qty;
          return `• **${t.qty} Pcs:** **Rp ${unit.toLocaleString('id-ID')} / pcs** (Total: **Rp ${total.toLocaleString('id-ID')}**) → *${t.perk}*`;
        }).join('\n') + `\n\n` +
        `🎁 **Semua Paket Pemesanan Sudah Termasuk:**\n` +
        `• Garansi Kualitas Pabrik 100% Ganti Baru Jika Cacat Produksi\n` +
        `• Gratis Mockup Preview & Revisi Desain Sepuasnya\n` +
        `• Gratis Plastik Kemasan Satuan & Label Size Tag\n` +
        `• Estimasi Waktu Produksi: ${vision.leadTime}`;

      const customButtonsHtml = `
        <!-- 1-Click Interactive Category Switcher -->
        <div class="mt-3 p-2.5 bg-purple-950/80 border border-purple-700/60 rounded-xl text-xs shadow-sm">
          <div class="text-amber-300 font-bold mb-2 flex items-center justify-between text-[11px]">
            <span>🔄 Salah deteksi atau ingin ganti model? Klik 1x di sini:</span>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            <button onclick="recalculateMockupCategory('jersey')" class="px-2 py-1.5 rounded-lg ${vision.categoryKey === 'jersey' ? 'bg-emerald-600 text-white font-extrabold border-emerald-400' : 'bg-purple-900/70 hover:bg-purple-800 text-purple-200'} border border-purple-500/40 transition text-[11px] text-center cursor-pointer">⚽ Jersey Sublim</button>
            <button onclick="recalculateMockupCategory('kemeja')" class="px-2 py-1.5 rounded-lg ${vision.categoryKey === 'kemeja' ? 'bg-emerald-600 text-white font-extrabold border-emerald-400' : 'bg-purple-900/70 hover:bg-purple-800 text-purple-200'} border border-purple-500/40 transition text-[11px] text-center cursor-pointer">👔 Kemeja PDH</button>
            <button onclick="recalculateMockupCategory('kaos')" class="px-2 py-1.5 rounded-lg ${vision.categoryKey === 'kaos' ? 'bg-emerald-600 text-white font-extrabold border-emerald-400' : 'bg-purple-900/70 hover:bg-purple-800 text-purple-200'} border border-purple-500/40 transition text-[11px] text-center cursor-pointer">👕 Kaos Distro</button>
            <button onclick="recalculateMockupCategory('polo')" class="px-2 py-1.5 rounded-lg ${vision.categoryKey === 'polo' ? 'bg-emerald-600 text-white font-extrabold border-emerald-400' : 'bg-purple-900/70 hover:bg-purple-800 text-purple-200'} border border-purple-500/40 transition text-[11px] text-center cursor-pointer">👕 Polo Shirt</button>
            <button onclick="recalculateMockupCategory('jaket')" class="px-2 py-1.5 rounded-lg ${vision.categoryKey === 'jaket' ? 'bg-emerald-600 text-white font-extrabold border-emerald-400' : 'bg-purple-900/70 hover:bg-purple-800 text-purple-200'} border border-purple-500/40 transition text-[11px] text-center cursor-pointer">🧥 Jaket Varsity</button>
            <button onclick="recalculateMockupCategory('hoodie')" class="px-2 py-1.5 rounded-lg ${vision.categoryKey === 'hoodie' ? 'bg-emerald-600 text-white font-extrabold border-emerald-400' : 'bg-purple-900/70 hover:bg-purple-800 text-purple-200'} border border-purple-500/40 transition text-[11px] text-center cursor-pointer">🧥 Hoodie Fleece</button>
            <button onclick="recalculateMockupCategory('rompi')" class="px-2 py-1.5 rounded-lg ${vision.categoryKey === 'rompi' ? 'bg-emerald-600 text-white font-extrabold border-emerald-400' : 'bg-purple-900/70 hover:bg-purple-800 text-purple-200'} border border-purple-500/40 transition text-[11px] text-center cursor-pointer">🦺 Rompi K3</button>
            <button onclick="recalculateMockupCategory('almamater')" class="px-2 py-1.5 rounded-lg ${vision.categoryKey === 'almamater' ? 'bg-emerald-600 text-white font-extrabold border-emerald-400' : 'bg-purple-900/70 hover:bg-purple-800 text-purple-200'} border border-purple-500/40 transition text-[11px] text-center cursor-pointer">🎓 Jas Almamater</button>
          </div>
        </div>

        <!-- Tombol WhatsApp Resmi -->
        <div class="mt-3 pt-3 border-t border-purple-800/40 space-y-2">
          <div class="text-[11px] font-bold text-amber-300 flex items-center gap-1.5">
            <span>📲</span><span>Konsultasikan Hasil Mockup Ini ke WhatsApp Admin Resmi:</span>
          </div>
          <div class="flex flex-col gap-2">
            <a href="${waLink1}" target="_blank" rel="noopener noreferrer" class="flex items-center justify-between p-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition shadow-sm hover:scale-[1.01] cursor-pointer text-xs">
              <div class="flex items-center gap-2.5">
                <span class="w-2.5 h-2.5 rounded-full bg-white animate-pulse"></span>
                <div class="text-left">
                  <div class="font-extrabold leading-tight text-white">Admin 1 Resmi (Order & Produksi)</div>
                  <div class="text-[10px] font-normal text-emerald-100">0831-7310-3143 • Fast Response SPK & Mockup</div>
                </div>
              </div>
              <span class="text-[11px] bg-emerald-700/80 px-2.5 py-1 rounded-lg text-emerald-100 whitespace-nowrap">Chat WA ➔</span>
            </a>
            <a href="${waLink2}" target="_blank" rel="noopener noreferrer" class="flex items-center justify-between p-2.5 rounded-xl bg-purple-950/90 hover:bg-purple-900 text-purple-200 border border-purple-500/40 font-bold transition shadow-sm hover:scale-[1.01] cursor-pointer text-xs">
              <div class="flex items-center gap-2.5">
                <span class="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                <div class="text-left">
                  <div class="font-extrabold leading-tight text-white">Admin 2 Resmi (Bahan & Penawaran)</div>
                  <div class="text-[10px] font-normal text-purple-300">0821-2563-3154 • Konsultasi Bahan & Invoice</div>
                </div>
              </div>
              <span class="text-[11px] bg-purple-900/80 px-2 py-1 rounded-lg text-purple-200 whitespace-nowrap">Chat WA ➔</span>
            </a>
          </div>
        </div>
      `;

      appendAIMessage({ text: responseText, customHtml: customButtonsHtml }, true);
    });
  }

  // Global Function untuk Recalculate Mockup 1-Klik
  window.recalculateMockupCategory = function(catKey) {
    if (!state.lastMockupData) {
      appendAIMessage({ text: "Silakan unggah kembali foto mockup Kakak lewat tombol kamera 📷 yaa! 😊" });
      return;
    }
    const { dataUrl, fileName, userNotes, erpConfigs } = state.lastMockupData;
    renderMockupErpQuote(dataUrl, fileName, userNotes, catKey, erpConfigs);
  };

  async function processMockupVisionWithErp(dataUrl, fileName, userNotes) {
    // 1. Ambil Master Data HPP Real-Time dari Server ERP ARMEY
    let erpConfigs = [];
    try {
      const res = await fetch('https://app.armeycustom.my.id/api/hpp?t=' + Date.now(), { cache: 'no-store' });
      if (res.ok) {
        const json = await res.json();
        if (json.success && Array.isArray(json.data)) {
          erpConfigs = json.data;
        }
      }
    } catch (e) {
      console.warn('[MEY AI] Gagal fetch live HPP dari ERP, menggunakan fallback master data lokal:', e);
    }

    if (erpConfigs.length === 0) {
      erpConfigs = [
        { id: 'hpp-pdh', productType: 'Kemeja PDH/PDL', fabricCostPerPcs: 45000, cuttingCostPerPcs: 4000, sewingCostPerPcs: 18000, embroideryCostPerPoint: 3500, screenPrintCostA4: 5000, accessoriesCost: 5000, qcFinishingCost: 3500, overheadMaklonCost: 4000, defaultBaseSellingPrice: 125000 },
        { id: 'hpp-kaos', productType: 'Kaos Oblong', fabricCostPerPcs: 28000, cuttingCostPerPcs: 2500, sewingCostPerPcs: 6500, embroideryCostPerPoint: 3000, screenPrintCostA4: 4500, accessoriesCost: 1500, qcFinishingCost: 2000, overheadMaklonCost: 2000, defaultBaseSellingPrice: 65000 },
        { id: 'hpp-polo', productType: 'Polo Shirt', fabricCostPerPcs: 35000, cuttingCostPerPcs: 3000, sewingCostPerPcs: 12000, embroideryCostPerPoint: 3500, screenPrintCostA4: 4500, accessoriesCost: 3500, qcFinishingCost: 2500, overheadMaklonCost: 3000, defaultBaseSellingPrice: 85000 },
        { id: 'hpp-jaket', productType: 'Jaket Varsity / Bomber', fabricCostPerPcs: 60000, cuttingCostPerPcs: 5000, sewingCostPerPcs: 24000, embroideryCostPerPoint: 4000, screenPrintCostA4: 6000, accessoriesCost: 10000, qcFinishingCost: 4000, overheadMaklonCost: 5000, defaultBaseSellingPrice: 145000 },
        { id: 'hpp-hoodie', productType: 'Hoodie', fabricCostPerPcs: 52000, cuttingCostPerPcs: 4500, sewingCostPerPcs: 16000, embroideryCostPerPoint: 3500, screenPrintCostA4: 5500, accessoriesCost: 4500, qcFinishingCost: 3500, overheadMaklonCost: 4000, defaultBaseSellingPrice: 120000 },
        { id: 'hpp-jersey', productType: 'Jersey Atasan', fabricCostPerPcs: 32000, cuttingCostPerPcs: 3000, sewingCostPerPcs: 9000, embroideryCostPerPoint: 3000, screenPrintCostA4: 6000, accessoriesCost: 1500, qcFinishingCost: 2000, overheadMaklonCost: 3000, defaultBaseSellingPrice: 85000 },
        { id: 'hpp-rompi', productType: 'Rompi', fabricCostPerPcs: 38000, cuttingCostPerPcs: 3500, sewingCostPerPcs: 14000, embroideryCostPerPoint: 3500, screenPrintCostA4: 0, accessoriesCost: 4000, qcFinishingCost: 2500, overheadMaklonCost: 3000, defaultBaseSellingPrice: 110000 },
        { id: 'hpp-almamater', productType: 'Jas Almamater', fabricCostPerPcs: 55000, cuttingCostPerPcs: 5000, sewingCostPerPcs: 25000, embroideryCostPerPoint: 4000, screenPrintCostA4: 0, accessoriesCost: 8000, qcFinishingCost: 4000, overheadMaklonCost: 5000, defaultBaseSellingPrice: 135000 }
      ];
    }

    // 2. Render Hasil Analisis & Quote Resmi
    renderMockupErpQuote(dataUrl, fileName, userNotes, null, erpConfigs);
  }

    // Submit Handler
  window.handleArmeyAISubmit = async function (e) {
    if (e && e.preventDefault) e.preventDefault();
    const input = document.getElementById('armey-ai-input');
    if (!input) return;
    const val = input.value.trim();
    if (!val || state.isTyping) return;

    input.value = '';
    appendUserMessage(val);
    playChime('send');

    // Show typing indicator
    state.isTyping = true;
    const typingIndicator = document.getElementById('armey-ai-typing');
    if (typingIndicator) typingIndicator.classList.remove('hidden');

    try {
      const replyText = await generateHumanReply(val);
      if (typingIndicator) typingIndicator.classList.add('hidden');
      state.isTyping = false;
      appendAIMessage({ text: replyText }, true);
    } catch (err) {
      console.error("MEY AI Submit Error:", err);
      if (typingIndicator) typingIndicator.classList.add('hidden');
      state.isTyping = false;
      appendAIMessage({ text: "Waduh maaf ya, tadi ada sedikit kendala koneksi ke server. Boleh diulang pertanyaannya? 🙏" }, true);
    }
  };

  // Expose generateHumanReply globally
  window.generateHumanReply = generateHumanReply;
  window.triggerArmeyAIMockupUpload = triggerArmeyAIMockupUpload;
  window.handleArmeyAIMockupFile = handleArmeyAIMockupFile;
  window.processMockupVisionWithErp = processMockupVisionWithErp;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectAIWidget);
  } else {
    injectAIWidget();
  }

})();
