const fs = require('fs');
const path = require('path');

const ROOT = 'C:/Users/INTEL INSIDE/.gemini/antigravity/scratch/armey-website';
const websiteData = require('./data/website-data.js');
const portfolioList = websiteData.portfolio;
const raw = fs.readFileSync(path.join(ROOT, 'index.html.bak'), 'utf8');
const lines = raw.split('\n');

function getSlice(startStr, endStr) {
  let s = -1, e = -1;
  for (let i = 0; i < lines.length; i++) {
    if (s === -1 && lines[i].includes(startStr)) s = i;
    else if (s !== -1 && lines[i].includes(endStr)) { e = i; break; }
  }
  if (s === -1 || e === -1) {
    throw new Error(`Slice not found for: "${startStr}" -> "${endStr}" (s: ${s}, e: ${e})`);
  }
  return lines.slice(s, e).join('\n');
}

// 1. EXTRACT SECTIONS FROM BAK
const secMockupCarousel = getSlice('<!-- 4.1 GALERI FOTO PRODUK', '<!-- 5. PROFIL PERUSAHAAN');
const secProfilWorkshop = getSlice('<!-- 5. PROFIL PERUSAHAAN', '<!-- 10. KLIEN KAMI');
const secKlienTestimoni = getSlice('<!-- 10. KLIEN KAMI', '<!-- 5.5 KATALOG PRODUK RESMI');
const secKatalogResmi = getSlice('<!-- 5.5 KATALOG PRODUK RESMI', '<!-- 5.4 SEKSI PROMO SPESIAL');
let secPromoResmi = getSlice('<!-- 5.4 SEKSI PROMO SPESIAL', '<!-- 7. QUICK ESTIMATOR');
secPromoResmi = secPromoResmi
  .replace(
    'class="py-16 sm:py-24 bg-gradient-to-b from-slate-950 via-purple-950/40 to-slate-950 text-white relative overflow-hidden border-t border-purple-900/50"',
    'class="py-16 sm:py-24 bg-slate-50 text-slate-800 relative overflow-hidden border-t border-slate-200"'
  )
  .replace(
    '<div class="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-purple-600/15 blur-[120px] rounded-full pointer-events-none"></div>\n    <div class="absolute bottom-0 right-10 w-[400px] h-[250px] bg-purple-600/10 blur-[100px] rounded-full pointer-events-none"></div>',
    ''
  )
  .replace(
    'class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-900/80 border border-purple-500/40 text-purple-200 text-xs font-extrabold tracking-wide mb-3 shadow-inner"',
    'class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-bold uppercase tracking-wider mb-3"'
  )
  .replace(
    '<span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>',
    '<span class="w-2 h-2 rounded-full bg-purple-600"></span>'
  )
  .replace(
    'class="text-2xl sm:text-4xl font-extrabold text-white font-heading tracking-tight"',
    'class="text-2xl sm:text-4xl font-bold text-slate-950 tracking-tight"'
  )
  .replace(
    'class="text-xs sm:text-sm text-slate-300 mt-2 max-w-2xl font-medium leading-relaxed"',
    'class="text-xs sm:text-sm text-slate-600 mt-2 max-w-2xl leading-relaxed"'
  )
  .replace(
    'class="px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-extrabold transition shadow-lg shadow-emerald-900/30 flex items-center gap-2"',
    'class="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition shadow-sm shadow-emerald-600/25 flex items-center gap-2"'
  );
const secEstimator = getSlice('<!-- 7. QUICK ESTIMATOR', '<!-- 8.2 STANDARD OPERATING PROCEDURE');
const secSopOrder = `
  <!-- ======================================================== -->
  <!-- 8.2 STANDARD OPERATING PROCEDURE (SOP) & ALUR PEMESANAN -->
  <!-- ======================================================== -->
  <section id="sop-order" class="py-16 lg:py-20 bg-slate-50 border-t border-slate-200">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <!-- Section Header -->
      <div class="max-w-3xl mx-auto text-center space-y-3 mb-12 sm:mb-16">
        <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-50 border border-purple-200 text-purple-800 text-xs font-bold uppercase tracking-wider">
          <i data-lucide="check-circle" class="w-4 h-4 text-purple-600"></i>
          Alur Pemesanan Mudah &amp; Terpercaya
        </span>
        <h2 class="text-2xl sm:text-4xl font-extrabold text-slate-900 font-heading tracking-tight">
          Cara Order Praktis di Armey Custom
        </h2>
        <p class="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl mx-auto">
          Hanya 4 langkah mudah dari konsultasi konsep hingga seragam sampai di lokasi Anda dengan jaminan mutu 100%.
        </p>
      </div>

      <!-- 4 Langkah Mudah Order (Visual Stepper Grid) -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 relative">
        
        <!-- Step 1 -->
        <div class="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm hover:shadow-md transition-all flex flex-col justify-between relative group">
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <span class="w-10 h-10 rounded-xl bg-purple-50 text-purple-700 font-black text-sm flex items-center justify-center border border-purple-100">
                01
              </span>
              <span class="text-[11px] font-bold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-full border border-purple-200">
                Konsultasi
              </span>
            </div>
            <div>
              <h3 class="text-base font-bold text-slate-900 mb-2">Konsultasi &amp; Mockup</h3>
              <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Diskusikan jenis seragam, bahan, ukuran, dan kirimkan logo/desain via WhatsApp. Tim desainer kami siapkan mockup visual 3D untuk Anda review.
              </p>
            </div>
          </div>
          <div class="mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-500">
            <strong class="text-slate-700 font-semibold">Deposit Desain:</strong> Rp 100rb jika butuh mockup sebelum DP (100% memotong nilai DP saat order).
          </div>
        </div>

        <!-- Step 2 -->
        <div class="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm hover:shadow-md transition-all flex flex-col justify-between relative group">
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <span class="w-10 h-10 rounded-xl bg-purple-50 text-purple-700 font-black text-sm flex items-center justify-center border border-purple-100">
                02
              </span>
              <span class="text-[11px] font-bold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-full border border-purple-200">
                SPK Resmi
              </span>
            </div>
            <div>
              <h3 class="text-base font-bold text-slate-900 mb-2">ACC Mockup &amp; DP 50%</h3>
              <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Setelah desain disetujui (ACC tertulis) dan invoice disepakati, pembayaran DP minimal 50% dilakukan untuk menerbitkan Surat Perintah Kerja (SPK).
              </p>
            </div>
          </div>
          <div class="mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-500">
            <strong class="text-slate-700 font-semibold">Rekening PT:</strong> BCA 2833-303-856 a/n PT ARMEY DIGITAMA NUSANTARA.
          </div>
        </div>

        <!-- Step 3 -->
        <div class="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm hover:shadow-md transition-all flex flex-col justify-between relative group">
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <span class="w-10 h-10 rounded-xl bg-purple-50 text-purple-700 font-black text-sm flex items-center justify-center border border-purple-100">
                03
              </span>
              <span class="text-[11px] font-bold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-full border border-purple-200">
                Workshop Tajima
              </span>
            </div>
            <div>
              <h3 class="text-base font-bold text-slate-900 mb-2">Produksi &amp; QC Ketat</h3>
              <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Pesanan langsung masuk lini pemotongan, bordir komputer Tajima, dan jahit presisi di workshop Bandung. Setiap potong dicek lolos QC standar ekspor.
              </p>
            </div>
          </div>
          <div class="mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-500">
            <strong class="text-slate-700 font-semibold">Lacak Real-Time:</strong> Progres produksi dapat dicek via fitur Lacak SPK di website.
          </div>
        </div>

        <!-- Step 4 -->
        <div class="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm hover:shadow-md transition-all flex flex-col justify-between relative group">
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <span class="w-10 h-10 rounded-xl bg-purple-50 text-purple-700 font-black text-sm flex items-center justify-center border border-purple-100">
                04
              </span>
              <span class="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                Selesai &amp; Kirim
              </span>
            </div>
            <div>
              <h3 class="text-base font-bold text-slate-900 mb-2">Pelunasan &amp; Kirim</h3>
              <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Kami kirimkan dokumentasi foto &amp; video hasil jadi seragam Anda. Setelah pelunasan 100%, pesanan segera dikirim via kargo aman ke seluruh Indonesia.
              </p>
            </div>
          </div>
          <div class="mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-500">
            <strong class="text-slate-700 font-semibold">Bebas Ambil:</strong> Konsumen dapat mengambil langsung di workshop Jl. Kp Baru No 38, Bandung.
          </div>
        </div>

      </div>

      <!-- Estimasi Waktu Kerja (Lead Time) -->
      <div class="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm mb-12">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-100">
          <div>
            <div class="flex items-center gap-2 text-purple-700 text-xs font-bold uppercase tracking-wider mb-1">
              <i data-lucide="clock" class="w-4 h-4"></i>
              <span>Kepastian Waktu Pengerjaan</span>
            </div>
            <h3 class="text-xl sm:text-2xl font-extrabold text-slate-900 font-heading">
              Estimasi Waktu Kerja (Lead Time)
            </h3>
          </div>
          <span class="text-xs text-slate-500 max-w-xs">
            Waktu pengerjaan dihitung sejak DP 50% diterima dan desain ACC tertulis.
          </span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <!-- Standar -->
          <div class="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <div class="flex items-center justify-between">
              <span class="text-xs font-bold text-slate-700">Kuantitas Standar (&lt; 100 pcs)</span>
              <span class="text-[10px] bg-slate-200 text-slate-700 px-2 py-0.5 rounded font-semibold">Reguler</span>
            </div>
            <div class="text-xl sm:text-2xl font-black text-slate-900">Min. 14 Hari Kerja</div>
            <p class="text-xs text-slate-600">Pengerjaan cermat sesuai antrean workshop Tajima.</p>
          </div>

          <!-- Kuantitas Besar -->
          <div class="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <div class="flex items-center justify-between">
              <span class="text-xs font-bold text-slate-700">Partai Besar (&gt; 100 pcs)</span>
              <span class="text-[10px] bg-purple-100 text-purple-800 px-2 py-0.5 rounded font-semibold">Massal</span>
            </div>
            <div class="text-xl sm:text-2xl font-black text-slate-900">2 – 3 Minggu Kerja</div>
            <p class="text-xs text-slate-600">Alokasi lini jahit &amp; bordir massal dengan kapasitas tinggi.</p>
          </div>

          <!-- Paket Sangkuriang -->
          <div class="p-5 rounded-2xl bg-purple-50 border border-purple-200 space-y-2">
            <div class="flex items-center justify-between">
              <span class="text-xs font-bold text-purple-900">Paket Kilat (Sangkuriang)</span>
              <span class="text-[10px] bg-purple-700 text-white px-2 py-0.5 rounded font-bold">Prioritas</span>
            </div>
            <div class="text-xl sm:text-2xl font-black text-purple-900">&lt; 7 – 10 Hari Kerja</div>
            <p class="text-xs text-purple-800">Khusus event mendesak dengan shift lembur (+Rp 15k – 30k/pcs).</p>
          </div>
        </div>
      </div>

      <!-- Kebijakan & Perlindungan Konsumen (2x2 Grid) -->
      <div class="mb-12">
        <div class="text-center max-w-2xl mx-auto mb-8">
          <span class="text-xs font-bold text-purple-700 uppercase tracking-wider block mb-1">Perlindungan Konsumen</span>
          <h3 class="text-xl sm:text-2xl font-extrabold text-slate-900 font-heading">
            Jaminan Mutu &amp; Keadilan Transaksi
          </h3>
          <p class="text-xs sm:text-sm text-slate-600 mt-1">
            Armey Custom memberikan komitmen nyata agar Anda nyaman memesan tanpa khawatir risiko.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
          <!-- 1. Garansi Cacat 100% -->
          <div class="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm space-y-3">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-100">
                <i data-lucide="shield-check" class="w-5 h-5"></i>
              </div>
              <div>
                <h4 class="text-sm sm:text-base font-bold text-slate-900">Garansi Rejek &amp; Cacat 100%</h4>
                <span class="text-[11px] text-emerald-700 font-semibold">Ganti Baru / Diperbaiki Gratis</span>
              </div>
            </div>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Jika terdapat cacat teknis, jahitan lepas, atau ketidaksesuaian yang terbukti kelalaian workshop, kami ganti atau perbaiki 100% tanpa biaya tambahan.
            </p>
          </div>

          <!-- 2. Klaim 3x24 Jam -->
          <div class="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm space-y-3">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center shrink-0 border border-purple-100">
                <i data-lucide="video" class="w-5 h-5"></i>
              </div>
              <div>
                <h4 class="text-sm sm:text-base font-bold text-slate-900">Klaim Mudah 3 x 24 Jam</h4>
                <span class="text-[11px] text-purple-700 font-semibold">Cukup Rekam Video Unboxing</span>
              </div>
            </div>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Klaim diajukan maksimal 3x24 jam sejak paket diterima menurut resi kargo resmi. Sertakan video unboxing utuh agar tim QC kami langsung proses penyelesaian.
            </p>
          </div>

          <!-- 3. Kompensasi Keterlambatan Dua Arah -->
          <div class="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm space-y-3">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center shrink-0 border border-purple-100">
                <i data-lucide="scale" class="w-5 h-5"></i>
              </div>
              <div>
                <h4 class="text-sm sm:text-base font-bold text-slate-900">Kompensasi Keterlambatan Dua Arah</h4>
                <span class="text-[11px] text-purple-700 font-semibold">Rp 50.000 / Hari (Keadilan Bersama)</span>
              </div>
            </div>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Jika pesanan terlambat &gt; 3 hari kerja akibat kelalaian workshop, konsumen berhak menerima kompensasi Rp 50.000/hari potong invoice. Sebaliknya, barang yang selesai wajib diambil maks. 3 hari kalender.
            </p>
          </div>

          <!-- 4. Revisi & Pembatalan -->
          <div class="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm space-y-3">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center shrink-0 border border-purple-100">
                <i data-lucide="file-text" class="w-5 h-5"></i>
              </div>
              <div>
                <h4 class="text-sm sm:text-base font-bold text-slate-900">Revisi &amp; Pembatalan Order</h4>
                <span class="text-[11px] text-purple-700 font-semibold">Produk Kustom Khusus Identitas Anda</span>
              </div>
            </div>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Revisi setelah kain dipotong atau bordir berjalan akan disesuaikan proporsional. Karena dibuat khusus sesuai logo/identitas Anda, pesanan yang sedang berjalan tidak dapat dibatalkan sepihak.
            </p>
          </div>
        </div>
      </div>

      <!-- Rekening Resmi PT Callout Box -->
      <div class="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-lg flex flex-col md:flex-row items-center justify-between gap-6">
        <div class="flex items-start gap-4">
          <div class="w-12 h-12 rounded-2xl bg-purple-600/30 border border-purple-400/40 text-purple-300 flex items-center justify-center shrink-0">
            <i data-lucide="shield-alert" class="w-6 h-6"></i>
          </div>
          <div class="space-y-1">
            <span class="text-xs font-bold text-purple-300 uppercase tracking-wider block">Keamanan Transaksi Satu Pintu</span>
            <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Seluruh pembayaran DP, pelunasan, maupun deposit desain hanya sah melalui rekening badan hukum resmi:<br>
              <strong class="text-white font-mono text-sm sm:text-base">BCA: 2833-303-856 a/n PT ARMEY DIGITAMA NUSANTARA</strong>
            </p>
          </div>
        </div>
        <div class="flex flex-wrap items-center gap-3 shrink-0">
          <a href="docs/SOP_ORDER_KONSUMEN_ARMEY_CUSTOM.pdf" target="_blank" download class="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm border border-white/20 transition flex items-center gap-2">
            <i data-lucide="download" class="w-4 h-4"></i>
            <span>Unduh SOP (PDF)</span>
          </a>
          <button onclick="openWhatsAppModal()" class="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-md transition flex items-center gap-2 cursor-pointer">
            <i data-lucide="message-circle" class="w-4 h-4"></i>
            <span>Mulai Konsultasi WA</span>
          </button>
        </div>
      </div>

    </div>
  </section>
`;

const secCekOngkir = getSlice('<!-- 8.5 KALKULATOR & CEK ONGKIR', '<!-- 9. GALERI PORTOFOLIO PRODUK');
const portfolioCardsHtml = portfolioList.map(item => `
  <div class="portfolio-video-card group rounded-3xl bg-white border border-slate-200/90 hover:border-purple-300 p-4 sm:p-5 shadow-2xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between" data-category="${item.category}">
    <div>
      <!-- Video Player Container (Aspect 4/5) -->
      <div class="relative w-full aspect-[4/5] bg-slate-950 rounded-2xl overflow-hidden cursor-pointer select-none mb-4 group/media" onclick="togglePortfolioVideo(${item.id}, event)">
        <video 
          id="portfolio-video-${item.id}"
          data-id="${item.id}"
          class="portfolio-video-element w-full h-full object-cover transition-transform duration-500"
          playsinline 
          muted
          loop
          preload="none"
          poster="${item.image}"
          src="${item.videoUrl}">
        </video>

        <!-- Top Overlay Badge -->
        <div class="absolute top-3 inset-x-3 flex items-center justify-between z-10 pointer-events-none">
          <div class="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950/70 backdrop-blur-md text-white text-[10px] font-bold border border-white/10 shadow-xs">
            <div class="w-3.5 h-3.5 rounded-full bg-purple-600 flex items-center justify-center text-[8px] font-black text-white">A</div>
            <span>@armey_custom</span>
          </div>
          <button 
            type="button"
            onclick="togglePortfolioAudio(${item.id}, event)"
            id="portfolio-audio-btn-${item.id}"
            class="pointer-events-auto p-1.5 rounded-full bg-slate-950/70 hover:bg-purple-600 text-white backdrop-blur-md border border-white/15 transition cursor-pointer shadow-xs"
            title="Nyalakan/Matikan Suara">
            <span id="portfolio-audio-svg-${item.id}">
              <svg class="w-3.5 h-3.5 fill-none stroke-current" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>
            </span>
          </button>
        </div>

        <!-- Center Play/Pause Button Overlay -->
        <div class="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
          <div 
            id="portfolio-center-btn-${item.id}"
            class="w-14 h-14 rounded-full bg-white/95 text-purple-700 backdrop-blur-md flex items-center justify-center transition-all duration-300 transform group-hover/media:scale-110 group-hover/media:bg-purple-600 group-hover/media:text-white shadow-xl shadow-slate-950/40">
            <span id="portfolio-center-svg-${item.id}">
              <svg class="w-6 h-6 fill-current translate-x-0.5" viewBox="0 0 24 24">
                <polygon points="5 3 19 12 5 21 5 3"/>
              </svg>
            </span>
          </div>
        </div>
      </div>

      <!-- Text Information -->
      <div class="space-y-1.5 text-left">
        <div class="flex items-center justify-between gap-1 flex-wrap mb-1">
          <span class="text-[11px] font-bold text-purple-600 tracking-wider uppercase">${item.categoryName}</span>
          <span class="text-[10px] font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-full border border-slate-200">${item.priceTag}</span>
        </div>
        <h3 onclick="openPortfolioModal(${item.id})" class="text-base font-extrabold text-slate-950 font-heading leading-snug group-hover:text-purple-700 transition-colors cursor-pointer line-clamp-1">
          ${item.title}
        </h3>
        <p class="text-[11px] text-purple-700 font-extrabold uppercase tracking-wide truncate">
          ${item.client} • Qty: ${item.qty}
        </p>
        <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-[11px] text-slate-700 space-y-1">
          <div class="flex justify-between gap-1">
            <span class="text-slate-400 font-medium">Bahan:</span>
            <span class="font-bold text-slate-800 truncate max-w-[170px]">${item.material}</span>
          </div>
          <div class="flex justify-between gap-1">
            <span class="text-slate-400 font-medium">Kustom:</span>
            <span class="font-bold text-purple-700 truncate max-w-[170px]">${item.technique}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Clean Action Row -->
    <div class="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2">
      <button onclick="openPortfolioModal(${item.id})" class="flex-1 py-2.5 px-3 rounded-xl bg-purple-50 hover:bg-purple-600 text-purple-700 hover:text-white font-bold text-xs transition-all flex items-center justify-center gap-1.5 border border-purple-200/80 group-hover:border-purple-600 cursor-pointer shadow-2xs">
        <svg class="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>
        <span>Lihat Video &amp; Detail</span>
      </button>
      <a href="${item.reelUrl || 'https://instagram.com/armey_custom'}" target="_blank" rel="noopener noreferrer" class="py-2.5 px-3 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-purple-700 font-bold text-xs transition-all flex items-center gap-1 border border-slate-200 cursor-pointer" title="Buka Reel di Instagram">
        <span>IG</span>
        <svg class="w-3 h-3 text-slate-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6m4-3h6m0 0v6m0-6L10 14"/></svg>
      </a>
    </div>
  </div>
`).join('\n');

