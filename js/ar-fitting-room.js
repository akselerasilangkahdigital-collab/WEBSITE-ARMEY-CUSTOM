/**
 * ARMEY CUSTOM - 3D TABLETOP WEBXR AR ENGINE
 * PT ARMEY DIGITAMA NUSANTARA - WWW.ARMEYCUSTOM.COM
 * 
 * Features:
 * 1. Google WebXR Scene Viewer & Apple Quick Look 3D AR in Physical Space
 * 2. Embedded 3D Model Viewer with 360° Turntable & Zoom
 * 3. Native AR 1:1 Scale Tabletop & Floor Projection
 */

(function () {
  'use strict';

  // Inject AR Modal Markup into DOM
  function injectARModal() {
    if (document.getElementById('ar-fitting-modal')) return;

    const modalHTML = `
      <div id="ar-fitting-modal" class="fixed inset-0 z-50 hidden items-center justify-center bg-slate-950/85 backdrop-blur-md p-3 sm:p-6 overflow-y-auto animate-fadeIn">
        <div class="relative w-full max-w-2xl bg-slate-900 border border-purple-500/40 rounded-3xl shadow-2xl overflow-hidden flex flex-col text-white">
          
          <!-- Header Modal -->
          <div class="px-5 py-4 border-b border-purple-900/50 bg-slate-950/70 flex items-center justify-between shrink-0">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-2xl bg-gradient-to-tr from-purple-600 via-pink-600 to-indigo-600 flex items-center justify-center p-2 shadow-lg shadow-purple-600/40">
                <i data-lucide="scan" class="w-5 h-5 text-amber-300"></i>
              </div>
              <div>
                <div class="flex items-center gap-2">
                  <h3 class="font-extrabold text-sm sm:text-base tracking-wide text-white">ARMEY 3D AR RUANGAN NYATA</h3>
                  <span class="text-[9px] font-black uppercase px-2 py-0.5 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950">WebXR & ARCore</span>
                </div>
                <p class="text-[11px] text-purple-300">Proyeksikan Seragam 3D ARMEY Langsung di Meja / Lantai Ruangan Anda</p>
              </div>
            </div>

            <!-- Close Button -->
            <button onclick="closeARFittingModal()" class="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition cursor-pointer" aria-label="Tutup AR">
              <i data-lucide="x" class="w-5 h-5"></i>
            </button>
          </div>

          <!-- Body Content Area: 3D AR Tabletop View -->
          <div class="p-4 sm:p-6 space-y-4">
            <div class="space-y-1 text-center">
              <h4 class="font-extrabold text-base sm:text-lg text-white">Model 3D Seragam ARMEY Presisi Skala 1:1</h4>
              <p class="text-xs text-slate-300 max-w-md mx-auto">
                Buka di HP Android / iPhone untuk memunculkan seragam ini berdiri nyata di atas meja atau ruangan Anda.
              </p>
            </div>

            <!-- Google Model-Viewer Canvas with Built-In Native AR -->
            <div class="relative w-full h-[380px] sm:h-[440px] rounded-2xl bg-gradient-to-b from-slate-900 via-purple-950/20 to-slate-950 overflow-hidden border border-purple-500/30 flex items-center justify-center shadow-inner">
              <model-viewer
                id="ar-3d-model-viewer"
                src="models/3d/shirt_baked.glb"
                poster="images/catalog/kaos-oblong.jpg"
                loading="eager"
                reveal="auto"
                alt="Model Seragam 3D ARMEY CUSTOM"
                shadow-intensity="1.5"
                camera-controls
                auto-rotate
                auto-rotate-delay="500"
                rotation-per-second="25deg"
                ar
                ar-modes="webxr scene-viewer quick-look"
                class="w-full h-full"
                style="--poster-color: transparent;">
                
                <!-- Custom Native AR Trigger Button -->
                <button slot="ar-button" class="absolute bottom-5 left-1/2 -translate-x-1/2 px-6 py-3.5 rounded-full bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-black text-xs flex items-center gap-2 shadow-2xl shadow-purple-950 border border-white/40 cursor-pointer animate-pulse transition-all">
                  <i data-lucide="box" class="w-4 h-4 text-amber-300"></i>
                  <span>AKTIFKAN KAMERA AR DI RUANGAN</span>
                </button>

              </model-viewer>
            </div>

            <!-- Petunjuk Penggunaan di HP / Laptop -->
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
              <div class="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                <span class="text-purple-400 font-bold text-xs">📱 Di HP Android / iOS:</span>
                <p class="text-[11px] text-slate-400 mt-1">Klik tombol ungu untuk menempatkan seragam 3D di meja via kamera AR bawaan ponsel.</p>
              </div>
              <div class="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                <span class="text-amber-400 font-bold text-xs">💻 Di Laptop / PC:</span>
                <p class="text-[11px] text-slate-400 mt-1">Gunakan mouse drag untuk memutar 360° & scroll untuk zoom detail serat kain.</p>
              </div>
              <div class="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                <span class="text-emerald-400 font-bold text-xs">🔍 Skala Nyata 1:1:</span>
                <p class="text-[11px] text-slate-400 mt-1">Dimensi seragam akurat sesuai pola standar konveksi resmi ARMEY CUSTOM.</p>
              </div>
            </div>

            <!-- Hubungi Sales / Konsultasi -->
            <div class="pt-2 text-center">
              <button onclick="closeARFittingModal(); openWhatsAppModal();" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs shadow-md shadow-emerald-950 transition cursor-pointer">
                <svg class="w-4 h-4 fill-white shrink-0" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm.01 1.67c2.2 0 4.26.86 5.82 2.41a8.17 8.17 0 012.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.17 8.17 0 01-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24zm4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.25-1.49-1.4-1.74-.14-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.13-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.34-.76-1.84-.2-.49-.4-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.11-.22-.18-.47-.31z"/></svg>
                <span>Konsultasikan Pembuatan Seragam Ini ke CS WhatsApp</span>
              </button>
            </div>

          </div>

        </div>
      </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }

  // Global Modal Open / Close Handlers
  window.openARFittingModal = function (mode = 'tabletop') {
    injectARModal();
    const modal = document.getElementById('ar-fitting-modal');
    if (!modal) return;

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    if (typeof lucide !== 'undefined') lucide.createIcons();
  };

  window.closeARFittingModal = function () {
    const modal = document.getElementById('ar-fitting-modal');
    if (modal) {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }
  };

  // Initialize on Load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectARModal);
  } else {
    injectARModal();
  }

})();
