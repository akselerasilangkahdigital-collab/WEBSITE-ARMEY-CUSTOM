/**
 * Cloudflare Pages Function - Endpoint API Promo & Voucher ARMEY CUSTOM
 * Endpoint: /api/promos
 * Mengambil daftar promo aktif langsung dari ERP atau mengembalikan data promo default resmi.
 */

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
    description: "Subsidi ongkos kirim penuh (Rp 0) ke seluruh wilayah Indonesia & semua ekspedisi kargo pilihan.",
    terms: "Berlaku untuk semua produk konveksi dengan minimal pemesanan 24 pcs.",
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
    description: "Potongan langsung 5% dari total nilai tagihan produksi konveksi & garmen resmi pabrik.",
    terms: "Berlaku untuk Kaos, Kemeja PDH, Polo, Rompi, Hoodie & Jersey sublimasi.",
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
    badge: "POTONGAN RP 250.000",
    badgeColor: "amber",
    description: "Apresiasi khusus pesanan Jas Almamater, Kemeja Himpunan (BEM/HMJ), dan Rompi Angkatan.",
    terms: "Sertakan nama universitas / sekolah saat konfirmasi pesanan ke admin CS.",
    validUntil: "31 Des 2026",
    isActive: true,
    showOnWebsite: true,
    isFeatured: false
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
    description: "Diskon khusus tambahan bagi pelanggan setia yang melakukan pesanan ulang (repeat order).",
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
    description: "Potongan harga fantastis untuk tender perusahaan, event olahraga akbar, atau seragam pabrik.",
    terms: "Minimal order 100 pcs untuk semua lini produk.",
    validUntil: "31 Des 2026",
    isActive: true,
    showOnWebsite: true,
    isFeatured: true
  }
];

export async function onRequestGet(context) {
  const ERP_URL = "https://app.armeycustom.my.id/api/promos";

  try {
    const response = await fetch(ERP_URL, {
      headers: {
        "Accept": "application/json",
        "User-Agent": "ArmeyCustom-Website-Sync/1.0"
      },
      cf: {
        cacheTtl: 60,
        cacheEverything: true
      }
    });

    if (response.ok) {
      const data = await response.json();
      if (data && data.promos && Array.isArray(data.promos)) {
        return new Response(JSON.stringify(data), {
          status: 200,
          headers: {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*",
            "Cache-Control": "public, max-age=60, s-maxage=180"
          }
        });
      }
    }
  } catch (err) {
    // Fallback to default official promos
  }

  return new Response(JSON.stringify({
    success: true,
    source: "default_official",
    promos: DEFAULT_PROMOS
  }), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, max-age=60, s-maxage=300"
    }
  });
}