const secPortofolio = `
  <!-- ======================================================== -->
  <!-- 9. GALERI PORTOFOLIO PRODUK (@armey_custom INSTAGRAM)    -->
  <!-- ======================================================== -->
  <section id="portofolio" class="reveal-on-scroll py-20 lg:py-28 bg-slate-50 border-t border-slate-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <div class="text-center max-w-3xl mx-auto mb-12">
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100 text-purple-800 text-xs font-black uppercase tracking-wider mb-3 shadow-2xs">
          <svg class="w-4 h-4 text-purple-600" fill="currentColor" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>
          <span>FEED PORTOFOLIO &amp; VIDEO WORKSHOP @ARMEY_CUSTOM</span>
        </div>
        <h2 class="text-3xl sm:text-4xl font-black text-slate-950 font-heading">
          Karya Produksi Asli ARMEY CUSTOM
        </h2>
        <p class="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
          Tonton langsung video reel hasil produksi nyata kami. Anda dapat <strong>memutar (play)</strong>, <strong>menjeda (pause)</strong>, dan mengatur audio langsung di website tanpa perlu berpindah aplikasi ke Instagram!
        </p>
      </div>

      <!-- Filter Buttons (Purple & White Pills) -->
      <div class="flex flex-wrap items-center justify-center gap-2 mb-12">
        <button onclick="filterPortfolioVideos('all')" class="portfolio-filter-btn px-4 py-2 rounded-xl text-xs font-extrabold bg-purple-600 text-white shadow-md shadow-purple-600/30 border border-purple-600 transition cursor-pointer" data-category="all">
          Semua Produk (12)
        </button>
        <button onclick="filterPortfolioVideos('pdh')" class="portfolio-filter-btn px-4 py-2 rounded-xl text-xs font-bold bg-white text-slate-700 hover:bg-slate-100 border border-slate-200 transition shadow-2xs cursor-pointer" data-category="pdh">
          PDH Jurusan &amp; Himpunan (3)
        </button>
        <button onclick="filterPortfolioVideos('rompi')" class="portfolio-filter-btn px-4 py-2 rounded-xl text-xs font-bold bg-white text-slate-700 hover:bg-slate-100 border border-slate-200 transition shadow-2xs cursor-pointer" data-category="rompi">
          Rompi Waterproof (4)
        </button>
        <button onclick="filterPortfolioVideos('jersey')" class="portfolio-filter-btn px-4 py-2 rounded-xl text-xs font-bold bg-white text-slate-700 hover:bg-slate-100 border border-slate-200 transition shadow-2xs cursor-pointer" data-category="jersey">
          Jersey Sublimasi (1)
        </button>
        <button onclick="filterPortfolioVideos('jas')" class="portfolio-filter-btn px-4 py-2 rounded-xl text-xs font-bold bg-white text-slate-700 hover:bg-slate-100 border border-slate-200 transition shadow-2xs cursor-pointer" data-category="jas">
          Jas Almamater (1)
        </button>
        <button onclick="filterPortfolioVideos('jaket')" class="portfolio-filter-btn px-4 py-2 rounded-xl text-xs font-bold bg-white text-slate-700 hover:bg-slate-100 border border-slate-200 transition shadow-2xs cursor-pointer" data-category="jaket">
          Jaket Varsity &amp; Korduroi (2)
        </button>
        <button onclick="filterPortfolioVideos('kaos')" class="portfolio-filter-btn px-4 py-2 rounded-xl text-xs font-bold bg-white text-slate-700 hover:bg-slate-100 border border-slate-200 transition shadow-2xs cursor-pointer" data-category="kaos">
          Kaus Custom (1)
        </button>
      </div>

      <!-- Portfolio Grid -->
      <div id="portfolio-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        ${portfolioCardsHtml}
      </div>

      <!-- Standalone Fast Portfolio Video Player Engine -->
      <script>
        window.PORTFOLIO_ITEMS = ${JSON.stringify(portfolioList)};

        function syncPortfolioVideoUI(id, isPlaying) {
          var centerBtn = document.getElementById('portfolio-center-btn-' + id);
          var btnLabel = document.getElementById('portfolio-btn-label-' + id);
          var btnSvg = document.getElementById('portfolio-btn-svg-' + id);

          if (isPlaying) {
            if (centerBtn) {
              centerBtn.classList.add('opacity-0', 'pointer-events-none');
            }
            if (btnLabel) btnLabel.textContent = 'Jeda';
            if (btnSvg) {
              btnSvg.innerHTML = '<svg class="w-3.5 h-3.5 fill-white" viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>';
            }
          } else {
            if (centerBtn) {
              centerBtn.classList.remove('opacity-0', 'pointer-events-none');
            }
            if (btnLabel) btnLabel.textContent = 'Putar';
            if (btnSvg) {
              btnSvg.innerHTML = '<svg class="w-3.5 h-3.5 fill-white" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>';
            }
          }
        }

        function syncPortfolioAudioUI(id, isMuted) {
          var audioSvg = document.getElementById('portfolio-audio-svg-' + id);
          var audioLabel = document.getElementById('portfolio-audio-label-' + id);
          if (isMuted) {
            if (audioLabel) audioLabel.textContent = 'Mute';
            if (audioSvg) {
              audioSvg.innerHTML = '<svg class="w-3.5 h-3.5 fill-none stroke-current" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>';
            }
          } else {
            if (audioLabel) audioLabel.textContent = 'Suara On';
            if (audioSvg) {
              audioSvg.innerHTML = '<svg class="w-3.5 h-3.5 fill-none stroke-current" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>';
            }
          }
        }

        window.togglePortfolioVideo = function(id, e) {
          if (e) {
            if (e.stopPropagation) e.stopPropagation();
          }
          var video = document.getElementById('portfolio-video-' + id);
          if (!video) return;

          if (video.paused) {
            document.querySelectorAll('video').forEach(function(other) {
              if (other !== video && !other.paused) {
                other.pause();
                var oid = other.getAttribute('data-id');
                if (oid) {
                  if (typeof syncPortfolioVideoUI === 'function') syncPortfolioVideoUI(oid, false);
                  if (typeof syncEventVideoUI === 'function') syncEventVideoUI(oid, false);
                }
              }
            });

            var playPromise = video.play();
            if (playPromise !== undefined) {
              playPromise.then(function() {
                syncPortfolioVideoUI(id, true);
              }).catch(function() {
                video.muted = true;
                syncPortfolioAudioUI(id, true);
                video.play().then(function() {
                  syncPortfolioVideoUI(id, true);
                }).catch(function(err) {
                  console.warn('Portfolio video play error:', err);
                });
              });
            }
          } else {
            video.pause();
            syncPortfolioVideoUI(id, false);
          }
        };

        window.togglePortfolioAudio = function(id, e) {
          if (e) {
            if (e.stopPropagation) e.stopPropagation();
          }
          var video = document.getElementById('portfolio-video-' + id);
          if (!video) return;
          video.muted = !video.muted;
          syncPortfolioAudioUI(id, video.muted);
        };

        window.seekPortfolioVideo = function(id, e) {
          if (e) {
            if (e.stopPropagation) e.stopPropagation();
          }
          var video = document.getElementById('portfolio-video-' + id);
          var bar = e.currentTarget;
          if (!video || !bar) return;

          var rect = bar.getBoundingClientRect();
          var clickX = e.clientX - rect.left;
          var pct = Math.max(0, Math.min(1, clickX / rect.width));

          if (video.duration) {
            video.currentTime = pct * video.duration;
          }
        };

        window.filterPortfolioVideos = function(category) {
          document.querySelectorAll('.portfolio-filter-btn').forEach(function(btn) {
            if (btn.getAttribute('data-category') === category) {
              btn.className = 'portfolio-filter-btn px-4 py-2 rounded-xl text-xs font-extrabold bg-purple-600 text-white shadow-md shadow-purple-600/30 border border-purple-600 transition cursor-pointer';
            } else {
              btn.className = 'portfolio-filter-btn px-4 py-2 rounded-xl text-xs font-bold bg-white text-slate-700 hover:bg-slate-100 border border-slate-200 transition shadow-2xs cursor-pointer';
            }
          });
          document.querySelectorAll('.portfolio-video-card').forEach(function(card) {
            if (category === 'all' || card.getAttribute('data-category') === category) {
              card.classList.remove('hidden');
              card.classList.add('flex');
            } else {
              card.classList.add('hidden');
              card.classList.remove('flex');
              var v = card.querySelector('video');
              if (v && !v.paused) v.pause();
            }
          });
        };

        window.openPortfolioModal = function(id) {
          var item = (window.PORTFOLIO_ITEMS || []).find(function(p) { return p.id == id; });
          if (!item) return;

          document.querySelectorAll('video').forEach(function(v) { if (!v.paused) v.pause(); });

          var modal = document.getElementById('portfolio-modal');
          var modalContent = document.getElementById('portfolio-modal-content');
          if (!modal || !modalContent) return;

          var videoSrc = item.videoUrl || 'videos/hero-armey-faststart.mp4';
          modalContent.innerHTML = '<div class="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">' +
            '<div class="space-y-3">' +
              '<div class="rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 shadow-2xl relative aspect-[4/5] max-h-[520px]">' +
                '<video id="modal-portfolio-video" class="w-full h-full object-cover" controls autoplay playsinline loop poster="' + item.image + '" src="' + videoSrc + '"></video>' +
                '<div class="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-950/85 backdrop-blur-md text-white text-xs font-bold border border-white/20 flex items-center gap-1.5 pointer-events-none z-10">' +
                  '<svg class="w-3.5 h-3.5 text-amber-400" fill="currentColor" viewBox="0 0 24 24"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3z"/></svg>' +
                  '<span>Video Dokumentasi Workshop Resmi</span>' +
                '</div>' +
              '</div>' +
              '<div class="flex items-center justify-between gap-2 px-1">' +
                '<a href="' + videoSrc + '" target="_blank" class="text-xs font-bold text-slate-600 hover:text-purple-700 flex items-center gap-1.5 transition">' +
                  '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M10 6H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>' +
                  '<span>Buka Video di Tab Baru</span>' +
                '</a>' +
                '<a href="' + (item.reelUrl || 'https://instagram.com/armey_custom') + '" target="_blank" rel="noopener noreferrer" class="text-xs font-bold text-pink-600 hover:text-pink-700 flex items-center gap-1.5 transition">' +
                  '<svg class="w-3.5 h-3.5 fill-currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>' +
                  '<span>Lihat di Instagram</span>' +
                '</a>' +
              '</div>' +
            '</div>' +
            '<div class="flex flex-col justify-between space-y-4 text-left">' +
              '<div>' +
                '<div class="flex items-center gap-2 mb-2 flex-wrap">' +
                  '<span class="inline-block px-3 py-1 rounded-full text-xs font-bold bg-purple-50 text-purple-700 border border-purple-200">' + item.categoryName + ' • ' + item.qty + '</span>' +
                  '<span class="inline-block px-3 py-1 rounded-full text-xs font-extrabold bg-amber-400 text-slate-950 shadow-2xs">' + item.priceTag + '</span>' +
                  '<span class="inline-block px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200">' + item.views + ' Tayangan</span>' +
                '</div>' +
                '<h3 class="text-xl sm:text-2xl font-black text-slate-950 font-heading leading-tight">' + item.title + '</h3>' +
                '<p class="text-xs text-purple-700 font-extrabold mt-1">Klien Resmi: ' + item.client + '</p>' +
                '<p class="text-xs sm:text-sm text-slate-600 mt-3 leading-relaxed">' + item.description + '</p>' +
              '</div>' +
              '<div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs">' +
                '<div class="flex justify-between py-1 border-b border-slate-200">' +
                  '<span class="text-slate-500 font-semibold">Spesifikasi Bahan:</span>' +
                  '<span class="text-slate-900 font-bold">' + item.material + '</span>' +
                '</div>' +
                '<div class="flex justify-between py-1 border-b border-slate-200">' +
                  '<span class="text-slate-500 font-semibold">Metode Kustomisasi:</span>' +
                  '<span class="text-purple-700 font-bold">' + item.technique + '</span>' +
                '</div>' +
                '<div class="flex justify-between py-1 border-b border-slate-200">' +
                  '<span class="text-slate-500 font-semibold">Jumlah Produksi:</span>' +
                  '<span class="text-slate-900 font-bold">' + item.qty + '</span>' +
                '</div>' +
                '<div class="flex justify-between py-1">' +
                  '<span class="text-slate-500 font-semibold">Standar Mutu:</span>' +
                  '<span class="text-emerald-700 font-bold">Lulus QC 3 Tahap ARMEY Standard</span>' +
                '</div>' +
              '</div>' +
              '<div class="pt-2 flex flex-col sm:flex-row gap-3">' +
                '<button id="btn-modal-order-wa" class="flex-1 py-3 px-4 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-extrabold text-xs shadow-lg shadow-purple-600/30 transition flex items-center justify-center gap-2 cursor-pointer">' +
                  '<svg class="w-4 h-4 fill-white shrink-0" viewBox="0 0 24 24"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm.01 1.67c2.2 0 4.26.86 5.82 2.41a8.17 8.17 0 012.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.17 8.17 0 01-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24zm4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.25-1.49-1.4-1.74-.14-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.13-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.34-.76-1.84-.2-.49-.4-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.11-.22-.18-.47-.31z"/></svg>' +
                  '<span>Pesan Spesifikasi Ini via WA</span>' +
                '</button>' +
                '<a href="https://api.whatsapp.com/send?phone=6283173103143&text=Halo%20Admin%20ARMEY,%20saya%20tertarik%20dengan%20karya%20portofolio%20' + encodeURIComponent(item.title) + '." target="_blank" rel="noopener noreferrer" class="py-3 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow-lg shadow-emerald-600/30 transition flex items-center justify-center gap-2 cursor-pointer">' +
                  '<span>Chat Admin</span>' +
                '</a>' +
              '</div>' +
            '</div>' +
          '</div>';

          var orderWaBtn = document.getElementById('btn-modal-order-wa');
          if (orderWaBtn) {
            orderWaBtn.onclick = function() {
              window.closePortfolioModal();
              if (typeof window.openWhatsAppModal === 'function') {
                window.openWhatsAppModal('Halo ARMEY CUSTOM, saya tertarik dengan produk ' + item.title + ' (' + item.priceTag + ') untuk klien ' + item.client + ' di website. Saya ingin memesan untuk organisasi/komunitas saya.');
              }
            };
          }

          modal.classList.remove('hidden');
          modal.classList.add('flex');

          var modalVideo = document.getElementById('modal-portfolio-video');
          if (modalVideo) {
            modalVideo.currentTime = 0;
            modalVideo.muted = false;
            var playPromise = modalVideo.play();
            if (playPromise !== undefined) {
              playPromise.catch(function() {
                modalVideo.muted = true;
                modalVideo.play().catch(function() {});
              });
            }
          }
        };

        window.closePortfolioModal = function() {
          var modal = document.getElementById('portfolio-modal');
          var modalVideo = document.getElementById('modal-portfolio-video');
          if (modalVideo) {
            try { modalVideo.pause(); } catch(e) {}
          }
          if (modal) {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
          }
        };

        window.initPortfolioVideoListeners = function() {
          document.querySelectorAll('.portfolio-video-element').forEach(function(v) {
            var id = v.getAttribute('data-id');
            if (!id || v._portAttached) return;
            v._portAttached = true;
            v.addEventListener('timeupdate', function() {
              if (v.duration) {
                var pct = Math.min(100, Math.max(0, (v.currentTime / v.duration) * 100));
                var prog = document.getElementById('portfolio-progress-' + id);
                if (prog) prog.style.width = pct + '%';
              }
            });
            v.addEventListener('ended', function() {
              v.currentTime = 0;
              v.play().catch(function() {
                syncPortfolioVideoUI(id, false);
              });
            });
            v.addEventListener('pause', function() {
              syncPortfolioVideoUI(id, false);
            });
            v.addEventListener('play', function() {
              syncPortfolioVideoUI(id, true);
            });
          });
        };

        if (document.readyState === 'loading') {
          document.addEventListener('DOMContentLoaded', window.initPortfolioVideoListeners);
        } else {
          window.initPortfolioVideoListeners();
        }
      </script>
    </div>
  </section>
`;
const secKatalogBahan = getSlice('<!-- 10.2 KATALOG BAHAN RESMI', '<!-- 10.3 SMART SIZE CHART');
const secSizeChart = `
  <!-- ======================================================== -->
  <!-- 10.3 SMART SIZE CHART CALCULATOR & STANDAR UKURAN INDONESIA -->
  <!-- ======================================================== -->
  <section id="kalkulator-ukuran" class="reveal-scale py-16 sm:py-20 bg-white border-t border-slate-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        
        <!-- Informasi Kiri -->
        <div class="lg:col-span-5 space-y-5">
          <div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-100 border border-purple-200 text-purple-800 text-xs font-bold uppercase tracking-wider">
            <span class="w-2 h-2 rounded-full bg-purple-600"></span>
            <i data-lucide="ruler" class="w-3.5 h-3.5 text-purple-600"></i>
            <span>FITUR AKURASI UKURAN • ASIAN FIT INDONESIA</span>
          </div>
          
          <h2 class="text-2xl sm:text-4xl font-extrabold text-slate-950 font-heading tracking-tight leading-tight">
            Smart Size Calculator &amp; Size Chart Standar Indonesia
          </h2>
          
          <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Hindari risiko salah ukuran seragam saat pemesanan massal. Algoritma kami dikalibrasi khusus mengikuti <strong>antropometri tubuh pria &amp; wanita Indonesia (Asian Fit)</strong> untuk Kemeja PDH/PDL, Kaos Distro, dan Jaket dengan toleransi jahit garmen presisi.
          </p>

          <!-- Keunggulan Pola ARMEY -->
          <div class="p-4 sm:p-5 rounded-2xl bg-purple-50/70 border border-purple-200 space-y-2.5 text-xs text-purple-950 font-medium">
            <p class="flex items-center gap-2.5">
              <i data-lucide="check-circle-2" class="w-4 h-4 text-purple-600 shrink-0"></i>
              <span><strong>Pola Ergonomis Indonesia (Asian Fit):</strong> Pas di pundak, tidak sempit di ketiak, dan panjang badan proporsional.</span>
            </p>
            <p class="flex items-center gap-2.5">
              <i data-lucide="check-circle-2" class="w-4 h-4 text-purple-600 shrink-0"></i>
              <span><strong>Toleransi Jahit Presisi &plusmn; 1 cm:</strong> Standar quality control pabrik garmen ARMEY bergaransi retur jika cacat.</span>
            </p>
            <p class="flex items-center gap-2.5">
              <i data-lucide="check-circle-2" class="w-4 h-4 text-purple-600 shrink-0"></i>
              <span><strong>Tersedia Sampel Fitting Fisik (Size Set):</strong> Kami sediakan sampel size fisik sebelum produksi massal dimulai.</span>
            </p>
            <p class="flex items-center gap-2.5">
              <i data-lucide="check-circle-2" class="w-4 h-4 text-purple-600 shrink-0"></i>
              <span><strong>Ukuran Jumbo Lengkap (S s/d 4XL):</strong> Melayani pesanan ukuran standar hingga Super Jumbo tanpa hambatan.</span>
            </p>
          </div>

          <!-- Petunjuk Cara Mengukur -->
          <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-1.5">
            <div class="flex items-center gap-2 font-bold text-slate-800">
              <i data-lucide="help-circle" class="w-4 h-4 text-purple-600"></i>
              <span>Panduan Mengukur Mandiri:</span>
            </div>
            <p class="leading-relaxed text-[11px]">
              &bull; <strong>Lebar Dada (LD):</strong> Diukur mendatar dari ujung ketiak kiri ke ketiak kanan baju yang terbentang.<br>
              &bull; <strong>Panjang Badan (PB):</strong> Diukur dari titik bahu tertinggi di samping leher lurus hingga keliman bawah pakaian.
            </p>
          </div>
        </div>

        <!-- Kalkulator Interaktif Kanan -->
        <div class="lg:col-span-7 bg-slate-50 p-6 sm:p-8 rounded-3xl border border-slate-200/90 shadow-sm space-y-6">
          
          <!-- Baris Input Parameter -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div>
              <label for="calc-height" class="block text-xs font-bold text-slate-700 mb-1.5">
                Tinggi Badan (cm): <span class="text-rose-500">*</span>
              </label>
              <div class="relative">
                <input 
                  type="number" 
                  id="calc-height" 
                  value="168" 
                  min="130" 
                  max="220" 
                  class="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm font-bold text-slate-900 focus:outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-200 transition"
                >
                <span class="absolute right-3 top-2.5 text-xs text-slate-400 font-bold pointer-events-none">cm</span>
              </div>
            </div>

            <div>
              <label for="calc-weight" class="block text-xs font-bold text-slate-700 mb-1.5">
                Berat Badan (kg): <span class="text-rose-500">*</span>
              </label>
              <div class="relative">
                <input 
                  type="number" 
                  id="calc-weight" 
                  value="85" 
                  min="35" 
                  max="180" 
                  class="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm font-bold text-slate-900 focus:outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-200 transition"
                >
                <span class="absolute right-3 top-2.5 text-xs text-slate-400 font-bold pointer-events-none">kg</span>
              </div>
            </div>

            <div>
              <label for="calc-category" class="block text-xs font-bold text-slate-700 mb-1.5">
                Jenis Pakaian:
              </label>
              <select 
                id="calc-category" 
                class="w-full bg-white border border-slate-300 rounded-xl px-3 py-2.5 text-xs font-bold text-slate-900 focus:outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-200 transition cursor-pointer"
              >
                <option value="kemeja" selected>👔 Kemeja PDH / PDL</option>
                <option value="kaos">👕 Kaos Distro &amp; Polo</option>
                <option value="jaket">🧥 Jaket &amp; Rompi</option>
              </select>
            </div>

            <div>
              <label for="calc-fit" class="block text-xs font-bold text-slate-700 mb-1.5">
                Gaya Potongan (Fit):
              </label>
              <select 
                id="calc-fit" 
                class="w-full bg-white border border-slate-300 rounded-xl px-3 py-2.5 text-xs font-bold text-slate-900 focus:outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-200 transition cursor-pointer"
              >
                <option value="regular" selected>Regular (Pas Standar)</option>
                <option value="slim">Slim Fit (Pas Badan)</option>
                <option value="oversized">Oversized (Longgar)</option>
              </select>
            </div>
          </div>

          <!-- Output Rekomendasi Ukuran (Interactive Card) -->
          <div class="p-6 rounded-2xl bg-slate-900 border border-purple-500/30 text-white shadow-lg relative overflow-hidden">
            <!-- Ambient Glow -->
            <div class="absolute -right-10 -bottom-10 w-40 h-40 bg-purple-600/20 rounded-full blur-3xl pointer-events-none"></div>

            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-6 relative z-10">
              <div class="space-y-1.5">
                <div class="flex items-center gap-2">
                  <span class="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span class="text-xs text-purple-200 font-bold uppercase tracking-wider">
                    REKOMENDASI UKURAN ANDA (STANDAR INDONESIA):
                  </span>
                </div>
                
                <div class="flex flex-wrap items-baseline gap-3">
                  <span id="calc-result-size" class="text-4xl sm:text-5xl font-black font-heading text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-white to-purple-300">
                    XL
                  </span>
                  <div class="flex flex-col">
                    <span id="calc-result-label" class="text-xs sm:text-sm text-purple-100 font-bold">
                      Lebar Dada: 57 cm (Lingkar: 114 cm) | Panjang: 74 cm
                    </span>
                    <span id="calc-result-ideal" class="text-[11px] text-purple-300 font-medium">
                      Estimasi Ideal: TB 170 – 180 cm &bull; BB 75 – 85 kg
                    </span>
                  </div>
                </div>

                <p id="calc-result-note" class="text-[11px] text-slate-300 pt-1 leading-relaxed">
                  *Rekomendasi berdasarkan proporsi tubuh orang Indonesia (Asian Fit). Toleransi jahit garmen pabrik &plusmn;1 cm.
                </p>

                <!-- Fitting Advice Tip -->
                <div id="calc-result-tip" class="mt-2 text-[11px] bg-purple-950/70 border border-purple-500/30 text-purple-200 px-3 py-1.5 rounded-lg flex items-center gap-2">
                  <i data-lucide="info" class="w-3.5 h-3.5 text-purple-400 shrink-0"></i>
                  <span id="calc-tip-text">Panjang badan ukuran XL (74 cm) sangat proporsional untuk tinggi 168 cm, dengan ruang gerak nyaman pada lingkar dada 114 cm.</span>
                </div>
              </div>

              <div class="shrink-0 flex flex-col gap-2">
                <button 
                  type="button" 
                  id="btn-apply-size" 
                  onclick="applyCalculatedSizeToOrder()" 
                  class="px-5 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-extrabold text-xs transition shadow-md shadow-purple-900/40 flex items-center justify-center gap-2 cursor-pointer hover:-translate-y-0.5"
                >
                  <i data-lucide="check" class="w-4 h-4"></i>
                  <span>Gunakan Ukuran Ini</span>
                </button>
                <span class="text-[10px] text-center text-purple-300">Otomatis masuk ke form pesanan</span>
              </div>
            </div>
          </div>

          <!-- Tabel Size Chart Standar Indonesia (Lengkap S - 4XL) -->
          <div class="space-y-3">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h4 class="text-xs font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                <i data-lucide="table" class="w-3.5 h-3.5 text-purple-600"></i>
                <span id="label-table-category">Tabel Standar Ukuran Kemeja PDH / PDL (Asian Fit)</span>
              </h4>
              
              <!-- Segmented Tab Switcher Kategori -->
              <div class="inline-flex rounded-xl bg-slate-200 p-0.5 text-[11px] font-bold self-start sm:self-auto">
                <button 
                  type="button" 
                  id="tab-cat-kemeja" 
                  onclick="switchSizeChartCategory('kemeja')" 
                  class="px-2.5 py-1 rounded-lg bg-white text-purple-700 shadow-xs font-extrabold transition cursor-pointer">
                  👔 Kemeja
                </button>
                <button 
                  type="button" 
                  id="tab-cat-kaos" 
                  onclick="switchSizeChartCategory('kaos')" 
                  class="px-2.5 py-1 rounded-lg text-slate-600 hover:text-purple-700 font-bold transition cursor-pointer">
                  👕 Kaos &amp; Polo
                </button>
                <button 
                  type="button" 
                  id="tab-cat-jaket" 
                  onclick="switchSizeChartCategory('jaket')" 
                  class="px-2.5 py-1 rounded-lg text-slate-600 hover:text-purple-700 font-bold transition cursor-pointer">
                  🧥 Jaket
                </button>
              </div>
            </div>

            <!-- Tabel Kontainer Responsif -->
            <div class="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-2xs">
              <table class="w-full text-center text-xs text-slate-700">
                <thead class="bg-slate-100 text-slate-900 font-extrabold uppercase text-[10px] tracking-wider border-b border-slate-200">
                  <tr>
                    <th class="py-2.5 px-3">Ukuran</th>
                    <th class="py-2.5 px-3">Lebar Dada (LD)</th>
                    <th class="py-2.5 px-3">Lingkar Dada</th>
                    <th class="py-2.5 px-3">Panjang Badan (PB)</th>
                    <th class="py-2.5 px-3 text-purple-900 bg-purple-50/50">Tinggi Badan (TB)</th>
                    <th class="py-2.5 px-3 text-purple-900 bg-purple-50/50">Berat Badan (BB)</th>
                    <th class="py-2.5 px-2">Status</th>
                  </tr>
                </thead>
                <tbody id="size-chart-tbody" class="divide-y divide-slate-100 font-medium">
                  <!-- Diisi dinamis oleh script updateSizeChartTable() -->
                </tbody>
              </table>
            </div>

            <p class="text-[10px] text-slate-500 italic">
              *Klik baris tabel di atas untuk langsung memilih ukuran yang diinginkan. Satuan ukuran dalam centimeter (cm) dan kilogram (kg).
            </p>
          </div>

        </div>

      </div>

    </div>
  </section>
`;
const secFaq = getSlice('<!-- 12. FAQ', '<!-- 12.5 JANGKAUAN LAYANAN');
const secHubRegional = getSlice('<!-- 12.5 JANGKAUAN LAYANAN', '<!-- 12.8 PANDUAN RUTE');
let secLokasiMaps = getSlice('<!-- 12.8 PANDUAN RUTE', '<!-- 13. FOOTER RESMI');
secLokasiMaps = secLokasiMaps
  .replace(/Jl\. Pasupati No\. 38 \/ Jl\. Kp Baru No\. 38, Cicaheum - Ujung Berung/g, 'Jl. Kp Baru. No 38, Cigending - Ujung Berung')
  .replace(/Jl\. Pasupati No\. 38 \/ Jl\. Kp Baru No\. 38/g, 'Jl. Kp Baru. No 38, Cigending')
  .replace(/Jl\. Kp Baru No\. 38\)/g, 'Jl. Kp Baru. No 38, Cigending)')
  .replace(/Melintasi Pasupati &bull; Gedung Sate/g, 'Melintasi Gedung Sate')
  .replace(/Lewat Pasupati &amp; Suci/g, 'Lewat Suci &amp; Cicaheum')
  .replace(/Jembatan Pasteur \/ Pasupati &bull;/g, 'Jembatan Pasteur &bull;')
  .replace(/Pasteur -> Pasupati Flyover ->/g, 'Pasteur ->');
const secSpkTracker = getSlice('<!-- 8. LIVE TRACKING ORDER / CARI SPK', '<!-- 4. LIVE STATS COUNTER');
const secLiveStats = getSlice('<!-- 4. LIVE STATS COUNTER', '<!-- 4.1 GALERI FOTO PRODUK');

// Modals
const secSpkModal = getSlice('<!-- 15. MODAL: LIVE TRACKING SPK', '<!-- 16. MODAL: PORTOFOLIO');
const secPortfolioModal = `
  <!-- ======================================================== -->
  <!-- 16. MODAL: PORTOFOLIO SPESIFIKASI DETAIL                 -->
  <!-- ======================================================== -->
  <div id="portfolio-modal" onclick="if(event.target === this) closePortfolioModal()" class="fixed inset-0 z-50 hidden items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 overflow-y-auto">
    <div class="relative w-full max-w-4xl bg-white rounded-3xl border border-purple-200/90 shadow-2xl p-6 sm:p-8 my-8 max-h-[92vh] overflow-y-auto text-slate-900">
      <!-- Close Button with Inline SVG -->
      <button onclick="closePortfolioModal()" class="absolute top-5 right-5 p-2.5 rounded-xl bg-slate-100 text-slate-600 hover:text-slate-950 hover:bg-slate-200 transition cursor-pointer z-20" aria-label="Tutup Modal Portofolio">
        <svg class="w-5 h-5 fill-none stroke-current" stroke-width="2.5" viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg>
      </button>

      <!-- Dynamic Content Rendered by JS -->
      <div id="portfolio-modal-content"></div>
    </div>
  </div>
`;
const secCatalogModal = getSlice('<!-- 17. MODAL: KATALOG', '<!-- 17B. MODAL: PENGAJUAN SPONSORSHIP');
const secSponsorshipModal = getSlice('<!-- 17B. MODAL: PENGAJUAN SPONSORSHIP', '<!-- 18. MODAL: PILIH ADMIN');
const secWhatsAppModal = getSlice('<!-- 18. MODAL: PILIH ADMIN', '<!-- Scripts -->');

const secEventDetailModal = `
  <!-- ======================================================== -->
  <!-- MODAL: DETAIL EVENT SPONSORSHIP RESMI                    -->
  <!-- ======================================================== -->
  <div id="event-detail-modal" class="fixed inset-0 z-50 hidden items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 overflow-y-auto">
    <div class="relative w-full max-w-4xl bg-white rounded-3xl border border-purple-200/90 shadow-2xl p-6 sm:p-8 my-8 text-slate-900 max-h-[92vh] overflow-y-auto">
      <button onclick="closeEventModal()" class="absolute top-5 right-5 p-2.5 rounded-xl bg-slate-100 text-slate-600 hover:text-slate-950 hover:bg-slate-200 transition cursor-pointer z-10" aria-label="Tutup Modal Event">
        <svg class="w-5 h-5 fill-none stroke-current" stroke-width="2.5" viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg>
      </button>
      <div id="event-detail-modal-content"></div>
    </div>
  </div>
`;

// Scripts
const secCommonScripts = getSlice('<!-- Scripts -->', '</body>');

// 2. BUILD HEAD
function buildHead(title, description, canonicalPath) {
  return `<!DOCTYPE html>
<html lang="id" class="scroll-smooth overflow-x-hidden">
<head>
  <!-- Google tag (gtag.js) -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=AW-8610465320"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'AW-8610465320');

    window.trackGoogleAdsConversion = function(label) {
      if (typeof gtag === 'function') {
        gtag('event', 'conversion', {
          'send_to': label ? ('AW-8610465320/' + label) : 'AW-8610465320'
        });
        gtag('event', 'generate_lead', {
          'value': 1.0,
          'currency': 'IDR'
        });
      }
    };
  </script>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <meta name="author" content="PT ARMEY DIGITAMA NUSANTARA">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
  <meta name="google-site-verification" content="googlecc626b9007b2e658">
  <link rel="canonical" href="https://www.armeycustom.com/${canonicalPath}">

  <!-- Open Graph -->
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://www.armeycustom.com/${canonicalPath}">
  <meta property="og:site_name" content="ARMEY CUSTOM">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:image" content="https://www.armeycustom.com/images/workshop/workshop-embroidery.jpg">

  <!-- Favicon -->
  <link rel="icon" type="image/png" sizes="32x32" href="images/armey-favicon-32.png">
  <link rel="icon" type="image/png" sizes="64x64" href="images/armey-favicon-64.png">
  <link rel="icon" type="image/png" sizes="192x192" href="images/armey-favicon-192.png">
  <link rel="apple-touch-icon" href="images/armey-favicon-192.png">
  <link rel="shortcut icon" href="favicon.ico">

  <!-- Single Unified Clean Typography: Plus Jakarta Sans -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap">
  <link rel="stylesheet" href="css/tailwind.min.css?v=20261022-perf">
  <link rel="stylesheet" href="css/custom.css?v=20261030-clean-garment">
  <script src="https://unpkg.com/lucide@latest" defer></script>

  <style>
    html, body {
      overflow-x: hidden !important;
      max-width: 100% !important;
      position: relative;
    }
    @media (min-width: 1024px) {
      .desktop-nav-bar { display: flex !important; }
      .mobile-menu-trigger { display: none !important; }
      #mobile-menu { display: none !important; }
    }
    @media (max-width: 1023px) {
      .desktop-nav-bar { display: none !important; }
      .mobile-menu-trigger { display: flex !important; }
    }

    /* Client Logo Dual Marquee Animation */
    @keyframes clientSlideLeft {
      0% { transform: translateX(0); }
      100% { transform: translateX(-50%); }
    }
    @keyframes clientSlideRight {
      0% { transform: translateX(-50%); }
      100% { transform: translateX(0); }
    }
    .client-marquee-wrapper {
      position: relative;
      overflow: hidden;
      width: 100%;
    }
    .client-track-left {
      display: flex !important;
      flex-direction: row !important;
      flex-wrap: nowrap !important;
      width: max-content !important;
      animation: clientSlideLeft 34s linear infinite !important;
      will-change: transform;
    }
    .client-track-right {
      display: flex !important;
      flex-direction: row !important;
      flex-wrap: nowrap !important;
      width: max-content !important;
      animation: clientSlideRight 36s linear infinite !important;
      will-change: transform;
    }
    .client-marquee-wrapper:hover .client-track-left,
    .client-marquee-wrapper:hover .client-track-right {
      animation-play-state: paused !important;
    }
    .client-track-left > div,
    .client-track-right > div {
      flex-shrink: 0 !important;
    }
  </style>
</head>
<body class="bg-slate-50 text-slate-800 antialiased selection:bg-purple-600 selection:text-white pb-16 sm:pb-0 overflow-x-hidden max-w-full">
`;
}

