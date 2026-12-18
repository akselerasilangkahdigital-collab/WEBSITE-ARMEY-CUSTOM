/**
 * ARMEY CUSTOM - MASTER DATA PROMO & VOUCHER KAMPANYE
 * PT ARMEY DIGITAMA NUSANTARA
 * 
 * Sinkronisasi otomatis dengan Dashboard Marketing ERP
 */

(function () {
  'use strict';

  const STORAGE_KEY = 'armey_promo_vouchers_config';

  const DEFAULT_PROMOS = [
    {
      code: "ARMEYFREEONGKIR",
      name: "Gratis Ongkos Kirim 100% Seluruh Indonesia",
      type: "FREE_SHIPPING",
      discountPercent: 0,
      discountAmount: 0,
      minOrderPcs: 24,
      badge: "GRATIS ONGKIR SE-INDONESIA",
      badgeColor: "emerald",
      icon: "truck",
      description: "Subsidi ongkir penuh (Rp 0) ke seluruh wilayah Indonesia & semua ekspedisi kargo pilihan.",
      terms: "Minimal pemesanan 24 pcs semua lini produk garmen.",
      validUntil: "31 Des 2026",
      isActive: true,
      showOnWebsite: true,
      isFeatured: true
    },
    {
      code: "ARMEYPROMOSPECIAL",
      name: "Promo Spesial Diskon 5% Semua Garmen",
      type: "PERCENT_DISCOUNT",
      discountPercent: 5,
      discountAmount: 0,
      minOrderPcs: 12,
      badge: "DISKON 5% ALL PRODUK",
      badgeColor: "purple",
      icon: "percent",
      description: "Potongan langsung 5% dari total nilai tagihan produksi konveksi & garmen resmi pabrik.",
      terms: "Berlaku untuk Kaos, Kemeja PDH, Polo, Rompi, Hoodie & Jersey.",
      validUntil: "31 Des 2026",
      isActive: true,
      showOnWebsite: true,
      isFeatured: true
    },
    {
      code: "ARMEYKAMPUSMERDEKA",
      name: "Cashback Rp 250.000 Organisasi Kampus & Sekolah",
      type: "FIXED_DISCOUNT",
      discountPercent: 0,
      discountAmount: 250000,
      minOrderPcs: 30,
      badge: "CASHBACK RP 250.000",
      badgeColor: "amber",
      icon: "graduation-cap",
      description: "Apresiasi khusus pesanan Jas Almamater, Kemeja Himpunan (BEM/HMJ), dan Rompi Angkatan.",
      terms: "Minimal 30 pcs, sertakan nama kampus/organisasi saat konfirmasi CS.",
      validUntil: "31 Des 2026",
      isActive: true,
      showOnWebsite: true,
      isFeatured: true
    },
    {
      code: "ARMEYREPEATORDER",
      name: "Diskon Konsumen Loyal Repeat Order 1.5%",
      type: "PERCENT_DISCOUNT",
      discountPercent: 1.5,
      discountAmount: 0,
      minOrderPcs: 12,
      badge: "REPEAT ORDER 1.5%",
      badgeColor: "blue",
      icon: "refresh-cw",
      description: "Diskon khusus tambahan bagi pelanggan setia yang melakukan pemesanan ulang (repeat order).",
      terms: "Cukup sebutkan nomor SPK atau nama instansi pesanan sebelumnya ke admin.",
      validUntil: "31 Des 2026",
      isActive: true,
      showOnWebsite: true,
      isFeatured: false
    },
    {
      code: "ARMEYFLASHSALE",
      name: "Mega Rombongan Cashback Rp 500.000",
      type: "FIXED_DISCOUNT",
      discountPercent: 0,
      discountAmount: 500000,
      minOrderPcs: 100,
      badge: "CASHBACK RP 500.000",
      badgeColor: "rose",
      icon: "flame",
      description: "Potongan harga fantastis untuk tender perusahaan, event olahraga akbar, atau seragam pabrik.",
      terms: "Minimal order 100 pcs untuk semua lini produk garmen.",
      validUntil: "31 Des 2026",
      isActive: true,
      showOnWebsite: true,
      isFeatured: true
    }
  ];

  window.ARMEY_PROMOS_DATA = {
    getAll: function () {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed) && parsed.length > 0) {
            // Gabungkan status aktif dari localStorage
            return DEFAULT_PROMOS.map(def => {
              const found = parsed.find(p => p.code === def.code);
              return found ? { ...def, ...found } : def;
            });
          }
        }
      } catch (e) {
        console.warn('Gagal memuat promo lokal:', e);
      }
      return DEFAULT_PROMOS;
    },

    getWebsitePromos: function () {
      return this.getAll().filter(p => p.isActive !== false && p.showOnWebsite !== false);
    },

    getByCode: function (code) {
      if (!code) return null;
      const clean = code.trim().toUpperCase();
      return this.getAll().find(p => p.code.toUpperCase() === clean);
    }
  };

  // Render Kartu Promo di Halaman Web
  window.renderArmeyWebsitePromos = function () {
    const container = document.getElementById('promo-cards-container');
    const tickerText = document.getElementById('top-promo-ticker-text');
    const promos = window.ARMEY_PROMOS_DATA.getWebsitePromos();

    // 1. Update Ticker Teks di Baris Teratas
    if (tickerText && promos.length > 0) {
      const featured = promos.find(p => p.isFeatured) || promos[0];
      tickerText.innerHTML = `
        <span class="inline-flex items-center gap-1.5 font-bold text-amber-300">
          <i data-lucide="sparkles" class="w-3.5 h-3.5 animate-pulse text-amber-400"></i>
          <span>PROMO SPESIAL:</span>
        </span>
        <span class="font-semibold text-slate-100">${featured.name}</span>
        <span class="text-purple-300 font-mono font-bold bg-purple-950/80 px-2 py-0.5 rounded border border-purple-500/40">KODE: ${featured.code}</span>
        <button onclick="copyPromoCode('${featured.code}', this)" class="underline text-amber-300 hover:text-white font-bold ml-1 cursor-pointer">Salin Kode</button>
      `;
    }

    // 2. Update Grid Kartu Promo
    if (!container) return;

    if (promos.length === 0) {
      container.innerHTML = `
        <div class="col-span-full py-8 text-center text-slate-400 text-xs font-medium">
          Saat ini belum ada promo aktif. Silakan hubungi admin CS kami untuk penawaran khusus rombongan.
        </div>
      `;
      return;
    }

    const badgeColorMap = {
      emerald: {
        bg: 'from-emerald-500/10 via-emerald-500/5 to-transparent',
        border: 'border-emerald-500/30 hover:border-emerald-400',
        badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
        icon: 'text-emerald-400 bg-emerald-500/20 border-emerald-500/30',
        btn: 'bg-emerald-600 hover:bg-emerald-500 text-white'
      },
      purple: {
        bg: 'from-purple-500/10 via-purple-500/5 to-transparent',
        border: 'border-purple-500/30 hover:border-purple-400',
        badge: 'bg-purple-500/20 text-purple-300 border-purple-500/40',
        icon: 'text-purple-400 bg-purple-500/20 border-purple-500/30',
        btn: 'bg-purple-600 hover:bg-purple-500 text-white'
      },
      amber: {
        bg: 'from-amber-500/10 via-amber-500/5 to-transparent',
        border: 'border-amber-500/30 hover:border-amber-400',
        badge: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
        icon: 'text-amber-400 bg-amber-500/20 border-amber-500/30',
        btn: 'bg-amber-600 hover:bg-amber-500 text-white'
      },
      blue: {
        bg: 'from-blue-500/10 via-blue-500/5 to-transparent',
        border: 'border-blue-500/30 hover:border-blue-400',
        badge: 'bg-blue-500/20 text-blue-300 border-blue-500/40',
        icon: 'text-blue-400 bg-blue-500/20 border-blue-500/30',
        btn: 'bg-blue-600 hover:bg-blue-500 text-white'
      },
      rose: {
        bg: 'from-rose-500/10 via-rose-500/5 to-transparent',
        border: 'border-rose-500/30 hover:border-rose-400',
        badge: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
        icon: 'text-rose-400 bg-rose-500/20 border-rose-500/30',
        btn: 'bg-rose-600 hover:bg-rose-500 text-white'
      }
    };

    let html = '';
    promos.forEach((p) => {
      html += `
        <div class="relative bg-white rounded-3xl p-6 border border-slate-200/90 shadow-2xs hover:shadow-xl hover:border-purple-300 transition-all duration-300 flex flex-col justify-between group overflow-hidden">
          
          <div>
            <!-- Top Badges -->
            <div class="flex items-center justify-between gap-2 mb-3">
              <span class="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-purple-50 text-purple-700 border border-purple-200/80 flex items-center gap-1.5 shadow-2xs">
                <span class="w-1.5 h-1.5 rounded-full bg-purple-600"></span>
                <span>${p.badge}</span>
              </span>
              <span class="text-[10px] text-slate-400 font-medium flex items-center gap-1">
                <i data-lucide="clock" class="w-3 h-3 text-slate-400"></i>
                <span>s/d ${p.validUntil}</span>
              </span>
            </div>

            <!-- Title & Description -->
            <h4 class="text-base font-bold text-slate-950 tracking-tight mb-2 group-hover:text-purple-700 transition">
              ${p.name}
            </h4>
            <p class="text-xs text-slate-600 leading-relaxed mb-4 font-normal">
              ${p.description}
            </p>

            <!-- Terms Requirement -->
            <div class="p-3 rounded-2xl bg-slate-50 border border-slate-200/80 mb-5 text-[11px] text-slate-500 flex items-start gap-2">
              <i data-lucide="info" class="w-3.5 h-3.5 text-purple-600 shrink-0 mt-0.5"></i>
              <span>${p.terms}</span>
            </div>
          </div>

          <!-- Coupon Code & Action Box -->
          <div class="pt-4 border-t border-slate-100 space-y-2.5">
            <div class="flex items-center justify-between gap-2 bg-slate-50 p-1.5 rounded-2xl border border-slate-200/80">
              <div class="px-3 py-1 text-xs font-mono font-bold text-slate-900 tracking-wider">
                ${p.code}
              </div>
              <button onclick="copyPromoCode('${p.code}', this)" class="px-3 py-1.5 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-700 hover:text-purple-900 text-xs font-bold transition flex items-center gap-1 border border-purple-200/80 cursor-pointer shadow-2xs">
                <i data-lucide="copy" class="w-3.5 h-3.5"></i>
                <span>Salin</span>
              </button>
            </div>

            <button onclick="claimPromoViaWhatsApp('${p.code}', '${p.name}')" class="w-full py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-sm shadow-emerald-600/25 cursor-pointer">
              <svg class="w-4 h-4 fill-white shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm.01 1.67c2.2 0 4.26.86 5.82 2.41a8.17 8.17 0 012.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.17 8.17 0 01-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24zm4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.25-1.49-1.4-1.74-.14-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.13-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.34-.76-1.84-.2-.49-.4-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.11-.22-.18-.47-.31z"/></svg>
              <span>Klaim Voucher via WhatsApp</span>
            </button>
          </div>

        </div>
      `;
    });

    container.innerHTML = html;
    if (typeof lucide !== 'undefined') lucide.createIcons();
  };

  // Helper: Salin Kode Voucher
  window.copyPromoCode = function (code, btnEl) {
    if (!navigator.clipboard) {
      const el = document.createElement('textarea');
      el.value = code;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    } else {
      navigator.clipboard.writeText(code);
    }

    if (btnEl) {
      const origHtml = btnEl.innerHTML;
      btnEl.innerHTML = '<i data-lucide="check" class="w-3 h-3 text-emerald-300"></i><span>Tersalin!</span>';
      btnEl.classList.add('bg-emerald-600');
      if (typeof lucide !== 'undefined') lucide.createIcons();
      setTimeout(() => {
        btnEl.innerHTML = origHtml;
        btnEl.classList.remove('bg-emerald-600');
        if (typeof lucide !== 'undefined') lucide.createIcons();
      }, 2000);
    }

    // Auto-fill ke input voucher di 3D Customizer jika ada
    const vInput = document.getElementById('input-voucher-code');
    if (vInput) {
      vInput.value = code;
    }
  };

  // Helper: Klaim via WhatsApp
  window.claimPromoViaWhatsApp = function (code, promoName) {
    const adminPhone = "6283173103143";
    const msg = `Halo Admin ARMEY CUSTOM,\nSaya melihat promo di www.armeycustom.com:\n\n*Klaim Voucher Promo:* ${code}\n*Nama Promo:* ${promoName}\n\nSaya ingin konsultasi pemesanan garmen/merchandise dan menggunakan voucher promo ini. Mohon info syarat dan penawarannya ya!`;
    const url = `https://wa.me/${adminPhone}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  // Helper: Terapkan ke 3D Customizer
  window.applyPromoToCustomizer = function (code) {
    const vInput = document.getElementById('input-voucher-code');
    const customizerSec = document.getElementById('customizer-3d');
    if (vInput) {
      vInput.value = code;
      if (typeof window.applyVoucherDiscount === 'function') {
        window.applyVoucherDiscount(code);
      }
    }
    if (customizerSec) {
      customizerSec.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Sync Promo dari ERP saat load
  async function fetchLivePromosFromErp() {
    try {
      const res = await fetch('/api/promos', { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        if (data && data.promos && Array.isArray(data.promos)) {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(data.promos));
          window.renderArmeyWebsitePromos();
        }
      }
    } catch (e) {
      // offline fallback
    }
  }

  // Event Listeners
  window.addEventListener('DOMContentLoaded', () => {
    window.renderArmeyWebsitePromos();
    fetchLivePromosFromErp();
  });

  window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_KEY) {
      window.renderArmeyWebsitePromos();
    }
  });

  window.addEventListener('armey-vouchers-updated', () => {
    window.renderArmeyWebsitePromos();
  });

})();