// 3. BUILD HEADER / NAVBAR
function buildHeader(activePage) {
  const getLinkClass = (page) => {
    if (activePage === page) {
      return 'outline-none focus:outline-none px-3 xl:px-3.5 py-2 rounded-xl text-purple-700 bg-purple-50 font-bold border border-purple-200/80 shadow-2xs flex items-center gap-1.5 shrink-0 transition-all';
    }
    return 'outline-none focus:outline-none px-3 xl:px-3.5 py-2 rounded-xl text-slate-600 hover:text-purple-700 hover:bg-slate-100/70 transition-all font-semibold flex items-center gap-1.5 shrink-0 group';
  };

  const getIconClass = (page) => {
    return activePage === page ? 'text-purple-700' : 'text-slate-400 group-hover:text-purple-600 transition-colors';
  };

  return `  <!-- ======================================================== -->
  <!-- MAIN NAVIGATION BAR (CLEAN MULTI-PAGE ARCHITECTURE)       -->
  <!-- ======================================================== -->
  <header class="sticky top-0 z-50 glass-header w-full">
    <div class="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-18 sm:h-20 gap-2">
        
        <!-- Logo ARMEY CUSTOM -->
        <a href="index.html" class="flex items-center gap-2 sm:gap-3 group shrink-0 outline-none focus:outline-none">
          <div class="w-9 h-9 sm:w-11 sm:h-11 rounded-2xl overflow-hidden shadow-md shadow-purple-600/20 group-hover:scale-105 transition-transform flex items-center justify-center shrink-0 border border-purple-200/60 bg-white">
            <img src="images/armey-favicon-192.png" alt="Logo ARMEY CUSTOM" class="w-full h-full object-cover" loading="lazy" decoding="async">
          </div>
          <div class="shrink-0">
            <div class="flex items-center gap-1 leading-none">
              <span class="font-heading font-extrabold text-base sm:text-xl text-slate-950 tracking-wider">ARMEY</span>
              <span class="font-heading font-extrabold text-base sm:text-xl text-purple-600 tracking-wider">CUSTOM</span>
            </div>
            <p class="text-[8px] sm:text-[9.5px] text-slate-500 font-semibold tracking-widest uppercase mt-0.5 sm:mt-1">PT ARMEY DIGITAMA NUSANTARA</p>
          </div>
        </a>

        <!-- Desktop Menu Links (Clean, Professional, Minimalist - Polosan Tanpa Icon) -->
        <nav class="desktop-nav-bar hidden lg:flex items-center gap-1 xl:gap-2 text-xs font-semibold text-slate-700">
          <a href="index.html" class="${getLinkClass('home')}">
            <span>Beranda</span>
          </a>

          <a href="katalog.html" class="${getLinkClass('katalog')}">
            <span>Katalog</span>
          </a>

          <a href="pemesanan.html" class="${getLinkClass('pemesanan')}">
            <span>Pemesanan</span>
          </a>

          <a href="portofolio.html" class="${getLinkClass('portofolio')}">
            <span>Portofolio</span>
          </a>

          <a href="cara-order.html" class="${getLinkClass('cara-order')}">
            <span>Cara Order</span>
          </a>

          <a href="lacak-spk.html" class="${getLinkClass('lacak-spk')}">
            <span class="flex items-center gap-1.5">
              <span>Lacak SPK</span>
              <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" title="ERP Live Tracking"></span>
            </span>
          </a>

          <!-- Dropdown: Selengkapnya (Clean Text + Chevron Down) -->
          <div class="relative group" id="nav-dropdown-wrapper">
            <button 
              type="button" 
              id="nav-dropdown-btn"
              onclick="toggleNavDropdown(event)" 
              class="outline-none focus:outline-none px-3.5 xl:px-4 py-2 rounded-xl ${(activePage === 'kontak' || activePage === 'event-sponsorship') ? 'text-purple-700 bg-purple-50 font-bold border border-purple-200/80 shadow-2xs' : 'text-slate-600 hover:text-purple-700 hover:bg-slate-100/70 font-semibold'} transition-all flex items-center gap-1.5 shrink-0 cursor-pointer select-none">
              <span>Selengkapnya</span>
              <svg id="nav-dropdown-chevron" class="w-3.5 h-3.5 ${(activePage === 'kontak' || activePage === 'event-sponsorship') ? 'text-purple-700' : 'text-slate-400 group-hover:text-purple-600'} transition-transform duration-200 group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"></path></svg>
            </button>

            <!-- Dropdown Card Menu (Clean, Professional, No Duplicates) -->
            <div 
              id="nav-dropdown-menu" 
              class="hidden group-hover:block absolute right-0 top-full pt-2 w-80 z-50 transition-all duration-200">
              <div class="bg-white rounded-2xl shadow-2xl border border-slate-200/95 p-2 text-left space-y-1 backdrop-blur-xl">
                
                <!-- 1. Event & Sponsorship (Satu pintu resmi dokumentasi video & pengajuan proposal) -->
                <a href="event-sponsorship.html" class="flex items-center gap-3 p-2.5 rounded-xl text-slate-700 hover:text-purple-700 hover:bg-purple-50/70 transition-all group/item outline-none focus:outline-none ${activePage === 'event-sponsorship' ? 'bg-purple-50 text-purple-700 border border-purple-200/80 font-bold' : ''}">
                  <div class="w-9 h-9 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center shrink-0 group-hover/item:bg-purple-600 group-hover/item:text-white transition-all shadow-2xs">
                    <i data-lucide="sparkles" class="w-4 h-4"></i>
                  </div>
                  <div class="flex-1 min-w-0">
                    <span class="text-xs font-bold text-slate-900 group-hover/item:text-purple-700 block transition-colors leading-tight">Event &amp; Sponsorship</span>
                    <p class="text-[11px] text-slate-500 font-normal line-clamp-1 mt-0.5">Dokumentasi video &amp; proposal event</p>
                  </div>
                  <svg class="w-4 h-4 text-slate-300 group-hover/item:text-purple-600 group-hover/item:translate-x-0.5 transition-all shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
                </a>

                <!-- 2. Join Reseller -->
                <a href="https://app.armeycustom.my.id/reseller" target="_blank" rel="noopener noreferrer" class="flex items-center gap-3 p-2.5 rounded-xl text-slate-700 hover:text-purple-700 hover:bg-purple-50/70 transition-all group/item outline-none focus:outline-none">
                  <div class="w-9 h-9 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center shrink-0 group-hover/item:bg-purple-600 group-hover/item:text-white transition-all shadow-2xs">
                    <i data-lucide="handshake" class="w-4 h-4"></i>
                  </div>
                  <div class="flex-1 min-w-0">
                    <span class="text-xs font-bold text-slate-900 group-hover/item:text-purple-700 block transition-colors leading-tight">Join Reseller</span>
                    <p class="text-[11px] text-slate-500 font-normal line-clamp-1 mt-0.5">Kemitraan resmi harga pabrik langsung</p>
                  </div>
                  <svg class="w-4 h-4 text-slate-300 group-hover/item:text-purple-600 group-hover/item:translate-x-0.5 transition-all shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
                </a>

                <!-- 3. Company Profile -->
                <a href="docs/COMPANY_PROFILE_PT_ARMEY_DIGITAMA_NUSANTARA.pdf" target="_blank" download class="flex items-center gap-3 p-2.5 rounded-xl text-slate-700 hover:text-purple-700 hover:bg-purple-50/70 transition-all group/item outline-none focus:outline-none">
                  <div class="w-9 h-9 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center shrink-0 group-hover/item:bg-purple-600 group-hover/item:text-white transition-all shadow-2xs">
                    <i data-lucide="file-text" class="w-4 h-4"></i>
                  </div>
                  <div class="flex-1 min-w-0">
                    <span class="text-xs font-bold text-slate-900 group-hover/item:text-purple-700 block transition-colors leading-tight">Company Profile</span>
                    <p class="text-[11px] text-slate-500 font-normal line-clamp-1 mt-0.5">Dokumen legalitas PT &amp; mesin pabrik</p>
                  </div>
                  <svg class="w-4 h-4 text-slate-300 group-hover/item:text-purple-600 group-hover/item:translate-x-0.5 transition-all shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
                </a>

                <!-- 4. Kontak & Lokasi -->
                <a href="kontak.html" class="flex items-center gap-3 p-2.5 rounded-xl text-slate-700 hover:text-purple-700 hover:bg-purple-50/70 transition-all group/item outline-none focus:outline-none ${activePage === 'kontak' ? 'bg-purple-50 text-purple-700 border border-purple-200/80 font-bold' : ''}">
                  <div class="w-9 h-9 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center shrink-0 group-hover/item:bg-purple-600 group-hover/item:text-white transition-all shadow-2xs">
                    <i data-lucide="map-pin" class="w-4 h-4"></i>
                  </div>
                  <div class="flex-1 min-w-0">
                    <span class="text-xs font-bold text-slate-900 group-hover/item:text-purple-700 block transition-colors leading-tight">Kontak &amp; Workshop</span>
                    <p class="text-[11px] text-slate-500 font-normal line-clamp-1 mt-0.5">Alamat workshop, CS WA &amp; rute maps</p>
                  </div>
                  <svg class="w-4 h-4 text-slate-300 group-hover/item:text-purple-600 group-hover/item:translate-x-0.5 transition-all shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
                </a>

              </div>
            </div>
          </div>
        </nav>

        <!-- Right Action CTAs -->
        <div class="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <!-- WhatsApp Primary Consultation Button (Khusus Desktop & Tablet) -->
          <button onclick="openWhatsAppModal()" class="outline-none focus:outline-none hidden sm:inline-flex px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs transition shadow-md shadow-emerald-600/25 items-center gap-2 cursor-pointer active:scale-95 shrink-0">
            <svg class="w-4 h-4 fill-white shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm.01 1.67c2.2 0 4.26.86 5.82 2.41a8.17 8.17 0 012.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.17 8.17 0 01-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24zm4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.25-1.49-1.4-1.74-.14-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.13-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.34-.76-1.84-.2-.49-.4-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.11-.22-.18-.47-.31z"/></svg>
            <span>Konsultasi WA</span>
          </button>

          <!-- Mobile Menu Toggle Button (Instant Pure SVG, Zero Delay, High Contrast) -->
          <button id="mobile-menu-btn" onclick="toggleMobileMenu(event)" class="mobile-menu-trigger outline-none focus:outline-none lg:hidden p-2.5 rounded-xl bg-slate-100 text-slate-800 hover:text-slate-950 hover:bg-slate-200 active:scale-90 transition cursor-pointer select-none shrink-0" aria-label="Toggle Navigation">
            <svg id="hamburger-icon-bars" class="w-6 h-6 stroke-slate-800" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <line x1="4" y1="6" x2="20" y2="6"></line>
              <line x1="4" y1="12" x2="20" y2="12"></line>
              <line x1="4" y1="18" x2="20" y2="18"></line>
            </svg>
            <svg id="hamburger-icon-close" class="hidden w-6 h-6 stroke-slate-800" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Drawer Menu (Clean, Professional, No Duplicates) -->
    <div id="mobile-menu" class="hidden lg:hidden bg-slate-50/95 border-b border-slate-200/90 shadow-2xl max-h-[85vh] overflow-y-auto backdrop-blur-xl">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-5">
        
        <!-- Menu Header Info -->
        <div class="flex items-center justify-between pb-3 border-b border-slate-200/80">
          <div>
            <h4 class="text-sm font-black text-slate-900 font-heading">Menu Resmi ARMEY CUSTOM</h4>
            <p class="text-[11px] text-slate-500 font-medium">Navigasi resmi PT Armey Digitama Nusantara</p>
          </div>
          <span class="text-[10px] bg-purple-100 text-purple-800 font-extrabold px-2.5 py-1 rounded-full border border-purple-200">
            OFFICIAL
          </span>
        </div>

        <!-- Links Grid (Zero Duplicate) -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          <a href="index.html" class="flex items-center gap-3 p-3 rounded-xl ${activePage === 'home' ? 'bg-purple-50 text-purple-700 font-bold border border-purple-200' : 'bg-white hover:bg-purple-50 text-slate-800 hover:text-purple-700 font-semibold border border-slate-200/80'} transition">
            <i data-lucide="home" class="w-4 h-4 text-purple-600"></i>
            <span>Beranda Utama</span>
          </a>
          <a href="katalog.html" class="flex items-center gap-3 p-3 rounded-xl ${activePage === 'katalog' ? 'bg-purple-50 text-purple-700 font-bold border border-purple-200' : 'bg-white hover:bg-purple-50 text-slate-800 hover:text-purple-700 font-semibold border border-slate-200/80'} transition">
            <i data-lucide="layers" class="w-4 h-4 text-purple-600"></i>
            <span>Katalog &amp; Bahan (84+)</span>
          </a>
          <a href="pemesanan.html" class="flex items-center gap-3 p-3 rounded-xl ${activePage === 'pemesanan' ? 'bg-purple-50 text-purple-700 font-bold border border-purple-200' : 'bg-white hover:bg-purple-50 text-slate-800 hover:text-purple-700 font-semibold border border-slate-200/80'} transition">
            <i data-lucide="calculator" class="w-4 h-4 text-purple-600"></i>
            <span>Kalkulator &amp; Pemesanan</span>
          </a>
          <a href="portofolio.html" class="flex items-center gap-3 p-3 rounded-xl ${activePage === 'portofolio' ? 'bg-purple-50 text-purple-700 font-bold border border-purple-200' : 'bg-white hover:bg-purple-50 text-slate-800 hover:text-purple-700 font-semibold border border-slate-200/80'} transition">
            <i data-lucide="award" class="w-4 h-4 text-purple-600"></i>
            <span>Portofolio &amp; Workshop Mesin</span>
          </a>
          <a href="event-sponsorship.html" class="flex items-center gap-3 p-3 rounded-xl ${activePage === 'event-sponsorship' ? 'bg-purple-50 text-purple-700 font-bold border border-purple-200' : 'bg-white hover:bg-purple-50 text-slate-800 hover:text-purple-700 font-semibold border border-slate-200/80'} transition">
            <i data-lucide="sparkles" class="w-4 h-4 text-purple-600"></i>
            <span>Event &amp; Sponsorship (10 Video)</span>
          </a>
          <a href="cara-order.html" class="flex items-center gap-3 p-3 rounded-xl ${activePage === 'cara-order' ? 'bg-purple-50 text-purple-700 font-bold border border-purple-200' : 'bg-white hover:bg-purple-50 text-slate-800 hover:text-purple-700 font-semibold border border-slate-200/80'} transition">
            <i data-lucide="file-check-2" class="w-4 h-4 text-purple-600"></i>
            <span>Cara Order, SOP &amp; Garansi</span>
          </a>
          <a href="lacak-spk.html" class="flex items-center gap-3 p-3 rounded-xl ${activePage === 'lacak-spk' ? 'bg-purple-50 text-purple-700 font-bold border border-purple-200' : 'bg-white hover:bg-purple-50 text-slate-800 hover:text-purple-700 font-semibold border border-slate-200/80'} transition">
            <i data-lucide="barcode" class="w-4 h-4 text-purple-600"></i>
            <span>Portal Lacak SPK ERP</span>
            <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse ml-auto" title="Online"></span>
          </a>
          <a href="https://app.armeycustom.my.id/reseller" target="_blank" rel="noopener noreferrer" class="flex items-center gap-3 p-3 rounded-xl bg-white hover:bg-purple-50 text-slate-800 hover:text-purple-700 font-semibold transition border border-slate-200/80">
            <i data-lucide="handshake" class="w-4 h-4 text-purple-600"></i>
            <span>Program Kemitraan Reseller</span>
          </a>
          <a href="kontak.html" class="flex items-center gap-3 p-3 rounded-xl ${activePage === 'kontak' ? 'bg-purple-50 text-purple-700 font-bold border border-purple-200' : 'bg-white hover:bg-purple-50 text-slate-800 hover:text-purple-700 font-semibold border border-slate-200/80'} transition">
            <i data-lucide="map-pin" class="w-4 h-4 text-purple-600"></i>
            <span>Kontak &amp; Workshop Pabrik</span>
          </a>
          <a href="docs/COMPANY_PROFILE_PT_ARMEY_DIGITAMA_NUSANTARA.pdf" target="_blank" download class="flex items-center gap-3 p-3 rounded-xl bg-white hover:bg-purple-50 text-slate-800 hover:text-purple-700 font-semibold transition border border-slate-200/80 sm:col-span-2">
            <i data-lucide="file-text" class="w-4 h-4 text-purple-600"></i>
            <span>Unduh Company Profile PT (PDF Resmi)</span>
          </a>
        </div>

        <!-- Hotline WA Banner -->
        <div class="bg-white border border-slate-200/90 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xs">
          <div class="flex items-center gap-3 text-center sm:text-left">
            <div class="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
              <i data-lucide="phone-call" class="w-5 h-5"></i>
            </div>
            <div>
              <span class="text-xs font-black text-slate-900 block">Butuh Konsultasi atau Penawaran Cepat?</span>
              <span class="text-[11px] text-slate-500 block">Customer Care kami aktif merespons kebutuhan seragam Anda</span>
            </div>
          </div>
          <button onclick="openWhatsAppModal(); document.getElementById('mobile-menu').classList.add('hidden');" class="outline-none focus:outline-none px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition shrink-0 cursor-pointer">
            Hubungi WhatsApp Admin &rarr;
          </button>
        </div>

      </div>
    </div>
  </header>
`;
}

// 4. BUILD PAGE HERO (SUB-PAGE BANNER)
function buildPageHero(badge, title, subtitle, buttonsHtml) {
  return `  <!-- SUB-PAGE HEADER BANNER -->
  <section class="relative py-14 sm:py-20 bg-gradient-to-b from-purple-50/60 via-slate-50 to-slate-50 border-b border-slate-200/80 overflow-hidden">
    <div class="absolute -top-24 right-1/4 w-96 h-96 rounded-full glow-orb-purple pointer-events-none blur-3xl opacity-60"></div>
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
      <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100/90 border border-purple-200 text-purple-900 text-xs font-extrabold tracking-wide uppercase mb-4 shadow-2xs">
        <span class="w-2 h-2 rounded-full bg-purple-600 animate-pulse"></span>
        <span>${badge}</span>
      </div>
      <h1 class="text-3xl sm:text-5xl font-black text-slate-950 font-heading tracking-tight max-w-4xl mx-auto leading-tight">
        ${title}
      </h1>
      <p class="text-sm sm:text-base text-slate-600 mt-4 max-w-2xl mx-auto leading-relaxed">
        ${subtitle}
      </p>
      ${buttonsHtml ? `<div class="mt-6 flex flex-wrap items-center justify-center gap-3">${buttonsHtml}</div>` : ''}
    </div>
  </section>
`;
}

// 5. BUILD FOOTER WITH CLEAN MULTI-PAGE LINKS
function buildFooter() {
  return `  <!-- ======================================================== -->
  <!-- 13. FOOTER RESMI (DEEP PURPLE-NAVY GROUNDING)             -->
  <!-- ======================================================== -->
  <footer id="kontak" class="bg-slate-950 border-t border-purple-900/50 text-white pt-16 pb-12 relative overflow-hidden">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800 text-left">
        
        <!-- Kolom Brand & Identitas PT (4 span) -->
        <div class="lg:col-span-4 space-y-4">
          <!-- Logo ARMEY CUSTOM (Sama Persis dengan Top Bar Atas) -->
          <a href="index.html" class="flex items-center gap-3 group shrink-0 outline-none focus:outline-none">
            <div class="w-11 h-11 rounded-2xl overflow-hidden shadow-md shadow-purple-600/30 group-hover:scale-105 transition-transform flex items-center justify-center shrink-0 border border-purple-200/60 bg-white">
              <img src="images/armey-favicon-192.png" alt="Logo ARMEY CUSTOM" class="w-full h-full object-cover" loading="lazy" decoding="async">
            </div>
            <div class="shrink-0">
              <div class="flex items-center gap-1 leading-none">
                <span class="font-heading font-extrabold text-xl text-white tracking-wider">ARMEY</span>
                <span class="font-heading font-extrabold text-xl text-purple-400 tracking-wider">CUSTOM</span>
              </div>
              <p class="text-[9.5px] text-purple-300 font-semibold tracking-widest uppercase mt-1">PT ARMEY DIGITAMA NUSANTARA</p>
            </div>
          </a>
          <p class="text-xs text-slate-400 leading-relaxed max-w-sm">
            Pusat pabrik konveksi dan jasa percetakan terpercaya di Bandung melayani pembuatan seragam kerja, PDH/PDL, polo shirt, jas almamater, rompi K3, jaket varsity, kaus distro, dan merchandise dengan kapasitas 10.000 pcs per bulan.
          </p>
          <div class="pt-2 text-xs text-slate-400 space-y-1">
            <p><strong class="text-slate-300">Badan Hukum:</strong> PT ARMEY DIGITAMA NUSANTARA</p>
            <p><strong class="text-slate-300">NIB:</strong> 2009220008007 (PKP Resmi Berfaktur Pajak)</p>
          </div>
        </div>

        <!-- Kolom Navigasi Halaman Utama (2 span) -->
        <div class="lg:col-span-2 space-y-3">
          <h4 class="text-xs font-bold text-white uppercase tracking-wider">Navigasi Halaman</h4>
          <ul class="text-xs text-slate-400 space-y-2">
            <li><a href="index.html" class="hover:text-purple-400 transition">Beranda Utama</a></li>
            <li><a href="katalog.html" class="hover:text-purple-400 transition">Katalog &amp; Pricelist</a></li>
            <li><a href="pemesanan.html" class="hover:text-purple-400 transition">Kalkulator &amp; Pemesanan</a></li>
            <li><a href="katalog.html#katalog-bahan" class="hover:text-purple-400 transition">Katalog Bahan Kain</a></li>
            <li><a href="portofolio.html" class="hover:text-purple-400 transition">Portofolio Klien</a></li>
            <li><a href="event-sponsorship.html" class="hover:text-purple-400 text-purple-300 font-bold transition flex items-center gap-1.5"><i data-lucide="sparkles" class="w-3 h-3 text-purple-400"></i> Event &amp; Sponsorship</a></li>
            <li><a href="cara-order.html" class="hover:text-purple-400 transition">SOP &amp; Garansi 100%</a></li>
            <li><a href="lacak-spk.html" class="hover:text-purple-400 transition">Lacak SPK ERP</a></li>
            <li><a href="kontak.html" class="hover:text-purple-400 transition">Kontak &amp; Workshop</a></li>
          </ul>
        </div>

        <!-- Kolom Produk Unggulan (3 span) -->
        <div class="lg:col-span-3 space-y-3">
          <h4 class="text-xs font-bold text-white uppercase tracking-wider">Katalog Unggulan</h4>
          <ul class="text-xs text-slate-400 space-y-2">
            <li><a href="katalog.html" class="hover:text-purple-400 transition">Kemeja PDH / PDL Instansi</a></li>
            <li><a href="katalog.html" class="hover:text-purple-400 transition">Polo Shirt Lacoste Pique</a></li>
            <li><a href="katalog.html" class="hover:text-purple-400 transition">Jaket Varsity &amp; Bomber</a></li>
            <li><a href="katalog.html" class="hover:text-purple-400 transition">Rompi K3 Tambang &amp; Safety</a></li>
            <li><a href="katalog.html" class="hover:text-purple-400 transition">Jas Almamater Kampus</a></li>
            <li><a href="katalog.html" class="hover:text-purple-400 transition">Jersey Sublimasi Olahraga</a></li>
            <li><a href="docs/KATALOG_RESMI_DAN_PRICELIST_ARMEY_CUSTOM.pdf" target="_blank" download class="text-purple-300 font-bold hover:text-purple-200 transition flex items-center gap-1"><i data-lucide="download" class="w-3 h-3 text-purple-400"></i> Unduh PDF Pricelist (10 Hal)</a></li>
          </ul>
        </div>

        <!-- Kolom Workshop & Kontak (3 span) -->
        <div class="lg:col-span-3 space-y-3">
          <h4 class="text-xs font-bold text-white uppercase tracking-wider">Workshop &amp; Head Office</h4>
          <div class="text-xs text-slate-400 space-y-2 leading-relaxed">
            <p class="flex items-start gap-2">
              <i data-lucide="map-pin" class="w-4 h-4 text-purple-400 shrink-0 mt-0.5"></i>
              <span>Jl. Kp Baru. No 38, Cigending - Ujung Berung, Kota Bandung, Jawa Barat 40611</span>
            </p>
            <p class="flex items-center gap-2">
              <i data-lucide="phone" class="w-4 h-4 text-purple-400 shrink-0"></i>
              <span>Hotline 1: 0831-7310-3143</span>
            </p>
            <p class="flex items-center gap-2">
              <i data-lucide="phone" class="w-4 h-4 text-purple-400 shrink-0"></i>
              <span>Hotline 2: 0821-2563-3154</span>
            </p>
            <p class="flex items-center gap-2">
              <i data-lucide="mail" class="w-4 h-4 text-purple-400 shrink-0"></i>
              <span>armeycustom@gmail.com</span>
            </p>
          </div>
        </div>

      </div>

      <!-- Copyright Bottom Bar -->
      <div class="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
        <p>&copy; 2026 PT ARMEY DIGITAMA NUSANTARA (ARMEY CUSTOM). All Rights Reserved.</p>
        <div class="flex items-center gap-4">
          <span class="text-slate-400">Official Garment &amp; Apparel OS Ecosystem</span>
          <span>•</span>
          <a href="#" class="hover:text-purple-400 transition">Kembali ke Atas &uarr;</a>
        </div>
      </div>

    </div>
  </footer>

  <!-- BOTTOM BAR (LEGALITAS RESMI, JAM KERJA & HOTLINE WA) -->
  <div class="bg-slate-950 border-t border-purple-900/40 text-xs py-3 px-4 text-slate-300 relative z-20">
    <div class="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2.5">
      <div class="flex items-center gap-3">
        <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 font-bold border border-purple-500/30 text-[11px]">
          <i data-lucide="shield-check" class="w-3.5 h-3.5 text-purple-400"></i>
          LEGALITAS RESMI
        </span>
        <span class="text-slate-300 font-medium hidden sm:inline">PT ARMEY DIGITAMA NUSANTARA (NIB: 2009220008007)</span>
      </div>
      <div class="flex flex-wrap items-center gap-3 sm:gap-4 text-[11px] sm:text-xs">
        <span class="flex items-center gap-1.5 text-slate-300">
          <i data-lucide="clock" class="w-3.5 h-3.5 text-purple-400"></i>
          Senin - Jumat: 08:00 - 17:00 | Sabtu: 08:00 - 16:00 WIB
        </span>
        <span class="hidden lg:inline text-slate-700">|</span>
        <button onclick="openWhatsAppModal()" class="text-emerald-400 hover:text-emerald-300 font-bold flex items-center gap-1.5 transition cursor-pointer">
          <span>Hotline WA (Admin 1 &amp; 2)</span>
        </button>
      </div>
    </div>
  </div>
`;
}

// 6. BUILD FLOATING TOOLS & MODALS
function buildFloatingToolsAndModals(options = {}) {
  let content = `  <!-- ======================================================== -->
  <!-- FLOATING TOOLS (TANYA MEY AI - CLEAN DESKTOP & MOBILE)     -->
  <!-- ======================================================== -->
  <div class="fixed bottom-20 right-3 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2.5 sm:gap-3 select-none pointer-events-auto">
    <button id="armey-ai-launcher" onclick="toggleArmeyAIChat()" class="w-11 h-11 sm:w-auto sm:h-14 sm:px-4 rounded-full bg-purple-700 hover:bg-purple-600 text-white flex items-center justify-center sm:justify-start gap-2.5 shadow-xl shadow-purple-950/40 hover:scale-105 active:scale-95 transition-all duration-300 border-2 border-purple-400/50 cursor-pointer group shrink-0 overflow-hidden" aria-label="Tanya MEY - AI Specialist">
      <div class="relative w-8 h-8 sm:w-11 sm:h-11 rounded-full p-0.5 bg-purple-400/60 shadow-md group-hover:scale-110 transition-transform shrink-0 overflow-hidden">
        <div class="mey-3d-avatar-box w-full h-full rounded-full overflow-hidden">
          <div class="mey-3d-head w-full h-full rounded-full">
            <img src="images/mey-avatar.png?v=20261014-hijab" alt="MEY AI Admin" class="w-full h-full max-w-full max-h-full object-cover rounded-full bg-white shadow-inner block">
            <span class="mey-eyelid-left"></span>
            <span class="mey-eyelid-right"></span>
            <span class="mey-sheen"></span>
          </div>
        </div>
        <span class="absolute bottom-0 right-0 w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-emerald-400 border-2 border-slate-950 animate-pulse"></span>
      </div>
      <div class="hidden sm:flex flex-col text-left leading-tight pr-1">
        <div class="flex items-center gap-1.5">
          <span class="text-xs sm:text-sm font-black tracking-wide text-white">TANYA MEY</span>
          <span class="text-[9px] font-extrabold px-1.5 py-0.2 bg-white/20 text-white border border-white/30 rounded-full">AI</span>
        </div>
        <span class="text-[10px] text-purple-200 font-medium">Asisten Admin 24 Jam ARMEY</span>
      </div>
    </button>
  </div>
`;

  // Include SPK Modal if requested or default true
  if (options.spkModal) {
    content += '\n' + secSpkModal;
  }
  // Include Portfolio Modal if requested
  if (options.portfolioModal) {
    content += '\n' + secPortfolioModal;
  }
  // Include Catalog Modal if requested
  if (options.catalogModal) {
    content += '\n' + secCatalogModal;
  }
  // Include Event Detail Modal
  content += '\n' + secEventDetailModal;
  // Include Sponsorship Modal
  content += '\n' + secSponsorshipModal;
  // Always include WhatsApp Modal
  content += '\n' + secWhatsAppModal;

  return content;
}

// 7. BUILD BOTTOM SCRIPTS
function buildScripts() {
  return `
  <!-- Scripts -->
  <script src="data/website-data.js?v=20261028-client-v20"></script>
  <script src="data/catalog-data.js?v=20261022-perf-v2"></script>
  <script src="data/fabric-catalog.js?v=20261022-perf-v2"></script>
  <script src="js/app.js?v=20261028-client-v20"></script>
  <script>
    // Global Helper: Quick Pop-Up Mockup Slider
    window.openMockupQuickPopupByEl = function(el) {
      if (!el) return;
      var name = el.getAttribute("data-name") || "Mockup Pilihan ARMEY CUSTOM";
      var price = el.getAttribute("data-price") || "Rp 55.000";
      var cat = el.getAttribute("data-category") || "GARMEN KONVEKSI";
      var mat = el.getAttribute("data-material") || "Cotton Combed / Drill";
      var img = el.getAttribute("data-image") || "";

      window.currentMockupPopupProduct = { name: name, price: price, category: cat, material: mat, image: img };

      var modal = document.getElementById("mockup-quick-popup");
      var nameEl = document.getElementById("popup-product-name");
      var priceEl = document.getElementById("popup-product-price");
      var matEl = document.getElementById("popup-product-material");
      var catEl = document.getElementById("popup-badge-category");
      var imgEl = document.getElementById("popup-product-image");

      if (nameEl) nameEl.textContent = name;
      if (imgEl && img) imgEl.src = img;
      if (priceEl) priceEl.textContent = price;
      if (matEl) matEl.textContent = mat;
      var min = el.getAttribute("data-min") || "12 Pcs";
      var minEl = document.getElementById("popup-product-min");
      if (minEl) minEl.textContent = min;
      if (catEl) {
        catEl.textContent = cat;
        catEl.className = "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wide bg-purple-50 text-purple-700 border border-purple-200/90";
      }

      if (modal) {
        modal.classList.remove("hidden");
        modal.classList.add("flex");
      }
      if (typeof lucide !== 'undefined') lucide.createIcons();
    };

    window.closeMockupQuickPopup = function() {
      var modal = document.getElementById("mockup-quick-popup");
      if (modal) {
        modal.classList.add("hidden");
        modal.classList.remove("flex");
      }
    };

    // Global Helper: Navigation Dropdown (Selengkapnya)
    window.toggleNavDropdown = function(e) {
      if (e) e.stopPropagation();
      var menu = document.getElementById('nav-dropdown-menu');
      var chevron = document.getElementById('nav-dropdown-chevron');
      if (!menu) return;
      var isShown = menu.classList.contains('active-dropdown');
      if (!isShown) {
        menu.classList.remove('hidden');
        menu.classList.add('active-dropdown', 'block');
        if (chevron) chevron.style.transform = 'rotate(180deg)';
      } else {
        menu.classList.remove('active-dropdown', 'block');
        menu.classList.add('hidden');
        if (chevron) chevron.style.transform = 'rotate(0deg)';
      }
    };

    window.closeNavDropdown = function() {
      var menu = document.getElementById('nav-dropdown-menu');
      var chevron = document.getElementById('nav-dropdown-chevron');
      if (menu) {
        menu.classList.remove('active-dropdown', 'block');
        menu.classList.add('hidden');
      }
      if (chevron) chevron.style.transform = 'rotate(0deg)';
    };

    document.addEventListener('click', function(e) {
      var wrapper = document.getElementById('nav-dropdown-wrapper');
      if (wrapper && !wrapper.contains(e.target)) {
        window.closeNavDropdown();
      }
    });

    // Reliable Lucide & Video Listeners Initializer
    function safeInitGlobalIcons() {
      if (typeof lucide !== 'undefined' && typeof lucide.createIcons === 'function') {
        try { lucide.createIcons(); } catch(e) {}
      }
      if (typeof window.initEventVideoListeners === 'function') {
        try { window.initEventVideoListeners(); } catch(e) {}
      }
      if (typeof window.initPortfolioVideoListeners === 'function') {
        try { window.initPortfolioVideoListeners(); } catch(e) {}
      }
    }
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', safeInitGlobalIcons);
    } else {
      safeInitGlobalIcons();
    }
    window.addEventListener('load', safeInitGlobalIcons);
  </script>
  <!-- jsPDF & AutoTable -->
  <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js" defer></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js" defer></script>
  <script src="data/promo-data.js?v=20261022-perf"></script>
  <script src="js/armey-ai-v5.js?v=20261031-ceugpt-v1" defer></script>
  <script src="js/armey-analytics.js?v=1.0" defer></script>

  <!-- STICKY BOTTOM FLOATING WHATSAPP BAR (MOBILE) -->
  <div id="sticky-mobile-wa-bar" class="block sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-200/90 px-3 py-2.5 shadow-2xl transition-transform duration-300">
    <div class="grid grid-cols-2 gap-2 max-w-md mx-auto">
      <a href="https://api.whatsapp.com/send?phone=6283173103143&text=Halo%20Admin%201%20ARMEY%20CUSTOM,%20saya%20ingin%20konsultasi%20pemesanan%20seragam/konveksi." 
         target="_blank" rel="noopener noreferrer"
         onclick="if(typeof trackGoogleAdsConversion === 'function') trackGoogleAdsConversion();"
         style="background: linear-gradient(135deg, #059669 0%, #10b981 100%);"
         class="py-2.5 px-2.5 rounded-xl text-white font-extrabold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-emerald-600/30 active:scale-95 transition cursor-pointer">
        <svg class="w-4 h-4 fill-white shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm.01 1.67c2.2 0 4.26.86 5.82 2.41a8.17 8.17 0 012.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.17 8.17 0 01-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24zm4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.25-1.49-1.4-1.74-.14-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.13-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.34-.76-1.84-.2-.49-.4-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.11-.22-.18-.47-.31z"/></svg>
        <span>Chat Admin 1</span>
      </a>

      <a href="https://api.whatsapp.com/send?phone=6282125633154&text=Halo%20Admin%202%20ARMEY%20CUSTOM,%20saya%20ingin%20konsultasi%20pemesanan%20seragam/konveksi." 
         target="_blank" rel="noopener noreferrer"
         onclick="if(typeof trackGoogleAdsConversion === 'function') trackGoogleAdsConversion();"
         style="background: linear-gradient(135deg, #059669 0%, #10b981 100%);"
         class="py-2.5 px-2.5 rounded-xl text-white font-extrabold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-emerald-600/30 active:scale-95 transition cursor-pointer">
        <svg class="w-4 h-4 fill-white shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm.01 1.67c2.2 0 4.26.86 5.82 2.41a8.17 8.17 0 012.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.17 8.17 0 01-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24zm4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.25-1.49-1.4-1.74-.14-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.13-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.34-.76-1.84-.2-.49-.4-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.11-.22-.18-.47-.31z"/></svg>
        <span>Chat Admin 2</span>
      </a>
    </div>
  </div>

  <!-- Scroll Reveal Engine -->
  <script>
    (function() {
      function initScrollRevealEngine() {
        var targets = document.querySelectorAll('.reveal-on-scroll, .reveal-from-left, .reveal-from-right, .reveal-scale');
        if (!targets.length) return;
        if (!('IntersectionObserver' in window)) {
          targets.forEach(function(el) { el.classList.add('is-revealed'); });
          return;
        }
        var revealObserver = new IntersectionObserver(function(entries, observer) {
          entries.forEach(function(entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
              observer.unobserve(entry.target);
            }
          });
        }, { rootMargin: '0px 0px -40px 0px', threshold: 0.05 });
        targets.forEach(function(el) { revealObserver.observe(el); });
      }
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initScrollRevealEngine);
      } else {
        initScrollRevealEngine();
      }
    })();
  </script>
</body>
</html>
`;
}

// =========================================================================
// 8. GENERATE SUB-PAGES
// =========================================================================

// --- A. KATALOG.HTML ---
console.log('Building katalog.html...');
const katalogHeroButtons = `
  <a href="docs/KATALOG_RESMI_DAN_PRICELIST_ARMEY_CUSTOM.pdf" target="_blank" download class="px-5 py-3 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-xs sm:text-sm shadow-md shadow-purple-600/25 flex items-center gap-2 transition hover:-translate-y-0.5">
    <i data-lucide="download" class="w-4 h-4"></i>
    <span>Unduh Pricelist PDF Resmi</span>
  </a>
  <button onclick="openWhatsAppModal()" class="px-5 py-3 rounded-2xl bg-white border border-slate-300 hover:border-purple-400 text-slate-800 hover:text-purple-700 font-bold text-xs sm:text-sm shadow-2xs transition flex items-center gap-2 cursor-pointer">
    <i data-lucide="message-circle" class="w-4 h-4 text-emerald-600"></i>
    <span>Konsultasi Custom Desain</span>
  </button>
`;

const htmlKatalog = [
  buildHead(
    'Katalog Produk Resmi & Pricelist 2026 | ARMEY CUSTOM',
    'Katalog lengkap 84+ produk konveksi garmen, kemeja PDH/PDL, polo shirt, jaket varsity, rompi K3, jersey sublimasi dan virtual swatch bahan kain PT ARMEY DIGITAMA NUSANTARA.',
    'katalog.html'
  ),
  buildHeader('katalog'),
  buildPageHero(
    'OFFICIAL PRODUCT CATALOG & SWATCH 2026',
    'Katalog Produk Lengkap & Spesifikasi Bahan',
    'Temukan 84+ desain mockup garmen konveksi berstandar pabrik, 10 karakter bahan kain bersertifikasi, serta kalkulator estimasi biaya instan.',
    katalogHeroButtons
  ),
  secKatalogResmi,
  secKatalogBahan,
  `
  <!-- BANNER MENUJU KALKULATOR PEMESANAN -->
  <section class="py-12 bg-purple-50/70 border-t border-purple-100">
    <div class="max-w-4xl mx-auto px-4 text-center space-y-4">
      <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-bold uppercase">
        <i data-lucide="calculator" class="w-3.5 h-3.5 text-purple-600"></i>
        Kalkulator Pemesanan &amp; Size Chart
      </span>
      <h3 class="text-2xl sm:text-3xl font-extrabold text-slate-900 font-heading">
        Sudah Menemukan Model Seragam Favorit Anda?
      </h3>
      <p class="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto leading-relaxed">
        Gunakan fitur Kalkulator Pemesanan kami untuk menghitung estimasi biaya total, diskon kuantiti bertingkat, dan rekomendasi ukuran pola Asian Fit yang presisi.
      </p>
      <div class="pt-2">
        <a href="pemesanan.html" class="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-xs sm:text-sm shadow-md shadow-purple-600/30 transition hover:-translate-y-0.5">
          <i data-lucide="calculator" class="w-4 h-4"></i>
          <span>Buka Kalkulator &amp; Estimasi Pemesanan &rarr;</span>
        </a>
      </div>
    </div>
  </section>
  `,
  buildFooter(),
  buildFloatingToolsAndModals({ catalogModal: true }),
  buildScripts()
].join('\n');

fs.writeFileSync(path.join(ROOT, 'katalog.html'), htmlKatalog, 'utf8');
console.log('katalog.html written successfully!');

// --- B.2 PEMESANAN.HTML (KALKULATOR BIAYA, SIZE CHART & PROMO) ---
const secFormPemesanan = `
  <!-- ======================================================== -->
  <!-- 7.5 FORMULIR PEMESANAN & KONSULTASI RESMI SATU PINTU     -->
  <!-- ======================================================== -->
  <section id="form-pemesanan" class="py-16 sm:py-24 bg-white border-t border-slate-200 relative overflow-hidden">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <!-- Section Header -->
      <div class="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
        <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3 shadow-2xs">
          <i data-lucide="clipboard-check" class="w-4 h-4 text-emerald-600"></i>
          FORMULIR KONSULTASI &amp; ORDER LANGSUNG
        </span>
        <h2 class="text-2xl sm:text-4xl font-extrabold text-slate-900 font-heading tracking-tight">
          Formulir Pemesanan Seragam
        </h2>
        <p class="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
          Lengkapi rincian kebutuhan seragam Anda di bawah ini. Data akan otomatis terangkum rapi ke dalam template pesan resmi dan langsung terkirim ke WhatsApp Tim Marketing kami.
        </p>
      </div>

      <!-- Main Form Container -->
      <div class="bg-slate-50/90 rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-lg relative">
        <form id="order-inquiry-form" onsubmit="event.preventDefault(); submitOrderFormToWhatsApp();" class="space-y-6">
          
          <!-- 1. IDENTITAS PEMESAN -->
          <div class="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-2xs space-y-4">
            <div class="flex items-center gap-2 pb-3 border-b border-slate-100">
              <span class="w-7 h-7 rounded-lg bg-purple-100 text-purple-700 font-black text-xs flex items-center justify-center">
                1
              </span>
              <h3 class="text-sm sm:text-base font-bold text-slate-900 font-heading">
                Identitas Pemesan &amp; Instansi
              </h3>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <!-- Nama -->
              <div>
                <label for="order-nama" class="block text-xs font-bold text-slate-800 mb-1.5">
                  Nama Lengkap / Kontak Person <span class="text-rose-500">*</span>
                </label>
                <div class="relative">
                  <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <i data-lucide="user" class="w-4 h-4"></i>
                  </div>
                  <input 
                    type="text" 
                    id="order-nama" 
                    required 
                    placeholder="Contoh: Budi Pratama" 
                    class="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-purple-600 focus:ring-2 focus:ring-purple-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 bg-white transition outline-none"
                  >
                </div>
              </div>

              <!-- No WhatsApp -->
              <div>
                <label for="order-wa" class="block text-xs font-bold text-slate-800 mb-1.5">
                  Nomor WhatsApp Aktif <span class="text-rose-500">*</span>
                </label>
                <div class="relative">
                  <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <i data-lucide="phone" class="w-4 h-4"></i>
                  </div>
                  <input 
                    type="tel" 
                    id="order-wa" 
                    required 
                    placeholder="Contoh: 08123456789" 
                    class="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-purple-600 focus:ring-2 focus:ring-purple-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 bg-white transition outline-none"
                  >
                </div>
              </div>

              <!-- Instansi / Perusahaan / Kampus -->
              <div>
                <label for="order-instansi" class="block text-xs font-bold text-slate-800 mb-1.5">
                  Nama Instansi / Perusahaan / Kampus / Komunitas <span class="text-rose-500">*</span>
                </label>
                <div class="relative">
                  <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <i data-lucide="building-2" class="w-4 h-4"></i>
                  </div>
                  <input 
                    type="text" 
                    id="order-instansi" 
                    required 
                    placeholder="Contoh: PT Telkom / BEM UNPAD / Komunitas Gowes" 
                    class="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-purple-600 focus:ring-2 focus:ring-purple-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 bg-white transition outline-none"
                  >
                </div>
              </div>

              <!-- Tau Armey dari mana -->
              <div>
                <label for="order-sumber" class="block text-xs font-bold text-slate-800 mb-1.5">
                  Tau ARMEY CUSTOM dari Mana?
                </label>
                <div class="relative">
                  <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <i data-lucide="compass" class="w-4 h-4"></i>
                  </div>
                  <select 
                    id="order-sumber" 
                    class="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-purple-600 focus:ring-2 focus:ring-purple-200 text-xs sm:text-sm text-slate-900 bg-white transition outline-none cursor-pointer"
                  >
                    <option value="Instagram (@armey_custom)">Instagram (@armey_custom)</option>
                    <option value="Pencarian Google / Website">Pencarian Google / Website</option>
                    <option value="Rekomendasi Teman / Rekan Kerja">Rekomendasi Teman / Rekan Kerja</option>
                    <option value="TikTok">TikTok</option>
                    <option value="Event Kampus / Sponsorship">Event Kampus / Sponsorship</option>
                    <option value="Pernah Order Sebelumnya (Repeat Order)">Pernah Order Sebelumnya (Repeat Order)</option>
                    <option value="Kunjungan Langsung ke Workshop">Kunjungan Langsung ke Workshop Bandung</option>
                    <option value="Lainnya">Lainnya</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <!-- 2. SPESIFIKASI RENCANA ORDER -->
          <div class="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-2xs space-y-4">
            <div class="flex items-center gap-2 pb-3 border-b border-slate-100">
              <span class="w-7 h-7 rounded-lg bg-purple-100 text-purple-700 font-black text-xs flex items-center justify-center">
                2
              </span>
              <h3 class="text-sm sm:text-base font-bold text-slate-900 font-heading">
                Detail Spesifikasi &amp; Rencana Pesanan
              </h3>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                          <!-- Rencana Order Produk Apa (Dual Mode: Pilih List / Ketik Sendiri) -->
              <div class="sm:col-span-2">
                <div class="flex items-center justify-between mb-1.5 gap-2">
                  <label for="order-produk" class="block text-xs font-bold text-slate-800">
                    Rencana Order Produk Apa? <span class="text-rose-500">*</span>
                  </label>
                  
                  <!-- Segmented Tab Switcher Mode -->
                  <div class="inline-flex rounded-xl bg-slate-200/90 p-0.5 text-[11px] font-bold">
                    <button 
                      type="button" 
                      id="tab-produk-list" 
                      onclick="switchProdukInputMode('list')" 
                      class="px-3 py-1 rounded-lg bg-white text-purple-700 shadow-xs font-extrabold transition cursor-pointer">
                      📋 Pilih dari List
                    </button>
                    <button 
                      type="button" 
                      id="tab-produk-manual" 
                      onclick="switchProdukInputMode('manual')" 
                      class="px-3 py-1 rounded-lg text-slate-600 hover:text-purple-700 font-bold transition cursor-pointer">
                      ✍️ Ketik Sendiri
                    </button>
                  </div>
                </div>

                <!-- Mode 1: Select Dropdown (Master Data) -->
                <div id="wrap-produk-list" class="relative">
                  <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <i data-lucide="shirt" class="w-4 h-4"></i>
                  </div>
                  <select 
                    id="order-produk" 
                    class="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-purple-600 focus:ring-2 focus:ring-purple-200 text-xs sm:text-sm text-slate-900 bg-white transition outline-none cursor-pointer"
                  >
                    <option value="">Pilih Jenis Seragam / Produk...</option>
                    <optgroup label="⭐ Konveksi Apparel &amp; Seragam (Master Data)">
                      <option value="knv-01" data-name="Kemeja PDH/PDL (Panjang & Pendek)">[Konveksi] Kemeja PDH/PDL (Panjang & Pendek)</option>
                      <option value="knv-02" data-name="Kemeja Workshirt">[Konveksi] Kemeja Workshirt</option>
                      <option value="knv-03" data-name="Kemeja PDH 2 IN 1">[Konveksi] Kemeja PDH 2 IN 1</option>
                      <option value="knv-04" data-name="Kemeja Tactical">[Konveksi] Kemeja Tactical</option>
                      <option value="knv-05" data-name="Wearpack">[Konveksi] Wearpack</option>
                      <option value="knv-06" data-name="Jas Almamater">[Konveksi] Jas Almamater</option>
                      <option value="knv-07" data-name="Jas Blazer">[Konveksi] Jas Blazer</option>
                      <option value="knv-08" data-name="Jasket">[Konveksi] Jasket</option>
                      <option value="knv-09" data-name="Toga Wisuda">[Konveksi] Toga Wisuda</option>
                      <option value="knv-10" data-name="Jubah Wisuda">[Konveksi] Jubah Wisuda</option>
                      <option value="knv-11" data-name="Slempang Wisuda">[Konveksi] Slempang Wisuda</option>
                      <option value="knv-12" data-name="Rompi Reguler">[Konveksi] Rompi Reguler</option>
                      <option value="knv-13" data-name="Rompi Parasut">[Konveksi] Rompi Parasut</option>
                      <option value="knv-14" data-name="Rompi Gelembung">[Konveksi] Rompi Gelembung</option>
                      <option value="knv-15" data-name="Rompi Tactical">[Konveksi] Rompi Tactical</option>
                      <option value="knv-16" data-name="Rompi Rajut">[Konveksi] Rompi Rajut</option>
                      <option value="knv-17" data-name="Rompi Anti Peluru">[Konveksi] Rompi Anti Peluru</option>
                      <option value="knv-18" data-name="Rompi Jaket">[Konveksi] Rompi Jaket</option>
                      <option value="knv-19" data-name="Jaket Parka">[Konveksi] Jaket Parka</option>
                      <option value="knv-20" data-name="Jaket Parasut / Waterproof">[Konveksi] Jaket Parasut / Waterproof</option>
                      <option value="knv-21" data-name="Jaket Windbreaker">[Konveksi] Jaket Windbreaker</option>
                      <option value="knv-22" data-name="Jaket Corduroy">[Konveksi] Jaket Corduroy</option>
                      <option value="knv-23" data-name="Jaket Himpunan">[Konveksi] Jaket Himpunan</option>
                      <option value="knv-24" data-name="Jaket Jeans">[Konveksi] Jaket Jeans</option>
                      <option value="knv-25" data-name="Jaket Varsity">[Konveksi] Jaket Varsity</option>
                      <option value="knv-26" data-name="Jaket Gelembung">[Konveksi] Jaket Gelembung</option>
                      <option value="knv-27" data-name="Jaket Bolak Balik">[Konveksi] Jaket Bolak Balik</option>
                      <option value="knv-28" data-name="Jaket Hoodie">[Konveksi] Jaket Hoodie</option>
                      <option value="knv-29" data-name="Sweater">[Konveksi] Sweater</option>
                      <option value="knv-30" data-name="Crewneck">[Konveksi] Crewneck</option>
                      <option value="knv-31" data-name="Celana Cargo">[Konveksi] Celana Cargo</option>
                      <option value="knv-32" data-name="Celana Tactical">[Konveksi] Celana Tactical</option>
                      <option value="knv-33" data-name="Celana Training">[Konveksi] Celana Training</option>
                      <option value="knv-34" data-name="Kaos Oblong">[Konveksi] Kaos Oblong</option>
                      <option value="knv-35" data-name="Kaos Custom">[Konveksi] Kaos Custom</option>
                      <option value="knv-36" data-name="Kaos Olahraga">[Konveksi] Kaos Olahraga</option>
                      <option value="knv-37" data-name="Stelan Kaos Olahraga SD">[Konveksi] Stelan Kaos Olahraga SD</option>
                      <option value="knv-38" data-name="Stelan Kaos Olahraga SMP">[Konveksi] Stelan Kaos Olahraga SMP</option>
                      <option value="knv-39" data-name="Stelan Kaos Olahraga SMA">[Konveksi] Stelan Kaos Olahraga SMA</option>
                      <option value="knv-40" data-name="Stelan Jaket Training">[Konveksi] Stelan Jaket Training</option>
                      <option value="knv-41" data-name="Seragam Batik SD">[Konveksi] Seragam Batik SD</option>
                      <option value="knv-42" data-name="Seragam Batik SMP">[Konveksi] Seragam Batik SMP</option>
                      <option value="knv-43" data-name="Seragam Batik SMA">[Konveksi] Seragam Batik SMA</option>
                      <option value="knv-44" data-name="Totebag Canvas">[Konveksi] Totebag Canvas</option>
                      <option value="knv-45" data-name="Totebag D300">[Konveksi] Totebag D300</option>
                      <option value="knv-46" data-name="Totebag Blacu">[Konveksi] Totebag Blacu</option>
                      <option value="knv-47" data-name="Totebag Spunbond">[Konveksi] Totebag Spunbond</option>
                      <option value="knv-48" data-name="Tas Serut">[Konveksi] Tas Serut</option>
                      <option value="knv-49" data-name="Topi Trucker">[Konveksi] Topi Trucker</option>
                      <option value="knv-50" data-name="Topi Baseball">[Konveksi] Topi Baseball</option>
                      <option value="knv-51" data-name="Topi Snapback">[Konveksi] Topi Snapback</option>
                      <option value="knv-52" data-name="Topi Rimba">[Konveksi] Topi Rimba</option>
                      <option value="knv-53" data-name="Topi Bucket Hat">[Konveksi] Topi Bucket Hat</option>
                      <option value="knv-54" data-name="Topi Miki Hat">[Konveksi] Topi Miki Hat</option>
                      <option value="knv-55" data-name="Slayer">[Konveksi] Slayer</option>
                      <option value="knv-56" data-name="ARM Band">[Konveksi] ARM Band</option>
                    </optgroup>
                    <optgroup label="⚡ Jersey Printing &amp; Sublimasi">
                      <option value="sbl-01" data-name="Jersey Atasan Sepak Bola">[Sublim] Jersey Atasan Sepak Bola</option>
                      <option value="sbl-02" data-name="Jesrey Stelan Sepak Bola">[Sublim] Jesrey Stelan Sepak Bola</option>
                      <option value="sbl-03" data-name="Jersey Atasan Badminton">[Sublim] Jersey Atasan Badminton</option>
                      <option value="sbl-04" data-name="Jersey Stelan Badminton">[Sublim] Jersey Stelan Badminton</option>
                      <option value="sbl-05" data-name="Jersey Atasan Basket">[Sublim] Jersey Atasan Basket</option>
                      <option value="sbl-06" data-name="Jersey Stelan Basket">[Sublim] Jersey Stelan Basket</option>
                      <option value="sbl-07" data-name="Jersey Atasan Voly">[Sublim] Jersey Atasan Voly</option>
                      <option value="sbl-08" data-name="Jersey Stelan Voly">[Sublim] Jersey Stelan Voly</option>
                      <option value="sbl-09" data-name="Jersey Burung">[Sublim] Jersey Burung</option>
                      <option value="sbl-10" data-name="Jersey Mancing">[Sublim] Jersey Mancing</option>
                      <option value="sbl-11" data-name="Jersey Bikes">[Sublim] Jersey Bikes</option>
                      <option value="sbl-12" data-name="Jersey Moto Cros">[Sublim] Jersey Moto Cros</option>
                      <option value="sbl-13" data-name="Jersey Animasi">[Sublim] Jersey Animasi</option>
                      <option value="sbl-14" data-name="Atasan Jesrey Anak">[Sublim] Atasan Jesrey Anak</option>
                      <option value="sbl-15" data-name="Stelan Jersey Anak">[Sublim] Stelan Jersey Anak</option>
                      <option value="sbl-16" data-name="Jersey Running">[Sublim] Jersey Running</option>
                      <option value="sbl-17" data-name="Hijab Printing">[Sublim] Hijab Printing</option>
                      <option value="sbl-18" data-name="Krudung Printing">[Sublim] Krudung Printing</option>
                      <option value="sbl-19" data-name="Kemeja Printing">[Sublim] Kemeja Printing</option>
                      <option value="sbl-20" data-name="Jaket Printing">[Sublim] Jaket Printing</option>
                    </optgroup>
                    <optgroup label="📦 Percetakan &amp; Merchandise">
                      <option value="prc-01" data-name="ID Card PVC">[Cetak] ID Card PVC</option>
                      <option value="prc-02" data-name="Tali Lanyard">[Cetak] Tali Lanyard</option>
                      <option value="prc-03" data-name="KTA (Kartu Tanda Anggota)">[Cetak] KTA (Kartu Tanda Anggota)</option>
                      <option value="prc-04" data-name="E-Money Custom">[Cetak] E-Money Custom</option>
                      <option value="prc-05" data-name="Notebook Custom">[Cetak] Notebook Custom</option>
                      <option value="prc-06" data-name="Gantungan Kunci Art Paper">[Cetak] Gantungan Kunci Art Paper</option>
                      <option value="prc-07" data-name="Gantungan Kunci Akrilik">[Cetak] Gantungan Kunci Akrilik</option>
                      <option value="prc-08" data-name="Medali Akrilik">[Cetak] Medali Akrilik</option>
                      <option value="prc-09" data-name="Medali Logam">[Cetak] Medali Logam</option>
                      <option value="prc-10" data-name="Cangkir Stainless">[Cetak] Cangkir Stainless</option>
                      <option value="prc-11" data-name="Stiker Vinyl">[Cetak] Stiker Vinyl</option>
                      <option value="prc-12" data-name="Stiker Chromo">[Cetak] Stiker Chromo</option>
                      <option value="prc-13" data-name="Stiker Cutting">[Cetak] Stiker Cutting</option>
                      <option value="prc-14" data-name="Plastik Packing">[Cetak] Plastik Packing</option>
                      <option value="prc-15" data-name="Box Packing">[Cetak] Box Packing</option>
                      <option value="prc-16" data-name="Standing Pouch">[Cetak] Standing Pouch</option>
                      <option value="prc-17" data-name="Buku Yasin">[Cetak] Buku Yasin</option>
                      <option value="prc-18" data-name="Buku Tahunan">[Cetak] Buku Tahunan</option>
                      <option value="prc-19" data-name="Map Ijazah">[Cetak] Map Ijazah</option>
                      <option value="prc-20" data-name="Nota">[Cetak] Nota</option>
                      <option value="prc-21" data-name="Surat Jalan">[Cetak] Surat Jalan</option>
                      <option value="prc-22" data-name="Stempel">[Cetak] Stempel</option>
                      <option value="prc-23" data-name="Kipas Tangan">[Cetak] Kipas Tangan</option>
                      <option value="prc-24" data-name="Gelang Karet">[Cetak] Gelang Karet</option>
                      <option value="prc-25" data-name="Gelang Ticket">[Cetak] Gelang Ticket</option>
                      <option value="prc-26" data-name="Pulpen Custom">[Cetak] Pulpen Custom</option>
                      <option value="prc-27" data-name="Tumbler Sakura">[Cetak] Tumbler Sakura</option>
                      <option value="prc-28" data-name="Tumbler Niagara">[Cetak] Tumbler Niagara</option>
                      <option value="prc-29" data-name="Tumbler LED">[Cetak] Tumbler LED</option>
                      <option value="prc-30" data-name="Tumbler Art Paper">[Cetak] Tumbler Art Paper</option>
                      <option value="prc-31" data-name="Gelas Mug">[Cetak] Gelas Mug</option>
                      <option value="prc-32" data-name="Banner">[Cetak] Banner</option>
                      <option value="prc-33" data-name="X Banner">[Cetak] X Banner</option>
                      <option value="prc-34" data-name="Rol Banner">[Cetak] Rol Banner</option>
                      <option value="prc-35" data-name="Brosur">[Cetak] Brosur</option>
                      <option value="prc-36" data-name="Kartu Nama">[Cetak] Kartu Nama</option>
                      <option value="prc-37" data-name="Spinwheel">[Cetak] Spinwheel</option>
                      <option value="prc-38" data-name="Stanbooth">[Cetak] Stanbooth</option>
                      <option value="prc-39" data-name="Nama Akrilik">[Cetak] Nama Akrilik</option>
                      <option value="prc-40" data-name="Neon Box">[Cetak] Neon Box</option>
                      <option value="prc-41" data-name="Payung Promosi">[Cetak] Payung Promosi</option>
                      <option value="prc-42" data-name="Paperbag">[Cetak] Paperbag</option>
                      <option value="prc-43" data-name="Jam Dingding">[Cetak] Jam Dingding</option>
                      <option value="prc-44" data-name="Calender Dingding">[Cetak] Calender Dingding</option>
                      <option value="prc-45" data-name="Calender Duduk">[Cetak] Calender Duduk</option>
                    </optgroup>
                  </select>
                </div>

                <!-- Mode 2: Direct Text Input (Ketik Sendiri Bebas Tanpa Batas) -->
                <div id="wrap-produk-manual" class="hidden relative">
                  <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-purple-600">
                    <i data-lucide="edit-3" class="w-4 h-4"></i>
                  </div>
                  <input 
                    type="text" 
                    id="order-produk-manual" 
                    placeholder="Ketik produk apa pun yang ingin Anda buat (contoh: Kemeja Lapangan Kombinasi, Rompi Safety, Totebag Kanvas, dll.)" 
                    class="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-purple-300 focus:border-purple-600 focus:ring-2 focus:ring-purple-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 bg-white outline-none transition"
                  >
                </div>
              </div>

                            <!-- Notifikasi Ukuran Acuan Terpilih dari Smart Calculator -->
              <div id="wrap-order-ukuran-badge" class="hidden sm:col-span-2 p-3.5 rounded-xl bg-purple-50 border border-purple-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-purple-950 transition">
                <div class="flex items-center gap-2.5">
                  <div class="w-7 h-7 rounded-lg bg-purple-600 text-white flex items-center justify-center font-bold text-xs shrink-0">
                    <i data-lucide="ruler" class="w-4 h-4"></i>
                  </div>
                  <div>
                    <span class="font-extrabold text-purple-900">Ukuran Acuan Terpilih:</span>
                    <span id="label-order-ukuran-terpilih" class="font-bold text-slate-800 ml-1">-</span>
                  </div>
                </div>
                <div class="flex items-center gap-3">
                  <a href="#kalkulator-ukuran" class="text-purple-700 hover:text-purple-900 underline font-extrabold text-[11px] cursor-pointer">
                    Hitung Ulang Ukuran
                  </a>
                  <button type="button" onclick="window.clearSelectedSize()" class="text-slate-400 hover:text-rose-600 text-[11px] cursor-pointer">
                    Hapus
                  </button>
                </div>
              </div>
              <input type="hidden" id="order-ukuran-hidden" value="">

              <!-- Rencana Jumlah (Qty) -->
              <div>
                <label for="order-qty" class="block text-xs font-bold text-slate-800 mb-1.5">
                  Rencana Jumlah (Qty Pcs) <span class="text-rose-500">*</span>
                </label>
                <div class="relative">
                  <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <i data-lucide="boxes" class="w-4 h-4"></i>
                  </div>
                  <input 
                    type="number" 
                    id="order-qty" 
                    min="12" 
                    required 
                    placeholder="Minimal 12 pcs (Contoh: 50)" 
                    class="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-purple-600 focus:ring-2 focus:ring-purple-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 bg-white transition outline-none"
                  >
                </div>
                <div class="flex items-center justify-between mt-1 text-[10px]">
                  <span class="text-slate-500">Minimal order konveksi 12 pcs</span>
                  <a href="#kalkulator-ukuran" class="text-purple-600 hover:text-purple-800 font-bold flex items-center gap-1 cursor-pointer">
                    <i data-lucide="ruler" class="w-3 h-3"></i> Panduan Ukuran
                  </a>
                </div>
              </div>

              <!-- Pilihan Bahan Kain (Dual Mode: Pilih List / Ketik Sendiri) -->
              <div>
                <div class="flex items-center justify-between mb-1.5 gap-2">
                  <label for="order-bahan" class="block text-xs font-bold text-slate-800">
                    Preferensi Bahan Baku Kain
                  </label>
                  
                  <!-- Segmented Tab Switcher Mode -->
                  <div class="inline-flex rounded-xl bg-slate-200/90 p-0.5 text-[11px] font-bold">
                    <button 
                      type="button" 
                      id="tab-bahan-list" 
                      onclick="switchBahanInputMode('list')" 
                      class="px-3 py-1 rounded-lg bg-white text-purple-700 shadow-xs font-extrabold transition cursor-pointer">
                      📋 Pilih dari List
                    </button>
                    <button 
                      type="button" 
                      id="tab-bahan-manual" 
                      onclick="switchBahanInputMode('manual')" 
                      class="px-3 py-1 rounded-lg text-slate-600 hover:text-purple-700 font-bold transition cursor-pointer">
                      ✍️ Ketik Sendiri
                    </button>
                  </div>
                </div>

                <!-- Mode 1: Select Dropdown (Master Data) -->
                <div id="wrap-bahan-list" class="relative">
                  <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <i data-lucide="layers" class="w-4 h-4"></i>
                  </div>
                  <select 
                    id="order-bahan" 
                    class="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-purple-600 focus:ring-2 focus:ring-purple-200 text-xs sm:text-sm text-slate-900 bg-white transition outline-none cursor-pointer"
                  >
                    <option value="Rekomendasi Bahan Standar Pabrik">Rekomendasi Bahan Standar Pabrik</option>
                    <optgroup label="Bahan Kemeja &amp; Seragam Kerja">
                      <option value="American Drill 1919 (Standar)">American Drill 1919 (Standar)</option>
                      <option value="Nagoya Drill (Serat Halus &amp; Dingin)">Nagoya Drill (Serat Halus &amp; Dingin)</option>
                      <option value="Japan Drill Original (Tebal &amp; Mewah)">Japan Drill Original (Tebal &amp; Mewah)</option>
                      <option value="Taipan Tropical (Dingin Premium)">Taipan Tropical (Dingin Premium)</option>
                      <option value="Ripstop Tornado Lapangan">Ripstop Tornado Lapangan</option>
                    </optgroup>
                    <optgroup label="Bahan Kaos &amp; Polo">
                      <option value="Cotton Combed 30s (Standar Distro)">Cotton Combed 30s (Standar Distro)</option>
                      <option value="Cotton Combed 24s (Tebal Distro)">Cotton Combed 24s (Tebal Distro)</option>
                      <option value="Cotton Bamboo (Anti-Bakteri)">Cotton Bamboo (Anti-Bakteri)</option>
                      <option value="Lacoste CVC / Pique Katun">Lacoste CVC / Pique Katun</option>
                    </optgroup>
                    <optgroup label="Bahan Jaket, Rompi &amp; Jas">
                      <option value="Cotton Fleece Taiwan 330gsm">Cotton Fleece Taiwan 330gsm</option>
                      <option value="Taslan Milky Waterproof">Taslan Milky Waterproof</option>
                      <option value="High Twist Premium Formal">High Twist Premium Formal</option>
                      <option value="Cordura Heavy Duty Anti-Gores">Cordura Heavy Duty Anti-Gores</option>
                      <option value="Dryfit Milano / Brazil">Dryfit Milano / Brazil</option>
                    </optgroup>
                  </select>
                </div>

                <!-- Mode 2: Direct Text Input (Ketik Sendiri Bebas Tanpa Batas) -->
                <div id="wrap-bahan-manual" class="hidden relative">
                  <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-purple-600">
                    <i data-lucide="edit-3" class="w-4 h-4"></i>
                  </div>
                  <input 
                    type="text" 
                    id="order-bahan-manual" 
                    placeholder="Ketik nama bahan/kain apa pun (contoh: Ripstop TR Tornado, Cotton Bamboo 30s, Baby Canvas, dll.)" 
                    class="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-purple-300 focus:border-purple-600 focus:ring-2 focus:ring-purple-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 bg-white outline-none transition"
                  >
                </div>
              </div>

              <!-- Estimasi Budget yang Dianggarkan -->
              <div>
                <label for="order-budget" class="block text-xs font-bold text-slate-800 mb-1.5">
                  Estimasi Budget yang Dianggarkan
                </label>
                <div class="relative">
                  <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <i data-lucide="wallet" class="w-4 h-4"></i>
                  </div>
                  <select 
                    id="order-budget" 
                    class="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-purple-600 focus:ring-2 focus:ring-purple-200 text-xs sm:text-sm text-slate-900 bg-white transition outline-none cursor-pointer"
                  >
                    <option value="Menyesuaikan Penawaran Resmi Pabrik">Menyesuaikan Penawaran Resmi Pabrik</option>
                    <option value="Di bawah Rp 3.000.000">Di bawah Rp 3.000.000</option>
                    <option value="Rp 3.000.000 – Rp 7.000.000">Rp 3.000.000 – Rp 7.000.000</option>
                    <option value="Rp 7.000.000 – Rp 15.000.000">Rp 7.000.000 – Rp 15.000.000</option>
                    <option value="Rp 15.000.000 – Rp 35.000.000">Rp 15.000.000 – Rp 35.000.000</option>
                    <option value="Rp 35.000.000 – Rp 75.000.000">Rp 35.000.000 – Rp 75.000.000</option>
                    <option value="Di atas Rp 75.000.000 (Tender / Proyek Massal)">Di atas Rp 75.000.000 (Tender / Massal)</option>
                  </select>
                </div>
              </div>
            </div>

            <!-- Target Deadline Kapan -->
            <div class="pt-2">
              <label class="block text-xs font-bold text-slate-800 mb-1.5">
                Target Deadline Kapan? (Kebutuhan Selesai)
              </label>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div class="relative">
                  <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <i data-lucide="clock" class="w-4 h-4"></i>
                  </div>
                  <select 
                    id="order-deadline-prioritas" 
                    class="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-purple-600 focus:ring-2 focus:ring-purple-200 text-xs sm:text-sm text-slate-900 bg-white transition outline-none cursor-pointer"
                  >
                    <option value="Standar Workshop (14 – 21 Hari Kerja)">Waktu Standar (14 – 21 Hari Kerja)</option>
                    <option value="Partai Besar (2 – 3 Minggu Kerja)">Partai Besar (>100 pcs: 2–3 Minggu)</option>
                    <option value="Urgent / Paket Kilat Sangkuriang (< 10 Hari)">Urgent: Paket Sangkuriang (&lt; 10 Hari)</option>
                    <option value="Jadwal Fleksibel / Belum Ditentukan">Jadwal Fleksibel / Belum Ditentukan</option>
                  </select>
                </div>

                <div class="relative">
                  <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <i data-lucide="calendar" class="w-4 h-4"></i>
                  </div>
                  <input 
                    type="date" 
                    id="order-deadline-date" 
                    class="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-purple-600 focus:ring-2 focus:ring-purple-200 text-xs sm:text-sm text-slate-900 bg-white transition outline-none cursor-pointer"
                    title="Pilih tanggal target seragam siap pakai"
                  >
                </div>
              </div>
              <span class="text-[10px] text-slate-500 mt-1 block">Pilih tanggal jika ada acara tertentu (contoh: tanggal wisuda, pelantikan, atau hari event).</span>
            </div>

            <!-- Catatan Khusus / Deskripsi Konsep Desain -->
            <div>
              <label for="order-catatan" class="block text-xs font-bold text-slate-800 mb-1.5">
                Catatan Khusus / Deskripsi Konsep &amp; Desain (Opsional)
              </label>
              <textarea 
                id="order-catatan" 
                rows="3" 
                placeholder="Contoh: Kemeja warna navy kombinasi abu di pundak, bordir logo di dada kiri dan tulisan punggung, ada saku bobok 2 buah, kancing sembunyi."
                class="w-full p-3.5 rounded-xl border border-slate-300 focus:border-purple-600 focus:ring-2 focus:ring-purple-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 bg-white transition outline-none resize-y"
              ></textarea>
            </div>
          </div>

          <!-- 3. PILIHAN CS MARKETING & ACTION BUTTON -->
          <div class="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-2xs space-y-4">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
              <span class="text-xs font-bold text-slate-700">Pilih Kontak Tim Marketing:</span>
              <div class="flex items-center gap-4">
                <label class="inline-flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-800">
                  <input type="radio" name="order-admin-choice" value="6283173103143" checked class="text-emerald-600 focus:ring-emerald-500">
                  <span>Admin 1 (Sales &amp; Mockup)</span>
                </label>
                <label class="inline-flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-800">
                  <input type="radio" name="order-admin-choice" value="6282125633154" class="text-emerald-600 focus:ring-emerald-500">
                  <span>Admin 2 (CS &amp; Produksi)</span>
                </label>
              </div>
            </div>

            <!-- Main Submit Button -->
            <button 
              type="submit" 
              class="w-full py-4 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm sm:text-base shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-3 transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              <i data-lucide="message-circle" class="w-5 h-5"></i>
              <span>Kirim Formulir Pemesanan ke WhatsApp Marketing &rarr;</span>
            </button>

            <!-- Trust Guarantee Note -->
            <div class="pt-1 flex flex-wrap items-center justify-center gap-4 text-[11px] text-slate-500 text-center">
              <span class="flex items-center gap-1.5 font-semibold text-slate-700">
                <i data-lucide="shield-check" class="w-3.5 h-3.5 text-emerald-600"></i>
                Garansi Cacat 100% Ganti Baru
              </span>
              <span class="hidden sm:inline text-slate-300">•</span>
              <span class="flex items-center gap-1.5 font-semibold text-slate-700">
                <i data-lucide="file-check-2" class="w-3.5 h-3.5 text-purple-600"></i>
                SPK Resmi PT ARMEY DIGITAMA NUSANTARA
              </span>
              <span class="hidden sm:inline text-slate-300">•</span>
              <span class="flex items-center gap-1.5 font-semibold text-slate-700">
                <i data-lucide="clock" class="w-3.5 h-3.5 text-blue-600"></i>
                Respons Cepat 1x24 Jam
              </span>
            </div>
          </div>

        </form>
      </div>

    </div>
  </section>
`;

console.log('Building pemesanan.html...');
const pemesananHeroButtons = `
  <a href="#form-pemesanan" class="px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm shadow-lg shadow-emerald-600/30 flex items-center gap-2.5 transition hover:-translate-y-0.5 cursor-pointer">
    <i data-lucide="clipboard-check" class="w-4 h-4"></i>
    <span>Isi Form Pemesanan Langsung</span>
  </a>
  <a href="#kalkulator" class="px-5 py-3.5 rounded-2xl bg-white border border-slate-300 hover:border-purple-400 text-slate-800 hover:text-purple-700 font-bold text-xs sm:text-sm shadow-2xs transition flex items-center gap-2">
    <i data-lucide="calculator" class="w-4 h-4 text-purple-600"></i>
    <span>Hitung Estimasi Biaya</span>
  </a>
  <a href="#kalkulator-ukuran" class="px-5 py-3.5 rounded-2xl bg-white border border-slate-300 hover:border-purple-400 text-slate-800 hover:text-purple-700 font-bold text-xs sm:text-sm shadow-2xs transition flex items-center gap-2">
    <i data-lucide="ruler" class="w-4 h-4 text-purple-600"></i>
    <span>Size Chart Indonesia (Asian Fit)</span>
  </a>
  <a href="docs/KATALOG_RESMI_DAN_PRICELIST_ARMEY_CUSTOM.pdf" target="_blank" download class="px-5 py-3.5 rounded-2xl bg-white border border-slate-300 hover:border-purple-400 text-slate-800 hover:text-purple-700 font-bold text-xs sm:text-sm shadow-2xs transition flex items-center gap-2">
    <i data-lucide="download" class="w-4 h-4 text-purple-600"></i>
    <span>Unduh Pricelist Resmi (PDF)</span>
  </a>
`;

const secAlurRingkasPemesanan = `
  <!-- ALUR RINGKAS SETELAH SIMULASI -->
  <section class="py-14 bg-slate-50 border-t border-slate-200">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
        <div class="space-y-2 text-center md:text-left">
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-800 text-[11px] font-bold uppercase">
            <i data-lucide="shield-check" class="w-3.5 h-3.5 text-purple-600"></i>
            Garansi &amp; Keamanan Transaksi
          </span>
          <h3 class="text-xl sm:text-2xl font-extrabold text-slate-900 font-heading">
            Siap Memproses Pesanan Anda?
          </h3>
          <p class="text-xs sm:text-sm text-slate-600 max-w-xl leading-relaxed">
            Formulir pemesanan di atas akan otomatis mengarahkan rincian Anda ke WhatsApp Tim Marketing kami untuk pembuatan SPK resmi, mock-up visual 3D, dan garansi penggantian cacat 100%.
          </p>
        </div>
        <div class="flex flex-wrap items-center gap-3 shrink-0">
          <a href="cara-order.html" class="px-5 py-3.5 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-700 font-bold text-xs sm:text-sm border border-purple-200 transition flex items-center gap-2">
            <i data-lucide="file-check-2" class="w-4 h-4"></i>
            <span>Lihat SOP &amp; Garansi 100%</span>
          </a>
          <a href="#form-pemesanan" class="px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-md transition flex items-center gap-2 cursor-pointer">
            <i data-lucide="clipboard-check" class="w-4 h-4"></i>
            <span>Isi Form Pemesanan</span>
          </a>
        </div>
      </div>
    </div>
  </section>
`;

const htmlPemesanan = [
  buildHead(
    'Formulir Pemesanan & Kalkulator Biaya Seragam | ARMEY CUSTOM',
    'Formulir pemesanan seragam resmi PT ARMEY DIGITAMA NUSANTARA. Lengkapi nama, instansi, produk, jumlah pcs, deadline, dan estimasi budget untuk terhubung langsung ke WhatsApp tim sales kami.',
    'pemesanan.html'
  ),
  buildHeader('pemesanan'),
  buildPageHero(
    'FORMULIR PEMESANAN & SIMULASI INSTAN',
    'Formulir Pemesanan & Estimasi Biaya Pabrik',
    'Kirim rincian kebutuhan seragam Anda langsung ke WhatsApp marketing kami, atau gunakan fitur kalkulator biaya dan size chart di bawah ini.',
    pemesananHeroButtons
  ),
  secFormPemesanan,
  secEstimator,
  secSizeChart,
  secPromoResmi,
  secAlurRingkasPemesanan,
  buildFooter(),
  buildFloatingToolsAndModals({ catalogModal: true }),
  buildScripts()
].join('\n');

fs.writeFileSync(path.join(ROOT, 'pemesanan.html'), htmlPemesanan, 'utf8');
console.log('pemesanan.html written successfully!');

// --- B. PORTOFOLIO.HTML ---
console.log('Building portofolio.html...');
const portofolioHeroButtons = `
  <button onclick="openWhatsAppModal()" class="px-5 py-3 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-xs sm:text-sm shadow-md shadow-purple-600/25 flex items-center gap-2 transition hover:-translate-y-0.5 cursor-pointer">
    <i data-lucide="message-circle" class="w-4 h-4"></i>
    <span>Buat Seragam Seperti Ini</span>
  </button>
  <a href="https://instagram.com/armey_custom" target="_blank" class="px-5 py-3 rounded-2xl bg-white border border-slate-300 hover:border-purple-400 text-slate-800 hover:text-purple-700 font-bold text-xs sm:text-sm shadow-2xs transition flex items-center gap-2">
    <i data-lucide="instagram" class="w-4 h-4 text-purple-600"></i>
    <span>Instagram @armey_custom</span>
  </a>
`;

const htmlPortofolio = [
  buildHead(
    'Portofolio Hasil Produksi & Fasilitas Workshop | ARMEY CUSTOM',
    'Dokumentasi video reel dan foto portofolio hasil produksi seragam BUMN, kampus UNPAD/ITB, korporat serta lini mesin bordir Tajima workshop ARMEY CUSTOM Bandung.',
    'portofolio.html'
  ),
  buildHeader('portofolio'),
  buildPageHero(
    'PROVEN TRACK RECORD & CLIENT SHOWCASE',
    'Portofolio Karya Nyata & Workshop Kami',
    'Tonton langsung video reel pengerjaan pesanan nyata dari ratusan klien BUMN, universitas ternama, dan instansi korporat di workshop ARMEY CUSTOM.',
    portofolioHeroButtons
  ),
  secPortofolio,
  '<div id="workshop"></div>',
  secProfilWorkshop,
  secKlienTestimoni,
  buildFooter(),
  buildFloatingToolsAndModals({ portfolioModal: true }),
  buildScripts()
].join('\n');

fs.writeFileSync(path.join(ROOT, 'portofolio.html'), htmlPortofolio, 'utf8');
console.log('portofolio.html written successfully!');

// --- C. CARA-ORDER.HTML ---
console.log('Building cara-order.html...');
const sopHeroButtons = `
  <button onclick="openWhatsAppModal()" class="px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm shadow-lg shadow-emerald-600/30 flex items-center gap-2.5 transition hover:-translate-y-0.5 cursor-pointer">
    <i data-lucide="message-circle" class="w-4 h-4"></i>
    <span>Mulai Konsultasi Desain &amp; Order</span>
  </button>
  <a href="docs/SOP_ORDER_KONSUMEN_ARMEY_CUSTOM.pdf" target="_blank" download class="px-5 py-3.5 rounded-2xl bg-white border border-slate-300 hover:border-purple-400 text-slate-800 hover:text-purple-700 font-bold text-xs sm:text-sm shadow-2xs transition flex items-center gap-2">
    <i data-lucide="download" class="w-4 h-4 text-purple-600"></i>
    <span>Unduh SOP Resmi (PDF)</span>
  </a>
`;

const htmlCaraOrder = [
  buildHead(
    'SOP Pemesanan, Rekening Resmi & Garansi 100% | ARMEY CUSTOM',
    'Standard Operating Procedure (SOP) order konsumen resmi PT ARMEY DIGITAMA NUSANTARA, garansi rejek 100%, kompensasi keterlambatan, rekening transaksi resmi, dan FAQ.',
    'cara-order.html'
  ),
  buildHeader('cara-order'),
  buildPageHero(
    'TATA KELOLA PEMESANAN & GARANSI BEBAS RISIKO',
    'SOP Pemesanan & Kebijakan Garansi 100%',
    'Pedoman baku tata kelola pemesanan, komitmen tepat waktu, rekening badan hukum resmi PT, serta garansi penggantian cacat 100% demi kenyamanan Anda.',
    sopHeroButtons
  ),
  secSopOrder,
  secCekOngkir,
  '<div id="faq"></div>',
  secFaq,
  buildFooter(),
  buildFloatingToolsAndModals(),
  buildScripts()
].join('\n');

fs.writeFileSync(path.join(ROOT, 'cara-order.html'), htmlCaraOrder, 'utf8');
console.log('cara-order.html written successfully!');

// --- D. LACAK-SPK.HTML ---
console.log('Building lacak-spk.html...');
const spkHeroButtons = `
  <button type="button" onclick="showDemoSpkModal('SPK-202610-001')" class="px-5 py-3 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-xs sm:text-sm shadow-md shadow-purple-600/25 flex items-center gap-2 transition hover:-translate-y-0.5 cursor-pointer">
    <i data-lucide="sparkles" class="w-4 h-4 text-purple-200"></i>
    <span>Coba SPK Contoh (Demo ERP)</span>
  </button>
  <button onclick="openWhatsAppModal()" class="px-5 py-3 rounded-2xl bg-white border border-slate-300 hover:border-purple-400 text-slate-800 hover:text-purple-700 font-bold text-xs sm:text-sm shadow-2xs transition flex items-center gap-2 cursor-pointer">
    <i data-lucide="help-circle" class="w-4 h-4 text-purple-600"></i>
    <span>Bantuan PIC Workshop</span>
  </button>
`;

const autoSpkScript = `
  <script>
    // Auto-search SPK from URL parameter (?spk=SPK-...)
    window.addEventListener('DOMContentLoaded', function() {
      var params = new URLSearchParams(window.location.search);
      var spkQuery = params.get('spk');
      if (spkQuery) {
        var input = document.getElementById('spk-search-input');
        if (input) input.value = spkQuery;
        setTimeout(function() {
          if (typeof openSpkModal === 'function') {
            openSpkModal(spkQuery);
          }
        }, 500);
      }
    });
  </script>
`;

const htmlLacakSpk = [
  buildHead(
    'Portal Lacak SPK ERP Real-Time | ARMEY CUSTOM',
    'Pantau proses produksi seragam kerja Anda secara transparan: potong pola, bordir komputer Tajima, penjahitan, QC, hingga resi kargo ekspedisi secara live.',
    'lacak-spk.html'
  ),
  buildHeader('lacak-spk'),
  buildPageHero(
    'LIVE WORKSHOP ERP CONNECTED',
    'Portal Lacak SPK & Progres Produksi',
    'Transparansi penuh detik demi detik dari workshop ARMEY CUSTOM. Masukkan nomor SPK pesanan Anda untuk melihat bukti foto pengerjaan dan status divisi aktif.',
    spkHeroButtons
  ),
  secSpkTracker,
  buildFooter(),
  buildFloatingToolsAndModals({ spkModal: true }),
  buildScripts(),
  autoSpkScript
].join('\n');

fs.writeFileSync(path.join(ROOT, 'lacak-spk.html'), htmlLacakSpk, 'utf8');
console.log('lacak-spk.html written successfully!');

// --- E. KONTAK.HTML ---
console.log('Building kontak.html...');
const kontakHeroButtons = `
  <button onclick="openWhatsAppModal()" class="px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm shadow-md shadow-emerald-600/25 flex items-center gap-2 transition hover:-translate-y-0.5 cursor-pointer">
    <i data-lucide="message-circle" class="w-4 h-4"></i>
    <span>Chat WhatsApp Hotline 24 Jam</span>
  </button>
  <a href="https://maps.google.com/?q=ARMEY+CUSTOM+Bandung" target="_blank" class="px-5 py-3 rounded-2xl bg-white border border-slate-300 hover:border-purple-400 text-slate-800 hover:text-purple-700 font-bold text-xs sm:text-sm shadow-2xs transition flex items-center gap-2">
    <i data-lucide="navigation" class="w-4 h-4 text-purple-600"></i>
    <span>Petunjuk Arah Google Maps</span>
  </a>
`;

const htmlKontak = [
  buildHead(
    'Kontak & Lokasi Workshop Pabrik | ARMEY CUSTOM Bandung',
    'Hubungi tim customer care PT ARMEY DIGITAMA NUSANTARA, kunjungi workshop kami di Bandung, atau hubungi kantor perwakilan kami di Jakarta, Jateng, dan Surabaya.',
    'kontak.html'
  ),
  buildHeader('kontak'),
  buildPageHero(
    'HEAD OFFICE & REGIONAL HUBS',
    'Kontak Layanan & Panduan Lokasi Workshop',
    'Kunjungi pabrik konveksi kami di Bandung untuk konsultasi bahan fisik, atau hubungi tim customer service kami untuk penawaran harga resmi.',
    kontakHeroButtons
  ),
  secLokasiMaps,
  secHubRegional,
  buildFooter(),
  buildFloatingToolsAndModals(),
  buildScripts()
].join('\n');

fs.writeFileSync(path.join(ROOT, 'kontak.html'), htmlKontak, 'utf8');
console.log('kontak.html written successfully!');

// --- F. EVENT-SPONSORSHIP.HTML ---
console.log('Building event-sponsorship.html...');
const eventSponsorshipHeroButtons = `
  <a href="#galeri-event" class="px-5 py-3 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-xs sm:text-sm shadow-md shadow-purple-600/25 flex items-center gap-2 transition hover:-translate-y-0.5">
    <i data-lucide="play" class="w-4 h-4 fill-white"></i>
    <span>Tonton Video Event</span>
  </a>
  <a href="#ajukan-sponsor" class="px-5 py-3 rounded-2xl bg-white border border-slate-300 hover:border-purple-400 text-slate-800 hover:text-purple-700 font-bold text-xs sm:text-sm shadow-2xs transition flex items-center gap-2">
    <i data-lucide="heart-handshake" class="w-4 h-4 text-pink-600"></i>
    <span>Ajukan Sponsorship</span>
  </a>
`;

const eventSponsorshipList = [
  {
    id: 101,
    title: "Event Carrier Vest Universitas Pendidikan Indonesia",
    category: "kampus",
    categoryName: "Kampus & Mahasiswa",
    role: "OFFICIAL CARRIER VEST SPONSOR",
    organizer: "Universitas Pendidikan Indonesia (UPI)",
    eventDate: "2025 - 2026",
    location: "Kampus UPI Bandung",
    image: "videos/event-101-upi.jpg",
    videoUrl: "videos/event-101-upi.mp4",
    reelId: "DeJ36JSzVpX",
    reelUrl: "https://www.instagram.com/reel/DeJ36JSzVpX/",
    startTime: 0,
    endTime: 90,
    qty: "250 Pcs Rompi Taktis Carrier Vest",
    scheme: "Subsidi Produksi & Kemitraan Apparel",
    description: "Sponsorship apparel rompi carrier vest resmi untuk kegiatan mahasiswa Universitas Pendidikan Indonesia (UPI). Menggunakan bahan ripstop outdoor tangguh dengan saku multifungsi dan bordir komputer Tajima presisi.",
    testimonial: "Rompi carrier vest dari ARMEY sangat fungsional di lapangan outdoor. Banyak kantong taktis strategis dan jahitan stik ganda yang sangat kokoh. Terima kasih ARMEY!"
  },
  {
    id: 102,
    title: "Event MPKQUERIA SMA 1 TARUNA BAKTI BANDUNG",
    category: "sekolah",
    categoryName: "Sekolah & Pensi",
    role: "OFFICIAL APPAREL & MERCH PARTNER",
    organizer: "MPK SMA 1 Taruna Bakti Bandung",
    eventDate: "November 2025",
    location: "SMA 1 Taruna Bakti Bandung",
    image: "videos/event-102-taruna-bakti.jpg",
    videoUrl: "videos/event-102-taruna-bakti.mp4",
    reelId: "Dc59xYoztaO",
    reelUrl: "https://www.instagram.com/reel/Dc59xYoztaO/",
    startTime: 0,
    endTime: 90,
    qty: "500 Pcs Kaus Event & Merchandise MPKQUERIA",
    scheme: "Sponsorship In-Kind & Co-Partner Pensi",
    description: "Dukungan penuh apparel dan merchandise untuk festival seni dan kreasi MPKQUERIA SMA 1 Taruna Bakti Bandung. Menggunakan bahan Cotton Combed 24s reactive premium dengan sablon plastisol/DTF high-definition.",
    testimonial: "Event sukses besar! Kaos panitia dan merchandise MPKQUERIA laku keras dan dipuji semua panitia serta guest star. Kualitas sablon dan bahannya juara banget!"
  },
  {
    id: 103,
    title: "Event Saksarata OSIS MPK SMAN 23 BANDUNG",
    category: "sekolah",
    categoryName: "Sekolah & Pensi",
    role: "OFFICIAL EVENT SPONSOR",
    organizer: "OSIS & MPK SMAN 23 Bandung",
    eventDate: "2025",
    location: "SMAN 23 Bandung",
    image: "videos/event-103-sman23.jpg",
    videoUrl: "videos/event-103-sman23.mp4",
    reelId: "DTza_mIEQKY",
    reelUrl: "https://www.instagram.com/reel/DTza_mIEQKY/",
    startTime: 0,
    endTime: 90,
    qty: "350 Pcs Kaus & Rompi Panitia Saksarata",
    scheme: "Subsidi Biaya Produksi 25% + Merchandise",
    description: "Sponsorship resmi apparel kepanitiaan Event Saksarata yang diselenggarakan oleh OSIS & MPK SMAN 23 Bandung. Menghadirkan seragam panitia eksklusif yang menyatukan identitas tim dengan estetika modern.",
    testimonial: "Event Saksarata jadi lebih meriah dan rapi dengan seragam dari ARMEY CUSTOM. Pelayanannya cepat, komunikatif, dan pengerjaan tepat waktu sebelum hari H!"
  },
  {
    id: 104,
    title: "Event MTF 4.0 Universitas Padjajaran",
    category: "kampus",
    categoryName: "Kampus & Mahasiswa",
    role: "OFFICIAL MERCHANDISE & SPONSOR",
    organizer: "Keluarga Mahasiswa MTF Universitas Padjadjaran",
    eventDate: "2025",
    location: "Universitas Padjadjaran Jatinangor",
    image: "videos/event-104-mtf-unpad.jpg",
    videoUrl: "videos/event-104-mtf-unpad.mp4",
    reelId: "DR6gVi0Ef4m",
    reelUrl: "https://www.instagram.com/reel/DR6gVi0Ef4m/",
    startTime: 0,
    endTime: 90,
    qty: "400 Pcs Jaket & Merchandise MTF 4.0",
    scheme: "Sponsorship Utama Apparel & Doorprize",
    description: "Kolaborasi sponsorship apparel untuk perhelatan akbar tahunan MTF 4.0 di Universitas Padjadjaran. Didesain khusus dengan material katun fleece tebal, furing adem, dan bordir Tajima komputer rapi.",
    testimonial: "Hasil produksi apparel MTF 4.0 UNPAD sangat memuaskan, detail bordirnya tajam dan bahan nyaman dipakai sepanjang acara festival."
  },
  {
    id: 105,
    title: "ARMEY GO TO UNPAD",
    category: "roadshow",
    categoryName: "Roadshow & Aktivasi",
    role: "CAMPUS ACTIVATION & SPONSOR PARTNER",
    organizer: "ARMEY Roadshow Team x Ormawa UNPAD",
    eventDate: "2025",
    location: "Kampus UNPAD Jatinangor",
    image: "videos/event-105-go-to-unpad.jpg",
    videoUrl: "videos/event-105-go-to-unpad.mp4",
    reelId: "DSCk7eFk8mJ",
    reelUrl: "https://www.instagram.com/reel/DSCk7eFk8mJ/",
    startTime: 0,
    endTime: 90,
    qty: "500+ Paket Merchandise & Sample Apparel",
    scheme: "Aktivasi Kampus, Sponsorship Booth & Free Merch",
    description: "Program ARMEY GO TO CAMPUS perdana di Universitas Padjadjaran Jatinangor. Menghadirkan booth konsultasi apparel gratis, display material bahan konveksi, dan pembagian doorprize langsung untuk mahasiswa.",
    testimonial: "Kehadiran tim ARMEY di UNPAD sangat membantu ormawa dan kepanitiaan kampus untuk memahami standar bahan apparel dan cara order seragam yang aman dan berkualitas."
  },
  {
    id: 106,
    title: "Event Edu Expo SMAN 1 Cililin",
    category: "sekolah",
    categoryName: "Sekolah & Pensi",
    role: "OFFICIAL EDUCATION EXPO SPONSOR",
    organizer: "SMAN 1 Cililin (SMANCIL)",
    eventDate: "2025",
    location: "SMAN 1 Cililin, Bandung Barat",
    image: "videos/event-106-edu-expo-smancil.jpg",
    videoUrl: "videos/event-106-edu-expo-smancil.mp4",
    reelId: "DQL1wyGEWC_",
    reelUrl: "https://www.instagram.com/reel/DQL1wyGEWC_/",
    startTime: 0,
    endTime: 90,
    qty: "300 Pcs Kaus & ID Card Panitia Edu Expo",
    scheme: "Subsidi Produksi Seragam Panitia 25%",
    description: "Sponsor apparel resmi pameran pendidikan Edu Expo SMAN 1 Cililin untuk menyambut puluhan perwakilan perguruan tinggi. Desain seragam panitia yang profesional dan nyaman digunakan.",
    testimonial: "Edu Expo SMAN 1 Cililin berjalan lancar dan seragam panitia dari ARMEY CUSTOM sangat kompak dan nyaman. Pelayanan adminnya ramah banget!"
  },
  {
    id: 107,
    title: "Event Seminar HIMAFAR Universitas Al Ghifari",
    category: "kampus",
    categoryName: "Kampus & Mahasiswa",
    role: "OFFICIAL SEMINAR APPAREL SPONSOR",
    organizer: "HIMAFAR Universitas Al Ghifari",
    eventDate: "2025",
    location: "Auditorium Universitas Al Ghifari Bandung",
    image: "videos/event-107-himafar-alghifari.jpg",
    videoUrl: "videos/event-107-himafar-alghifari.mp4",
    reelId: "DP-oi6sER3O",
    reelUrl: "https://www.instagram.com/reel/DP-oi6sER3O/",
    startTime: 0,
    endTime: 90,
    qty: "280 Pcs Kemeja PDH & Seminar Kit",
    scheme: "Sponsorship In-Kind & Subsidi Biaya Produksi",
    description: "Dukungan apparel kemeja dinas resmi untuk Seminar Farmasi Nasional HIMAFAR Universitas Al Ghifari Bandung. Menggunakan bahan Japan Drill dengan bordir presisi tinggi di saku dan punggung.",
    testimonial: "Kemeja PDH seminar HIMAFAR rapi dan elegan, bahannya adem dan tidak mudah kusut. Semua peserta dan dosen mengapresiasi kualitasnya."
  },
  {
    id: 108,
    title: "Event OSPEK PKKMB BEM Universitas Al Ghifari",
    category: "kampus",
    categoryName: "Kampus & Mahasiswa",
    role: "OFFICIAL OSPEK & PKKMB SPONSOR",
    organizer: "BEM Universitas Al Ghifari Bandung",
    eventDate: "September 2025",
    location: "Kampus Al Ghifari Bandung",
    image: "videos/event-108-ospek-alghifari.jpg",
    videoUrl: "videos/event-108-ospek-alghifari.mp4",
    reelId: "DPjRJ9Mkm3G",
    reelUrl: "https://www.instagram.com/reel/DPjRJ9Mkm3G/",
    startTime: 0,
    endTime: 90,
    qty: "1.200 Pcs Kaus Angkatan & Atribut PKKMB",
    scheme: "Sponsorship Utama Ospek & Doorprize Mahasiswa",
    description: "Pengadaan seragam akbar dan paket sponsorship untuk masa orientasi mahasiswa baru PKKMB Universitas Al Ghifari. Pengerjaan 1.200 pcs selesai tepat waktu dengan quality control ketat.",
    testimonial: "Terima kasih ARMEY CUSTOM telah menyukseskan OSPEK PKKMB BEM Al Ghifari! Kapasitas produksinya terbukti cepat dan hasil sablonnya awet."
  },
  {
    id: 109,
    title: "Event OSIS MPK SMAN 22 Bandung",
    category: "sekolah",
    categoryName: "Sekolah & Pensi",
    role: "OFFICIAL STUDENT COUNCIL SPONSOR",
    organizer: "OSIS & MPK SMAN 22 Bandung",
    eventDate: "2025",
    location: "SMAN 22 Bandung",
    image: "videos/event-109-sman22.jpg",
    videoUrl: "videos/event-109-sman22.mp4",
    reelId: "DOfFTIXkyaV",
    reelUrl: "https://www.instagram.com/reel/DOfFTIXkyaV/",
    startTime: 0,
    endTime: 90,
    qty: "220 Pcs Rompi & Kaus Kepanitiaan OSIS/MPK",
    scheme: "Subsidi Biaya Produksi 20% & Merchandise",
    description: "Sponsorship apparel seragam pengurus dan panitia acara OSIS/MPK SMAN 22 Bandung. Menghadirkan rompi eksklusif bordir Tajima dengan furing adem untuk mobilitas tinggi pengurus.",
    testimonial: "Seragam pengurus OSIS/MPK kami jadi terlihat jauh lebih profesional. Kualitas jahitannya rapi dan bahannya nyaman dipakai dari pagi sampai sore!"
  },
  {
    id: 110,
    title: "ARMEY GO TO SCHOOL SMANCIL",
    category: "roadshow",
    categoryName: "Roadshow & Aktivasi",
    role: "SCHOOL ROADSHOW & SPONSORSHIP PARTNER",
    organizer: "ARMEY Goes To School x OSIS SMANCIL",
    eventDate: "2025",
    location: "SMAN 1 Cililin, Bandung Barat",
    image: "videos/event-110-smancil.jpg",
    videoUrl: "videos/event-110-smancil.mp4",
    reelId: "DE9YSjZzYPi",
    reelUrl: "https://www.instagram.com/reel/DE9YSjZzYPi/",
    startTime: 0,
    endTime: 90,
    qty: "350+ Paket Merchandise & Doorprize Pelajar",
    scheme: "Aktivasi Sekolah, Sponsorship Hadiah & Free Merch",
    description: "Kunjungan langsung tim ARMEY CUSTOM ke SMAN 1 Cililin dalam program edukasi industri apparel dan sponsorship kegiatan sekolah. Disertai pemberian merchandise dan voucher sponsor.",
    testimonial: "Keseruan program ARMEY GO TO SCHOOL di SMANCIL luar biasa! Teman-teman antusias dengan demo kualitas bahan seragam dan merchandise gratisnya."
  }
];

const eventCardsHtml = eventSponsorshipList.map(item => `
  <div class="event-video-card group rounded-3xl bg-white border border-slate-200/90 hover:border-purple-300 p-4 sm:p-5 shadow-2xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between" data-category="${item.category}">
    <div>
      <!-- Video Player Container (Aspect 4/5) -->
      <div class="relative w-full aspect-[4/5] bg-slate-950 rounded-2xl overflow-hidden cursor-pointer select-none mb-4 group/media" onclick="toggleEventVideo(${item.id}, event)">
        <video 
          id="event-video-${item.id}"
          data-id="${item.id}"
          data-start="${item.startTime}"
          data-end="${item.endTime}"
          class="event-video-element w-full h-full object-cover transition-transform duration-500"
          playsinline 
          muted
          loop
          preload="none"
          poster="${item.image}"
          src="${item.videoUrl}">
        </video>

        <!-- Top Badges -->
        <div class="absolute top-3 inset-x-3 flex items-center justify-between z-10 pointer-events-none">
          <span class="px-2.5 py-1 rounded-full bg-slate-950/70 backdrop-blur-md text-white text-[10px] font-bold border border-white/10 flex items-center gap-1.5 shadow-xs">
            <svg class="w-3 h-3 text-amber-400 shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3z"/></svg>
            <span>Official Sponsor</span>
          </span>
          <button 
            type="button"
            onclick="toggleEventAudio(${item.id}, event)"
            id="event-audio-btn-${item.id}"
            class="pointer-events-auto p-1.5 rounded-full bg-slate-950/70 hover:bg-purple-600 text-white backdrop-blur-md border border-white/15 transition cursor-pointer shadow-xs"
            title="Nyalakan/Matikan Suara">
            <span id="event-audio-svg-${item.id}">
              <svg class="w-3.5 h-3.5 fill-none stroke-current" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>
            </span>
          </button>
        </div>

        <!-- Center Play/Pause Vibrant Button Overlay -->
        <div class="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
          <div 
            id="event-center-btn-${item.id}"
            class="w-14 h-14 rounded-full bg-white/95 text-purple-700 backdrop-blur-md flex items-center justify-center transition-all duration-300 transform group-hover/media:scale-110 group-hover/media:bg-purple-600 group-hover/media:text-white shadow-xl shadow-slate-950/40">
            <span id="event-center-svg-${item.id}">
              <svg class="w-6 h-6 fill-current translate-x-0.5" viewBox="0 0 24 24">
                <polygon points="5 3 19 12 5 21 5 3"/>
              </svg>
            </span>
          </div>
        </div>
      </div>

      <!-- Text Information -->
      <div class="space-y-1.5 text-left">
        <div class="flex items-center justify-between gap-1 flex-wrap mb-1">
          <span class="text-[11px] font-bold text-purple-600 tracking-wider uppercase">${item.categoryName}</span>
          <span class="text-[10px] font-semibold text-slate-500">${item.role}</span>
        </div>
        <h3 onclick="openEventModal(${item.id})" class="text-base font-extrabold text-slate-950 font-heading leading-snug group-hover:text-purple-700 transition-colors cursor-pointer line-clamp-2 min-h-[2.75rem]">
          ${item.title}
        </h3>
        <p class="text-[11px] text-slate-500 font-medium flex items-center gap-1 truncate">
          <svg class="w-3 h-3 text-purple-600 shrink-0 fill-none stroke-current" stroke-width="2" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          <span>${item.organizer} • ${item.location}</span>
        </p>
        <div class="mt-2.5 p-2 rounded-xl bg-purple-50/70 border border-purple-100/80 text-[11px] text-purple-900 flex items-center gap-2">
          <div class="w-6 h-6 rounded-lg bg-purple-200/60 text-purple-700 flex items-center justify-center shrink-0">
            <svg class="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3z"/></svg>
          </div>
          <div class="min-w-0">
            <span class="text-[10px] text-purple-600 font-semibold block uppercase leading-none">Dukungan Sponsor</span>
            <span class="font-extrabold text-slate-900 truncate block mt-0.5">${item.qty}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Single Full-Width Clean Action Button -->
    <div class="mt-4 pt-3.5 border-t border-slate-100">
      <button onclick="openEventModal(${item.id})" class="w-full py-2.5 px-3 rounded-xl bg-purple-50 hover:bg-purple-600 text-purple-700 hover:text-white font-bold text-xs transition-all flex items-center justify-center gap-1.5 border border-purple-200/80 group-hover:border-purple-600 cursor-pointer shadow-2xs">
        <svg class="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>
        <span>Tonton Dokumentasi Video</span>
      </button>
    </div>
  </div>
`).join('\n');

const secEventSponsorship = `
  <!-- ======================================================== -->
  <!-- 1. LIVE STATS COUNTER BAR EVENT                          -->
  <!-- ======================================================== -->
  <section class="py-8 bg-slate-900 border-b border-purple-900/40 text-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        <div class="space-y-1">
          <span class="text-3xl sm:text-4xl font-black font-heading text-amber-400">50+</span>
          <p class="text-xs text-slate-300 font-semibold">Event &amp; Pensi Disponsori</p>
        </div>
        <div class="space-y-1">
          <span class="text-3xl sm:text-4xl font-black font-heading text-purple-400">15.000+</span>
          <p class="text-xs text-slate-300 font-semibold">Apparel &amp; Merch Terdistribusi</p>
        </div>
        <div class="space-y-1">
          <span class="text-3xl sm:text-4xl font-black font-heading text-emerald-400">100%</span>
          <p class="text-xs text-slate-300 font-semibold">Tepat Waktu Sebelum Hari-H</p>
        </div>
        <div class="space-y-1">
          <span class="text-3xl sm:text-4xl font-black font-heading text-cyan-400">4.9/5.0</span>
          <p class="text-xs text-slate-300 font-semibold">Rating Kepuasan Panitia</p>
        </div>
      </div>
    </div>
  </section>

  <!-- ======================================================== -->
  <!-- 2. GALERI VIDEO EVENT RESMI                              -->
  <!-- ======================================================== -->
  <section id="galeri-event" class="py-16 sm:py-24 bg-slate-50 border-b border-slate-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <!-- Section Header -->
      <div class="max-w-3xl mx-auto text-center space-y-3 mb-10">
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100 text-purple-800 text-xs font-black uppercase tracking-wider shadow-2xs">
          <i data-lucide="video" class="w-4 h-4 text-purple-600"></i>
          <span>DOKUMENTASI VIDEO RESMI EVENT @ARMEY_CUSTOM</span>
        </div>
        <h2 class="text-2xl sm:text-4xl font-black text-slate-950 font-heading tracking-tight">
          Video Dokumentasi Event yang Kami Sponsori
        </h2>
        <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
          Tonton langsung cuplikan kemeriahan acara, seragam kru lapangan, dan reaksi peserta di berbagai panggung event. Putar video langsung di tempat tanpa perlu berpindah ke Instagram!
        </p>
      </div>

      <!-- Category Filter Bar -->
      <div class="flex flex-wrap items-center justify-center gap-2 mb-12">
        <button onclick="filterEventVideos('all')" class="event-filter-btn px-4 py-2 rounded-xl text-xs font-extrabold bg-purple-600 text-white shadow-md shadow-purple-600/25 border border-purple-600 transition cursor-pointer" data-filter="all">
          Semua Event (10)
        </button>
        <button onclick="filterEventVideos('kampus')" class="event-filter-btn px-4 py-2 rounded-xl text-xs font-bold bg-white text-slate-700 hover:bg-slate-100 border border-slate-200 transition shadow-2xs cursor-pointer" data-filter="kampus">
          Kampus &amp; Mahasiswa (4)
        </button>
        <button onclick="filterEventVideos('sekolah')" class="event-filter-btn px-4 py-2 rounded-xl text-xs font-bold bg-white text-slate-700 hover:bg-slate-100 border border-slate-200 transition shadow-2xs cursor-pointer" data-filter="sekolah">
          Sekolah &amp; Pensi (4)
        </button>
        <button onclick="filterEventVideos('roadshow')" class="event-filter-btn px-4 py-2 rounded-xl text-xs font-bold bg-white text-slate-700 hover:bg-slate-100 border border-slate-200 transition shadow-2xs cursor-pointer" data-filter="roadshow">
          Roadshow &amp; Aktivasi (2)
        </button>
      </div>

      <!-- 10 Event Video Cards Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" id="event-video-grid">
        ${eventCardsHtml}
      </div>

      <!-- Standalone Fast Event Video Player Engine -->
      <script>
        window.EVENT_SPONSORSHIP_ITEMS = ${JSON.stringify(eventSponsorshipList)};

        function syncEventVideoUI(id, isPlaying) {
          var centerBtn = document.getElementById('event-center-btn-' + id);
          var btnLabel = document.getElementById('event-btn-label-' + id);
          var btnSvg = document.getElementById('event-btn-svg-' + id);

          if (isPlaying) {
            if (centerBtn) {
              centerBtn.classList.add('opacity-0', 'pointer-events-none');
            }
            if (btnLabel) btnLabel.textContent = 'Jeda';
            if (btnSvg) {
              btnSvg.innerHTML = '<svg class="w-3.5 h-3.5 fill-white" viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>';
            }
          } else {
            if (centerBtn) {
              centerBtn.classList.remove('opacity-0', 'pointer-events-none');
            }
            if (btnLabel) btnLabel.textContent = 'Putar';
            if (btnSvg) {
              btnSvg.innerHTML = '<svg class="w-3.5 h-3.5 fill-white" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>';
            }
          }
        }

        function syncEventAudioUI(id, isMuted) {
          var audioSvg = document.getElementById('event-audio-svg-' + id);
          var audioLabel = document.getElementById('event-audio-label-' + id);
          if (isMuted) {
            if (audioLabel) audioLabel.textContent = 'Mute';
            if (audioSvg) {
              audioSvg.innerHTML = '<svg class="w-3.5 h-3.5 fill-none stroke-current" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>';
            }
          } else {
            if (audioLabel) audioLabel.textContent = 'Suara On';
            if (audioSvg) {
              audioSvg.innerHTML = '<svg class="w-3.5 h-3.5 fill-none stroke-current" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>';
            }
          }
        }

        window.toggleEventVideo = function(id, e) {
          if (e) {
            if (e.stopPropagation) e.stopPropagation();
          }
          var video = document.getElementById('event-video-' + id);
          if (!video) return;

          if (video.paused) {
            // Pause all other videos
            document.querySelectorAll('.event-video-element').forEach(function(other) {
              if (other !== video && !other.paused) {
                other.pause();
                var oid = other.getAttribute('data-id');
                if (oid) syncEventVideoUI(oid, false);
              }
            });

            var playPromise = video.play();
            if (playPromise !== undefined) {
              playPromise.then(function() {
                syncEventVideoUI(id, true);
              }).catch(function() {
                // Autoplay policy fallback: mute and play
                video.muted = true;
                syncEventAudioUI(id, true);
                video.play().then(function() {
                  syncEventVideoUI(id, true);
                }).catch(function(err) {
                  console.warn('Playback error:', err);
                });
              });
            }
          } else {
            video.pause();
            syncEventVideoUI(id, false);
          }
        };

        window.toggleEventAudio = function(id, e) {
          if (e) {
            if (e.stopPropagation) e.stopPropagation();
          }
          var video = document.getElementById('event-video-' + id);
          if (!video) return;
          video.muted = !video.muted;
          syncEventAudioUI(id, video.muted);
        };

        window.seekEventVideo = function(id, e) {
          if (e) {
            if (e.stopPropagation) e.stopPropagation();
          }
          var video = document.getElementById('event-video-' + id);
          var bar = e.currentTarget;
          if (!video || !bar) return;
          var rect = bar.getBoundingClientRect();
          var clickX = e.clientX - rect.left;
          var pct = Math.max(0, Math.min(1, clickX / rect.width));
          if (video.duration) {
            video.currentTime = pct * video.duration;
          }
        };

        window.filterEventVideos = function(category) {
          document.querySelectorAll('.event-filter-btn').forEach(function(btn) {
            if (btn.getAttribute('data-filter') === category) {
              btn.className = 'event-filter-btn px-4 py-2 rounded-xl text-xs font-extrabold bg-purple-600 text-white shadow-md shadow-purple-600/25 border border-purple-600 transition cursor-pointer';
            } else {
              btn.className = 'event-filter-btn px-4 py-2 rounded-xl text-xs font-bold bg-white text-slate-700 hover:bg-slate-100 border border-slate-200 transition shadow-2xs cursor-pointer';
            }
          });
          document.querySelectorAll('.event-video-card').forEach(function(card) {
            if (category === 'all' || card.getAttribute('data-category') === category) {
              card.classList.remove('hidden');
              card.classList.add('flex');
            } else {
              card.classList.add('hidden');
              card.classList.remove('flex');
              var v = card.querySelector('video');
              if (v && !v.paused) v.pause();
            }
          });
        };

        window.openEventModal = function(id) {
          var item = (window.EVENT_SPONSORSHIP_ITEMS || []).find(function(p) { return p.id == id; });
          if (!item) return;

          // Pause all background videos
          document.querySelectorAll('video').forEach(function(v) { if (!v.paused) v.pause(); });

          var modal = document.getElementById('event-detail-modal');
          var modalContent = document.getElementById('event-detail-modal-content');
          if (!modal || !modalContent) return;

          modalContent.innerHTML = '<div class="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">' +
            '<div class="space-y-3">' +
              '<div class="rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 shadow-2xl relative aspect-[4/5] max-h-[520px]">' +
                '<video id="modal-event-video" class="w-full h-full object-cover" controls autoplay playsinline loop poster="' + item.image + '" src="' + item.videoUrl + '"></video>' +
                '<div class="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-950/85 backdrop-blur-md text-white text-xs font-bold border border-white/20 flex items-center gap-1.5 pointer-events-none z-10">' +
                  '<svg class="w-3.5 h-3.5 text-amber-400" fill="currentColor" viewBox="0 0 24 24"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3z"/></svg>' +
                  '<span>Official Event Sponsor • ARMEY CUSTOM</span>' +
                '</div>' +
              '</div>' +
              '<div class="flex items-center justify-between gap-2 px-1">' +
                '<a href="' + item.videoUrl + '" target="_blank" class="text-xs font-bold text-slate-600 hover:text-purple-700 flex items-center gap-1.5 transition">' +
                  '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M10 6H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>' +
                  '<span>Buka Video di Tab Baru</span>' +
                '</a>' +
                '<a href="' + item.reelUrl + '" target="_blank" rel="noopener noreferrer" class="text-xs font-bold text-pink-600 hover:text-pink-700 flex items-center gap-1.5 transition">' +
                  '<svg class="w-3.5 h-3.5 fill-currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>' +
                  '<span>Lihat di Instagram</span>' +
                '</a>' +
              '</div>' +
            '</div>' +
            '<div class="flex flex-col justify-between space-y-4 text-left">' +
              '<div>' +
                '<div class="flex items-center gap-2 mb-2 flex-wrap">' +
                  '<span class="inline-block px-3 py-1 rounded-full text-xs font-bold bg-purple-50 text-purple-700 border border-purple-200">' + item.categoryName + '</span>' +
                  '<span class="inline-block px-3 py-1 rounded-full text-xs font-extrabold bg-pink-100 text-pink-800 border border-pink-200">' + item.role + '</span>' +
                  '<span class="inline-block px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200">' + item.eventDate + '</span>' +
                '</div>' +
                '<h3 class="text-xl sm:text-2xl font-black text-slate-950 font-heading leading-tight">' + item.title + '</h3>' +
                '<p class="text-xs text-purple-700 font-extrabold mt-1 flex items-center gap-1.5">' +
                  '<svg class="w-3.5 h-3.5 shrink-0 fill-none stroke-current" stroke-width="2" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>' +
                  '<span>' + item.organizer + ' • ' + item.location + '</span>' +
                '</p>' +
                '<p class="text-xs sm:text-sm text-slate-600 mt-3 leading-relaxed">' + item.description + '</p>' +
              '</div>' +
              '<div class="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">' +
                '<div class="flex justify-between text-xs py-1 border-b border-slate-200/60">' +
                  '<span class="text-slate-500 font-semibold">Item &amp; Volume Disponsori:</span>' +
                  '<span class="text-slate-900 font-bold">' + item.qty + '</span>' +
                '</div>' +
                '<div class="flex justify-between text-xs py-1 border-b border-slate-200/60">' +
                  '<span class="text-slate-500 font-semibold">Skema Kerjasama:</span>' +
                  '<span class="text-purple-700 font-extrabold">' + item.scheme + '</span>' +
                '</div>' +
                '<div class="pt-2">' +
                  '<p class="text-xs text-slate-600 italic bg-white p-3 rounded-xl border border-slate-200">"' + item.testimonial + '"</p>' +
                '</div>' +
              '</div>' +
              '<div class="pt-2 flex flex-col sm:flex-row gap-3">' +
                '<button onclick="closeEventModal(); openSponsorshipModal();" class="flex-1 py-3 px-4 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-extrabold text-xs shadow-lg shadow-purple-600/30 transition flex items-center justify-center gap-2 cursor-pointer">' +
                  '<svg class="w-4 h-4 fill-currentColor" viewBox="0 0 24 24"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3z"/></svg>' +
                  '<span>Ajukan Sponsorship Event Ini</span>' +
                '</button>' +
                '<a href="https://api.whatsapp.com/send?phone=6283173103143&text=Halo%20Admin%20ARMEY,%20saya%20tertarik%20dengan%20sponsorship%20event%20' + encodeURIComponent(item.title) + '." target="_blank" rel="noopener noreferrer" class="py-3 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow-lg shadow-emerald-600/30 transition flex items-center justify-center gap-2 cursor-pointer">' +
                  '<span>Konsultasi WA</span>' +
                '</a>' +
              '</div>' +
            '</div>' +
          '</div>';

          modal.classList.remove('hidden');
          modal.classList.add('flex');

          var modalVideo = document.getElementById('modal-event-video');
          if (modalVideo) {
            modalVideo.play().catch(function() {
              modalVideo.muted = true;
              modalVideo.play().catch(function() {});
            });
          }
        };

        window.closeEventModal = function() {
          var modal = document.getElementById('event-detail-modal');
          var modalVideo = document.getElementById('modal-event-video');
          if (modalVideo) {
            try { modalVideo.pause(); } catch(e) {}
          }
          if (modal) {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
          }
        };

        window.initEventVideoListeners = function() {
          document.querySelectorAll('.event-video-element').forEach(function(v) {
            var id = v.getAttribute('data-id');
            if (!id || v._listenersAttached) return;
            v._listenersAttached = true;
            v.addEventListener('timeupdate', function() {
              var prog = document.getElementById('event-progress-' + id);
              if (prog && v.duration) {
                var pct = (v.currentTime / v.duration) * 100;
                prog.style.width = pct + '%';
              }
            });
            v.addEventListener('ended', function() {
              syncEventVideoUI(id, false);
              var prog = document.getElementById('event-progress-' + id);
              if (prog) prog.style.width = '0%';
            });
            v.addEventListener('pause', function() {
              syncEventVideoUI(id, false);
            });
            v.addEventListener('play', function() {
              syncEventVideoUI(id, true);
            });
          });
        };

        if (document.readyState === 'loading') {
          document.addEventListener('DOMContentLoaded', window.initEventVideoListeners);
        } else {
          window.initEventVideoListeners();
        }
      </script>
    </div>
  </section>

  <!-- ======================================================== -->
  <!-- 3. SKEMA PAKET SPONSORSHIP RESMI                         -->
  <!-- ======================================================== -->
  <section class="py-16 sm:py-24 bg-white border-b border-slate-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="max-w-3xl mx-auto text-center space-y-3 mb-14">
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-100 text-pink-800 text-xs font-black uppercase tracking-wider">
          <i data-lucide="gift" class="w-4 h-4 text-pink-600"></i>
          <span>SKEMA KEMITRAAN FLEKSIBEL &amp; SALING MENGUNTUNGKAN</span>
        </div>
        <h2 class="text-2xl sm:text-4xl font-black text-slate-950 font-heading tracking-tight">
          Pilihan Paket Sponsorship ARMEY CUSTOM
        </h2>
        <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
          Kami menyediakan skema sponsorship yang dapat disesuaikan dengan skala acara, profil audiens, serta kebutuhan merchandise kepanitiaan Anda.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        <!-- Paket 1: Subsidi Produksi -->
        <div class="p-6 sm:p-8 rounded-3xl bg-slate-50 border border-slate-200/90 shadow-2xs hover:shadow-xl hover:border-purple-300 transition-all flex flex-col justify-between group">
          <div class="space-y-4">
            <div class="w-12 h-12 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center font-black group-hover:scale-105 transition-transform">
              <i data-lucide="percent" class="w-6 h-6"></i>
            </div>
            <div>
              <span class="text-[10px] font-black text-purple-700 uppercase tracking-wider block">SKEMA POPULER #01</span>
              <h3 class="text-lg sm:text-xl font-extrabold text-slate-950 font-heading mt-1">Subsidi Biaya Produksi (Diskon 15% - 30%)</h3>
            </div>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Potongan harga langsung dari harga pabrik untuk seragam panitia (kaos, rompi, jaket, ID card lanyard, dan merchandise). Menghemat anggaran panitia secara signifikan!
            </p>
            <ul class="text-xs text-slate-700 space-y-2 pt-2 border-t border-slate-200/80">
              <li class="flex items-center gap-2 font-semibold"><i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-600 shrink-0"></i> Free Desain &amp; Mockup 3D Revisi Tanpa Batas</li>
              <li class="flex items-center gap-2 font-semibold"><i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-600 shrink-0"></i> Jaminan Selesai Minimal H-3 Hari Acara</li>
              <li class="flex items-center gap-2 font-semibold"><i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-600 shrink-0"></i> Timbal balik: Logo sponsor di kaos &amp; media promosi</li>
            </ul>
          </div>
          <div class="mt-6 pt-4 border-t border-slate-200/80">
            <button onclick="openSponsorshipModal()" class="w-full py-3 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-xs transition shadow-md shadow-purple-600/20 cursor-pointer">
              Pilih Skema Subsidi &rarr;
            </button>
          </div>
        </div>

        <!-- Paket 2: Fresh Money & Apparel Package -->
        <div class="p-6 sm:p-8 rounded-3xl bg-slate-900 text-white border border-purple-500/40 shadow-xl relative overflow-hidden flex flex-col justify-between group">
          <div class="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-purple-600/20 blur-3xl pointer-events-none"></div>
          <div class="space-y-4 relative z-10">
            <div class="w-12 h-12 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center font-black shadow-lg shadow-amber-400/25 group-hover:scale-105 transition-transform">
              <i data-lucide="banknote" class="w-6 h-6"></i>
            </div>
            <div>
              <span class="text-[10px] font-black text-amber-300 uppercase tracking-wider block">CO-SPONSOR / MAIN SPONSOR #02</span>
              <h3 class="text-lg sm:text-xl font-extrabold text-white font-heading mt-1">Fresh Money &amp; Paket Apparel Penuh</h3>
            </div>
            <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Dukungan dana segar untuk event akbar dengan jangkauan audiens luas (&gt;1.000 peserta) dipadukan dengan pengadaan seragam panitia dan pengisi acara.
            </p>
            <ul class="text-xs text-slate-300 space-y-2 pt-2 border-t border-slate-800">
              <li class="flex items-center gap-2 font-semibold"><i data-lucide="check-circle-2" class="w-4 h-4 text-amber-400 shrink-0"></i> Alokasi Dana Sponsorship Tunai</li>
              <li class="flex items-center gap-2 font-semibold"><i data-lucide="check-circle-2" class="w-4 h-4 text-amber-400 shrink-0"></i> Booth Promosi Konveksi &amp; Branding Stage</li>
              <li class="flex items-center gap-2 font-semibold"><i data-lucide="check-circle-2" class="w-4 h-4 text-amber-400 shrink-0"></i> Penayangan Video Profil di Layar Utama</li>
            </ul>
          </div>
          <div class="mt-6 pt-4 border-t border-slate-800 relative z-10">
            <button onclick="openSponsorshipModal()" class="w-full py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs transition shadow-md shadow-amber-400/20 cursor-pointer">
              Ajukan Main Sponsorship &rarr;
            </button>
          </div>
        </div>

        <!-- Paket 3: Doorprize & Voucher Hadiah -->
        <div class="p-6 sm:p-8 rounded-3xl bg-slate-50 border border-slate-200/90 shadow-2xs hover:shadow-xl hover:border-purple-300 transition-all flex flex-col justify-between group">
          <div class="space-y-4">
            <div class="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-black group-hover:scale-105 transition-transform">
              <i data-lucide="trophy" class="w-6 h-6"></i>
            </div>
            <div>
              <span class="text-[10px] font-black text-emerald-700 uppercase tracking-wider block">HADIAH &amp; DOORPRIZE #03</span>
              <h3 class="text-lg sm:text-xl font-extrabold text-slate-950 font-heading mt-1">Voucher Belanja Konveksi &amp; Doorprize</h3>
            </div>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Paket hadiah merchandise eksklusif (jaket varsity, kaos distro, totebag kanvas) serta voucher potongan produksi seragam jutaan rupiah untuk pemenang lomba.
            </p>
            <ul class="text-xs text-slate-700 space-y-2 pt-2 border-t border-slate-200/80">
              <li class="flex items-center gap-2 font-semibold"><i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-600 shrink-0"></i> Sangat cocok untuk turnamen olahraga &amp; e-sport</li>
              <li class="flex items-center gap-2 font-semibold"><i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-600 shrink-0"></i> Meningkatkan daya tarik hadiah peserta</li>
              <li class="flex items-center gap-2 font-semibold"><i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-600 shrink-0"></i> Proses approval cepat dalam 1x24 jam</li>
            </ul>
          </div>
          <div class="mt-6 pt-4 border-t border-slate-200/80">
            <button onclick="openSponsorshipModal()" class="w-full py-3 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-xs transition shadow-md shadow-purple-600/20 cursor-pointer">
              Pilih Skema Doorprize &rarr;
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ======================================================== -->
  <!-- 4. SOP ALUR PENGAJUAN SPONSORSHIP                        -->
  <!-- ======================================================== -->
  <section class="py-16 sm:py-24 bg-slate-50 border-b border-slate-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="max-w-3xl mx-auto text-center space-y-3 mb-14">
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100 text-purple-800 text-xs font-black uppercase tracking-wider">
          <i data-lucide="git-commit" class="w-4 h-4 text-purple-600"></i>
          <span>ALUR KERJASAMA RESMI</span>
        </div>
        <h2 class="text-2xl sm:text-4xl font-black text-slate-950 font-heading tracking-tight">
          4 Langkah Mudah Mengajukan Sponsorship
        </h2>
        <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
          Tata kelola pengajuan yang transparan, responsif, dan bebas birokrasi rumit untuk kelancaran persiapan event Anda.
        </p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div class="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-3">
          <span class="w-10 h-10 rounded-2xl bg-purple-600 text-white font-black flex items-center justify-center text-sm shadow-md shadow-purple-600/25">01</span>
          <h4 class="text-base font-extrabold text-slate-950 font-heading">Kirim Proposal Event</h4>
          <p class="text-xs text-slate-600 leading-relaxed">Kirim proposal via formulir website atau WhatsApp resmi minimal H-21 sebelum acara diselenggarakan.</p>
        </div>
        <div class="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-3">
          <span class="w-10 h-10 rounded-2xl bg-purple-600 text-white font-black flex items-center justify-center text-sm shadow-md shadow-purple-600/25">02</span>
          <h4 class="text-base font-extrabold text-slate-950 font-heading">Review &amp; Konfirmasi</h4>
          <p class="text-xs text-slate-600 leading-relaxed">Tim PR ARMEY meninjau target audiens dan kebutuhan seragam dalam waktu 1x24 jam kerja.</p>
        </div>
        <div class="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-3">
          <span class="w-10 h-10 rounded-2xl bg-purple-600 text-white font-black flex items-center justify-center text-sm shadow-md shadow-purple-600/25">03</span>
          <h4 class="text-base font-extrabold text-slate-950 font-heading">MoU &amp; Produksi Apparel</h4>
          <p class="text-xs text-slate-600 leading-relaxed">Penandatanganan lembar MoU kerjasama, approval desain mockup 3D, dan penerbitan SPK produksi.</p>
        </div>
        <div class="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-3">
          <span class="w-10 h-10 rounded-2xl bg-purple-600 text-white font-black flex items-center justify-center text-sm shadow-md shadow-purple-600/25">04</span>
          <h4 class="text-base font-extrabold text-slate-950 font-heading">Pengiriman &amp; Eksekusi</h4>
          <p class="text-xs text-slate-600 leading-relaxed">Merchandise dikirim rapi ke lokasi panitia minimal H-3 hari acara dengan garansi bebas cacat 100%.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- ======================================================== -->
  <!-- 5. FORM PENGAJUAN SPONSORSHIP ON-PAGE                    -->
  <!-- ======================================================== -->
  <section id="ajukan-sponsor" class="py-16 sm:py-24 bg-white border-b border-slate-200">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="p-8 sm:p-12 rounded-3xl bg-slate-900 text-white border border-purple-500/40 shadow-2xl relative overflow-hidden">
        <div class="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-purple-600/20 blur-3xl pointer-events-none"></div>
        
        <div class="max-w-2xl mx-auto text-center space-y-3 mb-10 relative z-10">
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-purple-500/20 text-purple-300 border border-purple-500/40">
            <i data-lucide="send" class="w-3.5 h-3.5 text-purple-400"></i>
            <span>FORMULIR PENGAJUAN PROPOSAL ONLINE</span>
          </span>
          <h3 class="text-2xl sm:text-4xl font-black font-heading text-white">
            Daftarkan Event Anda untuk Kerjasama Sponsorship
          </h3>
          <p class="text-xs sm:text-sm text-slate-300">
            Isi formulir di bawah ini. Proposal Anda akan otomatis terhubung ke tim Public Relations &amp; CSR ARMEY CUSTOM untuk ditindaklanjuti dalam 1x24 jam.
          </p>
        </div>

        <form id="onpage-sponsorship-form" onsubmit="handleOnPageSponsorshipSubmit(event)" class="space-y-4 relative z-10 text-slate-900">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-bold text-slate-200 mb-1">Nama Lengkap PIC / Panitia *</label>
              <input type="text" id="onpage-sp-name" required placeholder="Contoh: Fajar Pratama" class="w-full px-4 py-3 rounded-xl bg-white border border-slate-300 text-xs focus:ring-2 focus:ring-purple-500 focus:outline-none">
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-200 mb-1">Nomor WhatsApp PIC (Aktif) *</label>
              <input type="tel" id="onpage-sp-wa" required placeholder="Contoh: 081234567890" class="w-full px-4 py-3 rounded-xl bg-white border border-slate-300 text-xs focus:ring-2 focus:ring-purple-500 focus:outline-none">
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-bold text-slate-200 mb-1">Nama Organisasi / Kampus / Sekolah *</label>
              <input type="text" id="onpage-sp-org" required placeholder="Contoh: BEM Telkom University / OSIS SMAN 1" class="w-full px-4 py-3 rounded-xl bg-white border border-slate-300 text-xs focus:ring-2 focus:ring-purple-500 focus:outline-none">
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-200 mb-1">Nama Acara / Event *</label>
              <input type="text" id="onpage-sp-event" required placeholder="Contoh: Festival Seni &amp; Musik Queforia 2026" class="w-full px-4 py-3 rounded-xl bg-white border border-slate-300 text-xs focus:ring-2 focus:ring-purple-500 focus:outline-none">
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label class="block text-xs font-bold text-slate-200 mb-1">Tanggal Pelaksanaan *</label>
              <input type="date" id="onpage-sp-date" required class="w-full px-4 py-3 rounded-xl bg-white border border-slate-300 text-xs focus:ring-2 focus:ring-purple-500 focus:outline-none">
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-200 mb-1">Estimasi Jumlah Peserta *</label>
              <select id="onpage-sp-attendees" class="w-full px-4 py-3 rounded-xl bg-white border border-slate-300 text-xs focus:ring-2 focus:ring-purple-500 focus:outline-none">
                <option value="100 - 300 Orang">100 - 300 Orang</option>
                <option value="300 - 1.000 Orang" selected>300 - 1.000 Orang</option>
                <option value="1.000 - 5.000 Orang">1.000 - 5.000 Orang</option>
                <option value="&gt; 5.000 Orang">&gt; 5.000 Orang (Event Akbar)</option>
              </select>
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-200 mb-1">Skema Sponsorship *</label>
              <select id="onpage-sp-scheme" class="w-full px-4 py-3 rounded-xl bg-white border border-slate-300 text-xs focus:ring-2 focus:ring-purple-500 focus:outline-none">
                <option value="Subsidi Produksi Seragam Panitia (Diskon 15-30%)" selected>Subsidi Produksi Seragam</option>
                <option value="Sponsorship Dana Tunai &amp; Apparel">Dana Tunai &amp; Apparel</option>
                <option value="Doorprize &amp; Voucher Belanja">Doorprize &amp; Voucher</option>
              </select>
            </div>
          </div>

          <div>
            <label class="block text-xs font-bold text-slate-200 mb-1">Link Proposal Event (Google Drive / Dropbox) *</label>
            <input type="url" id="onpage-sp-link" placeholder="Contoh: https://drive.google.com/file/d/..." class="w-full px-4 py-3 rounded-xl bg-white border border-slate-300 text-xs focus:ring-2 focus:ring-purple-500 focus:outline-none">
            <p class="text-[10px] text-slate-400 mt-1">Pastikan hak akses link Google Drive disetel ke "Siapa saja yang memiliki link dapat melihat".</p>
          </div>

          <div class="pt-3">
            <button type="submit" class="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-purple-800 hover:from-purple-500 hover:to-purple-700 text-white font-black text-sm shadow-xl shadow-purple-600/30 transition flex items-center justify-center gap-2 cursor-pointer">
              <i data-lucide="send" class="w-4 h-4"></i>
              <span>Kirim Pengajuan Sponsorship ke WhatsApp Resmi ARMEY</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  </section>

  <!-- ======================================================== -->
  <!-- 6. FAQ SEPUTAR SPONSORSHIP                               -->
  <!-- ======================================================== -->
  <section class="py-16 sm:py-24 bg-slate-50 border-b border-slate-200">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="max-w-2xl mx-auto text-center space-y-3 mb-12">
        <div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-black uppercase tracking-wider">
          <i data-lucide="help-circle" class="w-4 h-4 text-purple-600"></i>
          <span>TANYA JAWAB SPONSORSHIP</span>
        </div>
        <h2 class="text-2xl sm:text-4xl font-black text-slate-950 font-heading">
          Pertanyaan Umum Seputar Kemitraan Event
        </h2>
      </div>

      <div class="space-y-3">
        <details class="group rounded-2xl bg-white border border-slate-200/90 p-5 shadow-2xs open:shadow-md transition">
          <summary class="font-extrabold text-sm sm:text-base text-slate-900 cursor-pointer flex items-center justify-between list-none">
            <span>Kapan batas waktu paling lambat pengajuan proposal sponsorship?</span>
            <i data-lucide="chevron-down" class="w-4 h-4 text-slate-400 group-open:rotate-180 transition-transform"></i>
          </summary>
          <p class="text-xs sm:text-sm text-slate-600 mt-3 leading-relaxed border-t border-slate-100 pt-3">
            Kami menyarankan panitia mengajukan proposal minimal <strong>H-21 hari sebelum acara</strong>. Hal ini agar proses kurasi benefit, penandatanganan MoU, dan penjadwalan mesin potong serta bordir workshop dapat berjalan optimal tanpa terburu-buru.
          </p>
        </details>

        <details class="group rounded-2xl bg-white border border-slate-200/90 p-5 shadow-2xs open:shadow-md transition">
          <summary class="font-extrabold text-sm sm:text-base text-slate-900 cursor-pointer flex items-center justify-between list-none">
            <span>Apakah event di luar kota Bandung atau luar pulau bisa mengajukan sponsor?</span>
            <i data-lucide="chevron-down" class="w-4 h-4 text-slate-400 group-open:rotate-180 transition-transform"></i>
          </summary>
          <p class="text-xs sm:text-sm text-slate-600 mt-3 leading-relaxed border-t border-slate-100 pt-3">
            <strong>Bisa!</strong> ARMEY CUSTOM telah mensponsori dan memproduksi apparel untuk berbagai event di Jakarta, Yogyakarta, Surabaya, Medan, Makassar, hingga Bali. Pengiriman merchandise dilakukan via kargo ekspres bergaransi resmi.
          </p>
        </details>

        <details class="group rounded-2xl bg-white border border-slate-200/90 p-5 shadow-2xs open:shadow-md transition">
          <summary class="font-extrabold text-sm sm:text-base text-slate-900 cursor-pointer flex items-center justify-between list-none">
            <span>Bagaimana timbal balik (kontraprestasi) yang diharapkan oleh ARMEY CUSTOM?</span>
            <i data-lucide="chevron-down" class="w-4 h-4 text-slate-400 group-open:rotate-180 transition-transform"></i>
          </summary>
          <p class="text-xs sm:text-sm text-slate-600 mt-3 leading-relaxed border-t border-slate-100 pt-3">
            Kontraprestasi disesuaikan dengan skema paket yang dipilih: pencantuman logo di seragam kru/panitia, logo di backdrop &amp; poster media sosial, ad-lips oleh MC, penayangan video profil di panggung utama, atau space booth merchandise di venue acara.
          </p>
        </details>

        <details class="group rounded-2xl bg-white border border-slate-200/90 p-5 shadow-2xs open:shadow-md transition">
          <summary class="font-extrabold text-sm sm:text-base text-slate-900 cursor-pointer flex items-center justify-between list-none">
            <span>Apakah panitia bisa meminta sampel fisik atau bukti pengerjaan sebelum produksi massal?</span>
            <i data-lucide="chevron-down" class="w-4 h-4 text-slate-400 group-open:rotate-180 transition-transform"></i>
          </summary>
          <p class="text-xs sm:text-sm text-slate-600 mt-3 leading-relaxed border-t border-slate-100 pt-3">
            Tentu saja. Setelah MoU disepakati dan DP diterbitkan, kami dapat membuatkan <strong>sample proofing / sampel bordir &amp; sablon fisik</strong> untuk di-ACC oleh ketua panitia sebelum seluruh seragam diproduksi massal di mesin pabrik.
          </p>
        </details>
      </div>
    </div>
  </section>

  <!-- Script Form Handler -->
  <script>
    function handleOnPageSponsorshipSubmit(e) {
      if (e) e.preventDefault();
      var name = document.getElementById("onpage-sp-name") ? document.getElementById("onpage-sp-name").value : "";
      var wa = document.getElementById("onpage-sp-wa") ? document.getElementById("onpage-sp-wa").value : "";
      var org = document.getElementById("onpage-sp-org") ? document.getElementById("onpage-sp-org").value : "";
      var eventName = document.getElementById("onpage-sp-event") ? document.getElementById("onpage-sp-event").value : "";
      var date = document.getElementById("onpage-sp-date") ? document.getElementById("onpage-sp-date").value : "";
      var attendees = document.getElementById("onpage-sp-attendees") ? document.getElementById("onpage-sp-attendees").value : "";
      var scheme = document.getElementById("onpage-sp-scheme") ? document.getElementById("onpage-sp-scheme").value : "";
      var link = document.getElementById("onpage-sp-link") ? document.getElementById("onpage-sp-link").value : "-";

      var msg = "Halo Tim Kemitraan & Sponsorship ARMEY CUSTOM (PT ARMEY DIGITAMA NUSANTARA),\\n\\n" +
        "Saya ingin mengajukan *Proposal Sponsorship Event* melalui formulir website resmi:\\n\\n" +
        "📋 *Nama PIC*: " + name + "\\n" +
        "📱 *WhatsApp PIC*: " + wa + "\\n" +
        "🏛️ *Penyelenggara*: " + org + "\\n" +
        "🎉 *Nama Event*: " + eventName + "\\n" +
        "📅 *Tanggal Pelaksanaan*: " + date + "\\n" +
        "👥 *Estimasi Peserta*: " + attendees + "\\n" +
        "🎁 *Skema Pilihan*: " + scheme + "\\n" +
        "🔗 *Link Proposal*: " + link + "\\n\\n" +
        "Mohon kiranya dapat ditinjau oleh Tim PR & CSR ARMEY CUSTOM. Kami siap berdiskusi untuk kesepakatan MoU dan pemesanan apparel resmi. Terima kasih!";

      var phone = (typeof ARMEY_DATA_CONFIG !== 'undefined' && ARMEY_DATA_CONFIG.company && ARMEY_DATA_CONFIG.company.whatsappAdmin1) || '6283173103143';
      var url = "https://wa.me/" + phone + "?text=" + encodeURIComponent(msg);
      window.open(url, '_blank');
    }
  </script>
`;

const htmlEventSponsorship = [
  buildHead(
    'Event & Sponsorship Resmi | PT ARMEY DIGITAMA NUSANTARA',
    'Dokumentasi video reel resmi event kampus, festival musik, turnamen olahraga & gathering komunitas yang dihadiri ARMEY CUSTOM sebagai official apparel sponsor.',
    'event-sponsorship.html'
  ),
  buildHeader('event-sponsorship'),
  buildPageHero(
    'DOKUMENTASI EVENT & OFFICIAL APPAREL SPONSORSHIP',
    'Kiprah Nyata ARMEY CUSTOM di Berbagai Panggung Event &amp; Sponsorship',
    'Menyokong kreativitas generasi muda, kompetisi olahraga, festival musik, dan agenda akbar universitas terkemuka di Indonesia sebagai mitra apparel &amp; merchandise resmi.',
    eventSponsorshipHeroButtons
  ),
  secEventSponsorship,
  buildFooter(),
  buildFloatingToolsAndModals({ portfolioModal: true }),
  buildScripts()
].join('\n');

fs.writeFileSync(path.join(ROOT, 'event-sponsorship.html'), htmlEventSponsorship, 'utf8');
console.log('event-sponsorship.html written successfully!');

// =========================================================================
// 9. REFACTOR INDEX.HTML (COMPACT, HIGH-CONVERTING HOMEPAGE)
// =========================================================================
console.log('Building compact index.html...');

// Hero section (Clean, Professional B2B Garment Identity with High-Converting Copy)
const heroSection = `
  <!-- ======================================================== -->
  <!-- 3. HERO SECTION (PROFESIONAL, BERSIH & FOKUS KONVERSI)   -->
  <!-- ======================================================== -->
  <section id="beranda" class="relative overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-20 bg-white border-b border-slate-100">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        
        <!-- Left Hero Copy -->
        <div class="lg:col-span-7 space-y-6 text-center lg:text-left">
          
          <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/90 text-emerald-800 text-xs font-bold uppercase tracking-wider shadow-2xs">
            <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Pabrik Konveksi Tangan Pertama Bandung</span>
          </div>

          <h1 class="text-3xl sm:text-5xl lg:text-5.5xl font-black text-slate-950 tracking-tight leading-[1.15]">
            Bikin Seragam Tanpa Khawatir Salah Desain &amp; Molor.
            <span class="text-purple-700 block mt-1.5">Hasil Presisi, Bergaransi 100%.</span>
          </h1>

          <p class="text-base sm:text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
            Solusi pembuatan <strong class="text-slate-900 font-semibold">Kemeja PDH/PDL, Polo Shirt, Kaos Distro, Rompi Tactical &amp; Jaket</strong> untuk Organisasi Kampus, Komunitas, hingga Perusahaan. Jahitan rapi, bordir komputer presisi, dan selesai tepat waktu.
          </p>

          <!-- 3 Poin Kepastian Konsumen -->
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-left">
            <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center gap-3">
              <div class="w-9 h-9 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center shrink-0 border border-purple-200/60">
                <i data-lucide="palette" class="w-4.5 h-4.5"></i>
              </div>
              <div>
                <span class="text-xs font-bold text-slate-900 block leading-tight">Gratis Desain Mockup</span>
                <span class="text-[11px] text-slate-500">Bebas revisi sebelum jahit</span>
              </div>
            </div>

            <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center gap-3">
              <div class="w-9 h-9 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center shrink-0 border border-purple-200/60">
                <i data-lucide="shield-check" class="w-4.5 h-4.5"></i>
              </div>
              <div>
                <span class="text-xs font-bold text-slate-900 block leading-tight">Garansi Ganti 100%</span>
                <span class="text-[11px] text-slate-500">Jika cacat atau salah pola</span>
              </div>
            </div>

            <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center gap-3">
              <div class="w-9 h-9 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center shrink-0 border border-purple-200/60">
                <i data-lucide="clock" class="w-4.5 h-4.5"></i>
              </div>
              <div>
                <span class="text-xs font-bold text-slate-900 block leading-tight">Jaminan Tepat Waktu</span>
                <span class="text-[11px] text-slate-500">Tersedia layanan kilat</span>
              </div>
            </div>
          </div>

          <!-- Hero Call To Actions (TOMBOL HIJAU WHATSAPP & TOMBOL KATALOG BERSIH) -->
          <div class="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
            <button onclick="openWhatsAppModal()" class="w-full sm:w-auto px-7 py-3.5 rounded-2xl text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 active:scale-98 transition shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-2.5 cursor-pointer group">
              <svg class="w-5 h-5 fill-white group-hover:scale-110 transition-transform shrink-0" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm.01 1.67c2.2 0 4.26.86 5.82 2.41a8.17 8.17 0 012.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.17 8.17 0 01-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24zm4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.25-1.49-1.4-1.74-.14-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.13-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.34-.76-1.84-.2-.49-.4-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.11-.22-.18-.47-.31z"/></svg>
              <span>Konsultasi &amp; Penawaran via WA</span>
            </button>
            <a href="katalog.html" class="w-full sm:w-auto px-6 py-3.5 rounded-2xl text-sm font-bold text-slate-800 hover:text-purple-700 bg-white hover:bg-slate-50 border border-slate-300 transition shadow-2xs flex items-center justify-center gap-2">
              <i data-lucide="book-open" class="w-4 h-4 text-purple-700"></i>
              <span>Lihat Katalog &amp; Harga</span>
            </a>
          </div>

          <div class="flex items-center justify-center lg:justify-start gap-4 text-xs text-slate-500 pt-1 font-medium">
            <span>&bull; Min. Order 12 Pcs</span>
            <span>&bull; Kapasitas 10.000 Pcs/Bln</span>
            <span>&bull; Kirim Seluruh Indonesia</span>
          </div>

        </div>

        <!-- Right Hero Visual Showcase (Bersih & Fokus ke Video Workshop) -->
        <div class="lg:col-span-5 relative">
          <div class="relative mx-auto max-w-md lg:max-w-none">
            
            <div class="relative rounded-3xl overflow-hidden border border-slate-200/90 shadow-2xl bg-white p-2.5">
              
              <div class="relative w-full rounded-2xl overflow-hidden bg-slate-950 flex flex-col items-center justify-center min-h-[440px] sm:min-h-[480px]">
                
                <video 
                  id="hero-video-player"
                  class="w-full h-[440px] sm:h-[480px] object-cover rounded-2xl cursor-pointer"
                  autoplay
                  loop 
                  muted 
                  playsinline
                  preload="metadata"
                  src="videos/hero-armey.mp4?v=faststart-1"
                  onclick="toggleHeroVideoPlay()"
                  poster="images/workshop/workshop-embroidery.jpg"
                  data-src="videos/hero-armey.mp4?v=faststart-1">
                </video>

                <button 
                  id="hero-video-play-overlay" 
                  onclick="toggleHeroVideoPlay()" 
                  class="hidden absolute inset-0 z-10 flex items-center justify-center bg-slate-950/30 hover:bg-slate-950/40 transition cursor-pointer group"
                  aria-label="Putar Video">
                  <div class="w-16 h-16 rounded-full bg-purple-600/90 group-hover:bg-purple-600 text-white flex items-center justify-center shadow-2xl shadow-purple-900/60 group-hover:scale-110 transition-transform border-2 border-white/40">
                    <i data-lucide="play" class="w-7 h-7 fill-white translate-x-0.5"></i>
                  </div>
                </button>

                <button 
                  id="video-sound-toggle" 
                  onclick="toggleHeroVideoSound(event)" 
                  style="position: absolute; top: 16px; right: 16px; z-index: 30; background: #0b0f19; border: 2px solid #10b981; box-shadow: 0 8px 24px -2px rgba(0, 0, 0, 0.8), 0 0 14px rgba(16, 185, 129, 0.45);"
                  class="px-4 py-2 rounded-full text-white text-xs font-black flex items-center gap-2.5 transition-all hover:scale-105 active:scale-95 cursor-pointer select-none"
                  title="Nyalakan / Matikan Suara Video (ON/OFF)">
                  <span id="sound-status-dot" class="w-2.5 h-2.5 rounded-full bg-emerald-400 shrink-0 animate-pulse" style="box-shadow: 0 0 10px #10b981;"></span>
                  <i id="sound-icon" data-lucide="volume-2" class="w-5 h-5 text-emerald-400 shrink-0" style="stroke-width: 2.5;"></i>
                  <span id="sound-label" class="text-xs font-black tracking-wider uppercase text-white drop-shadow">SUARA: ON</span>
                </button>

                <div id="ig-fallback-container" class="hidden absolute inset-0 bg-slate-950">
                  <iframe 
                    class="w-full h-full border-0 rounded-2xl"
                    src="https://www.instagram.com/reel/Da2T5TuRGtt/embed/"
                    scrolling="no"
                    allowtransparency="true"
                    allow="encrypted-media"
                    title="Video Resmi ARMEY CUSTOM Instagram Reel">
                  </iframe>
                </div>

              </div>
              
              <div class="mt-2.5 p-3 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
                <div class="flex items-center gap-2.5">
                  <button 
                    id="bottom-play-btn"
                    onclick="toggleHeroVideoPlay()"
                    class="w-9 h-9 rounded-xl bg-purple-600 hover:bg-purple-700 text-white flex items-center justify-center font-bold shadow-sm shadow-purple-600/30 transition active:scale-95 cursor-pointer shrink-0"
                    title="Putar/Jeda Video">
                    <i id="bottom-play-icon" data-lucide="pause" class="w-4 h-4 fill-white"></i>
                  </button>
                  <div>
                    <h5 class="text-xs font-bold text-slate-900">Produksi Workshop ARMEY CUSTOM</h5>
                    <p class="text-[10px] text-purple-700 font-semibold">Video Reel Resmi @armey_custom</p>
                  </div>
                </div>
                <div class="flex items-center gap-1.5">
                  <button 
                    id="bottom-sound-btn" 
                    onclick="toggleHeroVideoSound(event)" 
                    style="border-color: #a7f3d0; background-color: #ecfdf5;"
                    class="text-xs font-black text-emerald-700 hover:opacity-90 px-3 py-1.5 rounded-xl border transition flex items-center gap-1.5 shadow-xs cursor-pointer select-none" 
                    title="Nyalakan / Matikan Suara Video (ON/OFF)">
                    <i id="bottom-sound-icon" data-lucide="volume-2" class="w-4 h-4 text-emerald-600 shrink-0" style="stroke-width: 2.5;"></i>
                    <span id="bottom-sound-label" class="font-black text-xs text-emerald-700">SUARA: ON</span>
                  </button>
                  <a href="https://www.instagram.com/reel/Da2T5TuRGtt/" target="_blank" rel="noopener noreferrer" class="text-[11px] font-bold text-slate-700 hover:text-purple-700 bg-white hover:bg-slate-100 px-2.5 py-1.5 rounded-xl border border-slate-200 transition flex items-center gap-1 shadow-2xs">
                    <span>IG</span>
                    <i data-lucide="external-link" class="w-3 h-3 text-purple-600"></i>
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  </section>
`;

// 6 Kategori Unggulan Grid (Clean, punchy, linking directly to katalog.html & playable video modals)
const kategoriUnggulanSection = `
  <!-- ======================================================== -->
  <!-- 4. KATEGORI PRODUK UNGGULAN (RINGKAS & FOKUS KONVERSI)   -->
  <!-- ======================================================== -->
  <section class="py-16 sm:py-24 bg-white border-t border-slate-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div class="max-w-2xl">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-extrabold uppercase tracking-wider mb-3">
            <i data-lucide="sparkles" class="w-3.5 h-3.5 text-purple-600"></i>
            KATALOG PRODUK PILIHAN PABRIK
          </div>
          <h2 class="text-2xl sm:text-4xl font-extrabold text-slate-950 font-heading">
            Lini Produk Paling Populer &amp; Siap Produksi
          </h2>
          <p class="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
            Diproduksi langsung di pabrik sendiri dengan mesin jahit presisi, bordir komputer Tajima 12 kepala, dan bahan kain bersertifikasi resmi. Klik video untuk menonton hasil pengerjaan real-time.
          </p>
        </div>

        <a href="katalog.html" class="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-xs sm:text-sm shadow-md shadow-purple-600/25 transition shrink-0 group">
          <span>Jelajahi Seluruh 84+ Produk</span>
          <span class="group-hover:translate-x-1 transition-transform">&rarr;</span>
        </a>
      </div>

      <!-- 6 Cards Grid (Simplified, Ultra-Professional) -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        
        <!-- Card 1: Kemeja PDH / PDL MPM ULBI -->
        <div class="group rounded-3xl bg-white border border-slate-200/90 hover:border-purple-300 p-5 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
          <div>
            <div onclick="openPortfolioModal(3)" class="aspect-[4/5] sm:aspect-[3/4] rounded-2xl bg-slate-950 overflow-hidden relative mb-4 cursor-pointer group/media shadow-inner">
              <img src="images/portfolio/hd-reel-pdh-ulbi.jpg" alt="Kemeja PDH Custom MPM ULBI" class="w-full h-full object-cover group-hover/media:scale-105 transition-transform duration-500" loading="lazy">
              <span class="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-950/70 backdrop-blur-md text-white font-bold text-[10px] tracking-wide uppercase border border-white/10 z-10 shadow-xs">Kemeja PDH</span>
              <div class="absolute inset-0 bg-slate-950/20 group-hover/media:bg-slate-950/40 transition-colors flex items-center justify-center">
                <div class="w-14 h-14 rounded-full bg-white/95 text-purple-700 shadow-xl flex items-center justify-center transform group-hover/media:scale-110 group-hover/media:bg-purple-600 group-hover/media:text-white transition-all duration-300">
                  <svg class="w-6 h-6 fill-current translate-x-0.5" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                </div>
              </div>
            </div>
            <span class="text-[11px] font-bold text-purple-600 tracking-wider uppercase block mb-1">SERAGAM KANTOR &amp; KAMPUS</span>
            <h3 onclick="openPortfolioModal(3)" class="text-base font-extrabold text-slate-950 font-heading leading-snug group-hover:text-purple-700 transition-colors cursor-pointer line-clamp-1">
              Kemeja PDH Custom MPM ULBI
            </h3>
            <p class="text-xs text-slate-500 mt-1.5 leading-relaxed line-clamp-2">
              Bahan American Drill Charcoal Grey, jahitan stik rantai 3 kuat, bordir komputer Tajima 3 titik presisi tinggi.
            </p>
          </div>
          <div class="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between">
            <div>
              <span class="text-[10px] text-slate-400 font-bold uppercase block tracking-wider leading-none">Mulai Dari</span>
              <span class="text-sm font-extrabold text-slate-950 mt-1 block">Rp 85.000</span>
            </div>
            <button onclick="openPortfolioModal(3)" class="px-4 py-2 rounded-xl bg-purple-50 hover:bg-purple-600 text-purple-700 hover:text-white font-bold text-xs transition-all flex items-center gap-1.5 border border-purple-200/80 group-hover:border-purple-600 cursor-pointer shadow-2xs">
              <span>Lihat Detail</span>
              <svg class="w-3.5 h-3.5 fill-none stroke-current" stroke-width="2.5" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </button>
          </div>
        </div>

        <!-- Card 2: Jas Almamater UNPAM -->
        <div class="group rounded-3xl bg-white border border-slate-200/90 hover:border-purple-300 p-5 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
          <div>
            <div onclick="openPortfolioModal(1)" class="aspect-[4/5] sm:aspect-[3/4] rounded-2xl bg-slate-950 overflow-hidden relative mb-4 cursor-pointer group/media shadow-inner">
              <img src="images/portfolio/hd-reel-jas-unpam.jpg" alt="Jas Almamater Universitas Pamulang" class="w-full h-full object-cover group-hover/media:scale-105 transition-transform duration-500" loading="lazy">
              <span class="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-950/70 backdrop-blur-md text-white font-bold text-[10px] tracking-wide uppercase border border-white/10 z-10 shadow-xs">Jas Almamater</span>
              <div class="absolute inset-0 bg-slate-950/20 group-hover/media:bg-slate-950/40 transition-colors flex items-center justify-center">
                <div class="w-14 h-14 rounded-full bg-white/95 text-purple-700 shadow-xl flex items-center justify-center transform group-hover/media:scale-110 group-hover/media:bg-purple-600 group-hover/media:text-white transition-all duration-300">
                  <svg class="w-6 h-6 fill-current translate-x-0.5" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                </div>
              </div>
            </div>
            <span class="text-[11px] font-bold text-purple-600 tracking-wider uppercase block mb-1">AKADEMIK &amp; FORMAL</span>
            <h3 onclick="openPortfolioModal(1)" class="text-base font-extrabold text-slate-950 font-heading leading-snug group-hover:text-purple-700 transition-colors cursor-pointer line-clamp-1">
              Jas Almamater Universitas Pamulang
            </h3>
            <p class="text-xs text-slate-500 mt-1.5 leading-relaxed line-clamp-2">
              Kain American Drill Grade A (Biru UNPAM), puring dormeuil adem, bordir Tajima presisi, 20.000 Pcs selesai tepat waktu.
            </p>
          </div>
          <div class="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between">
            <div>
              <span class="text-[10px] text-slate-400 font-bold uppercase block tracking-wider leading-none">Mulai Dari</span>
              <span class="text-sm font-extrabold text-slate-950 mt-1 block">Rp 110.000</span>
            </div>
            <button onclick="openPortfolioModal(1)" class="px-4 py-2 rounded-xl bg-purple-50 hover:bg-purple-600 text-purple-700 hover:text-white font-bold text-xs transition-all flex items-center gap-1.5 border border-purple-200/80 group-hover:border-purple-600 cursor-pointer shadow-2xs">
              <span>Lihat Detail</span>
              <svg class="w-3.5 h-3.5 fill-none stroke-current" stroke-width="2.5" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </button>
          </div>
        </div>

        <!-- Card 3: Jaket Varsity Telkom University -->
        <div class="group rounded-3xl bg-white border border-slate-200/90 hover:border-purple-300 p-5 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
          <div>
            <div onclick="openPortfolioModal(6)" class="aspect-[4/5] sm:aspect-[3/4] rounded-2xl bg-slate-950 overflow-hidden relative mb-4 cursor-pointer group/media shadow-inner">
              <img src="images/portfolio/hd-reel-jaket-varsity.jpg" alt="Jaket Varsity Custom Telkom University" class="w-full h-full object-cover group-hover/media:scale-105 transition-transform duration-500" loading="lazy">
              <span class="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-950/70 backdrop-blur-md text-white font-bold text-[10px] tracking-wide uppercase border border-white/10 z-10 shadow-xs">Jaket Varsity</span>
              <div class="absolute inset-0 bg-slate-950/20 group-hover/media:bg-slate-950/40 transition-colors flex items-center justify-center">
                <div class="w-14 h-14 rounded-full bg-white/95 text-purple-700 shadow-xl flex items-center justify-center transform group-hover/media:scale-110 group-hover/media:bg-purple-600 group-hover/media:text-white transition-all duration-300">
                  <svg class="w-6 h-6 fill-current translate-x-0.5" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                </div>
              </div>
            </div>
            <span class="text-[11px] font-bold text-purple-600 tracking-wider uppercase block mb-1">OUTER &amp; ANGKATAN</span>
            <h3 onclick="openPortfolioModal(6)" class="text-base font-extrabold text-slate-950 font-heading leading-snug group-hover:text-purple-700 transition-colors cursor-pointer line-clamp-1">
              Jaket Varsity Custom Telkom University
            </h3>
            <p class="text-xs text-slate-500 mt-1.5 leading-relaxed line-clamp-2">
              Kombinasi wol cotton fleece tebal &amp; kulit sintetis lemas, aplikasi bordir chenille handuk 3D timbul presisi.
            </p>
          </div>
          <div class="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between">
            <div>
              <span class="text-[10px] text-slate-400 font-bold uppercase block tracking-wider leading-none">Mulai Dari</span>
              <span class="text-sm font-extrabold text-slate-950 mt-1 block">Rp 145.000</span>
            </div>
            <button onclick="openPortfolioModal(6)" class="px-4 py-2 rounded-xl bg-purple-50 hover:bg-purple-600 text-purple-700 hover:text-white font-bold text-xs transition-all flex items-center gap-1.5 border border-purple-200/80 group-hover:border-purple-600 cursor-pointer shadow-2xs">
              <span>Lihat Detail</span>
              <svg class="w-3.5 h-3.5 fill-none stroke-current" stroke-width="2.5" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </button>
          </div>
        </div>

        <!-- Card 4: Rompi Waterproof Almuna Crew -->
        <div class="group rounded-3xl bg-white border border-slate-200/90 hover:border-purple-300 p-5 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
          <div>
            <div onclick="openPortfolioModal(4)" class="aspect-[4/5] sm:aspect-[3/4] rounded-2xl bg-slate-950 overflow-hidden relative mb-4 cursor-pointer group/media shadow-inner">
              <img src="images/portfolio/hd-reel-rompi-almunacrew.jpg" alt="Rompi Waterproof Almuna Crew" class="w-full h-full object-cover group-hover/media:scale-105 transition-transform duration-500" loading="lazy">
              <span class="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-950/70 backdrop-blur-md text-white font-bold text-[10px] tracking-wide uppercase border border-white/10 z-10 shadow-xs">Rompi Taktis</span>
              <div class="absolute inset-0 bg-slate-950/20 group-hover/media:bg-slate-950/40 transition-colors flex items-center justify-center">
                <div class="w-14 h-14 rounded-full bg-white/95 text-purple-700 shadow-xl flex items-center justify-center transform group-hover/media:scale-110 group-hover/media:bg-purple-600 group-hover/media:text-white transition-all duration-300">
                  <svg class="w-6 h-6 fill-current translate-x-0.5" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                </div>
              </div>
            </div>
            <span class="text-[11px] font-bold text-purple-600 tracking-wider uppercase block mb-1">OUTDOOR &amp; EVENT</span>
            <h3 onclick="openPortfolioModal(4)" class="text-base font-extrabold text-slate-950 font-heading leading-snug group-hover:text-purple-700 transition-colors cursor-pointer line-clamp-1">
              Rompi Waterproof Almuna Crew
            </h3>
            <p class="text-xs text-slate-500 mt-1.5 leading-relaxed line-clamp-2">
              Bahan Taslan Milky waterproof anti gerimis, furing jaring adem, saku fungsional bertingkat untuk mobilitas kru lapangan.
            </p>
          </div>
          <div class="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between">
            <div>
              <span class="text-[10px] text-slate-400 font-bold uppercase block tracking-wider leading-none">Mulai Dari</span>
              <span class="text-sm font-extrabold text-slate-950 mt-1 block">Rp 115.000</span>
            </div>
            <button onclick="openPortfolioModal(4)" class="px-4 py-2 rounded-xl bg-purple-50 hover:bg-purple-600 text-purple-700 hover:text-white font-bold text-xs transition-all flex items-center gap-1.5 border border-purple-200/80 group-hover:border-purple-600 cursor-pointer shadow-2xs">
              <span>Lihat Detail</span>
              <svg class="w-3.5 h-3.5 fill-none stroke-current" stroke-width="2.5" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </button>
          </div>
        </div>

        <!-- Card 5: Kaus Custom MPK Queforia -->
        <div class="group rounded-3xl bg-white border border-slate-200/90 hover:border-purple-300 p-5 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
          <div>
            <div onclick="openPortfolioModal(9)" class="aspect-[4/5] sm:aspect-[3/4] rounded-2xl bg-slate-950 overflow-hidden relative mb-4 cursor-pointer group/media shadow-inner">
              <img src="images/portfolio/hd-reel-kaos-queforia.jpg" alt="Kaus Custom MPK Queforia" class="w-full h-full object-cover group-hover/media:scale-105 transition-transform duration-500" loading="lazy">
              <span class="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-950/70 backdrop-blur-md text-white font-bold text-[10px] tracking-wide uppercase border border-white/10 z-10 shadow-xs">Kaos Event</span>
              <div class="absolute inset-0 bg-slate-950/20 group-hover/media:bg-slate-950/40 transition-colors flex items-center justify-center">
                <div class="w-14 h-14 rounded-full bg-white/95 text-purple-700 shadow-xl flex items-center justify-center transform group-hover/media:scale-110 group-hover/media:bg-purple-600 group-hover/media:text-white transition-all duration-300">
                  <svg class="w-6 h-6 fill-current translate-x-0.5" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                </div>
              </div>
            </div>
            <span class="text-[11px] font-bold text-purple-600 tracking-wider uppercase block mb-1">EVENT &amp; DISTRO</span>
            <h3 onclick="openPortfolioModal(9)" class="text-base font-extrabold text-slate-950 font-heading leading-snug group-hover:text-purple-700 transition-colors cursor-pointer line-clamp-1">
              Kaus Custom MPK Queforia
            </h3>
            <p class="text-xs text-slate-500 mt-1.5 leading-relaxed line-clamp-2">
              Bahan Cotton Combed 24s reaktif standar distro Bandung, sablon DTF digital full-color tajam elastis tahan cuci puluhan kali.
            </p>
          </div>
          <div class="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between">
            <div>
              <span class="text-[10px] text-slate-400 font-bold uppercase block tracking-wider leading-none">Mulai Dari</span>
              <span class="text-sm font-extrabold text-slate-950 mt-1 block">Rp 55.000</span>
            </div>
            <button onclick="openPortfolioModal(9)" class="px-4 py-2 rounded-xl bg-purple-50 hover:bg-purple-600 text-purple-700 hover:text-white font-bold text-xs transition-all flex items-center gap-1.5 border border-purple-200/80 group-hover:border-purple-600 cursor-pointer shadow-2xs">
              <span>Lihat Detail</span>
              <svg class="w-3.5 h-3.5 fill-none stroke-current" stroke-width="2.5" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </button>
          </div>
        </div>

        <!-- Card 6: Jersey Custom Life Sport Gym -->
        <div class="group rounded-3xl bg-white border border-slate-200/90 hover:border-purple-300 p-5 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
          <div>
            <div onclick="openPortfolioModal(12)" class="aspect-[4/5] sm:aspect-[3/4] rounded-2xl bg-slate-950 overflow-hidden relative mb-4 cursor-pointer group/media shadow-inner">
              <img src="images/portfolio/hd-reel-jersey-lifesport.jpg" alt="Jersey Custom Life Sport Gym" class="w-full h-full object-cover group-hover/media:scale-105 transition-transform duration-500" loading="lazy">
              <span class="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-950/70 backdrop-blur-md text-white font-bold text-[10px] tracking-wide uppercase border border-white/10 z-10 shadow-xs">Jersey Sublim</span>
              <div class="absolute inset-0 bg-slate-950/20 group-hover/media:bg-slate-950/40 transition-colors flex items-center justify-center">
                <div class="w-14 h-14 rounded-full bg-white/95 text-purple-700 shadow-xl flex items-center justify-center transform group-hover/media:scale-110 group-hover/media:bg-purple-600 group-hover/media:text-white transition-all duration-300">
                  <svg class="w-6 h-6 fill-current translate-x-0.5" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                </div>
              </div>
            </div>
            <span class="text-[11px] font-bold text-purple-600 tracking-wider uppercase block mb-1">OLAHRAGA &amp; GYM</span>
            <h3 onclick="openPortfolioModal(12)" class="text-base font-extrabold text-slate-950 font-heading leading-snug group-hover:text-purple-700 transition-colors cursor-pointer line-clamp-1">
              Jersey Custom Life Sport Gym
            </h3>
            <p class="text-xs text-slate-500 mt-1.5 leading-relaxed line-clamp-2">
              Bahan Dryfit Milano berpori sejuk cepat kering, teknologi cetak sublimasi Mimaki warna cerah pekat anti luntur.
            </p>
          </div>
          <div class="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between">
            <div>
              <span class="text-[10px] text-slate-400 font-bold uppercase block tracking-wider leading-none">Mulai Dari</span>
              <span class="text-sm font-extrabold text-slate-950 mt-1 block">Rp 75.000</span>
            </div>
            <button onclick="openPortfolioModal(12)" class="px-4 py-2 rounded-xl bg-purple-50 hover:bg-purple-600 text-purple-700 hover:text-white font-bold text-xs transition-all flex items-center gap-1.5 border border-purple-200/80 group-hover:border-purple-600 cursor-pointer shadow-2xs">
              <span>Lihat Detail</span>
              <svg class="w-3.5 h-3.5 fill-none stroke-current" stroke-width="2.5" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </button>
          </div>
        </div>

      </div>

      <!-- Banner Navigasi ke Katalog Lengkap -->
      <div class="mt-12 p-6 sm:p-8 rounded-3xl bg-slate-900 text-white flex flex-col md:flex-row items-center justify-between gap-6">
        <div class="space-y-1 text-center md:text-left">
          <span class="text-xs font-extrabold text-purple-400 uppercase tracking-wider block">DOKUMEN PRICELIST RESMI</span>
          <h3 class="text-xl sm:text-2xl font-black font-heading text-white">Ingin Melihat Seluruh 84+ Produk &amp; Pricelist Lengkap?</h3>
          <p class="text-xs text-slate-300">Akses katalog digital interaktif dengan filter kategori lengkap, virtual fabric swatch, dan estimasi biaya instan.</p>
        </div>
        <div class="flex items-center gap-3 shrink-0">
          <a href="katalog.html" class="px-6 py-3 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white font-extrabold text-xs sm:text-sm shadow-md transition">
            Buka Halaman Katalog &rarr;
          </a>
        </div>
      </div>

    </div>
  </section>
`;

// Section Keunggulan Workshop Singkat
const keunggulanWorkshopSection = `
  <!-- ======================================================== -->
  <!-- KEUNGGULAN WORKSHOP PABRIK (FOKUS KEUNTUNGAN KONSUMEN)   -->
  <!-- ======================================================== -->
  <section class="py-16 sm:py-20 bg-slate-50 border-t border-slate-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <div class="text-center max-w-3xl mx-auto mb-12">
        <div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-bold uppercase tracking-wider mb-3">
          <i data-lucide="shield-check" class="w-3.5 h-3.5 text-purple-600"></i>
          MENGAPA MEMILIH ARMEY CUSTOM?
        </div>
        <h2 class="text-2xl sm:text-4xl font-bold text-slate-950">
          Standar Produksi Pabrik Tangan Pertama
        </h2>
        <p class="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
          PT ARMEY DIGITAMA NUSANTARA memberikan jaminan kepastian hasil produksi melalui mesin modern dan komitmen garansi resmi.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        <div class="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-3">
          <div class="w-12 h-12 rounded-2xl bg-purple-50 text-purple-700 flex items-center justify-center font-bold text-lg border border-purple-100">
            <i data-lucide="factory" class="w-6 h-6"></i>
          </div>
          <h3 class="text-base font-bold text-slate-950">Pabrik Tangan Pertama</h3>
          <p class="text-xs text-slate-600 leading-relaxed">
            Dikerjakan langsung di workshop konveksi sendiri, harga lebih kompetitif dan transparan tanpa perantara atau calo.
          </p>
        </div>

        <div class="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-3">
          <div class="w-12 h-12 rounded-2xl bg-purple-50 text-purple-700 flex items-center justify-center font-bold text-lg border border-purple-100">
            <i data-lucide="cpu" class="w-6 h-6"></i>
          </div>
          <h3 class="text-base font-bold text-slate-950">Bordir Tajima &amp; Sablon Rapi</h3>
          <p class="text-xs text-slate-600 leading-relaxed">
            Mesin bordir komputer multi-head Tajima dan sablon presisi memastikan kerapatan benang padat dan logo detail tanpa kerut.
          </p>
        </div>

        <div class="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-3">
          <div class="w-12 h-12 rounded-2xl bg-purple-50 text-purple-700 flex items-center justify-center font-bold text-lg border border-purple-100">
            <i data-lucide="file-check-2" class="w-6 h-6"></i>
          </div>
          <h3 class="text-base font-bold text-slate-950">Legalitas PT &amp; Faktur Pajak</h3>
          <p class="text-xs text-slate-600 leading-relaxed">
            Berbadan hukum sah PT ARMEY DIGITAMA NUSANTARA, siap terbitkan invoice resmi dan e-Faktur Pajak PPN untuk kampus &amp; instansi.
          </p>
        </div>

        <div class="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-3">
          <div class="w-12 h-12 rounded-2xl bg-purple-50 text-purple-700 flex items-center justify-center font-bold text-lg border border-purple-100">
            <i data-lucide="shield-alert" class="w-6 h-6"></i>
          </div>
          <h3 class="text-base font-bold text-slate-950">Garansi Retur 100% Ganti</h3>
          <p class="text-xs text-slate-600 leading-relaxed">
            Setiap produk yang tidak sesuai lembar pesanan atau terdapat cacat produksi langsung diganti 100% tanpa biaya tambahan.
          </p>
        </div>

      </div>

      <!-- Link to Portofolio -->
      <div class="mt-10 text-center">
        <a href="portofolio.html" class="inline-flex items-center gap-2 text-xs font-bold text-purple-700 hover:text-purple-900 bg-purple-50 hover:bg-purple-100 px-5 py-2.5 rounded-xl border border-purple-200 transition">
          <span>Lihat Video Dokumentasi &amp; Fasilitas Mesin Pabrik</span>
          <span>&rarr;</span>
        </a>
      </div>

    </div>
  </section>
`;

// Section Cara Order Simpel (3 Langkah Praktis Pemesanan Seragam)
const secCaraOrderSimpel = `
  <!-- ======================================================== -->
  <!-- CARA ORDER SIMPEL (3 LANGKAH MUDAH PEMESANAN SERAGAM)     -->
  <!-- ======================================================== -->
  <section class="py-16 sm:py-20 bg-slate-50 border-t border-slate-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <div class="text-center max-w-2xl mx-auto mb-12">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-bold uppercase tracking-wider mb-3">
          <i data-lucide="check-circle" class="w-3.5 h-3.5 text-purple-600"></i>
          ALUR PEMESANAN PRAKTIS
        </div>
        <h2 class="text-2xl sm:text-4xl font-bold text-slate-950">
          Cara Pesan Seragam di ARMEY CUSTOM
        </h2>
        <p class="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
          Proses pemesanan mudah dan transparan hanya dalam 3 langkah tanpa ribet.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        
        <!-- Step 1 -->
        <div class="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/90 shadow-2xs relative">
          <div class="w-12 h-12 rounded-2xl bg-purple-100 text-purple-700 font-bold flex items-center justify-center mb-5 text-lg border border-purple-200/60">
            1
          </div>
          <h3 class="text-base sm:text-lg font-bold text-slate-950 mb-2">Konsultasi &amp; Kirim Desain</h3>
          <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Hubungi admin WhatsApp kami dan sampaikan jenis seragam, jumlah order, serta logo/konsep desain Anda. Tim kami siap membuatkan visual mockup gratis.
          </p>
        </div>

        <!-- Step 2 -->
        <div class="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/90 shadow-2xs relative">
          <div class="w-12 h-12 rounded-2xl bg-purple-100 text-purple-700 font-bold flex items-center justify-center mb-5 text-lg border border-purple-200/60">
            2
          </div>
          <h3 class="text-base sm:text-lg font-bold text-slate-950 mb-2">Persetujuan Mockup &amp; DP</h3>
          <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Setelah rincian harga, bahan kain, dan desain mockup disetujui resmi, pembayaran DP dilakukan agar pesanan langsung masuk antrean potong dan bordir workshop.
          </p>
        </div>

        <!-- Step 3 -->
        <div class="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/90 shadow-2xs relative">
          <div class="w-12 h-12 rounded-2xl bg-purple-100 text-purple-700 font-bold flex items-center justify-center mb-5 text-lg border border-purple-200/60">
            3
          </div>
          <h3 class="text-base sm:text-lg font-bold text-slate-950 mb-2">Produksi &amp; Kirim ke Alamat</h3>
          <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Seragam Anda diproduksi dengan quality control ketat. Setelah selesai dan pelunasan, pesanan dipacking rapi dan dikirim aman ke alamat Anda di mana pun.
          </p>
        </div>

      </div>

      <div class="mt-10 text-center">
        <button onclick="openWhatsAppModal()" class="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-purple-700 hover:bg-purple-800 text-white text-xs sm:text-sm font-bold transition shadow-md shadow-purple-700/20 cursor-pointer">
          <i data-lucide="message-square" class="w-4 h-4"></i>
          <span>Mulai Konsultasi Desain Sekarang (Gratis)</span>
        </button>
      </div>

    </div>
  </section>
`;

// SPK Tracker Fast Section for Homepage (Clean & Professional Slate Card)
const spkTrackerFastSection = `
  <!-- ======================================================== -->
  <!-- SPK TRACKER CEPAT (HOMEPAGE COMPACT MODULE)              -->
  <!-- ======================================================== -->
  <section class="py-14 sm:py-16 bg-white border-t border-slate-200 relative overflow-hidden">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      
      <div class="p-8 sm:p-10 rounded-3xl bg-slate-900 text-white shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8">
        
        <div class="lg:w-7/12 space-y-3 text-center lg:text-left">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-purple-300 text-xs font-bold uppercase tracking-wide">
            <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
            <span>Layanan Transparansi Order</span>
          </div>
          <h2 class="text-2xl sm:text-3xl font-bold text-white">
            Pantau Status Produksi Pesanan Anda
          </h2>
          <p class="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl">
            Sudah memesan seragam di ARMEY? Masukkan nomor SPK Anda (contoh: SPK-202610-001) untuk melihat posisi pengerjaan secara transparan.
          </p>
        </div>

        <div class="lg:w-5/12 w-full space-y-2">
          <div class="flex items-center gap-2 bg-white/10 p-2 rounded-2xl border border-white/20 focus-within:border-purple-400 focus-within:ring-2 focus-within:ring-purple-500/30">
            <div class="pl-2 text-purple-300">
              <i data-lucide="barcode" class="w-5 h-5"></i>
            </div>
            <input 
              type="text" 
              id="home-spk-search-input" 
              placeholder="Contoh: SPK-202610-001" 
              class="w-full bg-transparent px-2.5 py-2 text-white placeholder-slate-400 text-xs sm:text-sm focus:outline-none"
              onkeydown="if(event.key === 'Enter') { triggerHomeSpkSearch(); }"
            >
            <button 
              type="button" 
              id="home-spk-search-btn"
              onclick="triggerHomeSpkSearch()"
              class="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs transition shrink-0 cursor-pointer flex items-center gap-1.5"
            >
              <span>Lacak</span>
              <span>&rarr;</span>
            </button>
          </div>
          <div class="flex items-center justify-between text-[11px] text-slate-400 px-1">
            <span>Privasi data order terjamin</span>
            <button type="button" onclick="showDemoSpkModal('SPK-202610-001')" class="underline hover:text-white font-bold cursor-pointer text-purple-300">
              Coba SPK Contoh &rarr;
            </button>
          </div>
        </div>

      </div>

    </div>
  </section>

  <script>
    function triggerHomeSpkSearch() {
      var input = document.getElementById('home-spk-search-input');
      var val = input ? input.value.trim().toUpperCase() : '';
      if (!val) {
        val = 'SPK-202610-001';
      }
      if (typeof openSpkModal === 'function') {
        openSpkModal(val);
      } else {
        window.location.href = 'lacak-spk.html?spk=' + encodeURIComponent(val);
      }
    }
  </script>
`;

const homeEventCardsHtml = eventSponsorshipList.slice(0, 4).map(item => `
  <div class="event-video-card group rounded-3xl bg-white border border-slate-200/90 hover:border-purple-300 p-4 sm:p-5 shadow-2xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between" data-category="${item.category}">
    <div>
      <!-- Video Player Container (Aspect 4/5) -->
      <div class="relative w-full aspect-[4/5] bg-slate-950 rounded-2xl overflow-hidden cursor-pointer select-none mb-4 group/media" onclick="toggleEventVideo(${item.id}, event)">
        <video 
          id="event-video-${item.id}"
          data-id="${item.id}"
          data-start="${item.startTime}"
          data-end="${item.endTime}"
          class="event-video-element w-full h-full object-cover transition-transform duration-500"
          playsinline 
          muted
          loop
          preload="none"
          poster="${item.image}"
          src="${item.videoUrl}">
        </video>

        <!-- Top Badges -->
        <div class="absolute top-3 inset-x-3 flex items-center justify-between z-10 pointer-events-none">
          <span class="px-2.5 py-1 rounded-full bg-slate-950/70 backdrop-blur-md text-white text-[10px] font-bold border border-white/10 flex items-center gap-1.5 shadow-xs">
            <svg class="w-3 h-3 text-amber-400 shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3z"/></svg>
            <span>Official Sponsor</span>
          </span>
          <button 
            type="button"
            onclick="toggleEventAudio(${item.id}, event)"
            id="event-audio-btn-${item.id}"
            class="pointer-events-auto p-1.5 rounded-full bg-slate-950/70 hover:bg-purple-600 text-white backdrop-blur-md border border-white/15 transition cursor-pointer shadow-xs"
            title="Nyalakan/Matikan Suara">
            <span id="event-audio-svg-${item.id}">
              <svg class="w-3.5 h-3.5 fill-none stroke-current" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>
            </span>
          </button>
        </div>

        <!-- Center Play/Pause Vibrant Button Overlay -->
        <div class="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
          <div 
            id="event-center-btn-${item.id}"
            class="w-14 h-14 rounded-full bg-white/95 text-purple-700 backdrop-blur-md flex items-center justify-center transition-all duration-300 transform group-hover/media:scale-110 group-hover/media:bg-purple-600 group-hover/media:text-white shadow-xl shadow-slate-950/40">
            <span id="event-center-svg-${item.id}">
              <svg class="w-6 h-6 fill-current translate-x-0.5" viewBox="0 0 24 24">
                <polygon points="5 3 19 12 5 21 5 3"/>
              </svg>
            </span>
          </div>
        </div>
      </div>

      <!-- Text Information -->
      <div class="space-y-1.5 text-left">
        <div class="flex items-center justify-between gap-1 flex-wrap mb-1">
          <span class="text-[11px] font-bold text-purple-600 tracking-wider uppercase">${item.categoryName}</span>
          <span class="text-[10px] font-semibold text-slate-500">${item.role}</span>
        </div>
        <h3 onclick="openEventModal(${item.id})" class="text-base font-extrabold text-slate-950 font-heading leading-snug group-hover:text-purple-700 transition-colors cursor-pointer line-clamp-2 min-h-[2.75rem]">
          ${item.title}
        </h3>
        <p class="text-[11px] text-slate-500 font-medium flex items-center gap-1 truncate">
          <svg class="w-3 h-3 text-purple-600 shrink-0 fill-none stroke-current" stroke-width="2" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          <span>${item.organizer} • ${item.location}</span>
        </p>
        <div class="mt-2.5 p-2 rounded-xl bg-purple-50/70 border border-purple-100/80 text-[11px] text-purple-900 flex items-center gap-2">
          <div class="w-6 h-6 rounded-lg bg-purple-200/60 text-purple-700 flex items-center justify-center shrink-0">
            <svg class="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3z"/></svg>
          </div>
          <div class="min-w-0">
            <span class="text-[10px] text-purple-600 font-semibold block uppercase leading-none">Dukungan Sponsor</span>
            <span class="font-extrabold text-slate-900 truncate block mt-0.5">${item.qty}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Single Full-Width Clean Action Button -->
    <div class="mt-4 pt-3.5 border-t border-slate-100">
      <button onclick="openEventModal(${item.id})" class="w-full py-2.5 px-3 rounded-xl bg-purple-50 hover:bg-purple-600 text-purple-700 hover:text-white font-bold text-xs transition-all flex items-center justify-center gap-1.5 border border-purple-200/80 group-hover:border-purple-600 cursor-pointer shadow-2xs">
        <svg class="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>
        <span>Tonton Dokumentasi Video</span>
      </button>
    </div>
  </div>
`).join('\n');

const secHomeEventShowcase = `
  <!-- ======================================================== -->
  <!-- EVENT & OFFICIAL SPONSORSHIP SHOWCASE SECTION (BERANDA)  -->
  <!-- ======================================================== -->
  <section id="event-sponsorship-home" class="py-16 sm:py-24 bg-gradient-to-b from-white via-slate-50 to-white border-b border-slate-200 relative overflow-hidden">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      
      <!-- Section Header -->
      <div class="max-w-3xl mx-auto text-center space-y-3 mb-12">
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100 text-purple-800 text-xs font-black uppercase tracking-wider shadow-2xs">
          <svg class="w-4 h-4 text-purple-600" fill="currentColor" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>
          <span>DOKUMENTASI EVENT &amp; OFFICIAL SPONSORSHIP</span>
        </div>
        <h2 class="text-2xl sm:text-4xl font-black text-slate-950 font-heading tracking-tight">
          Kiprah Nyata ARMEY CUSTOM di Berbagai Panggung Event
        </h2>
        <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
          Tonton langsung cuplikan video event kampus, pensi sekolah, dan roadshow komunitas yang kami sponsori. Putar video langsung di website tanpa perlu berpindah aplikasi!
        </p>
      </div>

      <!-- 4 Top Event Video Cards Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        ${homeEventCardsHtml}
      </div>

      <!-- Bottom CTAs -->
      <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
        <a href="event-sponsorship.html" class="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-black text-xs sm:text-sm shadow-xl shadow-purple-600/30 transition flex items-center justify-center gap-2 group cursor-pointer">
          <span>Lihat Semua 10 Video Event &amp; Sponsorship</span>
          <span class="group-hover:translate-x-1 transition-transform">&rarr;</span>
        </a>
        <button onclick="openSponsorshipModal()" class="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-slate-900 font-extrabold text-xs sm:text-sm border-2 border-slate-200 hover:border-purple-300 shadow-sm transition flex items-center justify-center gap-2 cursor-pointer">
          <svg class="w-4 h-4 text-purple-600 fill-currentColor" viewBox="0 0 24 24"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3z"/></svg>
          <span>Ajukan Proposal Sponsorship Event</span>
        </button>
      </div>

    </div>
  </section>
`;

// Final CTA Banner on Homepage (Clean & High-Converting)
const finalCtaBanner = `
  <!-- FINAL CTA BANNER (CONVERSION CLOSER) -->
  <section class="py-16 sm:py-20 bg-purple-900 text-white relative overflow-hidden">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
      <span class="text-xs font-bold uppercase tracking-widest text-purple-200 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 inline-block">
        KONSULTASI GRATIS &amp; PENAWARAN RESMI
      </span>
      <h2 class="text-2xl sm:text-4xl font-bold text-white max-w-2xl mx-auto leading-tight">
        Siap Mewujudkan Seragam Terbaik untuk Tim Anda?
      </h2>
      <p class="text-xs sm:text-sm text-purple-100 max-w-xl mx-auto leading-relaxed">
        Diskusikan desain mockup gratis, rekomendasi bahan kain, serta simulasi harga terbaik bersama tim representatif resmi ARMEY CUSTOM hari ini.
      </p>
      <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
        <button onclick="openWhatsAppModal()" class="px-7 py-3.5 rounded-2xl bg-white hover:bg-slate-100 text-purple-950 font-bold text-xs sm:text-sm shadow-xl flex items-center gap-2 transition hover:-translate-y-0.5 cursor-pointer">
          <svg class="w-4 h-4 fill-purple-950 shrink-0" width="16" height="16" viewBox="0 0 24 24"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm.01 1.67c2.2 0 4.26.86 5.82 2.41a8.17 8.17 0 012.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.17 8.17 0 01-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24zm4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.25-1.49-1.4-1.74-.14-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.13-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.34-.76-1.84-.2-.49-.4-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.11-.22-.18-.47-.31z"/></svg>
          <span>Chat WhatsApp Admin (Fast Response)</span>
        </button>
        <a href="katalog.html" class="px-6 py-3.5 rounded-2xl bg-purple-800/80 hover:bg-purple-800 text-white font-bold text-xs sm:text-sm border border-purple-400/40 transition flex items-center gap-2">
          <i data-lucide="book-open" class="w-4 h-4"></i>
          <span>Lihat Katalog Produk &rarr;</span>
        </a>
      </div>
    </div>
  </section>
`;

const homeDeepLinkScript = `
  <script>
    (function() {
      var urlParams = new URLSearchParams(window.location.search);
      var page = urlParams.get('page');
      if (page) {
        var pageMap = {
          'katalog': 'katalog.html',
          'kalkulator': 'pemesanan.html',
          'pemesanan': 'pemesanan.html',
          'promo': 'pemesanan.html#promo-resmi',
          'portofolio': 'portofolio.html',
          'promo': 'katalog.html#promo-resmi',
          'spk': 'lacak-spk.html',
          'sop': 'cara-order.html',
          'kontak': 'kontak.html',
          'lokasi': 'kontak.html',
          'mitra': 'https://app.armeycustom.my.id/reseller'
        };
        if (pageMap[page]) {
          window.location.replace(pageMap[page]);
        }
      }
      if (typeof window.initHeroVideo === 'function') {
        window.initHeroVideo();
      }
    })();
  </script>
`;

const htmlHome = [
  buildHead(
    'Konveksi Bandung Terpercaya & Pabrik Seragam Custom | ARMEY CUSTOM',
    'Vendor konveksi Bandung terpercaya untuk kemeja PDH/PDL, polo shirt, kaos distro, jaket varsity, rompi K3, dan jersey printing PT ARMEY DIGITAMA NUSANTARA. Minimal order 12 pcs, gratis desain & garansi tepat waktu.',
    'index.html'
  ),
  buildHeader('home'),
  heroSection,
  keunggulanWorkshopSection,
  kategoriUnggulanSection,
  secCaraOrderSimpel,
  secKlienTestimoni,
  secHomeEventShowcase,
  spkTrackerFastSection,
  finalCtaBanner,
  buildFooter(),
  buildFloatingToolsAndModals({ portfolioModal: true, spkModal: true }),
  buildScripts(),
  homeDeepLinkScript
].join('\n');

fs.writeFileSync(path.join(ROOT, 'index.html'), htmlHome, 'utf8');
console.log('index.html written successfully!');

console.log('ALL 6 PAGES SUCCESSFULLY BUILT!');
