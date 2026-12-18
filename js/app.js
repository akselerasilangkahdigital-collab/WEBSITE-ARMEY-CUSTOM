/**
 * ARMEY CUSTOM - PT ARMEY DIGITAMA NUSANTARA
 * Main Application Logic
 * Brand Theme: Royal Violet / Electric Purple & Amber Gold (Senada dengan @armey_custom & ARMEY PRO ERP)
 * - NIB: 2009220008007
 * - Workshop: Jl. Kp Baru No 38, RT/RW 003/005 Kel. Cigending Kec. Ujung Berung Kota Bandung
 * - Head Office: G-land Cilengkrang No B4 Kel Palasari Kec Cibiru Kota Bandung
 * - WA Admin 1: 0821-2563-3154 | WA Admin 2: 0831-7310-3143
 */

// ========================================================
// KONFIGURASI KONEKTOR PORTAL ARMEY CUSTOM PRO ERP
// ========================================================
const ARMEY_ERP_API_CONFIG = {
  USE_LIVE_ERP: false, // Set ke true saat sistem backend live API Anda siap dihubungkan
  API_URL: "https://erp.armeycustom.com/api/v1/orders/track", // Endpoint API ERP ARMEY
  API_KEY: "ARMEY_SECRET_KEY_HERE"
};

// WhatsApp Admin Numbers (Membaca otomatis dari data/website-data.js jika ada)
const WA_ADMIN_1 = (typeof ARMEY_DATA_CONFIG !== 'undefined' && ARMEY_DATA_CONFIG.company?.whatsappAdmin1) 
  ? ARMEY_DATA_CONFIG.company.whatsappAdmin1 
  : "6283173103143"; // Admin 1: 0831-7310-3143
const WA_ADMIN_2 = (typeof ARMEY_DATA_CONFIG !== 'undefined' && ARMEY_DATA_CONFIG.company?.whatsappAdmin2) 
  ? ARMEY_DATA_CONFIG.company.whatsappAdmin2 
  : "6282125633154"; // Admin 2: 0821-2563-3154
const WA_PRIMARY = "6282125633154";

// 1. DATABASE LOKAL / DEMO MOCK ERP ARMEY CUSTOM
const ERP_DATABASE = (typeof ARMEY_DATA_CONFIG !== 'undefined' && ARMEY_DATA_CONFIG.spkOrders) 
  ? ARMEY_DATA_CONFIG.spkOrders 
  : {
  "SPK-ARMEY-2026-001": {
    spkNumber: "SPK-ARMEY-2026-001",
    clientName: "Universitas Pamulang (UNPAM)",
    projectName: "Jas Almamater Mahasiswa Baru",
    category: "Jas Almamater Kampus",
    itemDetails: "Bahan American Drill Grade A + Full Furing Pundak + Kancing Kuningan Berlogo + Bordir Komputer Logo UNPAM",
    quantity: "20.000 Pcs",
    orderDate: "02 Oktober 2026",
    targetDate: "18 Oktober 2026",
    picWorkshop: "Ahmad Fauzi (Supervisor Divisi Formal & Almamater)",
    currentStatusIndex: 4,
    statusText: "Tahap Quality Control & Steam Packing",
    progressPercent: 88,
    courierInfo: "Armada Logistik ARMEY Express (Bandung - Pamulang Tangsel)",
    timeline: [
      { step: "Order & Desain Approval", date: "02 Okt 2026", done: true, desc: "ACC Sampel kain & mock-up 3D desain resmi disetujui Rektorat." },
      { step: "Pengadaan Bahan & Cutting", date: "05 Okt 2026", done: true, desc: "Pemotongan pola CAD presisi tinggi kain American Drill." },
      { step: "Bordir Komputer Tajima", date: "08 Okt 2026", done: true, desc: "Aplikasi bordir logo Universitas Pamulang di dada kiri." },
      { step: "Penjahitan (Assembling)", date: "12 Okt 2026", done: true, desc: "Perakitan kerah jas rever, saku paspol dan pemasangan furing." },
      { step: "Quality Control (QC) & Packing", date: "14 Okt 2026", done: true, active: true, desc: "Steam iron uap, inspeksi kancing kuningan & packing satuan polybag." },
      { step: "Siap Kirim / Di Ekspedisi", date: "Est. 18 Okt 2026", done: false, desc: "Pengantaran langsung ke Kampus Pusat Universitas Pamulang." }
    ]
  },
  "SPK-ARMEY-2026-002": {
    spkNumber: "SPK-ARMEY-2026-002",
    clientName: "PT Baja Multi Nasional",
    projectName: "Rompi Lapangan Pertambangan & Safety K3",
    category: "Rompi Pertambangan Waterproof",
    itemDetails: "Taslan Milky Water Repellent + Scotlight Reflektor 3M + Furing Jaring Breathable + Saku Multi-Pocket",
    quantity: "350 Pcs",
    orderDate: "28 September 2026",
    targetDate: "12 Oktober 2026",
    picWorkshop: "Siti Nurhaliza (Admin Logistik & Ekspedisi)",
    currentStatusIndex: 5,
    statusText: "Pesanan Telah Dikirim (In Transit)",
    progressPercent: 100,
    courierInfo: "JNE Cargo Express (No. Resi: JNE-ARMEY-9844201)",
    timeline: [
      { step: "Order & Desain Approval", date: "28 Sep 2026", done: true, desc: "ACC desain rompi pertambangan dengan pita reflektor 3M." },
      { step: "Pengadaan Bahan & Cutting", date: "30 Sep 2026", done: true, desc: "Bahan Taslan Milky waterproof dipotong sesuai size S - 4XL." },
      { step: "Bordir Komputer Tajima", date: "03 Okt 2026", done: true, desc: "Bordir logo PT Baja Multi Nasional & badge K3 dada kanan." },
      { step: "Penjahitan (Assembling)", date: "07 Okt 2026", done: true, desc: "Pemasangan resleting YKK dan saku bertingkat." },
      { step: "Quality Control (QC) & Packing", date: "10 Okt 2026", done: true, desc: "Uji water-repellent & kekuatan jahitan rompi tambang." },
      { step: "Siap Kirim / Di Ekspedisi", date: "11 Okt 2026", done: true, active: true, desc: "Paket telah diterima kargo dan sedang dikirim ke site project." }
    ]
  },
  "SPK-ARMEY-2026-003": {
    spkNumber: "SPK-ARMEY-2026-003",
    clientName: "Life Sport Gym",
    projectName: "Jersey Custom Full Printing Sublimasi",
    category: "Jersey Printing Olahraga",
    itemDetails: "Dry-Fit Milano Anti-UV + Full Sublimation Printing Mimaki HD + Jahit Overdeck Kumis",
    quantity: "600 Pcs",
    orderDate: "05 Oktober 2026",
    targetDate: "17 Oktober 2026",
    picWorkshop: "Deni Rahardian (Supervisor Divisi Sublim & Jersey)",
    currentStatusIndex: 3,
    statusText: "Proses Penjahitan & Perakitan Komponen",
    progressPercent: 70,
    courierInfo: "Armada Kurir ARMEY Logistics Bandung",
    timeline: [
      { step: "Order & Desain Approval", date: "05 Okt 2026", done: true, desc: "Approval gradasi warna neon & penomoran atlet." },
      { step: "Printing Kertas Sublim", date: "07 Okt 2026", done: true, desc: "Printing menggunakan mesin Mimaki Jepang tinta original." },
      { step: "Heat Transfer Press Roll", date: "10 Okt 2026", done: true, desc: "Penyatuan tinta ke serat kain Milano suhu 200°C." },
      { step: "Penjahitan Overdeck", date: "12 Okt 2026", done: true, active: true, desc: "Penjahitan kerah rib dan sambungan lengan elastis." },
      { step: "Quality Control (QC) & Packing", date: "Est. 15 Okt 2026", done: false, desc: "Pemeriksaan ukuran dan packing satuan ziplock." },
      { step: "Siap Kirim / Di Ekspedisi", date: "Est. 17 Okt 2026", done: false, desc: "Pengiriman langsung ke Management Life Sport Gym." }
    ]
  },
  "SPK-ARMEY-2026-004": {
    spkNumber: "SPK-ARMEY-2026-004",
    clientName: "Telkom University (Physton Tel-U)",
    projectName: "Jaket Korduroi & Varsity Angkatan",
    category: "Jaket Varsity & Korduroi",
    itemDetails: "Kain Corduroy Premium Navy kombinasi Lengan Off-White + Furing Dormeuil + Bordir Chenille Handuk",
    quantity: "280 Pcs",
    orderDate: "04 Oktober 2026",
    targetDate: "19 Oktober 2026",
    picWorkshop: "Budi Santoso (Kepala Lini Produksi Jaket)",
    currentStatusIndex: 2,
    statusText: "Proses Bordir Chenille & Persiapan Jahit",
    progressPercent: 55,
    courierInfo: "Antrean Pengambilan Mandiri di Workshop ARMEY Cigending",
    timeline: [
      { step: "Order & Desain Approval", date: "04 Okt 2026", done: true, desc: "ACC font bordir handuk 3D dan ukuran kancing snap." },
      { step: "Pengadaan Bahan & Cutting", date: "06 Okt 2026", done: true, desc: "Kain corduroy salur dan fleece dipotong presisi." },
      { step: "Bordir Chenille Tajima", date: "09 Okt 2026", done: true, active: true, desc: "Aplikasi bordir handuk timbul huruf angkatan." },
      { step: "Penjahitan (Assembling)", date: "Est. 14 Okt 2026", done: false, desc: "Pemasangan rib kerah, furing satin dormeuil & kancing besi." },
      { step: "Quality Control (QC) & Packing", date: "Est. 17 Okt 2026", done: false, desc: "Pembersihan sisa benang & uji ketahanan kancing snap." },
      { step: "Siap Kirim / Di Ekspedisi", date: "Est. 19 Okt 2026", done: false, desc: "Pengambilan langsung panitia angkatan Tel-U." }
    ]
  },
  "SPK-ARMEY-2026-005": {
    spkNumber: "SPK-ARMEY-2026-005",
    clientName: "MPM ULBI Bandung",
    projectName: "Kemeja PDH Custom Himpunan",
    category: "PDH Jurusan & Himpunan",
    itemDetails: "American Drill Charcoal Grey + Bordir Tajima 3 Titik (Dada Kanan, Dada Kiri, Lengan)",
    quantity: "450 Pcs",
    orderDate: "08 Oktober 2026",
    targetDate: "20 Oktober 2026",
    picWorkshop: "Ahmad Fauzi (Supervisor Finishing & QC)",
    currentStatusIndex: 2,
    statusText: "Proses Bordir Komputer Tajima",
    progressPercent: 48,
    courierInfo: "Kurir ARMEY Express Wilayah Bandung",
    timeline: [
      { step: "Order & Desain Approval", date: "08 Okt 2026", done: true, desc: "ACC pola kemeja PDH dan penempatan nama anggota." },
      { step: "Pengadaan Bahan & Cutting", date: "10 Okt 2026", done: true, desc: "Kain American Drill dipotong dengan pola regular fit." },
      { step: "Bordir Komputer Tajima", date: "11 Okt 2026", done: true, active: true, desc: "Running bordir emblem logo MPM & bendera Indonesia." },
      { step: "Penjahitan (Assembling)", date: "Est. 15 Okt 2026", done: false, desc: "Jahit stik rantai 3 dan kancing bertulang." },
      { step: "Quality Control (QC) & Packing", date: "Est. 18 Okt 2026", done: false, desc: "Steam press uap dan packing ziplock." },
      { step: "Siap Kirim / Di Ekspedisi", date: "Est. 20 Okt 2026", done: false, desc: "Pengantaran langsung ke Kampus ULBI Bandung." }
    ]
  },
  "SPK-ARMEY-2026-006": {
    spkNumber: "SPK-ARMEY-2026-006",
    clientName: "PT Pertamina",
    projectName: "Seragam Kemeja PDH Kerja Lapangan",
    category: "Seragam PDH Korporat",
    itemDetails: "Japan Drill Original Navy Blue + Bordir Komputer Logo Pertamina & Bendera Merah Putih",
    quantity: "600 Pcs",
    orderDate: "03 Oktober 2026",
    targetDate: "16 Oktober 2026",
    picWorkshop: "Ahmad Fauzi (Supervisor Finishing & QC)",
    currentStatusIndex: 4,
    statusText: "Tahap Quality Control & Packing Satuan",
    progressPercent: 90,
    courierInfo: "Armada Khusus Rekanan Ekspedisi BUMN",
    timeline: [
      { step: "Order & Desain Approval", date: "03 Okt 2026", done: true, desc: "Proofing bahan Japan Drill & standar warna korporat." },
      { step: "Pengadaan Bahan & Cutting", date: "05 Okt 2026", done: true, desc: "Cutting pola kemeja PDH lengan panjang." },
      { step: "Bordir Komputer Tajima", date: "08 Okt 2026", done: true, desc: "Bordir logo Pertamina presisi tinggi." },
      { step: "Penjahitan (Assembling)", date: "11 Okt 2026", done: true, desc: "Jahit rantai stik 3 dan ventilasi punggung." },
      { step: "Quality Control (QC) & Packing", date: "14 Okt 2026", done: true, active: true, desc: "Lolos QC 100%, steam ironing & packing." },
      { step: "Siap Kirim / Di Ekspedisi", date: "Est. 16 Okt 2026", done: false, desc: "Pengiriman ke Kantor Pertamina." }
    ]
  }
};

if (typeof window !== 'undefined') {
  window.ERP_DATABASE = ERP_DATABASE;
}

// 2. QUICK ESTIMATOR MASTER DATA (TERINTEGRASI PENUH DENGAN MASTER DATA ERP)
function getEstimatorDiscountMultiplier(qty) {
  if (qty >= 1000) return 0.72; // Diskon 28%
  if (qty >= 500) return 0.78;  // Diskon 22%
  if (qty >= 300) return 0.83;  // Diskon 17%
  if (qty >= 100) return 0.88;  // Diskon 12%
  if (qty >= 50) return 0.94;   // Diskon 6%
  if (qty >= 24) return 1.0;    // Standar MOQ
  return 1.15; // Surcharge di bawah 24 pcs
}

function getEstimatorMasterProducts() {
  const catalogList = (typeof ARMEY_CATALOG_DATABASE !== 'undefined' && ARMEY_CATALOG_DATABASE.length > 0)
    ? ARMEY_CATALOG_DATABASE
    : (typeof ARMEY_CATALOG_DATA !== 'undefined' ? ARMEY_CATALOG_DATA : []);

  const master = {};

  if (catalogList && catalogList.length > 0) {
    catalogList.forEach(item => {
      const defaultMatName = item.material ? item.material.split('/')[0].trim() : "Bahan Standar Pabrik";
      const basePrice = item.priceNum || item.baseSellingPrice || 115000;
      
      let materials = [
        { id: "mat_standard", name: `${defaultMatName} (Standar)`, addPrice: 0 }
      ];

      if (item.category === "konveksi") {
        if (/drill|kemeja|pdh|pdl|workshirt/i.test(item.name)) {
          materials = [
            { id: "drill_am", name: "American Drill 1919 (Standar)", addPrice: 0 },
            { id: "drill_nagoya", name: "Nagoya Drill (Serat Halus & Dingin)", addPrice: 8000 },
            { id: "drill_jp", name: "Japan Drill Original (Tebal & Mewah)", addPrice: 18000 },
            { id: "taipan", name: "Taipan Tropical (Dingin Premium)", addPrice: 25000 },
            { id: "ripstop", name: "Ripstop Tornado Lapangan", addPrice: 20000 }
          ];
        } else if (/rompi|vest/i.test(item.name)) {
          materials = [
            { id: "taslan", name: "Taslan Milky Waterproof (Standar)", addPrice: 0 },
            { id: "drill_vest", name: "American Drill Multi-Pocket", addPrice: 5000 },
            { id: "ripstop_vest", name: "Ripstop Taktikal Lapangan", addPrice: 15000 },
            { id: "cordura", name: "Cordura Heavy Duty Anti-Gores", addPrice: 22000 }
          ];
        } else if (/jaket|varsity|bomber|hoodie/i.test(item.name)) {
          materials = [
            { id: "fleece", name: "Cotton Fleece Taiwan 330gsm (Standar)", addPrice: 0 },
            { id: "corduroy", name: "Corduroy Vintage Ribbed 14-Wale", addPrice: 20000 },
            { id: "taslan_bomber", name: "Taslan Milky Water Repellent", addPrice: 10000 },
            { id: "babyterry", name: "Baby Terry Premium Lembut", addPrice: 5000 }
          ];
        } else if (/almamater|jas|blazer/i.test(item.name)) {
          materials = [
            { id: "drill_alma", name: "American Drill Grade A (Standar UNPAM)", addPrice: 0 },
            { id: "hightwist", name: "High Twist Premium Formal", addPrice: 15000 },
            { id: "taipan_alma", name: "Taipan Tropical Mewah", addPrice: 25000 }
          ];
        } else if (/kaus|kaos|t-shirt|polo/i.test(item.name)) {
          materials = [
            { id: "combed30s", name: "Cotton Combed 30s (Standar)", addPrice: 0 },
            { id: "combed24s", name: "Cotton Combed 24s (Tebal Distro)", addPrice: 4000 },
            { id: "combed20s", name: "Cotton Combed 20s (Heavyweight)", addPrice: 8000 },
            { id: "lacoste", name: "Lacoste CVC Pique (Polo)", addPrice: 12000 }
          ];
        } else {
          materials.push({ id: "mat_premium", name: "Spesifikasi Bahan Premium Grade A", addPrice: 10000 });
        }
      } else if (item.category === "sublim") {
        materials = [
          { id: "milano", name: "Dry-Fit Milano Pori Halus (Standar)", addPrice: 0 },
          { id: "brazil", name: "Dry-Fit Brazil Super Ringan", addPrice: 5000 },
          { id: "anti_uv", name: "Dry-Fit Anti-UV Premium", addPrice: 10000 },
          { id: "bintik", name: "Dry-Fit Bintik Jarum Breathable", addPrice: 7000 }
        ];
      } else { // percetakan / packaging / merchandise
        if (/box|kemasan|packaging|hardbox/i.test(item.name)) {
          materials = [
            { id: "duplex", name: "Duplex 350gr Tebal (Standar)", addPrice: 0 },
            { id: "ivory_food", name: "Ivory Food Grade 300gr + Doff", addPrice: 2500 },
            { id: "kraft", name: "Kraft Brown Ecopack Ramah Lingkungan", addPrice: 1500 },
            { id: "rigid_box", name: "Rigid Hardbox No. 30 Mewah", addPrice: 8000 }
          ];
        } else if (/lanyard|id card/i.test(item.name)) {
          materials = [
            { id: "tissue", name: "Tali Tissue 2cm Halus (Standar)", addPrice: 0 },
            { id: "nylon", name: "Polyester Mengkilap", addPrice: 2000 }
          ];
        } else {
          materials = [
            { id: "standar_cetak", name: `${defaultMatName} (Standar ERP)`, addPrice: 0 },
            { id: "premium_cetak", name: "Material Spesifikasi Khusus Grade A+", addPrice: 3500 }
          ];
        }
      }

      let customizations = [];
      if (item.category === "sublim") {
        customizations = [
          { id: "full_sublim", name: "Full Sublimation Printing Mimaki HD Depan-Belakang", addPrice: 0 },
          { id: "sublim_kerah", name: "Full Sublimation + Kerah Wangky / Shanghai Kancing", addPrice: 12000 },
          { id: "sublim_nama", name: "Full Sublimation + Custom Nama & Nomor Atlet Tiap Pcs", addPrice: 5000 }
        ];
      } else if (/kaus|kaos|t-shirt/i.test(item.name)) {
        customizations = [
          { id: "dtf_a4", name: "Sablon DTF High-Def 1 Titik A4", addPrice: 0 },
          { id: "dtf_a3", name: "Sablon DTF High-Def Depan-Belakang (A3 & Logo)", addPrice: 12000 },
          { id: "plastisol", name: "Sablon Manual Plastisol High Density", addPrice: 15000 },
          { id: "polos", name: "Tanpa Sablon (Kaus Polos)", addPrice: -10000 }
        ];
      } else if (item.category === "konveksi") {
        customizations = [
          { id: "bordir_3", name: "Bordir Komputer Tajima 3 Titik (Dada Kiri, Kanan, Lengan)", addPrice: 0 },
          { id: "bordir_4", name: "Bordir 4 Titik (Dada, 2 Lengan, Punggung Besar)", addPrice: 10000 },
          { id: "bordir_kombinasi", name: "Bordir 4 Titik + Variasi Kombinasi 2 Warna Kain", addPrice: 18000 },
          { id: "bordir_chenille", name: "Bordir Handuk 3D Timbul (Chenille)", addPrice: 20000 },
          { id: "dtf_apparel", name: "Aplikasi Sablon DTF High-Definition", addPrice: 8000 }
        ];
      } else { // percetakan
        customizations = [
          { id: "offset_cmyk", name: "Cetak Full Color Offset Heidelberg CMYK", addPrice: 0 },
          { id: "offset_foil", name: "Cetak Full Color + Hot Stamping Foil Emas/Perak", addPrice: 3500 },
          { id: "emboss", name: "Cetak Full Color + Emboss Timbul 3D", addPrice: 4000 }
        ];
      }

      let leadTimeDays = 10;
      if (item.leadTime) {
        const match = item.leadTime.match(/(\d+)/);
        if (match) leadTimeDays = parseInt(match[1], 10);
      }

      master[item.id] = {
        id: item.id,
        erpId: item.erpId || item.id,
        name: item.name,
        category: item.category,
        categoryName: item.categoryName,
        basePrice: basePrice,
        leadTimeDays: leadTimeDays,
        materials: materials,
        customizations: customizations
      };
    });
  }

  return master;
}

const ESTIMATOR_DATA = {
  getDiscountMultiplier: getEstimatorDiscountMultiplier,
  get products() {
    return getEstimatorMasterProducts();
  }
};

// 3. DATABASE PORTOFOLIO ARMEY CUSTOM (SESUAI DATA RESMI KLIEN)
// Membaca otomatis dari data/website-data.js agar mudah diedit mandiri
const PORTFOLIO_ITEMS = (typeof window !== "undefined" && window.PORTFOLIO_ITEMS && window.PORTFOLIO_ITEMS.length) ? window.PORTFOLIO_ITEMS : ((typeof ARMEY_DATA_CONFIG !== "undefined" && ARMEY_DATA_CONFIG.portfolio) ? ARMEY_DATA_CONFIG.portfolio : [
  {
    "id": 1,
    "title": "Jas Almamater Universitas Pamulang",
    "category": "jas",
    "categoryName": "Jas Almamater",
    "image": "videos/portfolio-1-unpam.jpg",
    "videoUrl": "videos/portfolio-1-unpam.mp4",
    "startTime": 0,
    "endTime": 999,
    "reelId": "DbM2qTPRi-P",
    "reelUrl": "https://www.instagram.com/reel/DbM2qTPRi-P/",
    "views": "34.8K",
    "likes": "2.6K",
    "client": "Universitas Pamulang (UNPAM)",
    "qty": "20.000 Pcs",
    "priceTag": "Start from 115K",
    "material": "American Drill Grade A (Biru UNPAM)",
    "technique": "Bordir Tajima 1 Titik Logo Dada + Kancing Emboss",
    "description": "Video liputan resmi workshop ARMEY CUSTOM memproduksi Jas Almamater Universitas Pamulang (UNPAM) dengan warna biru ikonik, pola formal presisi dan bordir tajima rapi."
  },
  {
    "id": 2,
    "title": "Kemeja Seragam Grand LuxCamp Cikole",
    "category": "pdh",
    "categoryName": "PDH Jurusan & Himpunan",
    "image": "videos/portfolio-2-luxcamp.jpg",
    "videoUrl": "videos/portfolio-2-luxcamp.mp4",
    "startTime": 0,
    "endTime": 999,
    "reelId": "DeTdQEWRmkM",
    "reelUrl": "https://www.instagram.com/reel/DeTdQEWRmkM/",
    "views": "583",
    "likes": "89",
    "client": "Grand LuxCamp Cikole by Horison",
    "qty": "250 Pcs",
    "priceTag": "Start from 95K",
    "material": "Japan Drill Premium",
    "technique": "Bordir Tajima Komputer Dada & Punggung",
    "description": "Produksi kemeja seragam kerja outdoor Grand LuxCamp Cikole berbahan Japan Drill premium dengan aksen kerah oranye dan bordir logo punggung rapi."
  },
  {
    "id": 3,
    "title": "PDH Custom MPM ULBI Bandung",
    "category": "pdh",
    "categoryName": "PDH Jurusan & Himpunan",
    "image": "videos/portfolio-3-ulbi.jpg",
    "videoUrl": "videos/portfolio-3-ulbi.mp4",
    "startTime": 0,
    "endTime": 999,
    "reelId": "DdqDxg6xSGi",
    "reelUrl": "https://www.instagram.com/reel/DdqDxg6xSGi/",
    "views": "1.07K",
    "likes": "142",
    "client": "MPM ULBI Bandung",
    "qty": "450 Pcs",
    "priceTag": "Start from 115K",
    "material": "American Drill Charcoal Grey",
    "technique": "Bordir Tajima 3 Titik Bendera & Logo",
    "description": "Seragam PDH himpunan mahasiswa ULBI Bandung dengan jahitan rantai stik 3 kuat, saku berkancing, dan kain drill adem."
  },
  {
    "id": 4,
    "title": "Rompi Waterproof Almuna Crew",
    "category": "rompi",
    "categoryName": "Rompi Waterproof",
    "image": "videos/portfolio-4-almunacrew.jpg",
    "videoUrl": "videos/portfolio-4-almunacrew.mp4",
    "startTime": 0,
    "endTime": 999,
    "reelId": "DYi4dn2x7le",
    "reelUrl": "https://www.instagram.com/reel/DYi4dn2x7le/",
    "views": "592",
    "likes": "95",
    "client": "Almuna Crew",
    "qty": "320 Pcs",
    "priceTag": "Start from 115K",
    "material": "Taslan Milky Waterproof",
    "technique": "Bordir Logo Dada + Furing Jaring Breathable",
    "description": "Rompi taktis anti gerimis dengan saku fungsional bertingkat dan resleting tahan air untuk kegiatan kru lapangan."
  },
  {
    "id": 5,
    "title": "Jaket Korduroi Vintage Physton Tel-U",
    "category": "jaket",
    "categoryName": "Jaket Varsity & Korduroi",
    "image": "videos/portfolio-5-physton.jpg",
    "videoUrl": "videos/portfolio-5-physton.mp4",
    "startTime": 0,
    "endTime": 999,
    "reelId": "DdVTETozW9V",
    "reelUrl": "https://www.instagram.com/reel/DdVTETozW9V/",
    "views": "912",
    "likes": "128",
    "client": "Physton Telkom University",
    "qty": "280 Pcs",
    "priceTag": "Start from 155K",
    "material": "Corduroy Vintage Ribbed 14-Wale",
    "technique": "Bordir Chenille Handuk 3D + Kancing Logam",
    "description": "Jaket korduroi premium bertekstur salur retro dengan bordir timbul 'WE RISE SO WE GLORY' dan furing dormeuil nyaman."
  },
  {
    "id": 6,
    "title": "Jaket Varsity Custom Telkom University",
    "category": "jaket",
    "categoryName": "Jaket Varsity & Korduroi",
    "image": "videos/portfolio-6-varsity-telu.jpg",
    "videoUrl": "videos/portfolio-6-varsity-telu.mp4",
    "startTime": 0,
    "endTime": 999,
    "reelId": "DdSrITySGuq",
    "reelUrl": "https://www.instagram.com/reel/DdSrITySGuq/",
    "views": "750",
    "likes": "115",
    "client": "Telkom University",
    "qty": "350 Pcs",
    "priceTag": "Start from 165K",
    "material": "Wool Cotton Fleece 330 Gsm & Lengan Kulit Sintetis",
    "technique": "Bordir Chenille Handuk 3D + Kancing Snap Logam",
    "description": "Jaket varsity angkatan kampus dengan kombinasi badan fleece katun tebal, bordir timbul 3D handuk chenille, dan rib leher elastis rapat."
  },
  {
    "id": 7,
    "title": "Rompi Lapangan Tactical Multi-Pocket",
    "category": "rompi",
    "categoryName": "Rompi Waterproof",
    "image": "videos/portfolio-7-tactical.jpg",
    "videoUrl": "videos/portfolio-7-tactical.mp4",
    "startTime": 0,
    "endTime": 999,
    "reelId": "DZe07UtTghr",
    "reelUrl": "https://www.instagram.com/reel/DZe07UtTghr/",
    "views": "634",
    "likes": "87",
    "client": "PT Baja Multi Nasional",
    "qty": "350 Pcs",
    "priceTag": "Start from 115K",
    "material": "Taslan Milky & Twill Drill Kombinasi",
    "technique": "Saku Multi-Pocket Bertingkat + Holder Lanyard ID Card",
    "description": "Rompi dinas lapangan kombinasi saku kargo ganda dan holder gantungan ID card resmi untuk kegiatan staf proyek."
  },
  {
    "id": 8,
    "title": "Rompi Kru Event Musik & Festival",
    "category": "rompi",
    "categoryName": "Rompi Waterproof",
    "image": "videos/portfolio-8-festival.jpg",
    "videoUrl": "videos/portfolio-8-festival.mp4",
    "startTime": 0,
    "endTime": 999,
    "reelId": "DeJ36JSzVpX",
    "reelUrl": "https://www.instagram.com/reel/DeJ36JSzVpX/",
    "views": "1.03K",
    "likes": "168",
    "client": "Bandung Music Festival Crew",
    "qty": "250 Pcs",
    "priceTag": "Start from 110K",
    "material": "Taslan Parasut Anti-Angin & Furing Dacron",
    "technique": "Bordir Tajima Belakang + Saku Depan Fungsional",
    "description": "Rompi kru lapangan festival musik luar ruangan berbobot ringan, tahan terpaan angin malam, dan leluasa untuk mobilitas tinggi."
  },
  {
    "id": 9,
    "title": "Kaos Longsleeve Custom MPK Queforia",
    "category": "kaos",
    "categoryName": "Kaos Custom",
    "image": "videos/portfolio-9-queforia.jpg",
    "videoUrl": "videos/portfolio-9-queforia.mp4",
    "startTime": 0,
    "endTime": 999,
    "reelId": "Dc59xYoztaO",
    "reelUrl": "https://www.instagram.com/reel/Dc59xYoztaO/",
    "views": "554",
    "likes": "76",
    "client": "MPK Queforia",
    "qty": "500 Pcs",
    "priceTag": "Start from 55K",
    "material": "Cotton Combed 24s Reaktif Premium",
    "technique": "Sablon DTF High-Definition Lentur Tahan Cuci",
    "description": "Kaos lengan panjang bahan katun 100% adem lembut tidak gerah dengan sablon grafis warna cerah solid untuk panitia organisasi."
  },
  {
    "id": 10,
    "title": "Rompi Reflektif Safety PT SBB",
    "category": "rompi",
    "categoryName": "Rompi Waterproof",
    "image": "videos/portfolio-10-ptsbb.jpg",
    "videoUrl": "videos/portfolio-10-ptsbb.mp4",
    "startTime": 0,
    "endTime": 999,
    "reelId": "DZ7ap3Lzjus",
    "reelUrl": "https://www.instagram.com/reel/DZ7ap3Lzjus/",
    "views": "678",
    "likes": "94",
    "client": "PT SBB Mitra Mandiri",
    "qty": "400 Pcs",
    "priceTag": "Start from 125K",
    "material": "Polyester Drill High-Visibility + Scotlight 3M",
    "technique": "Reflective Strip 3M Scotchlite + Bordir Tajima",
    "description": "Rompi keselamatan kerja dengan reflektor scotlight standar HSE K3 berdaya pantul tinggi di malam hari untuk keamanan staf operasional."
  },
  {
    "id": 11,
    "title": "Kemeja PDH Kombinasi Batik Eksklusif",
    "category": "pdh",
    "categoryName": "PDH Jurusan & Himpunan",
    "image": "videos/portfolio-11-batik.jpg",
    "videoUrl": "videos/portfolio-11-batik.mp4",
    "startTime": 0,
    "endTime": 999,
    "reelId": "DZrtTH3TGfA",
    "reelUrl": "https://www.instagram.com/reel/DZrtTH3TGfA/",
    "views": "1.04K",
    "likes": "155",
    "client": "Himpunan Mahasiswa & Instansi Resmi",
    "qty": "380 Pcs",
    "priceTag": "Start from 120K",
    "material": "Japan Drill Original x Kain Katun Batik Primisima",
    "technique": "Aksen Kerah & Plaket Batik Simetris + Bordir Tajima",
    "description": "Kemeja dinas harian berkarakter Nusantara dengan kombinasi aksen batik rapi di kerah, plaket kancing, dan saku."
  },
  {
    "id": 12,
    "title": "Jersey Sublimasi Life Sport Full Print",
    "category": "jersey",
    "categoryName": "Jersey Olahraga & E-Sport",
    "image": "videos/portfolio-12-lifesport.jpg",
    "videoUrl": "videos/portfolio-12-lifesport.mp4",
    "startTime": 0,
    "endTime": 999,
    "reelId": "Da2T5TuRGtt",
    "reelUrl": "https://www.instagram.com/reel/Da2T5TuRGtt/",
    "views": "1.8K",
    "likes": "210",
    "client": "Life Sport Club & Komunitas",
    "qty": "350 Pcs",
    "priceTag": "Mulai Rp 75.000",
    "material": "Dryfit Milano / Benzema Berpori Cepat Kering",
    "technique": "Full Print Sublimasi Mimaki High-Definition Anti Luntur",
    "description": "Video produksi Jersey Sublimasi Life Sport dengan teknologi mesin cetak sublimasi Mimaki Jepang. Hasil cetak warna cerah berpori dan tahan cuci berulang kali."
  }
]);

// ==========================================
// PERFORMANCE OPTIMIZATION: ICON SCHEDULER// ==========================================
// PERFORMANCE OPTIMIZATION: ICON SCHEDULER
// Debounces full-DOM Lucide scanning to prevent frame drops & UI freeze
// ==========================================
(function() {
  function hookLucide() {
    if (window.lucide && typeof window.lucide.createIcons === 'function' && !window.lucide._isOptimized) {
      const originalCreateIcons = window.lucide.createIcons.bind(window.lucide);
      let rafId = null;
      window.lucide.createIcons = function(options) {
        if (options && options.root) {
          return originalCreateIcons(options);
        }
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          originalCreateIcons();
        });
      };
      window.lucide._isOptimized = true;
    }
  }

  hookLucide();
  if (typeof window !== 'undefined') {
    window.addEventListener('DOMContentLoaded', hookLucide);
    window.addEventListener('load', hookLucide);
  }
})();

// Global Mobile Menu Toggle with debounce protection and icon state sync
let lastMobileMenuToggle = 0;
window.toggleMobileMenu = function(e) {
  if (e) {
    if (typeof e.preventDefault === 'function') e.preventDefault();
    if (typeof e.stopPropagation === 'function') e.stopPropagation();
  }
  const now = Date.now();
  if (now - lastMobileMenuToggle < 180) return; // Prevent double trigger
  lastMobileMenuToggle = now;

  const menu = document.getElementById("mobile-menu");
  const iconBars = document.getElementById("hamburger-icon-bars");
  const iconClose = document.getElementById("hamburger-icon-close");
  if (menu) {
    const isHidden = menu.classList.contains("hidden");
    if (isHidden) {
      menu.classList.remove("hidden");
      if (iconBars) iconBars.classList.add("hidden");
      if (iconClose) iconClose.classList.remove("hidden");
    } else {
      menu.classList.add("hidden");
      if (iconBars) iconBars.classList.remove("hidden");
      if (iconClose) iconClose.classList.add("hidden");
    }
  }
};

// Initialize on DOM Loaded with Priority Scheduling (Zero Lag First Paint)
document.addEventListener("DOMContentLoaded", () => {
  // 1. Critical above-the-fold modules (instant interaction)
  initLiveCounters();
  initEstimator();
  initSearchSPK();
  initResellerForm();
  initCustomizerEvents();
  initPortfolio();
  initMockupShowcaseSlider();

  // Mobile Menu Binding: close drawer when menu links are tapped
  const mobileMenu = document.getElementById("mobile-menu");
  if (mobileMenu) {
    mobileMenu.querySelectorAll("a, button").forEach(item => {
      item.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
        const iconBars = document.getElementById("hamburger-icon-bars");
        const iconClose = document.getElementById("hamburger-icon-close");
        if (iconBars) iconBars.classList.remove("hidden");
        if (iconClose) iconClose.classList.add("hidden");
      });
    });
  }

  // 2. Schedule heavy below-the-fold modules to idle/next frame without blocking initial paint
  const scheduleDeferred = (typeof requestIdleCallback === "function") 
    ? (cb) => requestIdleCallback(cb, { timeout: 200 }) 
    : (cb) => setTimeout(cb, 50);

  scheduleDeferred(() => {
    initOfficialCatalog(); // Katalog Resmi 3 Kategori & Sub-Kategori
    initFabricCatalog();    // Fitur Baru: Katalog 50 Bahan Kain Live Sync ERP 2.0
    initSizeCalculator();   // Fitur Baru: Smart Size Chart Calculator
    initOngkirCalculator(); // Fitur Baru: Cek Ongkir Ekspedisi Multi-Kurir
  });
});

// ==========================================
// A. LIVE STATS COUNTER ANIMATION
// ==========================================
function initLiveCounters() {
  const counterElements = document.querySelectorAll(".counter-value");
  let animated = false;

  const runCounters = () => {
    counterElements.forEach(el => {
      const target = parseInt(el.getAttribute("data-target"), 10);
      const suffix = el.getAttribute("data-suffix") || "";
      const duration = 2000;
      const stepTime = 30;
      const totalSteps = duration / stepTime;
      const increment = target / totalSteps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        el.innerText = Math.floor(current).toLocaleString("id-ID") + suffix;
      }, stepTime);
    });
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        runCounters();
      }
    });
  }, { threshold: 0.3 });

  const statsSection = document.getElementById("stats-section");
  if (statsSection) {
    observer.observe(statsSection);
  } else {
    runCounters();
  }
}

// ==========================================
// B. QUICK ESTIMATOR / KALKULATOR PEMESANAN
// ==========================================
let currentEstimatorState = {
  category: "pdh",
  materialIndex: 0,
  customizationIndex: 0,
  quantity: 50,
  ziplockPack: true
};

function initEstimator() {
  const categorySelect = document.getElementById("est-category");
  const materialSelect = document.getElementById("est-material");
  const customSelect = document.getElementById("est-custom");
  const qtyInput = document.getElementById("est-qty");
  const qtySlider = document.getElementById("est-slider");
  const ziplockCheck = document.getElementById("est-ziplock");

  if (!categorySelect) return;

  const prods = ESTIMATOR_DATA.products;
  const prodKeys = Object.keys(prods);

  if (prodKeys.length > 0) {
    if (!prods[currentEstimatorState.category]) {
      currentEstimatorState.category = prodKeys[0];
    }
    categorySelect.innerHTML = prodKeys.map(key => {
      const p = prods[key];
      const catLabel = p.category === "konveksi" ? "Konveksi" : p.category === "sublim" ? "Sublimasi" : "Percetakan";
      return `<option value="${key}" ${key === currentEstimatorState.category ? "selected" : ""}>[${catLabel}] ${p.name} (Mulai Rp ${p.basePrice.toLocaleString("id-ID")})</option>`;
    }).join("");
  }

  const updateDropdowns = () => {
    const currentProds = ESTIMATOR_DATA.products;
    const prod = currentProds[currentEstimatorState.category] || Object.values(currentProds)[0];
    if (!prod) return;
    
    // Materials
    if (materialSelect) {
      materialSelect.innerHTML = prod.materials.map((m, idx) => `
        <option value="${idx}" ${idx === currentEstimatorState.materialIndex ? "selected" : ""}>
          ${m.name} ${m.addPrice > 0 ? `(+Rp ${m.addPrice.toLocaleString("id-ID")})` : m.addPrice < 0 ? `(-Rp ${Math.abs(m.addPrice).toLocaleString("id-ID")})` : "(Standar)"}
        </option>
      `).join("");
    }

    // Customizations
    if (customSelect) {
      customSelect.innerHTML = prod.customizations.map((c, idx) => `
        <option value="${idx}" ${idx === currentEstimatorState.customizationIndex ? "selected" : ""}>
          ${c.name} ${c.addPrice > 0 ? `(+Rp ${c.addPrice.toLocaleString("id-ID")})` : c.addPrice < 0 ? `(-Rp ${Math.abs(c.addPrice).toLocaleString("id-ID")})` : "(Termasuk)"}
        </option>
      `).join("");
    }

    calculateEstimator();
  };

  categorySelect.addEventListener("change", (e) => {
    currentEstimatorState.category = e.target.value;
    currentEstimatorState.materialIndex = 0;
    currentEstimatorState.customizationIndex = 0;
    updateDropdowns();
  });

  if (materialSelect) {
    materialSelect.addEventListener("change", (e) => {
      currentEstimatorState.materialIndex = parseInt(e.target.value, 10);
      calculateEstimator();
    });
  }

  if (customSelect) {
    customSelect.addEventListener("change", (e) => {
      currentEstimatorState.customizationIndex = parseInt(e.target.value, 10);
      calculateEstimator();
    });
  }

  const syncQty = (val) => {
    let num = parseInt(val, 10);
    if (isNaN(num) || num < 12) num = 12;
    if (num > 10000) num = 10000;
    currentEstimatorState.quantity = num;
    if (qtyInput) qtyInput.value = num;
    if (qtySlider) qtySlider.value = num;
    calculateEstimator();
  };

  if (qtyInput) qtyInput.addEventListener("input", (e) => syncQty(e.target.value));
  if (qtySlider) qtySlider.addEventListener("input", (e) => syncQty(e.target.value));

  if (ziplockCheck) {
    ziplockCheck.addEventListener("change", (e) => {
      currentEstimatorState.ziplockPack = e.target.checked;
      calculateEstimator();
    });
  }

  updateDropdowns();
}

function calculateEstimator() {
  const currentProds = ESTIMATOR_DATA.products;
  const prod = currentProds[currentEstimatorState.category] || Object.values(currentProds)[0];
  if (!prod) return;

  const mat = prod.materials[currentEstimatorState.materialIndex] || prod.materials[0];
  const cust = prod.customizations[currentEstimatorState.customizationIndex] || prod.customizations[0];
  const qty = currentEstimatorState.quantity;
  const multiplier = ESTIMATOR_DATA.getDiscountMultiplier(qty);

  const baseAndAddons = Math.max(1000, prod.basePrice + mat.addPrice + cust.addPrice + (currentEstimatorState.ziplockPack ? 1500 : 0));
  const unitPrice = Math.round(baseAndAddons * multiplier);
  const totalPrice = unitPrice * qty;

  let leadDays = prod.leadTimeDays;
  if (qty > 500) leadDays += 4;
  if (qty > 2000) leadDays += 7;

  // DOM Updates
  document.getElementById("est-unit-price").innerText = "Rp " + unitPrice.toLocaleString("id-ID");
  document.getElementById("est-total-price").innerText = "Rp " + totalPrice.toLocaleString("id-ID");
  document.getElementById("est-lead-time").innerText = `${leadDays} - ${leadDays + 4} Hari Kerja`;
  
  // Discount badge
  const discountPercent = Math.round((1 - multiplier) * 100);
  const discountBadge = document.getElementById("est-discount-badge");
  if (discountBadge) {
    if (discountPercent > 0) {
      discountBadge.innerText = `Diskon Volume: -${discountPercent}% OFF`;
      discountBadge.className = "inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-purple-50 text-purple-700 border border-purple-200";
    } else {
      discountBadge.innerText = "Harga Tier Standar Pabrik";
      discountBadge.className = "inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200";
    }
  }

  // Update WhatsApp Button link to Modal Pilihan 2 Admin (Admin 1 & Admin 2)
  const waBtn = document.getElementById("est-wa-btn");
  if (waBtn) {
    const textMsg = `Halo Tim Sales ARMEY CUSTOM (PT ARMEY DIGITAMA NUSANTARA), saya tertarik untuk memesan melalui website:\n\n` +
      `*PRODUK*: ${prod.name}\n` +
      `*BAHAN*: ${mat.name}\n` +
      `*KUSTOMISASI*: ${cust.name}\n` +
      `*PACKING*: ${currentEstimatorState.ziplockPack ? 'Individu Ziplock + Silica Gel' : 'Standard Press'}\n` +
      `*JUMLAH*: ${qty} Pcs\n` +
      `*ESTIMASI HARGA*: Rp ${unitPrice.toLocaleString("id-ID")} / pcs\n` +
      `*TOTAL ESTIMASI*: Rp ${totalPrice.toLocaleString("id-ID")}\n\n` +
      `Mohon dibantu pembuatan formulir penawaran resmi (Surat Penawaran / Mockup 3D). Terima kasih!`;
    
    waBtn.removeAttribute("href");
    waBtn.style.cursor = "pointer";
    waBtn.onclick = (e) => {
      e.preventDefault();
      openWhatsAppModal(textMsg);
    };
  }
}

// ==========================================
// C. LIVE ERP TRACKING ORDER (CARI SPK)
// ==========================================

// Master Mockup Contoh Pelacakan Nyata untuk Edukasi & Pengalaman Konsumen
const ARMEY_SHOWCASE_DEMO_ORDER = {
  isDemoSample: true,
  spkNumber: "SPK-202610-001",
  quotationNumber: "QTO-202610-088-CORP",
  id: "ord-demo-showcase-001",
  customerName: "Bpk. Hendra Wijaya",
  organization: "PT NUSA PRIMA KREASI",
  clientName: "Bpk. Hendra Wijaya (PT NUSA PRIMA KREASI)",
  productType: "Kemeja PDH Tactical Executive & Bordir Komputer Tajima",
  fabricType: "American Drill 1919 Original (Navy Blue & Silver Tropis)",
  fabricColor: "Navy Blue Kombinasi Silver Tropis",
  projectName: "Kemeja PDH Korporat 120 Pcs - Grade Eksekutif Pabrik",
  category: "Kemeja Seragam Korporat & PDH",
  itemDetails: "American Drill 1919 Original + Full Bordir Komputer Tajima 12 Kepala (Dada Kiri, Lengan Kanan, Punggung) + Kancing Grafir ARMEY",
  quantity: "120 Pcs (S: 25, M: 45, L: 35, XL: 15)",
  totalQty: 120,
  sizes: { "S": 25, "M": 45, "L": 35, "XL": 15 },
  orderDate: "14 Oktober 2026",
  targetDate: "24 Oktober 2026",
  deadline: "24 Oktober 2026 (Garansi On-Time Tepat Waktu)",
  picWorkshop: "Ahmad Fauzi & Rapi Adriansyah, S.Sos (Divisi Produksi Pabrik)",
  salesPerson: "Rapi Adriansyah, S.Sos",
  currentStatusIndex: 8,
  productionStatus: "WAITING_SHIPPING",
  statusText: "Tahap 9: Siap Kirim / Di Ekspedisi Kargo (Lulus QC Steam & Polybag Satuan)",
  progressPercent: 98,
  courierInfo: "J&T Cargo Express (No. Resi: JTC-8829103982BDG)",
  shippingCourier: "J&T Cargo Express (No. Resi: JTC-8829103982BDG)",
  destinationAddress: "Menara Nusa Prima Lt. 12, Jl. HR Rasuna Said Kav. 8, Kuningan, Jakarta Selatan",
  currentDepartmentNotice: "Pesanan 120 Pcs telah lulus uji Quality Control (QC), pengecekan run-off benang, setrika uap boiler industri & packing polybag satuan. Paket 3 koli kargo telah diserahkan kepada Kurir J&T Cargo Express Bandung dengan Nomor Resi JTC-8829103982BDG.",
  stageTimestamps: {
    WAITING_DP: "14 Okt 2026, 09.15 WIB (DP 50% Mandiri Lunas)",
    WAITING_DESIGN: "15 Okt 2026, 11.30 WIB (Mockup ACC Disetujui)",
    WAITING_PURCHASING: "16 Okt 2026, 14.00 WIB (Rol Kain American Drill 1919 Siap)",
    CUTTING: "17 Okt 2026, 10.20 WIB (Meja Potong Selesai)",
    APPLICATION: "19 Okt 2026, 16.45 WIB (Bordir Tajima 12 Kepala Selesai)",
    SEWING: "21 Okt 2026, 15.10 WIB (Jahit & Assembling Selesai)",
    QC_PACKING: "23 Okt 2026, 11.00 WIB (QC Steam & Packing Polybag Selesai)",
    WAITING_FINAL_PAYMENT: "23 Okt 2026, 14.30 WIB (Pelunasan 50% Lunas)",
    WAITING_SHIPPING: "24 Okt 2026, 09.00 WIB (Diserahkan ke J&T Cargo)"
  },
  mockupUrl: "/images/catalog/kemeja-pdh-pdl.jpg",
  photos: [
    {
      id: "demo-mockup",
      stage: "WAITING_DESIGN",
      stageLabel: "2. Desain Grafis & Mockup ACC",
      photoUrl: "/images/catalog/kemeja-pdh-pdl.jpg",
      caption: "Visual Mockup 3D Desain Resmi Lembar SPK: Kemeja PDH Tactical Executive Navy",
      timestamp: "15 Okt 2026, 11.30 WIB",
      operatorName: "Tim Desain Grafis ARMEY"
    },
    {
      id: "demo-cutting",
      stage: "CUTTING",
      stageLabel: "4. Meja Potong & Pola (Cutting)",
      photoUrl: "/images/workshop/workshop-cutting.jpg",
      caption: "Pemotongan Pola Presisi Kain American Drill Sesuai Matriks Ukuran S, M, L, XL",
      timestamp: "17 Okt 2026, 10.20 WIB",
      operatorName: "Tim Meja Potong ARMEY"
    },
    {
      id: "demo-embroidery-machine",
      stage: "APPLICATION",
      stageLabel: "5. Bordir Komputer Tajima",
      photoUrl: "/images/workshop/mesin-bordir-tajima.jpg",
      caption: "Mesin Bordir Tajima 12 Kepala High-Speed: Aplikasi Logo Dada & Emblem Punggung",
      timestamp: "19 Okt 2026, 14.00 WIB",
      operatorName: "Operator Mesin Bordir ARMEY"
    },
    {
      id: "demo-embroidery-detail",
      stage: "APPLICATION",
      stageLabel: "5. Detail Kerapatan Bordir Tajima",
      photoUrl: "/images/workshop/workshop-embroidery.jpg",
      caption: "Inspeksi Kerapatan Serat Benang & Presisi Emblem Bordir Komputer Tajima",
      timestamp: "19 Okt 2026, 16.45 WIB",
      operatorName: "QC Supervisor Bordir"
    },
    {
      id: "demo-sewing",
      stage: "SEWING",
      stageLabel: "6. Penjahitan & Assembling Garmen",
      photoUrl: "/images/workshop/workshop-sewing.webp",
      caption: "Lini Penjahitan Stik Ganda & Perakitan Kerah Rever Kemeja oleh Penjahit Ahli",
      timestamp: "21 Okt 2026, 15.10 WIB",
      operatorName: "Divisi Penjahitan Garmen"
    },
    {
      id: "demo-qc",
      stage: "QC_PACKING",
      stageLabel: "7. Quality Control & Steam Packing",
      photoUrl: "/images/workshop/workshop-qc.webp",
      caption: "Inspeksi Kualitas 100%, Pembersihan Run-Off Benang, Setrika Uap Boiler & Polybag Satuan",
      timestamp: "23 Okt 2026, 11.00 WIB",
      operatorName: "Divisi QC & Finishing"
    }
  ]
};

// 1. Animasi Typewriter Interaktif pada Input Pencarian SPK (Smooth Typing Effect)
function initSpkPlaceholderTypewriter() {
  const inputs = document.querySelectorAll("#spk-search-input, #home-spk-search-input, .spk-typewriter-input");
  if (!inputs || inputs.length === 0) return;

  const phrases = [
    "SPK-202610-001 (Kemeja PDH)",
    "0831-7310-3143",
    "SPK-202610-015 (Rompi Safety K3)",
    "0821-2563-3154",
    "SPK-202610-025 (Jaket Varsity)",
    "SPK-ARMEY-2026-002",
    "SPK-202610-034 (Kaus Distro DTF)"
  ];

  inputs.forEach(input => {
    if (input.dataset.typewriterActive === "true") return;
    input.dataset.typewriterActive = "true";

    let phraseIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let isPaused = false;
    let timeoutId = null;

    const tick = () => {
      // Jangan ubah placeholder jika user sedang aktif mengetik atau kolom terisi
      if (isPaused || input.value.trim().length > 0 || document.activeElement === input) {
        timeoutId = setTimeout(tick, 1000);
        return;
      }

      const currentPhrase = phrases[phraseIdx];

      if (isDeleting) {
        charIdx--;
      } else {
        charIdx++;
      }

      const cursor = (charIdx % 2 === 0) ? "▌" : "|";
      input.setAttribute("placeholder", "Contoh: " + currentPhrase.substring(0, charIdx) + " " + cursor);

      let delay = isDeleting ? 30 : 65;

      if (!isDeleting && charIdx === currentPhrase.length) {
        // Tuntas satu kalimat, beri jeda dengan kursor kedip halus
        input.setAttribute("placeholder", "Contoh: " + currentPhrase + " ▌");
        delay = 2400;
        isDeleting = true;
      } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        delay = 450;
      }

      timeoutId = setTimeout(tick, delay);
    };

    input.addEventListener("focus", () => {
      isPaused = true;
      if (!input.value) {
        input.setAttribute("placeholder", "Ketik Nomor SPK atau WhatsApp Anda...");
      }
    });

    input.addEventListener("blur", () => {
      if (!input.value) {
        isPaused = false;
        charIdx = 0;
        isDeleting = false;
        clearTimeout(timeoutId);
        timeoutId = setTimeout(tick, 300);
      }
    });

    input.addEventListener("input", () => {
      if (input.value) {
        isPaused = true;
      }
    });

    // Mulai animasi halus
    setTimeout(tick, 400);
  });
}

// 2. Fungsi Eksternal: Buka Demo SPK Contoh
window.showDemoSpkModal = function(spkCode = "SPK-202610-001") {
  const searchInput = document.getElementById("spk-search-input");
  if (searchInput) {
    searchInput.value = spkCode;
  }
  openSpkModal(spkCode, true);
};

function initSearchSPK() {
  const searchInput = document.getElementById("spk-search-input");
  const searchBtn = document.getElementById("spk-search-btn");
  const sampleBadges = document.querySelectorAll(".spk-sample-btn");

  // Inisialisasi Typewriter Placeholder
  initSpkPlaceholderTypewriter();

  if (!searchBtn || !searchInput) return;

  const triggerSearch = () => {
    const val = searchInput.value.trim().toUpperCase();
    if (!val) {
      alert("Silakan masukkan Nomor SPK atau Nomor WhatsApp Anda.");
      return;
    }
    openSpkModal(val);
  };

  searchBtn.addEventListener("click", triggerSearch);
  searchInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") triggerSearch();
  });

  sampleBadges.forEach(btn => {
    btn.addEventListener("click", () => {
      const code = btn.getAttribute("data-spk");
      searchInput.value = code;
      openSpkModal(code);
    });
  });
}

function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

window.openSpkSearchModal = function () {
  const modal = document.getElementById("spk-modal");
  const modalBody = document.getElementById("spk-modal-content");
  if (!modal || !modalBody) return;

  modal.classList.remove("hidden");
  modal.classList.add("flex");
  modalBody.innerHTML = `
    <div class="py-2 px-1 space-y-6 text-slate-900">
      <div class="text-center space-y-2">
        <div class="w-14 h-14 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center mx-auto shadow-inner">
          <i data-lucide="barcode" class="w-7 h-7"></i>
        </div>
        <h3 class="text-xl sm:text-2xl font-extrabold text-slate-950 font-heading">Lacak Status Pesanan ERP</h3>
        <p class="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
          Masukkan Nomor SPK (contoh: <span class="font-bold text-purple-700">SPK-2026-001</span>) atau nomor WhatsApp Anda untuk melihat progress produksi di workshop.
        </p>
      </div>

      <div class="space-y-3 max-w-md mx-auto">
        <div class="relative">
          <i data-lucide="search" class="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2"></i>
          <input id="spk-popup-input" type="text" placeholder="Contoh: SPK-XXXXXX atau 0812..." class="w-full bg-slate-50 border border-slate-300 rounded-2xl pl-12 pr-4 py-3.5 text-sm font-bold text-slate-900 placeholder-slate-400 uppercase focus:outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600 transition" />
        </div>
        <button id="spk-popup-btn" class="w-full py-3.5 px-6 rounded-2xl text-sm font-extrabold text-white bg-purple-600 hover:bg-purple-700 transition shadow-lg shadow-purple-600/30 flex items-center justify-center gap-2 cursor-pointer">
          <i data-lucide="search" class="w-4 h-4"></i>
          <span>Lacak Progress Sekarang</span>
        </button>
      </div>

      <div class="p-3.5 bg-purple-50/80 rounded-2xl border border-purple-100 text-[11px] text-purple-900 space-y-1 max-w-md mx-auto">
        <div class="font-bold flex items-center gap-1.5">
          <i data-lucide="shield-check" class="w-4 h-4 text-purple-600"></i>
          <span>Transparansi Produksi Pabrik ARMEY CUSTOM</span>
        </div>
        <p class="text-slate-600 leading-relaxed">Status terhubung langsung dengan proses potong bahan, sablon, bordir, jahit, QC, dan nomor resi pengiriman kargo.</p>
      </div>
    </div>
  `;
  if (typeof lucide !== 'undefined') lucide.createIcons();

  setTimeout(() => {
    const input = document.getElementById("spk-popup-input");
    const btn = document.getElementById("spk-popup-btn");
    if (!input || !btn) return;
    input.focus();
    const doSearch = () => {
      const val = input.value.trim().toUpperCase();
      if (!val) {
        alert("Silakan masukkan Nomor SPK atau Nomor WhatsApp Anda.");
        return;
      }
      openSpkModal(val);
    };
    btn.addEventListener("click", doSearch);
    input.addEventListener("keypress", (e) => {
      if (e.key === "Enter") doSearch();
    });
  }, 60);
};

async function openSpkModal(spkCode, isForcedDemo = false) {
  const modal = document.getElementById("spk-modal");
  const modalBody = document.getElementById("spk-modal-content");
  if (!modal || !modalBody) return;

  const rawQuery = (spkCode || "").trim();
  if (!rawQuery) {
    openSpkSearchModal();
    return;
  }
  const safeQuery = escapeHtml(rawQuery);

  // Tampilkan Modal dengan Animasi Loading Menghubungkan ke Cloud ERP
  modal.classList.remove("hidden");
  modal.classList.add("flex");
  modalBody.innerHTML = `
    <div class="py-16 text-center space-y-4">
      <div class="w-12 h-12 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin mx-auto"></div>
      <div>
        <h4 class="text-base font-extrabold text-slate-800 font-heading">Menghubungkan ke ARMEY PRO ERP...</h4>
        <p class="text-xs text-slate-500 mt-1">Mencari data Surat Perintah Kerja: <span class="font-black text-purple-700">${safeQuery}</span></p>
      </div>
    </div>
  `;

  // JIKA MODE DEMO CONTOH ATAU KODE SPK CONTOH DIAKSES KONSUMEN:
  // Segera tampilkan showcase komprehensif agar konsumen mendapatkan edukasi visual yang lengkap & meyakinkan
  const isDemo = isForcedDemo || 
    rawQuery.toUpperCase() === "SPK-202610-001" || 
    rawQuery.toUpperCase() === "SPK-CONTOH" || 
    rawQuery.toUpperCase() === "CONTOH" || 
    rawQuery.toUpperCase() === "DEMO" || 
    rawQuery.toUpperCase() === "SAMPLE";

  if (isDemo) {
    setTimeout(() => {
      renderCompleteOrderModal(ARMEY_SHOWCASE_DEMO_ORDER, modalBody);
    }, 280);
    return;
  }

  try {
    let orderData = null;
    let isLiveFromERP = false;

    // 1. Coba Cari Langsung ke API Real-time ERP ARMEY
    const erpBaseUrl = (typeof ARMEY_DATA_CONFIG !== 'undefined' && ARMEY_DATA_CONFIG.erpCatalogSync?.erpBaseUrl) 
      ? ARMEY_DATA_CONFIG.erpCatalogSync.erpBaseUrl 
      : "https://app.armeycustom.my.id";

    try {
      const response = await fetch(`${erpBaseUrl}/api/orders`, {
        method: "GET",
        headers: { "Accept": "application/json" }
      });

      if (response.ok) {
        const json = await response.json();
        const orders = json.data || (Array.isArray(json) ? json : []);

        const qUpper = rawQuery.toUpperCase().replace(/\s+/g, '');
        const qClean = qUpper.replace(/[^A-Z0-9]/g, '');

        orderData = orders.find(o => {
          const spkU = (o.spkNumber || '').toUpperCase().replace(/\s+/g, '');
          const spkClean = spkU.replace(/[^A-Z0-9]/g, '');
          const qtoU = (o.quotationNumber || '').toUpperCase().replace(/\s+/g, '');
          const qtoClean = qtoU.replace(/[^A-Z0-9]/g, '');
          const idU = (o.id || '').toUpperCase();
          const phone = (o.customerPhone || '');
          const custName = (o.customerName || '').toLowerCase();
          const orgName = (o.organization || '').toLowerCase();

          return (
            spkU === qUpper ||
            spkU.includes(qUpper) ||
            (qClean.length >= 3 && spkClean.includes(qClean)) ||
            qtoU === qUpper ||
            qtoU.includes(qUpper) ||
            (qClean.length >= 3 && qtoClean.includes(qClean)) ||
            idU === qUpper ||
            idU.includes(qUpper) ||
            (rawQuery.length >= 4 && phone.includes(rawQuery)) ||
            (rawQuery.length >= 3 && custName.includes(rawQuery.toLowerCase())) ||
            (rawQuery.length >= 3 && orgName.includes(rawQuery.toLowerCase()))
          );
        });

        if (orderData) {
          isLiveFromERP = true;
        }
      }
    } catch (apiErr) {
      console.warn("Koneksi live ERP orders gagal, beralih ke cache/lokal.", apiErr.message);
    }

    // 2. Jika tidak ada di Live ERP, periksa database lokal / demo mock
    if (!orderData) {
      orderData = ERP_DATABASE[rawQuery] || Object.values(ERP_DATABASE).find(o => 
        (o.spkNumber && o.spkNumber.toUpperCase().includes(rawQuery.toUpperCase()))
      );
    }

    // 3. Render Modal Lengkap dengan Lembar SPK & Foto Bukti Fisik Workshop
    if (orderData) {
      renderCompleteOrderModal(orderData, modalBody);
      return;
    }

    // 4. JIKA TIDAK DITEMUKAN: Tampilkan pesan informatif & tombol bantuan WhatsApp
    renderNotFoundOrderModal(rawQuery, modalBody);

  } catch (err) {
    console.error("Gagal memuat SPK modal:", err);
    renderNotFoundOrderModal(rawQuery, modalBody);
  }
}

// Sub-fungsi: Render Modal Lengkap Resmi ERP (Lembar SPK + Bukti Foto Setiap Progres)
function renderCompleteOrderModal(order, modalBody) {
  window.currentActiveSpkOrder = order;
  const erpBaseUrl = (typeof ARMEY_DATA_CONFIG !== 'undefined' && ARMEY_DATA_CONFIG.erpCatalogSync?.erpBaseUrl) 
    ? ARMEY_DATA_CONFIG.erpCatalogSync.erpBaseUrl 
    : "https://app.armeycustom.my.id";

  const fixUrl = (url) => {
    if (!url) return '';
    if (url.startsWith('http://') || url.startsWith('https://')) return url;
    if (url.startsWith('/images/') || url.startsWith('images/')) return url;
    return `${erpBaseUrl}${url.startsWith('/') ? '' : '/'}${url}`;
  };

  // Hitung Kuantitas Total
  let totalQty = order.totalQty || 0;
  if (!totalQty && order.quantity && typeof order.quantity === 'number') totalQty = order.quantity;
  if (!totalQty && order.items && order.items.length > 0) {
    totalQty = order.items.reduce((sum, it) => sum + (it.quantity || it.qty || 0), 0);
  }
  if (!totalQty && order.memberRoster && order.memberRoster.length > 0) {
    totalQty = order.memberRoster.length;
  }
  if (!totalQty && order.sizes) {
    totalQty = Object.values(order.sizes).reduce((s, v) => s + (parseInt(v) || 0), 0);
  }
  const qtyFormatted = totalQty ? `${totalQty} Pcs` : (order.quantity || "Sesuai Lembar SPK");

  // Status & Progress Pipeline
  const statusMap = {
    WAITING_DP: { label: "1. Verifikasi Pembayaran DP", pct: 15, color: "text-amber-700 bg-amber-50 border-amber-200" },
    WAITING_DESIGN: { label: "2. Proses Desain & ACC Mockup", pct: 28, color: "text-purple-700 bg-purple-50 border-purple-200" },
    WAITING_PURCHASING: { label: "3. Pengadaan Bahan Kain", pct: 40, color: "text-blue-700 bg-blue-50 border-blue-200" },
    CUTTING: { label: "4. Meja Potong & Pola (Cutting)", pct: 52, color: "text-indigo-700 bg-indigo-50 border-indigo-200" },
    APPLICATION: { label: "5. Sablon / Bordir Tajima / Sublim", pct: 65, color: "text-purple-700 bg-purple-50 border-purple-200" },
    SEWING: { label: "6. Penjahitan & Assembling", pct: 78, color: "text-blue-700 bg-blue-50 border-blue-200" },
    QC_PACKING: { label: "7. Quality Control & Packing", pct: 88, color: "text-emerald-700 bg-emerald-50 border-emerald-200" },
    WAITING_FINAL_PAYMENT: { label: "8. Konfirmasi Pelunasan", pct: 92, color: "text-amber-700 bg-amber-50 border-amber-200" },
    WAITING_SHIPPING: { label: "9. Siap Kirim / Di Ekspedisi", pct: 96, color: "text-indigo-700 bg-indigo-50 border-indigo-200" },
    SHIPPING: { label: "9. Dalam Perjalanan Kurir", pct: 98, color: "text-indigo-700 bg-indigo-50 border-indigo-200" },
    COMPLETED: { label: "10. Pesanan Selesai 100%", pct: 100, color: "text-emerald-700 bg-emerald-50 border-emerald-200" }
  };

  const currStatus = statusMap[order.productionStatus] || {
    label: order.productionStatus || "Sedang Diproses",
    pct: order.progressPercent || 45,
    color: "text-purple-700 bg-purple-50 border-purple-200"
  };

  // Kumpulkan Seluruh Foto (Progress Photos, Production Photos, Mockup SPK)
  let allPhotos = [];
  if (Array.isArray(order.photos) && order.photos.length > 0) {
    allPhotos = order.photos;
  } else {
    const rawPhotos = (order.productionPhotos && order.productionPhotos.length > 0) 
      ? order.productionPhotos 
      : (order.progressPhotos || []);
    allPhotos = rawPhotos.map(p => ({
      id: p.id || '',
      stage: p.stage || '',
      stageLabel: p.stageLabel || p.stage || 'Update Workshop',
      photoUrl: fixUrl(p.photoUrl),
      caption: p.caption || '',
      timestamp: p.timestamp || '',
      operatorName: p.operatorName || ''
    }));
  }

  // Tentukan Gambar Mockup Utama SPK
  let mainMockupUrl = fixUrl(order.mockupUrl);
  if (!mainMockupUrl && order.items && order.items[0] && order.items[0].mockupUrl) {
    mainMockupUrl = fixUrl(order.items[0].mockupUrl);
  }
  if (!mainMockupUrl && allPhotos.length > 0) {
    const designPhoto = allPhotos.find(p => p.stage === 'WAITING_DESIGN' || p.photoUrl.includes('mockup'));
    if (designPhoto) mainMockupUrl = fixUrl(designPhoto.photoUrl);
  }

  // 10 Tahap Rantai Estafet Produksi ERP
  const STAGES = [
    { key: "WAITING_DP", step: "1. Verifikasi DP & Penerbitan SPK", desc: "DP terverifikasi di keuangan & lembar SPK digital diterbitkan." },
    { key: "WAITING_DESIGN", step: "2. Desain Grafis & Mockup ACC", desc: "Penyusunan visual pola desain & persetujuan mockup konsumen." },
    { key: "WAITING_PURCHASING", step: "3. Pengadaan Bahan Baku", desc: "Pengambilan rol kain standar spesifikasi & aksesoris di gudang." },
    { key: "CUTTING", step: "4. Meja Potong & Pola (Cutting)", desc: "Penghamparan kain & pemotongan pola presisi sesuai matriks ukuran." },
    { key: "APPLICATION", step: "5. Sablon / Bordir Tajima / Sublim", desc: "Aplikasi grafis logo, nama dada, dan tipografi pada panel kain." },
    { key: "SEWING", step: "6. Penjahitan & Assembling", desc: "Perakitan jahit stik ganda standar pabrik garmen ARMEY." },
    { key: "QC_PACKING", step: "7. Quality Control & Packing", desc: "Pembersihan sisa benang, steam uap suhu tinggi & packing polybag." },
    { key: "WAITING_FINAL_PAYMENT", step: "8. Konfirmasi Pelunasan", desc: "Pemberitahuan barang selesai produksi & konfirmasi pelunasan." },
    { key: "WAITING_SHIPPING", step: "9. Siap Kirim / Di Ekspedisi", desc: "Penyerahan kepada kurir ekspedisi kargo / armada ARMEY." },
    { key: "COMPLETED", step: "10. Pesanan Selesai", desc: "Paket telah diterima konsumen dengan baik. Garansi resmi aktif." }
  ];

  const stageKeys = STAGES.map(s => s.key);
  const currIndex = stageKeys.indexOf(order.productionStatus);

  // Link WhatsApp untuk Konfirmasi
  const waConfirmText = `Halo Sales ARMEY CUSTOM, saya ingin konfirmasi status pengerjaan untuk SPK: *${order.spkNumber}* atas nama *${order.customerName || order.clientName}*. Mohon update jadwalnya. Terima kasih!`;

  modalBody.innerHTML = `
    <div id="spk-print-area" class="space-y-6">
      
      <!-- 0. BANNER DEMO SIMULASI PRODUKSI WORKSHOP -->
      ${order.isDemoSample ? `
        <div class="rounded-2xl bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 text-white p-4 sm:p-5 border-2 border-purple-400/50 shadow-xl relative overflow-hidden">
          <div class="absolute -right-10 -bottom-10 w-44 h-44 bg-purple-500/25 rounded-full blur-3xl pointer-events-none"></div>
          <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-10">
            <div class="flex items-start sm:items-center gap-3.5">
              <div class="w-11 h-11 rounded-2xl bg-purple-500/30 border border-purple-300/40 flex items-center justify-center shrink-0 shadow-inner">
                <i data-lucide="sparkles" class="w-6 h-6 text-amber-300 animate-pulse"></i>
              </div>
              <div class="space-y-1">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="text-[10px] font-black uppercase tracking-wider text-amber-300 bg-amber-400/20 px-2.5 py-0.5 rounded-full border border-amber-400/30 shadow-2xs">🌟 DEMO SIMULASI RESMI</span>
                  <span class="text-[11px] text-purple-200 font-bold hidden sm:inline">• Live ERP Tracking Konsumen</span>
                </div>
                <h4 class="text-base sm:text-lg font-black text-white font-heading">Begini Hasil Transparan Saat Pesanan Anda Dilacak</h4>
                <p class="text-xs text-purple-200/90 leading-relaxed max-w-xl">
                  Setiap pesanan di ARMEY CUSTOM terhubung langsung dengan sistem workshop: lembar SPK, potong pola, bordir Tajima komputer, penjahitan, QC steam, hingga nomor resi kargo ekspedisi secara real-time.
                </p>
              </div>
            </div>
            <div class="shrink-0 flex items-center">
              <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/25 border border-emerald-400/50 text-emerald-300 text-xs font-black shadow-xs">
                <span class="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                <span>Estafet 10 Divisi Selesai</span>
              </span>
            </div>
          </div>
        </div>
      ` : ''}

      <!-- 1. Header Kartu SPK -->
      <div class="flex flex-col md:flex-row md:items-center justify-between pb-5 border-b border-slate-200 gap-4">
        <div>
          <div class="flex items-center gap-2 mb-1.5">
            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
              <span class="w-2 h-2 rounded-full bg-emerald-600 mr-1.5 animate-pulse"></span>
              ARMEY PRO ERP • LIVE CONNECTED
            </span>
            <span class="text-xs text-slate-500 font-semibold">Tersinkronisasi Realtime</span>
          </div>
          <h3 class="text-2xl font-black text-slate-900 font-heading">${order.spkNumber}</h3>
          <p class="text-sm text-purple-700 font-extrabold mt-0.5">
            ${order.customerName || order.clientName} ${order.organization ? `— <span class="text-slate-700 font-bold">${order.organization}</span>` : ''}
          </p>
          ${order.quotationNumber ? `<span class="text-[11px] text-slate-400 font-semibold block mt-0.5">No. Quotation: ${order.quotationNumber}</span>` : ''}
        </div>
        <div class="text-left md:text-right">
          <p class="text-xs text-slate-500 font-semibold">Status Posisi Terkini:</p>
          <span class="inline-block mt-1 px-3 py-1.5 rounded-xl text-xs font-extrabold border ${currStatus.color} shadow-xs">
            ${currStatus.label}
          </span>
          <p class="text-xs text-slate-500 mt-1">PIC Sales: <span class="text-slate-800 font-bold">${order.picWorkshop || order.salesPerson || "Admin Workshop"}</span></p>
        </div>
      </div>

      <!-- 2. KARTU VISUAL LEMBAR SPK & MOCKUP RESMI (ACC DESAIN) -->
      ${mainMockupUrl ? `
        <div class="rounded-2xl border-2 border-purple-200 bg-gradient-to-br from-purple-50/70 to-indigo-50/50 p-4 sm:p-5 space-y-3.5 shadow-sm">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full bg-purple-600 animate-ping"></span>
              <span class="text-xs font-black text-purple-950 uppercase tracking-wider flex items-center gap-1.5">
                <i data-lucide="file-check-2" class="w-4 h-4 text-purple-600"></i>
                <span>Visual Lembar SPK & Mockup Desain ACC</span>
              </span>
            </div>
            <span class="text-[11px] text-purple-700 font-extrabold bg-white px-2.5 py-1 rounded-lg border border-purple-200 shadow-2xs">
              Dokumen Resmi Terverifikasi
            </span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
            <!-- Visual Mockup Image -->
            <div class="rounded-xl overflow-hidden bg-white border border-purple-200/80 shadow-md relative group flex items-center justify-center p-2.5 min-h-[220px]">
              <img src="${mainMockupUrl}" alt="Lembar SPK Mockup" class="w-full h-auto max-h-64 object-contain rounded-lg group-hover:scale-102 transition duration-300">
              <a 
                href="${mainMockupUrl}" 
                target="_blank" 
                class="absolute bottom-3 right-3 px-3 py-1.5 rounded-xl bg-slate-950/85 hover:bg-purple-600 text-white text-xs font-extrabold backdrop-blur-md transition shadow-md flex items-center gap-1.5"
                title="Buka gambar lembar SPK penuh di tab baru"
              >
                <i data-lucide="maximize-2" class="w-3.5 h-3.5"></i>
                <span>Lihat Gambar Penuh</span>
              </a>
            </div>

            <!-- Ringkasan Lembar SPK -->
            <div class="space-y-2.5 text-xs">
              <div class="p-3.5 bg-white rounded-xl border border-purple-200/70 space-y-1.5 shadow-2xs">
                <span class="text-[10px] text-purple-700 font-black uppercase tracking-wider block">Spesifikasi Lembar Surat Perintah Kerja:</span>
                <p class="font-extrabold text-slate-900 text-sm leading-snug">
                  ${order.productType || order.projectName}
                </p>
                <div class="pt-1.5 border-t border-slate-100 space-y-1 text-slate-600 text-[11px]">
                  <p>• Bahan Kain: <strong class="text-slate-800">${order.fabricType || 'Standar'} ${order.fabricColor ? `(${order.fabricColor})` : ''}</strong></p>
                  <p>• Teknik Aplikasi: <strong class="text-purple-700">${order.applicationType || 'Bordir / Sablon'}</strong></p>
                  <p>• Total Kuantitas: <strong class="text-amber-600">${qtyFormatted}</strong></p>
                  ${order.deadline ? `<p>• Target Kirim: <strong class="text-emerald-600">${order.deadline}</strong></p>` : ''}
                </div>
              </div>
              <p class="text-[11px] text-slate-500 italic leading-relaxed pl-1">
                *Lembar visual mockup di atas adalah acuan sah pengerjaan oleh tim cutting, bordir, dan penjahitan di workshop ARMEY CUSTOM.
              </p>
            </div>
          </div>
        </div>
      ` : ''}

      <!-- 3. Catatan Khusus dari Divisi Workshop Terkini -->
      ${order.currentDepartmentNotice ? `
        <div class="p-4 rounded-2xl bg-amber-50 border border-amber-200/90 flex items-start gap-3 shadow-xs">
          <div class="w-8 h-8 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-xs mt-0.5">
            <i data-lucide="alert-circle" class="w-4 h-4"></i>
          </div>
          <div>
            <span class="text-[11px] font-black text-amber-900 uppercase tracking-wider block">Catatan Lini Mesin Workshop:</span>
            <p class="text-xs text-amber-950 font-semibold mt-0.5 leading-relaxed">${order.currentDepartmentNotice}</p>
          </div>
        </div>
      ` : ''}

      <!-- 4. Ringkasan Proyek & Spesifikasi -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50 p-5 rounded-2xl border border-slate-200">
        <div>
          <span class="text-xs text-slate-400 block font-semibold">Jenis Produk & Bahan</span>
          <span class="text-sm font-black text-slate-900 block mt-0.5">${order.productType || order.projectName}</span>
          <span class="text-xs text-slate-600 block mt-1">${order.fabricType || "Standar Pabrik"} ${order.fabricColor ? `(${order.fabricColor})` : ''}</span>
        </div>
        <div>
          <span class="text-xs text-slate-400 block font-semibold">Kuantitas & Aplikasi</span>
          <span class="text-sm font-black text-purple-700 block mt-0.5">${qtyFormatted}</span>
          <span class="text-xs text-slate-700 block mt-1">${order.applicationType || "Bordir / Sablon"} • ${order.sleeveType === 'SHORT' ? 'Lengan Pendek' : order.sleeveType === 'LONG' ? 'Lengan Panjang' : 'Standar'}</span>
        </div>
        <div>
          <span class="text-xs text-slate-400 block font-semibold">Jadwal / Deadline</span>
          <span class="text-sm font-black text-emerald-600 block mt-0.5">${order.deadline || order.targetDate || "Sesuai Rencana Produksi"}</span>
          <span class="text-xs text-slate-500 block mt-1">Order Diterima: ${order.orderDate || "-"}</span>
        </div>
      </div>

      <!-- 5. Progress Bar Visual -->
      <div class="space-y-2">
        <div class="flex justify-between items-center text-xs">
          <span class="font-extrabold text-slate-700">Progress Lini Mesin Workshop:</span>
          <span class="font-black text-purple-700 text-sm">${currStatus.pct}% Selesai</span>
        </div>
        <div class="w-full h-3 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200">
          <div class="h-full bg-gradient-to-r from-purple-600 via-indigo-600 to-emerald-500 rounded-full transition-all duration-700" style="width: ${currStatus.pct}%"></div>
        </div>
      </div>

      <!-- 6. RIWAYAT RANTAI ESTAFET PRODUKSI (DILENGKAPI FOTO BUKTI DI SETIAP TAHAPAN) -->
      <div class="space-y-4 pt-2">
        <div class="flex items-center justify-between">
          <h4 class="text-xs font-black text-slate-800 uppercase tracking-wider flex items-center gap-2">
            <i data-lucide="git-commit" class="w-4 h-4 text-purple-600"></i>
            <span>Rantai Estafet 10 Tahap Produksi & Bukti Progres</span>
          </h4>
          <span class="text-[11px] text-slate-400 font-semibold">Real-time Log</span>
        </div>

        <div class="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
          ${STAGES.map((s, idx) => {
            const hasTimestamp = order.stageTimestamps && order.stageTimestamps[s.key];
            const isCompleted = (currIndex !== -1 && idx < currIndex) || hasTimestamp;
            const isCurrent = (currIndex !== -1 && idx === currIndex) || (order.productionStatus === s.key);
            
            // Ambil foto bukti yang berkaitan dengan tahap ini
            const stepPhotos = allPhotos.filter(p => p.stage === s.key);

            const dotClass = isCurrent
              ? "bg-purple-600 ring-4 ring-purple-100 animate-pulse"
              : isCompleted
                ? "bg-emerald-500 ring-4 ring-emerald-100"
                : "bg-slate-300 ring-4 ring-slate-100";

            return `
              <div class="relative space-y-2.5">
                <div class="absolute -left-[27px] top-1 w-3.5 h-3.5 rounded-full ${dotClass}"></div>
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h5 class="text-xs font-extrabold ${isCurrent ? 'text-purple-700' : isCompleted ? 'text-slate-900' : 'text-slate-400'}">
                    ${s.step}
                  </h5>
                  <span class="text-[11px] font-bold px-2 py-0.5 rounded-md ${isCurrent ? 'bg-purple-100 text-purple-800' : isCompleted ? 'bg-emerald-50 text-emerald-800 border border-emerald-100' : 'bg-slate-100 text-slate-400'}">
                    ${hasTimestamp ? hasTimestamp : isCurrent ? "Sedang Berlangsung" : isCompleted ? "Selesai" : "Menunggu Antrean"}
                  </span>
                </div>
                <p class="text-[11px] text-slate-600 mt-0.5 leading-relaxed">
                  ${isCurrent && order.currentDepartmentNotice ? order.currentDepartmentNotice : s.desc}
                </p>

                <!-- FOTO BUKTI DI TAHAP INI (JIKA TERSEDIA) -->
                ${stepPhotos.length > 0 ? `
                  <div class="pt-1.5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    ${stepPhotos.map(ph => `
                      <div class="p-2.5 rounded-xl bg-purple-50/60 border border-purple-200/70 flex items-center gap-3">
                        <img src="${fixUrl(ph.photoUrl)}" alt="Bukti ${s.step}" class="w-16 h-16 rounded-lg object-cover border border-purple-200 shrink-0">
                        <div class="min-w-0 text-left">
                          <span class="text-[10px] font-black text-purple-800 uppercase block">Bukti Fisik Tahap Ini</span>
                          <p class="text-xs text-slate-800 font-bold truncate">${ph.caption || 'Foto pengerjaan'}</p>
                          <span class="text-[10px] text-slate-400 block mt-0.5">${ph.timestamp || hasTimestamp || ''}</span>
                          <a href="${fixUrl(ph.photoUrl)}" target="_blank" class="text-[10px] text-purple-700 font-bold hover:underline inline-flex items-center gap-1 mt-0.5">
                            <span>Perbesar Foto</span>
                            <i data-lucide="external-link" class="w-2.5 h-2.5"></i>
                          </a>
                        </div>
                      </div>
                    `).join("")}
                  </div>
                ` : ''}

              </div>
            `;
          }).join("")}
        </div>
      </div>

      <!-- 7. GALERI FOTO BUKTI FISIK WORKSHOP (SEMUA FOTO YANG DIUNGGAH OLEH OPERATOR) -->
      ${allPhotos.length > 0 ? `
        <div class="space-y-3 pt-3 border-t border-slate-200">
          <div class="flex items-center justify-between">
            <h4 class="text-xs font-black text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
              <i data-lucide="camera" class="w-4 h-4 text-purple-600"></i>
              <span>Galeri Foto Bukti Pengerjaan Workshop (${allPhotos.length} Foto Diunggah)</span>
            </h4>
            <span class="text-[11px] text-purple-700 font-bold bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-100">Live Camera Proof</span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            ${allPhotos.map((ph, idx) => `
              <div class="group relative rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-xs hover:shadow-md transition">
                <div class="h-44 overflow-hidden bg-slate-100 flex items-center justify-center relative">
                  <img src="${fixUrl(ph.photoUrl)}" alt="${ph.caption || 'Foto Workshop'}" class="w-full h-full object-cover group-hover:scale-105 transition duration-300">
                  <a href="${fixUrl(ph.photoUrl)}" target="_blank" class="absolute bottom-2 right-2 p-1.5 rounded-lg bg-slate-900/80 hover:bg-purple-600 text-white transition shadow-sm" title="Perbesar Foto">
                    <i data-lucide="zoom-in" class="w-3.5 h-3.5"></i>
                  </a>
                </div>
                <div class="p-3 bg-white border-t border-slate-100 text-left">
                  <span class="text-[10px] font-black text-purple-700 uppercase tracking-wide block">${ph.stageLabel || ph.stage || 'Update Workshop'}</span>
                  <p class="text-xs text-slate-800 font-semibold mt-0.5 line-clamp-2">${ph.caption || 'Foto proses produksi'}</p>
                  <div class="flex items-center justify-between text-[10px] text-slate-400 mt-1.5 pt-1.5 border-t border-slate-50">
                    <span>${ph.operatorName || 'Operator ARMEY'}</span>
                    <span>${ph.timestamp || ''}</span>
                  </div>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      ` : ''}

      <!-- 8. Ekspedisi & Logistik -->
      <div class="p-4 sm:p-5 rounded-2xl bg-purple-50/70 border border-purple-200/80 flex items-start gap-3.5">
        <div class="p-2.5 bg-purple-600 text-white rounded-xl shrink-0 shadow-xs">
          <i data-lucide="truck" class="w-5 h-5"></i>
        </div>
        <div class="w-full space-y-1">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span class="text-xs font-extrabold text-purple-900 uppercase tracking-wider flex items-center gap-2">
              <span>Informasi Logistik & Pengiriman Kargo</span>
              <span class="inline-flex items-center gap-1 text-[10px] text-emerald-700 font-bold bg-emerald-100 px-2 py-0.5 rounded-full">
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                Terkirim
              </span>
            </span>
            ${(order.shippingCourier && order.shippingCourier.includes('Resi:')) ? `
              <div class="flex items-center gap-2">
                <button type="button" onclick="navigator.clipboard.writeText('${(order.shippingCourier.match(/Resi:\s*([A-Za-z0-9\-]+)/) || [])[1] || 'JTC-8829103982BDG'}'); alert('Nomor Resi JTC-8829103982BDG berhasil disalin ke clipboard!');" class="text-[11px] font-bold text-purple-700 bg-white hover:bg-purple-100 px-2.5 py-1 rounded-lg border border-purple-200 shadow-2xs transition cursor-pointer flex items-center gap-1">
                  <i data-lucide="copy" class="w-3.5 h-3.5"></i>
                  <span>Salin Resi</span>
                </button>
                <a href="https://www.jet.co.id/track" target="_blank" rel="noopener noreferrer" class="text-[11px] font-bold text-indigo-700 bg-white hover:bg-indigo-50 px-2.5 py-1 rounded-lg border border-indigo-200 shadow-2xs transition flex items-center gap-1">
                  <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
                  <span>Lacak Ekspedisi</span>
                </a>
              </div>
            ` : ''}
          </div>
          <p class="text-xs text-slate-800 font-bold">
            ${order.shippingCourier || "Armada Logistik ARMEY Express / Kargo Resmi"} 
            ${order.destinationAddress ? `• Tujuan: ${order.destinationAddress}` : ''}
          </p>
          <p class="text-[11px] text-slate-500">Resi kargo otomatis diperbarui dan terintegrasi langsung setelah proses Quality Control (QC) tuntas.</p>
        </div>
      </div>

      <!-- 9. Action Buttons Modal -->
      <div class="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200">
        <button onclick="printSpkOfficialSheet()" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition border border-slate-200 cursor-pointer">
          <i data-lucide="printer" class="w-4 h-4 text-purple-600"></i>
          <span>Cetak Lembar Status SPK</span>
        </button>

        <button onclick="closeSpkModal(); openWhatsAppModal('${waConfirmText.replace(/'/g, "\\'")}')" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-extrabold text-white bg-purple-600 hover:bg-purple-700 transition shadow-lg shadow-purple-600/25 cursor-pointer">
          <svg class="w-4 h-4 fill-white shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm.01 1.67c2.2 0 4.26.86 5.82 2.41a8.17 8.17 0 012.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.17 8.17 0 01-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24zm4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.25-1.49-1.4-1.74-.14-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.13-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.34-.76-1.84-.2-.49-.4-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.11-.22-.18-.47-.31z"/></svg>
          <span>Hubungi Sales Penanggung Jawab SPK</span>
        </button>
      </div>

    </div>
  `;

  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

// Fungsi Khusus Cetak Lembar SPK Resmi A4 (Bebas 34 Halaman Kosong, Presisi & Rapi)
window.printSpkOfficialSheet = function(specificOrder) {
  const order = specificOrder || window.currentActiveSpkOrder;
  if (!order) {
    window.print();
    return;
  }

  const erpBaseUrl = (typeof ARMEY_DATA_CONFIG !== 'undefined' && ARMEY_DATA_CONFIG.erpCatalogSync?.erpBaseUrl) 
    ? ARMEY_DATA_CONFIG.erpCatalogSync.erpBaseUrl 
    : "https://app.armeycustom.my.id";

  const fixUrl = (url) => {
    if (!url) return '';
    if (url.startsWith('http://') || url.startsWith('https://')) return url;
    if (url.startsWith('/images/') || url.startsWith('images/')) return url;
    return `${erpBaseUrl}${url.startsWith('/') ? '' : '/'}${url}`;
  };

  const statusMap = {
    WAITING_DP: "1. Verifikasi Pembayaran DP",
    WAITING_DESIGN: "2. Proses Desain & ACC Mockup",
    WAITING_PURCHASING: "3. Pengadaan Bahan Baku",
    CUTTING: "4. Meja Potong & Pola (Cutting)",
    APPLICATION: "5. Sablon / Bordir Tajima / Sublim",
    SEWING: "6. Penjahitan & Assembling",
    QC_PACKING: "7. Quality Control & Packing",
    WAITING_FINAL_PAYMENT: "8. Konfirmasi Pelunasan",
    WAITING_SHIPPING: "9. Siap Kirim / Di Ekspedisi",
    SHIPPING: "9. Dalam Perjalanan Kurir",
    COMPLETED: "10. Pesanan Selesai 100%"
  };

  const STAGES = [
    { key: "WAITING_DP", step: "1. Verifikasi DP & Penerbitan SPK" },
    { key: "WAITING_DESIGN", step: "2. Desain Grafis & Mockup ACC" },
    { key: "WAITING_PURCHASING", step: "3. Pengadaan Bahan Baku" },
    { key: "CUTTING", step: "4. Meja Potong & Pola (Cutting)" },
    { key: "APPLICATION", step: "5. Sablon / Bordir Tajima / Sublim" },
    { key: "SEWING", step: "6. Penjahitan & Assembling" },
    { key: "QC_PACKING", step: "7. Quality Control & Packing" },
    { key: "WAITING_FINAL_PAYMENT", step: "8. Konfirmasi Pelunasan" },
    { key: "WAITING_SHIPPING", step: "9. Siap Kirim / Ekspedisi" },
    { key: "COMPLETED", step: "10. Pesanan Selesai" }
  ];

  const stageKeys = STAGES.map(s => s.key);
  const currIndex = stageKeys.indexOf(order.productionStatus);

  let allPhotos = [];
  if (Array.isArray(order.photos) && order.photos.length > 0) {
    allPhotos = order.photos;
  } else {
    const rawPhotos = (order.productionPhotos && order.productionPhotos.length > 0) 
      ? order.productionPhotos 
      : (order.progressPhotos || []);
    allPhotos = rawPhotos.map(p => ({
      id: p.id || '',
      stage: p.stage || '',
      stageLabel: p.stageLabel || p.stage || 'Update Workshop',
      photoUrl: fixUrl(p.photoUrl),
      caption: p.caption || '',
      timestamp: p.timestamp || '',
      operatorName: p.operatorName || ''
    }));
  }

  const printHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>LEMBAR_SPK_${order.spkNumber || 'ARMEY'}</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 10mm 12mm;
    }
    * {
      box-sizing: border-box;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }
    body {
      font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, Helvetica, Arial, sans-serif;
      color: #0f172a;
      background: #ffffff;
      margin: 0;
      padding: 0;
      font-size: 11px;
      line-height: 1.35;
    }
    .header-table {
      width: 100%;
      border-bottom: 2.5px solid #581c87;
      padding-bottom: 8px;
      margin-bottom: 10px;
    }
    .kop-logo {
      width: 50px;
      height: 50px;
      border-radius: 12px;
      overflow: hidden;
      display: inline-block;
      vertical-align: middle;
      border: 1px solid #e2e8f0;
    }
    .kop-logo img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .company-title {
      font-size: 18px;
      font-weight: 900;
      letter-spacing: 0.5px;
      color: #0f172a;
      margin: 0;
    }
    .company-title span {
      color: #7c3aed;
    }
    .company-sub {
      font-size: 9px;
      font-weight: 700;
      color: #64748b;
      letter-spacing: 1px;
      text-transform: uppercase;
      margin: 1px 0;
    }
    .company-addr {
      font-size: 8.5px;
      color: #475569;
      margin: 0;
    }
    .doc-badge {
      display: inline-block;
      padding: 5px 10px;
      background: #f3e8ff;
      border: 1px solid #d8b4fe;
      border-radius: 8px;
      color: #581c87;
      font-weight: 800;
      font-size: 11px;
      text-align: right;
    }
    .doc-heading {
      text-align: center;
      margin: 8px 0 10px 0;
    }
    .doc-heading h1 {
      margin: 0;
      font-size: 13.5px;
      font-weight: 900;
      letter-spacing: 0.5px;
      color: #1e1b4b;
      text-transform: uppercase;
    }
    .doc-heading p {
      margin: 2px 0 0 0;
      font-size: 8.5px;
      color: #64748b;
    }
    .info-grid {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 8px;
    }
    .info-grid td {
      padding: 4px 6px;
      font-size: 9.5px;
      border: 1px solid #e2e8f0;
      vertical-align: top;
    }
    .info-label {
      background: #f8fafc;
      font-weight: 700;
      color: #475569;
      width: 18%;
    }
    .info-val {
      font-weight: 600;
      color: #0f172a;
      width: 32%;
    }
    .status-highlight {
      background: #ecfdf5;
      color: #065f46;
      font-weight: 800;
      border: 1px solid #a7f3d0;
      padding: 2.5px 6px;
      border-radius: 6px;
      display: inline-block;
    }
    .timeline-table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 4px;
      font-size: 9px;
    }
    .timeline-table th {
      background: #f1f5f9;
      color: #334155;
      font-weight: 800;
      text-align: left;
      padding: 4px 6px;
      border: 1px solid #cbd5e1;
      text-transform: uppercase;
      font-size: 8px;
    }
    .timeline-table td {
      padding: 3.5px 6px;
      border: 1px solid #e2e8f0;
      vertical-align: middle;
    }
    .badge-done {
      color: #047857;
      font-weight: 800;
      background: #ecfdf5;
      padding: 1px 5px;
      border-radius: 4px;
      border: 1px solid #a7f3d0;
      display: inline-block;
    }
    .badge-curr {
      color: #6b21a8;
      font-weight: 800;
      background: #faf5ff;
      padding: 1px 5px;
      border-radius: 4px;
      border: 1px solid #e9d5ff;
      display: inline-block;
    }
    .badge-wait {
      color: #94a3b8;
      font-weight: 600;
      display: inline-block;
    }
    .gallery-container {
      margin-top: 8px;
      padding: 6px 8px;
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
    }
    .gallery-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 6px;
      margin-top: 5px;
    }
    .photo-card {
      background: white;
      border: 1px solid #cbd5e1;
      border-radius: 6px;
      padding: 3px;
      text-align: center;
    }
    .photo-card img {
      width: 100%;
      height: 62px;
      object-fit: cover;
      border-radius: 4px;
    }
    .photo-card .caption {
      font-size: 7.5px;
      font-weight: 700;
      color: #334155;
      margin-top: 2px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .photo-card .operator {
      font-size: 7px;
      color: #64748b;
    }
    .footer-signs {
      margin-top: 10px;
      width: 100%;
      border-collapse: collapse;
    }
    .footer-signs td {
      width: 33.33%;
      text-align: center;
      vertical-align: top;
      font-size: 9px;
      padding: 0 6px;
    }
    .sign-box {
      border: 1px dashed #cbd5e1;
      border-radius: 8px;
      padding: 6px;
      background: #fafafa;
      height: 75px;
      position: relative;
    }
    .stamp-badge {
      display: inline-block;
      border: 2px solid #7c3aed;
      color: #7c3aed;
      padding: 3px 6px;
      border-radius: 6px;
      font-weight: 900;
      font-size: 7.5px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      transform: rotate(-3deg);
      margin-top: 6px;
    }
  </style>
</head>
<body>
  <!-- Header Kop Surat Resmi -->
  <table class="header-table">
    <tr>
      <td style="width: 58px; vertical-align: middle;">
        <div class="kop-logo">
          <img src="https://www.armeycustom.com/images/armey-favicon-192.png" alt="ARMEY">
        </div>
      </td>
      <td style="vertical-align: middle;">
        <h2 class="company-title">ARMEY <span>CUSTOM</span></h2>
        <p class="company-sub">PT ARMEY DIGITAMA NUSANTARA • PABRIK GARMENT & PERCETAKAN</p>
        <p class="company-addr">Jl. Kp. Baru No. 38, Cigending, Kec. Ujungberung, Kota Bandung • WA: 0821-2563-3154 • Web: www.armeycustom.com</p>
      </td>
      <td style="text-align: right; vertical-align: middle; width: 200px;">
        <div class="doc-badge">
          No. SPK: <strong>${order.spkNumber || '-'}</strong><br>
          <span style="font-size: 8px; font-weight: normal; color: #475569;">Quotation: ${order.quotationNumber || '-'}</span>
        </div>
      </td>
    </tr>
  </table>

  <!-- Judul Dokumen -->
  <div class="doc-heading">
    <h1>LEMBAR TRACKING RESMI SURAT PERINTAH KERJA (SPK)</h1>
    <p>Dokumen Status Produksi Terverifikasi Sistem Digital ARMEY PRO ERP • Dicetak pada: ${new Date().toLocaleString('id-ID', { dateStyle: 'full', timeStyle: 'short' })} WIB</p>
  </div>

  <!-- Rincian Proyek -->
  <table class="info-grid">
    <tr>
      <td class="info-label">Nama Klien</td>
      <td class="info-val"><strong>${order.customerName || '-'}</strong></td>
      <td class="info-label">Jenis Produk</td>
      <td class="info-val"><strong>${order.productType || order.projectName || '-'}</strong></td>
    </tr>
    <tr>
      <td class="info-label">Instansi / Kampus</td>
      <td class="info-val">${order.organization || 'Perorangan / Komunitas'}</td>
      <td class="info-label">Bahan & Warna</td>
      <td class="info-val">${order.fabricType || 'Standar Pabrik'} ${order.fabricColor ? '(' + order.fabricColor + ')' : ''}</td>
    </tr>
    <tr>
      <td class="info-label">Jumlah Pesanan</td>
      <td class="info-val"><strong style="color: #7c3aed;">${order.quantity || '-'}</strong></td>
      <td class="info-label">Teknik Aplikasi</td>
      <td class="info-val">${order.applicationType || 'Bordir Komputer / Sablon'}</td>
    </tr>
    <tr>
      <td class="info-label">PIC Sales Rep</td>
      <td class="info-val">${order.picWorkshop || order.salesPerson || 'Sales Admin'}</td>
      <td class="info-label">Target Selesai</td>
      <td class="info-val">${order.targetDate || order.deadline || 'Sesuai Rencana Produksi'}</td>
    </tr>
    <tr>
      <td class="info-label">Status Terkini</td>
      <td colspan="3" class="info-val">
        <span class="status-highlight">● ${statusMap[order.productionStatus] || order.productionStatus} (${order.progressPercent || 78}% Selesai)</span>
        <span style="color: #64748b; font-size: 8.5px; margin-left: 8px;">Logistik: ${order.shippingCourier || order.courierInfo || 'Ambil ke Kantor'}</span>
      </td>
    </tr>
  </table>

  <!-- Rantai Estafet 10 Tahap -->
  <div style="font-weight: 800; font-size: 9.5px; color: #1e1b4b; text-transform: uppercase; margin: 6px 0 3px 0;">
    Rantai Estafet 10 Tahap Produksi & Log Pengerjaan:
  </div>
  <table class="timeline-table">
    <thead>
      <tr>
        <th style="width: 5%;">No</th>
        <th style="width: 42%;">Tahapan Produksi</th>
        <th style="width: 25%;">Status Verifikasi</th>
        <th style="width: 28%;">Waktu Penyelesaian</th>
      </tr>
    </thead>
    <tbody>
      ${STAGES.map((s, idx) => {
        const hasTimestamp = order.stageTimestamps && order.stageTimestamps[s.key];
        const isCompleted = (currIndex !== -1 && idx < currIndex) || hasTimestamp;
        const isCurrent = (currIndex !== -1 && idx === currIndex) || (order.productionStatus === s.key);

        const badgeHtml = isCurrent
          ? '<span class="badge-curr">● Sedang Berjalan</span>'
          : isCompleted
            ? '<span class="badge-done">✓ Selesai</span>'
            : '<span class="badge-wait">Menunggu Antrean</span>';

        return '<tr>' +
          '<td style="text-align: center; font-weight: bold;">' + (idx + 1) + '</td>' +
          '<td style="font-weight: ' + (isCurrent || isCompleted ? '700' : 'normal') + '; color: ' + (isCurrent ? '#6b21a8' : isCompleted ? '#0f172a' : '#94a3b8') + ';">' + s.step + '</td>' +
          '<td>' + badgeHtml + '</td>' +
          '<td style="font-size: 8.5px; color: #475569;">' + (hasTimestamp || (isCompleted ? 'Tahap Lolos Verifikasi' : '-')) + '</td>' +
        '</tr>';
      }).join('')}
    </tbody>
  </table>

  <!-- Galeri Foto Bukti Fisik Workshop -->
  ${allPhotos.length > 0 ? `
    <div class="gallery-container">
      <div style="font-weight: 800; font-size: 9px; color: #334155; text-transform: uppercase;">
        Foto Bukti Fisik Pengerjaan Workshop (Real-time Live Proof):
      </div>
      <div class="gallery-grid">
        ${allPhotos.slice(0, 4).map(ph => `
          <div class="photo-card">
            <img src="${fixUrl(ph.photoUrl)}" alt="Bukti Pengerjaan">
            <div class="caption">${ph.caption || 'Foto Workshop'}</div>
            <div class="operator">${ph.operatorName || ph.stageLabel || 'Petugas Workshop'}</div>
          </div>
        `).join('')}
      </div>
    </div>
  ` : ''}

  <!-- Tanda Tangan & Pengesahan Digital -->
  <table class="footer-signs">
    <tr>
      <td>
        <div class="sign-box">
          <span style="font-weight: 700; color: #64748b; font-size: 8px;">Kepala Produksi & QC</span>
          <div style="margin-top: 22px; font-weight: 800; color: #0f172a;">Muhammad Lutfhi Fauzan</div>
          <div style="font-size: 7.5px; color: #64748b;">Workshop Head Master</div>
        </div>
      </td>
      <td>
        <div class="sign-box">
          <span style="font-weight: 700; color: #64748b; font-size: 8px;">Stempel Digital Resmi</span>
          <br>
          <div class="stamp-badge">
            VERIFIED FACTORY<br>ARMEY CUSTOM
          </div>
        </div>
      </td>
      <td>
        <div class="sign-box">
          <span style="font-weight: 700; color: #64748b; font-size: 8px;">Penanggung Jawab Sales (PIC)</span>
          <div style="margin-top: 22px; font-weight: 800; color: #0f172a;">${order.picWorkshop || 'Rapi Adriansyah, S.Sos'}</div>
          <div style="font-size: 7.5px; color: #64748b;">Sales & Customer Care</div>
        </div>
      </td>
    </tr>
  </table>

  <div style="margin-top: 8px; text-align: center; font-size: 7.5px; color: #94a3b8; border-top: 1px solid #f1f5f9; padding-top: 4px;">
    Lembar ini diterbitkan otomatis oleh sistem ERP ARMEY CUSTOM (PT ARMEY DIGITAMA NUSANTARA) sebagai bukti status valid pengerjaan barang.
  </div>
</body>
</html>
  `;

  // Hidden Iframe
  let printIframe = document.getElementById('spk-print-iframe');
  if (!printIframe) {
    printIframe = document.createElement('iframe');
    printIframe.id = 'spk-print-iframe';
    printIframe.style.position = 'fixed';
    printIframe.style.right = '0';
    printIframe.style.bottom = '0';
    printIframe.style.width = '0';
    printIframe.style.height = '0';
    printIframe.style.border = '0';
    document.body.appendChild(printIframe);
  }

  const iframeDoc = printIframe.contentDocument || printIframe.contentWindow.document;
  iframeDoc.open();
  iframeDoc.write(printHtml);
  iframeDoc.close();

  setTimeout(() => {
    try {
      printIframe.contentWindow.focus();
      printIframe.contentWindow.print();
    } catch(e) {
      console.warn("Iframe print fallback:", e);
      window.print();
    }
  }, 400);
};

// Sub-fungsi: Render Tampilan Jika SPK Tidak Ditemukan (Jelas & Solutif)
function renderNotFoundOrderModal(query, modalBody) {
  const safeQuery = escapeHtml(query);
  modalBody.innerHTML = `
    <div class="py-8 px-2 text-center space-y-6 max-w-lg mx-auto">
      <div class="w-20 h-20 rounded-3xl bg-amber-100 text-amber-600 flex items-center justify-center mx-auto shadow-md border border-amber-200">
        <i data-lucide="alert-triangle" class="w-10 h-10"></i>
      </div>

      <div class="space-y-2">
        <span class="text-xs font-extrabold text-amber-700 uppercase tracking-wider bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
          Data SPK Tidak Ditemukan
        </span>
        <h3 class="text-xl font-black text-slate-900 font-heading">
          Nomor SPK "<span class="text-purple-600">${safeQuery}</span>" Belum Terbaca di Sistem
        </h3>
        <p class="text-xs text-slate-500 leading-relaxed">
          Kemungkinan nomor SPK belum diinput oleh bagian administrasi workshop, salah format pengetikan, atau pesanan Anda baru saja didaftarkan hari ini.
        </p>
      </div>

      <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-left space-y-2">
        <span class="text-xs font-extrabold text-slate-700 block">💡 Tips Pencarian:</span>
        <ul class="text-xs text-slate-600 space-y-1 list-disc pl-4">
          <li>Pastikan format nomor SPK sesuai surat pesanan / nota resmi Anda.</li>
          <li>Anda juga bisa mencoba memasukkan <strong>Kode Quotation (QTO)</strong> atau <strong>Nomor WhatsApp</strong> Anda saat memesan.</li>
        </ul>
      </div>

      <div class="space-y-3 pt-2">
        <button 
          onclick="closeSpkModal(); openWhatsAppModal('Halo Customer Care ARMEY CUSTOM, saya mencoba lacak pesanan dengan nomor: *${safeQuery}*, tetapi belum terbaca di sistem live web. Mohon bantuannya untuk pengecekan status manual di workshop ya. Terima kasih!')" 
          class="w-full py-3.5 px-6 rounded-2xl text-xs font-extrabold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 transition shadow-lg shadow-purple-600/30 flex items-center justify-center gap-2 cursor-pointer"
        >
          <svg class="w-4 h-4 fill-white shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm.01 1.67c2.2 0 4.26.86 5.82 2.41a8.17 8.17 0 012.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.17 8.17 0 01-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24zm4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.25-1.49-1.4-1.74-.14-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.13-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.34-.76-1.84-.2-.49-.4-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.11-.22-.18-.47-.31z"/></svg>
          <span>Hubungi CS WhatsApp Untuk Pengecekan Manual</span>
        </button>

        <button onclick="closeSpkModal()" class="w-full py-2.5 text-xs font-bold text-slate-500 hover:text-slate-800 transition">
          Tutup & Coba Nomor SPK Lain
        </button>
      </div>
    </div>
  `;

  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

function closeSpkModal() {
  const modal = document.getElementById("spk-modal");
  if (modal) {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  }
}

// ==========================================
// D. FILTERABLE PORTFOLIO & REELS VIDEO PLAYER
// ==========================================
function initPortfolio() {
  const container = document.getElementById("portfolio-grid");
  const filterBtns = document.querySelectorAll(".portfolio-filter-btn");

  if (!container) return;

  if (container.querySelectorAll('.portfolio-video-card').length > 0) {
    if (typeof window.initPortfolioVideoListeners === 'function') {
      window.initPortfolioVideoListeners();
    }
    return;
  }

  const renderItems = (cat = "all") => {
    // Stop all running videos before switching categories
    document.querySelectorAll(".portfolio-video-element").forEach(v => {
      try { v.pause(); } catch(e) {}
    });

    const filtered = cat === "all" ? PORTFOLIO_ITEMS : PORTFOLIO_ITEMS.filter(item => item.category === cat);
    
    container.innerHTML = filtered.map(item => `
      <div class="group relative bg-white rounded-3xl overflow-hidden border border-slate-200/90 hover:border-purple-400 transition-all duration-300 hover-lift shadow-sm hover:shadow-xl flex flex-col">
        <!-- Instagram Reel Video / Showcase Container -->
        <div class="relative w-full aspect-[4/5] bg-slate-950 overflow-hidden cursor-pointer select-none" onclick="togglePortfolioVideo(${item.id}, event)">
          
          ${item.videoUrl ? `
            <!-- Native HTML5 Video -->
            <video 
              id="portfolio-video-${item.id}"
              data-id="${item.id}"
              data-start="${item.startTime || 0}"
              data-end="${item.endTime || ((item.startTime || 0) + 14)}"
              class="portfolio-video-element w-full h-full object-cover transition-transform duration-500"
              playsinline 
              muted
              preload="metadata"
              poster="${item.image}"
              src="${item.videoUrl}">
            </video>
          ` : `
            <!-- Official Instagram Reel Cover Image -->
            <div id="portfolio-media-container-${item.id}" class="w-full h-full relative">
              <img src="${item.image}" alt="${item.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy">
              <div class="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
            </div>
          `}

          <!-- Top Instagram Reel Header Overlay -->
          <div class="absolute top-0 inset-x-0 p-3.5 bg-gradient-to-b from-slate-950/85 via-slate-950/40 to-transparent flex items-center justify-between z-10 pointer-events-none">
            <div class="flex items-center gap-2">
              <div class="w-7 h-7 rounded-full bg-gradient-to-tr from-amber-500 to-purple-600 border border-white/60 flex items-center justify-center text-[11px] font-black text-white shadow-sm">
                A
              </div>
              <div>
                <div class="flex items-center gap-1">
                  <span class="text-xs font-bold text-white drop-shadow">@armey_custom</span>
                  <svg class="w-3.5 h-3.5 text-purple-400 fill-purple-400" viewBox="0 0 24 24"><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-1.9 14.7l-4.2-4.2 1.4-1.4 2.8 2.8 6.8-6.8 1.4 1.4-8.2 8.2z"/></svg>
                </div>
                <span class="text-[10px] text-purple-200 font-semibold drop-shadow block leading-none">Reel Produksi Asli</span>
              </div>
            </div>

            <div class="flex items-center gap-1.5">
              <span class="px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-slate-900/80 text-amber-300 backdrop-blur-md border border-white/20 flex items-center gap-1">
                <i data-lucide="eye" class="w-3.5 h-3.5 text-amber-300"></i>
                <span>${item.views}</span>
              </span>
            </div>
          </div>

          <!-- Center Play/Pause Glassmorphic Button Overlay -->
          <div class="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
            <button 
              id="portfolio-center-btn-${item.id}"
              class="w-16 h-16 rounded-full bg-slate-950/70 hover:bg-purple-600/90 text-white backdrop-blur-md border border-white/30 flex items-center justify-center transition-all duration-300 transform group-hover:scale-105 shadow-2xl pointer-events-auto cursor-pointer"
              onclick="togglePortfolioVideo(${item.id}, event)"
              title="${item.videoUrl ? 'Putar / Jeda Video' : (item.reelId ? 'Putar Reel Instagram' : 'Buka Detail Spesifikasi')}">
              <i id="portfolio-center-icon-${item.id}" data-lucide="play" class="w-7 h-7 fill-white translate-x-0.5 text-white"></i>
            </button>
          </div>

          ${item.videoUrl ? `
            <!-- Bottom Video Controls Overlay (Play/Pause, Scrubber, Sound Toggle, Fullscreen) -->
            <div class="absolute bottom-0 inset-x-0 p-3 pt-6 bg-gradient-to-t from-slate-950/95 via-slate-950/60 to-transparent z-10 flex flex-col gap-2 pointer-events-auto" onclick="event.stopPropagation()">
              <div class="portfolio-progress-container w-full h-1.5 bg-white/25 hover:h-2.5 rounded-full cursor-pointer relative overflow-hidden transition-all" onclick="seekPortfolioVideo(${item.id}, event)" title="Klik untuk melompat durasi">
                <div id="portfolio-progress-${item.id}" class="h-full bg-gradient-to-r from-purple-500 to-amber-400 rounded-full transition-all duration-100" style="width: 0%"></div>
              </div>

              <div class="flex items-center justify-between text-white">
                <div class="flex items-center gap-2">
                  <button 
                    onclick="togglePortfolioVideo(${item.id}, event)"
                    class="px-2.5 py-1 rounded-lg bg-white/15 hover:bg-purple-600 text-white text-[11px] font-extrabold backdrop-blur-md border border-white/20 transition flex items-center gap-1.5 cursor-pointer"
                    title="Putar / Jeda Video">
                    <i id="portfolio-btn-icon-${item.id}" data-lucide="play" class="w-3.5 h-3.5 fill-white"></i>
                    <span id="portfolio-btn-label-${item.id}">Putar</span>
                  </button>
                  <span id="portfolio-time-${item.id}" class="text-[10px] font-mono font-bold text-white/80">00:00 / 00:14</span>
                </div>

                <div class="flex items-center gap-1.5">
                  <button 
                    onclick="togglePortfolioAudio(${item.id}, event)"
                    id="portfolio-audio-btn-${item.id}"
                    class="p-1.5 rounded-lg bg-white/15 hover:bg-purple-600 text-white backdrop-blur-md border border-white/20 transition flex items-center gap-1 text-[11px] font-bold cursor-pointer"
                    title="Nyalakan/Matikan Suara">
                    <i id="portfolio-audio-icon-${item.id}" data-lucide="volume-x" class="w-3.5 h-3.5 text-purple-300"></i>
                    <span id="portfolio-audio-label-${item.id}" class="text-[10px]">Mute</span>
                  </button>
                  <button 
                    onclick="openPortfolioModal(${item.id}); event.stopPropagation();"
                    class="p-1.5 rounded-lg bg-white/15 hover:bg-purple-600 text-white backdrop-blur-md border border-white/20 transition cursor-pointer"
                    title="Perbesar Layar Penuh">
                    <i data-lucide="maximize-2" class="w-3.5 h-3.5 text-white"></i>
                  </button>
                </div>
              </div>
            </div>
          ` : `
            <!-- Bottom Reel Pill for Items without direct MP4 -->
            <div class="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-slate-950/90 to-transparent z-10 flex items-center justify-between text-white pointer-events-none">
              <span class="text-[11px] font-bold text-white/90 flex items-center gap-1">
                <i data-lucide="play-circle" class="w-3.5 h-3.5 text-purple-400"></i>
                <span>Reel Resmi @armey_custom</span>
              </span>
              <span class="text-[10px] font-bold text-amber-300 bg-black/40 px-2 py-0.5 rounded-full border border-white/10">
                ${item.likes} Suka
              </span>
            </div>
          `}

        </div>

        <!-- Card Info Section -->
        <div class="p-5 flex-1 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between gap-2 mb-2">
              <span class="px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-purple-50 text-purple-700 border border-purple-100">
                ${item.categoryName}
              </span>
              <span class="px-2.5 py-1 rounded-full text-xs font-black bg-amber-400 text-slate-950 shadow-2xs">
                ${item.priceTag}
              </span>
            </div>

            <h4 class="text-base font-extrabold text-slate-900 group-hover:text-purple-700 transition-colors line-clamp-1 font-heading">${item.title}</h4>
            <p class="text-[11px] font-bold text-purple-600 mt-1 uppercase tracking-wider">${item.client} • Qty: ${item.qty}</p>
            <p class="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">${item.description}</p>
          </div>

          <div class="mt-4 pt-3 border-t border-slate-100 flex flex-col gap-3">
            <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs flex flex-col gap-1">
              <div class="flex items-center justify-between">
                <span class="text-slate-400 font-semibold text-[11px]">Bahan:</span>
                <span class="text-slate-800 font-bold truncate max-w-[180px]">${item.material}</span>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-slate-400 font-semibold text-[11px]">Kustom:</span>
                <span class="text-purple-700 font-bold truncate max-w-[180px]">${item.technique}</span>
              </div>
            </div>

            <div class="flex items-center gap-2">
              <button onclick="openPortfolioModal(${item.id})" class="flex-1 py-2.5 px-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-extrabold transition shadow-sm shadow-purple-600/30 flex items-center justify-center gap-1.5 cursor-pointer">
                <i data-lucide="${item.videoUrl ? 'play-circle' : 'eye'}" class="w-4 h-4"></i>
                <span>${item.videoUrl ? 'Putar & Spesifikasi' : 'Lihat Reel & Spesifikasi'}</span>
              </button>
              <a href="${item.reelUrl || 'https://instagram.com/armey_custom'}" target="_blank" class="py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-purple-50 hover:text-purple-700 text-slate-700 text-xs font-bold transition flex items-center gap-1.5 border border-slate-200" title="Buka Profil IG @armey_custom">
                <i data-lucide="instagram" class="w-4 h-4 text-purple-600"></i>
                <span class="hidden sm:inline">IG</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    `).join("");

    // Attach listeners for timeupdate and progress to items with direct videos
    filtered.forEach(item => {
      if (item.videoUrl) {
        attachPortfolioVideoListeners(item.id);
      }
    });

    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }
  };

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => {
        b.classList.remove("bg-purple-600", "text-white", "shadow-purple-600/30", "border-purple-600");
        b.classList.add("bg-white", "text-slate-700", "border-slate-200");
      });
      btn.classList.add("bg-purple-600", "text-white", "shadow-purple-600/30", "border-purple-600");
      btn.classList.remove("bg-white", "text-slate-700", "border-slate-200");
      renderItems(btn.getAttribute("data-category"));
    });
  });

  renderItems("all");
}

function attachPortfolioVideoListeners(id) {
  const video = document.getElementById(`portfolio-video-${id}`);
  if (!video) return;

  const progressBar = document.getElementById(`portfolio-progress-${id}`);
  const timeLabel = document.getElementById(`portfolio-time-${id}`);

  video.addEventListener("timeupdate", () => {
    const start = parseFloat(video.getAttribute("data-start")) || 0;
    const end = parseFloat(video.getAttribute("data-end")) || (video.duration || (start + 14));
    const segmentDuration = Math.max(1, end - start);

    // Loop within designated production segment
    if (video.currentTime >= end) {
      video.currentTime = start;
      if (!video.paused) {
        video.play().catch(() => {});
      }
    }

    const elapsed = Math.max(0, video.currentTime - start);
    if (progressBar) {
      const pct = Math.min(100, Math.max(0, (elapsed / segmentDuration) * 100));
      progressBar.style.width = pct + "%";
    }
    if (timeLabel) {
      const curMin = Math.floor(elapsed / 60);
      const curSec = Math.floor(elapsed % 60).toString().padStart(2, "0");
      const durMin = Math.floor(segmentDuration / 60);
      const durSec = Math.floor(segmentDuration % 60).toString().padStart(2, "0");
      timeLabel.textContent = `${curMin}:${curSec} / ${durMin}:${durSec}`;
    }
  });

  video.addEventListener("ended", () => {
    updateVideoUIState(id, false);
    const start = parseFloat(video.getAttribute("data-start")) || 0;
    video.currentTime = start;
  });
}

// ==========================================
// UNIVERSAL AUDIO/VIDEO CONFLICT MANAGER (Anti Double Sound)
// Menghentikan otomatis suara video/audio lain saat ada satu media yang aktif
// ==========================================
window.updateHeroVideoSoundUI = function(isMuted) {
  const soundIcon = document.getElementById('sound-icon');
  const soundLabel = document.getElementById('sound-label');
  const soundToggle = document.getElementById('video-sound-toggle');
  const soundDot = document.getElementById('sound-status-dot');
  const bottomSoundIcon = document.getElementById('bottom-sound-icon');
  const bottomSoundLabel = document.getElementById('bottom-sound-label');
  const bottomSoundBtn = document.getElementById('bottom-sound-btn');

  if (isMuted) {
    if (soundLabel) {
      soundLabel.textContent = "SUARA: OFF";
      soundLabel.className = "text-xs font-black tracking-wider uppercase text-white drop-shadow";
    }
    if (soundIcon) {
      soundIcon.setAttribute('data-lucide', 'volume-x');
      soundIcon.className = "w-5 h-5 text-rose-400 shrink-0";
      soundIcon.style.strokeWidth = "2.5";
    }
    if (soundDot) {
      soundDot.className = "w-2.5 h-2.5 rounded-full bg-rose-500 shrink-0 animate-ping";
      soundDot.style.boxShadow = "0 0 10px #ef4444";
    }
    if (soundToggle) {
      soundToggle.style.backgroundColor = "#0b0f19";
      soundToggle.style.borderColor = "#ef4444";
      soundToggle.style.boxShadow = "0 8px 24px -2px rgba(0, 0, 0, 0.8), 0 0 14px rgba(239, 68, 68, 0.4)";
    }
    if (bottomSoundLabel) {
      bottomSoundLabel.textContent = "SUARA: OFF";
      bottomSoundLabel.className = "font-black text-xs text-rose-600";
    }
    if (bottomSoundIcon) {
      bottomSoundIcon.setAttribute('data-lucide', 'volume-x');
      bottomSoundIcon.className = "w-4 h-4 text-rose-600 shrink-0";
      bottomSoundIcon.style.strokeWidth = "2.5";
    }
    if (bottomSoundBtn) {
      bottomSoundBtn.style.borderColor = "#fecdd3";
      bottomSoundBtn.style.backgroundColor = "#fff1f2";
    }
  } else {
    if (soundLabel) {
      soundLabel.textContent = "SUARA: ON";
      soundLabel.className = "text-xs font-black tracking-wider uppercase text-white drop-shadow";
    }
    if (soundIcon) {
      soundIcon.setAttribute('data-lucide', 'volume-2');
      soundIcon.className = "w-5 h-5 text-emerald-400 shrink-0";
      soundIcon.style.strokeWidth = "2.5";
    }
    if (soundDot) {
      soundDot.className = "w-2.5 h-2.5 rounded-full bg-emerald-400 shrink-0 animate-pulse";
      soundDot.style.boxShadow = "0 0 10px #10b981";
    }
    if (soundToggle) {
      soundToggle.style.backgroundColor = "#0b0f19";
      soundToggle.style.borderColor = "#10b981";
      soundToggle.style.boxShadow = "0 8px 24px -2px rgba(0, 0, 0, 0.8), 0 0 14px rgba(16, 185, 129, 0.45)";
    }
    if (bottomSoundLabel) {
      bottomSoundLabel.textContent = "SUARA: ON";
      bottomSoundLabel.className = "font-black text-xs text-emerald-700";
    }
    if (bottomSoundIcon) {
      bottomSoundIcon.setAttribute('data-lucide', 'volume-2');
      bottomSoundIcon.className = "w-4 h-4 text-emerald-600 shrink-0";
      bottomSoundIcon.style.strokeWidth = "2.5";
    }
    if (bottomSoundBtn) {
      bottomSoundBtn.style.borderColor = "#a7f3d0";
      bottomSoundBtn.style.backgroundColor = "#ecfdf5";
    }
  }
  if (typeof lucide !== 'undefined' && typeof lucide.createIcons === 'function') {
    try { lucide.createIcons(); } catch(e) {}
  }
};

window.pauseAllOtherMedia = function(exceptElement) {
  // 1. Mute video hero jika bukan elemen yang aktif
  const heroVid = document.getElementById('hero-video-player');
  if (heroVid && heroVid !== exceptElement && !heroVid.muted) {
    heroVid.muted = true;
    if (typeof window.updateHeroVideoSoundUI === 'function') {
      window.updateHeroVideoSoundUI(true);
    }
  }

  // 2. Pause semua video portfolio di grid
  document.querySelectorAll(".portfolio-video-element").forEach(v => {
    if (v !== exceptElement && !v.paused) {
      try { v.pause(); } catch(e) {}
      const otherId = v.getAttribute("data-id");
      if (otherId && typeof updateVideoUIState === 'function') {
        updateVideoUIState(otherId, false);
      }
    }
  });

  // 3. Pause video di modal portofolio
  const modalVideo = document.getElementById('modal-portfolio-video');
  if (modalVideo && modalVideo !== exceptElement && !modalVideo.paused) {
    try { modalVideo.pause(); } catch(e) {}
  }

  // 4. Hentikan suara audio Mey AI jika ada video yang aktif
  if (window.stopArmeyAIVoice && typeof window.stopArmeyAIVoice === 'function') {
    try { window.stopArmeyAIVoice(); } catch(e) {}
  }
};

// Global Event Capture: Deteksi setiap kali ada media yang di-play
document.addEventListener('play', function(e) {
  const target = e.target;
  if (target) {
    window.pauseAllOtherMedia(target);
  }
}, true);

// ==========================================
// HERO VIDEO PLAYER CONTROLS (HOMEPAGE SHOWCASE)
// ==========================================
window.toggleHeroVideoPlay = function() {
  const video = document.getElementById('hero-video-player');
  const overlay = document.getElementById('hero-video-play-overlay');
  const bottomIcon = document.getElementById('bottom-play-icon');
  if (!video) return;

  if (!video.src || video.src === window.location.href) {
    const dataSrc = video.getAttribute('data-src') || 'videos/hero-armey.mp4?v=faststart-1';
    video.src = dataSrc;
    video.load();
  }

  // 1. Jika video sedang berputar dan masih muted:
  // User klik video biasanya INGIN DENGAR SUARA!
  // Jadi langsung nyalakan suara tanpa menghentikan putaran video
  if (!video.paused && video.muted) {
    if (typeof window.pauseAllOtherMedia === 'function') {
      window.pauseAllOtherMedia(video);
    }
    video.muted = false;
    video.volume = 1.0;
    try { localStorage.setItem('armey_hero_sound', 'on'); } catch(e) {}
    if (typeof window.updateHeroVideoSoundUI === 'function') {
      window.updateHeroVideoSoundUI(false);
    }
    return;
  }

  // 2. Jika video sedang pause: putar video dan aktifkan suara
  if (video.paused) {
    if (typeof window.pauseAllOtherMedia === 'function') {
      window.pauseAllOtherMedia(video);
    }
    video.muted = false;
    video.volume = 1.0;
    video.play().then(() => {
      if (overlay) overlay.classList.add('hidden');
      if (bottomIcon) bottomIcon.setAttribute('data-lucide', 'pause');
      try { localStorage.setItem('armey_hero_sound', 'on'); } catch(e) {}
      if (typeof window.updateHeroVideoSoundUI === 'function') {
        window.updateHeroVideoSoundUI(false);
      }
      if (typeof lucide !== 'undefined') lucide.createIcons();
    }).catch(err => {
      console.warn("Hero video play error:", err);
      video.muted = true;
      video.play().catch(() => {});
      if (typeof window.updateHeroVideoSoundUI === 'function') {
        window.updateHeroVideoSoundUI(true);
      }
    });
  } else {
    // 3. Jika video sudah bersuara dan sedang berputar: klik jeda/pause
    video.pause();
    if (overlay) overlay.classList.remove('hidden');
    if (bottomIcon) bottomIcon.setAttribute('data-lucide', 'play');
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }
};

window.toggleHeroVideoSound = function(e) {
  if (e && e.stopPropagation) e.stopPropagation();
  const video = document.getElementById('hero-video-player');
  if (!video) return;

  if (video.muted) {
    if (typeof window.pauseAllOtherMedia === 'function') {
      window.pauseAllOtherMedia(video);
    }
    video.muted = false;
    video.volume = 1.0;
    video.play().catch(() => {});
    try { localStorage.setItem('armey_hero_sound', 'on'); } catch(e) {}
    if (typeof window.updateHeroVideoSoundUI === 'function') {
      window.updateHeroVideoSoundUI(false);
    }
  } else {
    video.muted = true;
    try { localStorage.setItem('armey_hero_sound', 'off'); } catch(e) {}
    if (typeof window.updateHeroVideoSoundUI === 'function') {
      window.updateHeroVideoSoundUI(true);
    }
  }
};

window.initHeroVideo = function() {
  const video = document.getElementById('hero-video-player');
  const overlay = document.getElementById('hero-video-play-overlay');
  const bottomIcon = document.getElementById('bottom-play-icon');
  const igFallback = document.getElementById('ig-fallback-container');
  const soundToggle = document.getElementById('video-sound-toggle');
  if (!video) return;

  if (!video.src || video.src === window.location.href) {
    const dataSrc = video.getAttribute('data-src') || 'videos/hero-armey.mp4?v=faststart-1';
    video.src = dataSrc;
  }

  video.addEventListener('play', () => {
    if (overlay) overlay.classList.add('hidden');
    if (bottomIcon) bottomIcon.setAttribute('data-lucide', 'pause');
    if (typeof lucide !== 'undefined') lucide.createIcons();
  });

  video.addEventListener('pause', () => {
    if (overlay) overlay.classList.remove('hidden');
    if (bottomIcon) bottomIcon.setAttribute('data-lucide', 'play');
    if (typeof lucide !== 'undefined') lucide.createIcons();
  });

  if (igFallback) {
    video.addEventListener('error', () => {
      video.classList.add('hidden');
      if (overlay) overlay.classList.add('hidden');
      igFallback.classList.remove('hidden');
      if (soundToggle) soundToggle.classList.add('hidden');
    }, true);
  }

  function activateSound() {
    if (!video) return;
    video.muted = false;
    video.volume = 1.0;
    const playP = video.play();
    if (playP !== undefined) {
      playP.then(() => {
        try { localStorage.setItem('armey_hero_sound', 'on'); } catch(e) {}
        if (typeof window.updateHeroVideoSoundUI === 'function') {
          window.updateHeroVideoSoundUI(false);
        }
      }).catch(() => {});
    }
  }

  // Coba langsung putar unmuted dengan SUARA AKTIF (SUARA: ON)
  video.muted = false;
  video.volume = 1.0;

  const playPromise = video.play();
  if (playPromise !== undefined) {
    playPromise.then(() => {
      // Browser mengizinkan unmuted autoplay secara langsung!
      try { localStorage.setItem('armey_hero_sound', 'on'); } catch(e) {}
      if (typeof window.updateHeroVideoSoundUI === 'function') {
        window.updateHeroVideoSoundUI(false);
      }
    }).catch(err => {
      // Browser membatasi unmuted autoplay sebelum interaksi:
      // Putar muted terlebih dahulu agar video tetap berjalan mulus
      video.muted = true;
      video.play().catch(() => {});
      if (typeof window.updateHeroVideoSoundUI === 'function') {
        window.updateHeroVideoSoundUI(true);
      }

      // Begitu ada interaksi pertama apa pun (klik, tap layar, sentuh pointer, tekan tombol keyboard):
      // SUARA LANGSUNG OTOMATIS BERPUTAR seketika!
      function autoEnableSoundOnGesture() {
        activateSound();
        const gestureEvents = ['pointerdown', 'mousedown', 'touchstart', 'touchend', 'click', 'keydown'];
        gestureEvents.forEach(evt => {
          window.removeEventListener(evt, autoEnableSoundOnGesture, { capture: true });
          document.removeEventListener(evt, autoEnableSoundOnGesture, { capture: true });
        });
      }

      const gestureEvents = ['pointerdown', 'mousedown', 'touchstart', 'touchend', 'click', 'keydown'];
      gestureEvents.forEach(evt => {
        window.addEventListener(evt, autoEnableSoundOnGesture, { capture: true, once: true });
        document.addEventListener(evt, autoEnableSoundOnGesture, { capture: true, once: true });
      });
    });
  }
};

// Jalankan SEGERA tanpa delay agar tidak kehilangan context user gesture saat reload/navigasi
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', window.initHeroVideo);
} else {
  window.initHeroVideo();
}
window.addEventListener('load', window.initHeroVideo);

function togglePortfolioVideo(id, e) {
  if (e) {
    e.stopPropagation();
  }
  const items = (window.PORTFOLIO_ITEMS && window.PORTFOLIO_ITEMS.length) ? window.PORTFOLIO_ITEMS : PORTFOLIO_ITEMS;
  const item = items.find(p => p.id == id);
  if (!item) return;

  const video = document.getElementById(`portfolio-video-${id}`);
  if (!video) return;

  if (video.paused) {
    // Pause semua video lain & matikan suara video lain agar tidak bentrok
    window.pauseAllOtherMedia(video);

    video.play().then(() => {
      updateVideoUIState(id, true);
    }).catch(err => {
      console.warn("Autoplay note:", err);
      // Mute and retry if audio policy blocked it
      video.muted = true;
      video.play().then(() => {
        updateVideoUIState(id, true);
      }).catch(() => {});
    });
  } else {
    video.pause();
    updateVideoUIState(id, false);
  }
}

function updateVideoUIState(id, isPlaying) {
  const centerBtn = document.getElementById(`portfolio-center-btn-${id}`);
  const btnLabel = document.getElementById(`portfolio-btn-label-${id}`);
  const btnSvg = document.getElementById(`portfolio-btn-svg-${id}`);

  if (isPlaying) {
    if (centerBtn) {
      centerBtn.classList.add("opacity-0", "pointer-events-none");
      centerBtn.classList.remove("opacity-100");
    }
    if (btnLabel) btnLabel.textContent = "Jeda";
    if (btnSvg) {
      btnSvg.innerHTML = '<svg class="w-3.5 h-3.5 fill-white" viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>';
    }
  } else {
    if (centerBtn) {
      centerBtn.classList.remove("opacity-0", "pointer-events-none");
      centerBtn.classList.add("opacity-100");
    }
    if (btnLabel) btnLabel.textContent = "Putar";
    if (btnSvg) {
      btnSvg.innerHTML = '<svg class="w-3.5 h-3.5 fill-white" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>';
    }
  }
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

function togglePortfolioAudio(id, e) {
  if (e) {
    e.stopPropagation();
  }
  const video = document.getElementById(`portfolio-video-${id}`);
  if (!video) return;

  video.muted = !video.muted;
  const audioIcon = document.getElementById(`portfolio-audio-icon-${id}`);
  const audioLabel = document.getElementById(`portfolio-audio-label-${id}`);

  if (video.muted) {
    if (audioIcon) audioIcon.setAttribute("data-lucide", "volume-x");
    if (audioLabel) audioLabel.textContent = "Mute";
  } else {
    // Matikan suara video lain saat video ini dinyalakan suaranya
    window.pauseAllOtherMedia(video);
    if (audioIcon) audioIcon.setAttribute("data-lucide", "volume-2");
    if (audioLabel) audioLabel.textContent = "Suara On";
  }
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

function seekPortfolioVideo(id, e) {
  if (e) {
    e.stopPropagation();
  }
  const video = document.getElementById(`portfolio-video-${id}`);
  const bar = e.currentTarget;
  if (!video || !bar) return;

  const rect = bar.getBoundingClientRect();
  const clickX = e.clientX - rect.left;
  const pct = Math.max(0, Math.min(1, clickX / rect.width));

  const start = parseFloat(video.getAttribute("data-start")) || 0;
  const end = parseFloat(video.getAttribute("data-end")) || (video.duration || (start + 14));
  const segmentDuration = Math.max(1, end - start);

  video.currentTime = start + (pct * segmentDuration);
}

function openPortfolioModal(id) {
  const items = (window.PORTFOLIO_ITEMS && window.PORTFOLIO_ITEMS.length) ? window.PORTFOLIO_ITEMS : PORTFOLIO_ITEMS;
  const item = items.find(p => p.id == id);
  if (!item) return;

  // Hentikan suara video lain saat membuka detail modal portofolio
  if (typeof window.pauseAllOtherMedia === 'function') {
    window.pauseAllOtherMedia();
  }

  const modal = document.getElementById("portfolio-modal");
  const modalContent = document.getElementById("portfolio-modal-content");
  if (!modal || !modalContent) return;

  // Pause card videos while modal is open
  document.querySelectorAll(".portfolio-video-element").forEach(v => {
    try { v.pause(); } catch(e) {}
  });

  const videoSrc = item.videoUrl || "videos/portfolio-1-unpam.mp4";
  const mediaHtml = `
    <div class="rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 shadow-xl relative aspect-[4/5] max-h-[500px]">
      <video 
        id="modal-portfolio-video"
        class="w-full h-full object-cover"
        controls 
        autoplay 
        playsinline 
        loop 
        poster="${item.image}" 
        src="${videoSrc}">
      </video>
      <div class="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-white text-xs font-bold border border-white/20 flex items-center gap-1.5 pointer-events-none">
        <i data-lucide="video" class="w-3.5 h-3.5 text-purple-400"></i>
        <span>Video Dokumentasi Workshop Resmi</span>
      </div>
    </div>
  `;

  modalContent.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
      <!-- Left: Big Video Reel Player -->
      ${mediaHtml}

      <!-- Right: Complete Product Specs & Order WhatsApp Button -->
      <div class="flex flex-col justify-between space-y-4">
        <div>
          <div class="flex items-center gap-2 mb-2 flex-wrap">
            <span class="inline-block px-3 py-1 rounded-full text-xs font-bold bg-purple-50 text-purple-700 border border-purple-200">
              ${item.categoryName} • ${item.qty}
            </span>
            <span class="inline-block px-3 py-1 rounded-full text-xs font-extrabold bg-amber-400 text-slate-950 shadow-2xs">
              ${item.priceTag}
            </span>
            <span class="inline-block px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200">
              ${item.views} Tayangan
            </span>
          </div>
          <h3 class="text-2xl font-extrabold text-slate-900 font-heading leading-tight">${item.title}</h3>
          <p class="text-sm text-purple-700 font-bold mt-1">Klien Resmi: ${item.client}</p>
          <p class="text-xs text-slate-600 mt-3 leading-relaxed">${item.description}</p>
        </div>

        <div class="space-y-2.5 p-4 rounded-2xl bg-slate-50 border border-slate-200">
          <div class="flex justify-between text-xs py-1 border-b border-slate-200">
            <span class="text-slate-500 font-semibold">Spesifikasi Bahan:</span>
            <span class="text-slate-900 font-bold">${item.material}</span>
          </div>
          <div class="flex justify-between text-xs py-1 border-b border-slate-200">
            <span class="text-slate-500 font-semibold">Metode Kustomisasi:</span>
            <span class="text-slate-900 font-bold text-purple-700">${item.technique}</span>
          </div>
          <div class="flex justify-between text-xs py-1 border-b border-slate-200">
            <span class="text-slate-500 font-semibold">Jumlah Produksi:</span>
            <span class="text-slate-900 font-bold">${item.qty}</span>
          </div>
          <div class="flex justify-between text-xs py-1">
            <span class="text-slate-500 font-semibold">Standar Mutu:</span>
            <span class="text-emerald-700 font-bold flex items-center gap-1">
              <i data-lucide="check-circle" class="w-3.5 h-3.5"></i>
              Lulus QC 3 Tahap ARMEY Standard
            </span>
          </div>
        </div>

        <div class="flex flex-col sm:flex-row items-center gap-3 pt-2">
          <button onclick="closePortfolioModal(); openWhatsAppModal('Halo ARMEY CUSTOM, saya tertarik dengan produk \'${escapeHtml(item.title)}\' (${escapeHtml(item.priceTag)}) untuk klien ${escapeHtml(item.client)} di website. Saya ingin memesan untuk organisasi/komunitas saya.')" class="w-full sm:flex-1 text-center py-3.5 rounded-xl text-sm font-extrabold bg-purple-600 hover:bg-purple-700 text-white transition shadow-lg shadow-purple-600/25 cursor-pointer flex items-center justify-center gap-2">
            <svg class="w-4 h-4 fill-white shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm.01 1.67c2.2 0 4.26.86 5.82 2.41a8.17 8.17 0 012.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.17 8.17 0 01-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24zm4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.25-1.49-1.4-1.74-.14-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.13-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.34-.76-1.84-.2-.49-.4-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.11-.22-.18-.47-.31z"/></svg>
            <span>Pesan Spesifikasi Ini via WhatsApp</span>
          </button>
          <a href="${item.reelUrl || 'https://instagram.com/armey_custom'}" target="_blank" class="w-full sm:w-auto px-4 py-3.5 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition flex items-center justify-center gap-2 border border-slate-200" title="Buka di Instagram">
            <i data-lucide="instagram" class="w-4 h-4 text-purple-600"></i>
            <span>Buka di IG</span>
          </a>
        </div>
      </div>
    </div>
  `;

  modal.classList.remove("hidden");
  modal.classList.add("flex");

  // Immediate autoplay for modal video starting from beginning
  const modalVideo = document.getElementById("modal-portfolio-video");
  if (modalVideo) {
    modalVideo.currentTime = 0;
    modalVideo.muted = false;
    const playPromise = modalVideo.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Fallback to muted autoplay if browser autoplay policy restricts sound
        modalVideo.muted = true;
        modalVideo.play().catch(() => {});
      });
    }
  }

  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

function closePortfolioModal() {
  const modal = document.getElementById("portfolio-modal");
  const modalContent = document.getElementById("portfolio-modal-content");
  if (modal) {
    if (modalContent) {
      const videos = modalContent.querySelectorAll("video");
      videos.forEach(v => { try { v.pause(); v.currentTime = 0; } catch(e) {} });
      const iframes = modalContent.querySelectorAll("iframe");
      iframes.forEach(f => {
        try {
          const s = f.src;
          f.src = "";
          f.src = s;
        } catch(e) {}
      });
    }
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  }
}
window.openPortfolioModal = openPortfolioModal;
window.closePortfolioModal = closePortfolioModal;

// ==========================================
// E. JOIN RESELLER & MAKLON SUBMISSION
// ==========================================
function initResellerForm() {
  const form = document.getElementById("reseller-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("res-name").value;
    const city = document.getElementById("res-city").value;
    const brand = document.getElementById("res-brand").value || "Independen / Pemula";
    const phone = document.getElementById("res-phone").value;
    const estQty = document.getElementById("res-est-qty").value;

    const message = `Halo Tim Kemitraan ARMEY CUSTOM (PT ARMEY DIGITAMA NUSANTARA),\n\n` +
      `Saya ingin mendaftar sebagai *Mitra Reseller / Maklon Konveksi & Percetakan*:\n` +
      `• *Nama Lengkap*: ${name}\n` +
      `• *Domisili/Kota*: ${city}\n` +
      `• *Nama Brand / Toko*: ${brand}\n` +
      `• *Nomor WhatsApp*: ${phone}\n` +
      `• *Estimasi Kebutuhan*: ${estQty}\n\n` +
      `Mohon info katalog harga agen khusus, sistem white-label, dan aktivasi akun kemitraan resmi. Terima kasih!`;

    openWhatsAppModal(message);
    form.reset();
  });
}

// ==========================================
// F. OFFICIAL PRODUCT CATALOG (3 KATEGORI & SUB-KATEGORI)
// ==========================================
let currentCatalogCategory = 'all';
let currentCatalogTag = 'all';
let currentCatalogSearch = '';
let currentCatalogViewMode = 'grid'; // 'grid' | 'list'
let currentCatalogLimit = 16;
const CATALOG_PAGE_STEP = 16;

function initOfficialCatalog() {
  const searchInput = document.getElementById("catalog-search-input");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      currentCatalogSearch = e.target.value.trim();
      currentCatalogLimit = 16;
      renderOfficialCatalog();
    });
  }

  // 1. Terapkan data sinkronisasi ERP dari cache lokal secara instan (Zero Latency)
  try {
    const cached = localStorage.getItem("armey_erp_catalog_cache_v2") || localStorage.getItem("armey_erp_synced_images");
    if (cached) {
      const parsed = JSON.parse(cached);
      applyErpCatalogData(parsed);
    }
  } catch (e) {}

  // Render katalog pertama kali
  renderOfficialCatalog();

  // 2. Jalankan sinkronisasi live background dari ARMEY PRO ERP
  if (typeof ARMEY_DATA_CONFIG !== 'undefined' && ARMEY_DATA_CONFIG.erpCatalogSync?.syncEnabled !== false) {
    fetchLiveCatalogFromERP();

    // Auto re-sync saat tab aktif kembali (agar saat owner selesai edit di tab ERP dan kembali ke website, langsung ter-update)
    window.addEventListener("focus", () => {
      fetchLiveCatalogFromERP();
    });
  }
}

/**
 * Helper mencari item produk di ARMEY_CATALOG_DATABASE berdasarkan key ERP
 * Mendukung ID erp (knv-002), ID lokal (knv-02), normalisasi padding angka, dan nama produk
 */
function findCatalogItemByErpKey(key) {
  if (!key || typeof ARMEY_CATALOG_DATABASE === 'undefined') return null;
  const k = String(key).toLowerCase().trim();

  // 1. Direct match erpId atau id
  let item = ARMEY_CATALOG_DATABASE.find(p => 
    (p.erpId && p.erpId.toLowerCase() === k) || 
    (p.id && p.id.toLowerCase() === k)
  );
  if (item) return item;

  // 2. Normalisasi zero-padding (misal knv-002 <-> knv-02 <-> knv-2)
  const normKey = k.replace(/^([a-z]+)-0+/, '$1-');
  item = ARMEY_CATALOG_DATABASE.find(p => {
    const pIdNorm = (p.id || '').toLowerCase().replace(/^([a-z]+)-0+/, '$1-');
    const pErpNorm = (p.erpId || '').toLowerCase().replace(/^([a-z]+)-0+/, '$1-');
    return pIdNorm === normKey || pErpNorm === normKey;
  });
  if (item) return item;

  // 3. Match berdasarkan nama produk
  item = ARMEY_CATALOG_DATABASE.find(p => {
    const pName = (p.name || '').toLowerCase();
    return pName === k || pName.includes(k) || k.includes(pName);
  });
  return item;
}

/**
 * Helper mengurai rentang harga string dari ERP menjadi objek harga terstruktur
 * Contoh input: "Rp 105.000 - Rp 135.000" atau angka 105000
 */
function parseErpPrice(priceVal) {
  if (!priceVal) return null;
  if (typeof priceVal === 'number') {
    return {
      priceNum: priceVal,
      priceFormatted: 'Rp ' + priceVal.toLocaleString('id-ID'),
      priceRange: 'Rp ' + priceVal.toLocaleString('id-ID') + ' - Rp ' + (1000 * Math.round(1.35 * priceVal / 1000)).toLocaleString('id-ID')
    };
  }
  const str = String(priceVal).trim();
  const matches = str.match(/\d[\d\.\,]*/g);
  if (matches && matches.length > 0) {
    const num = parseInt(matches[0].replace(/[\.\,]/g, ''), 10);
    if (!isNaN(num) && num > 0) {
      return {
        priceNum: num,
        priceFormatted: 'Rp ' + num.toLocaleString('id-ID'),
        priceRange: str
      };
    }
  }
  return { priceNum: 0, priceFormatted: str, priceRange: str };
}

/**
 * Menerapkan data update ERP (harga, spesifikasi, foto) ke memori katalog & kartu showcase di DOM
 */
function applyErpCatalogData(payload) {
  if (!payload || typeof ARMEY_CATALOG_DATABASE === 'undefined') return 0;
  let changedCount = 0;
  const erpBase = "https://app.armeycustom.my.id";

  const customPrices = payload.customPrices || (payload.prices ? payload.prices : null);
  const customDetails = payload.customDetails || null;
  const images = payload.images || (typeof payload === 'object' && !payload.customPrices && !payload.customDetails ? payload : null);

  // 1. Terapkan Harga Kustom dari ERP (customPrices)
  if (customPrices && typeof customPrices === 'object') {
    Object.keys(customPrices).forEach(key => {
      const priceVal = customPrices[key];
      const parsed = parseErpPrice(priceVal);
      if (!parsed) return;

      const item = findCatalogItemByErpKey(key);
      if (item) {
        if (item.price !== parsed.priceFormatted || item.priceRange !== parsed.priceRange) {
          item.price = parsed.priceFormatted;
          item.priceRange = parsed.priceRange;
          item.priceNum = parsed.priceNum;
          item.baseSellingPrice = parsed.priceNum;
          changedCount++;
        }
      }
    });
  }

  // 2. Terapkan Detail & Spesifikasi Kustom dari ERP (nama, deskripsi, bahan, MOQ, leadTime)
  if (customDetails && typeof customDetails === 'object') {
    Object.keys(customDetails).forEach(key => {
      const details = customDetails[key];
      if (!details || typeof details !== 'object') return;

      const item = findCatalogItemByErpKey(key);
      if (item) {
        let itemChanged = false;
        if (details.name && item.name !== details.name) {
          item.name = details.name;
          itemChanged = true;
        }
        if (details.tagline) {
          item.tagline = details.tagline;
          itemChanged = true;
        }
        if (details.desc && item.desc !== details.desc) {
          item.desc = details.desc;
          itemChanged = true;
        }
        if (Array.isArray(details.recommendedFabrics) && details.recommendedFabrics.length > 0) {
          const matStr = details.recommendedFabrics.join(" / ");
          if (item.material !== matStr) {
            item.material = matStr;
            itemChanged = true;
          }
        }
        if (details.minOrder) {
          const moqStr = details.minOrder + " Pcs";
          if (item.moq !== moqStr) {
            item.moq = moqStr;
            itemChanged = true;
          }
        }
        if (details.estDays && item.leadTime !== details.estDays) {
          item.leadTime = details.estDays;
          itemChanged = true;
        }
        if (details.priceRange && (!customPrices || !customPrices[key])) {
          const parsed = parseErpPrice(details.priceRange);
          if (parsed && item.price !== parsed.priceFormatted) {
            item.price = parsed.priceFormatted;
            item.priceRange = parsed.priceRange;
            item.priceNum = parsed.priceNum;
            item.baseSellingPrice = parsed.priceNum;
            itemChanged = true;
          }
        }
        if (itemChanged) changedCount++;
      }
    });
  }

  // 3. Terapkan Foto Kustom dari ERP (images)
  if (images && typeof images === 'object') {
    Object.keys(images).forEach(key => {
      let imgUrl = images[key];
      if (!imgUrl || typeof imgUrl !== 'string') return;
      if (imgUrl.startsWith('data:image/')) return; // Abaikan payload base64 raksasa demi kecepatan

      if (imgUrl.startsWith('/') && !imgUrl.startsWith('/images/')) {
        imgUrl = `${erpBase}${imgUrl}`;
      }

      const item = findCatalogItemByErpKey(key);
      if (item && item.image !== imgUrl) {
        item.image = imgUrl;
        changedCount++;
      }
    });
  }

  // 4. Sinkronisasikan juga elemen showcase mockup di halaman (Carousel & Quick Pop-Up)
  document.querySelectorAll(".mockup-item-card").forEach(card => {
    const dataId = card.getAttribute("data-id") || "";
    const item = findCatalogItemByErpKey(dataId);
    if (item) {
      card.setAttribute("data-price", item.price);
      card.setAttribute("data-name", item.name);
      if (item.material) card.setAttribute("data-material", item.material);
      if (item.image) card.setAttribute("data-image", item.image);

      const priceSpan = card.querySelector(".font-heading");
      if (priceSpan && priceSpan.textContent !== item.price) {
        priceSpan.textContent = item.price;
      }
      const titleEl = card.querySelector("h4");
      if (titleEl && titleEl.textContent.trim() !== item.name) {
        titleEl.textContent = item.name;
        titleEl.setAttribute("title", item.name);
      }
      const imgEl = card.querySelector("img");
      if (imgEl && item.image && !imgEl.src.includes(item.image)) {
        imgEl.src = item.image;
      }
    }
  });

  return changedCount;
}

/**
 * Fitur Sinkronisasi Live dengan Sistem Web ARMEY PRO ERP
 * Mengambil foto kustom, update harga & spesifikasi langsung dari ARMEY PRO ERP (https://app.armeycustom.my.id)
 */
async function fetchLiveCatalogFromERP() {
  const erpBase = "https://app.armeycustom.my.id";

  // 1. Fetch data harga & spesifikasi dari /api/catalog (Sangat cepat <300ms)
  try {
    const catRes = await fetch(`${erpBase}/api/catalog?t=${Date.now()}`, {
      method: "GET",
      headers: { "Accept": "application/json" }
    });
    if (catRes.ok) {
      const catData = await catRes.json();
      if (catData && catData.success) {
        const changes = applyErpCatalogData({
          customPrices: catData.customPrices || {},
          customDetails: catData.customDetails || {}
        });
        if (changes > 0) {
          renderOfficialCatalog();
          console.log(`✅ [ERP Live Sync] Berhasil memperbarui ${changes} harga & spesifikasi dari ERP!`);
        }

        // Simpan ke cache browser
        try {
          const currentCache = JSON.parse(localStorage.getItem("armey_erp_catalog_cache_v2") || "{}");
          currentCache.customPrices = catData.customPrices || {};
          currentCache.customDetails = catData.customDetails || {};
          localStorage.setItem("armey_erp_catalog_cache_v2", JSON.stringify(currentCache));
        } catch (e) {}
      }
    }
  } catch (errCat) {
    console.warn("[ERP Live Sync] Gagal sync harga & spek ERP:", errCat.message);
  }

  // 2. Fetch data foto dari /api/catalog/images secara background
  try {
    const imgRes = await fetch(`${erpBase}/api/catalog/images?t=${Date.now()}`, {
      method: "GET",
      headers: { "Accept": "application/json" }
    });
    if (imgRes.ok) {
      const imgData = await imgRes.json();
      if (imgData && (imgData.images || typeof imgData === 'object')) {
        const rawImages = imgData.images || imgData;
        const lightweightImages = {};
        Object.keys(rawImages).forEach(k => {
          if (typeof rawImages[k] === 'string' && !rawImages[k].startsWith('data:')) {
            lightweightImages[k] = rawImages[k];
          }
        });

        const changes = applyErpCatalogData({ images: lightweightImages });
        if (changes > 0) {
          renderOfficialCatalog();
          console.log(`✅ [ERP Live Sync] Berhasil memperbarui ${changes} foto produk dari ERP!`);
        }

        // Simpan foto ke cache browser
        try {
          const currentCache = JSON.parse(localStorage.getItem("armey_erp_catalog_cache_v2") || "{}");
          currentCache.images = lightweightImages;
          localStorage.setItem("armey_erp_catalog_cache_v2", JSON.stringify(currentCache));
        } catch (e) {}
      }
    }
  } catch (errImg) {
    console.warn("[ERP Live Sync] Gagal sync foto ERP:", errImg.message);
  }
}

function setCatalogCategory(cat) {
  currentCatalogCategory = cat;

  // Update Main Tab Styles
  document.querySelectorAll(".catalog-main-tab").forEach(tab => {
    tab.classList.remove("active", "bg-purple-600", "text-white", "shadow-purple-600/25");
    tab.classList.add("bg-white", "text-slate-700", "border", "border-slate-200");
  });

  const activeTab = document.getElementById(`cat-tab-${cat}`);
  if (activeTab) {
    activeTab.classList.add("active", "bg-purple-600", "text-white", "shadow-purple-600/25");
    activeTab.classList.remove("bg-white", "text-slate-700", "border-slate-200");
  }

  currentCatalogLimit = 16;
  renderOfficialCatalog();
}

function setCatalogTag(tag) {
  currentCatalogTag = tag;

  // Update Tag Pills Styles
  document.querySelectorAll(".catalog-tag-pill").forEach(pill => {
    pill.classList.remove("active", "bg-slate-900", "text-white");
    pill.classList.add("bg-white", "text-slate-700", "border", "border-slate-200");
  });

  const activePill = document.getElementById(`tag-${tag}`);
  if (activePill) {
    activePill.classList.add("active", "bg-slate-900", "text-white");
    activePill.classList.remove("bg-white", "text-slate-700", "border-slate-200");
  }

  currentCatalogLimit = 16;
  renderOfficialCatalog();
}

function resetCatalogFilters() {
  currentCatalogCategory = 'all';
  currentCatalogTag = 'all';
  currentCatalogSearch = '';
  currentCatalogLimit = 16;

  const searchInput = document.getElementById("catalog-search-input");
  if (searchInput) searchInput.value = '';

  setCatalogCategory('all');
  setCatalogTag('all');
}

function setCatalogViewMode(mode) {
  currentCatalogViewMode = mode;
  const gridBtn = document.getElementById("view-mode-grid");
  const listBtn = document.getElementById("view-mode-list");

  if (gridBtn && listBtn) {
    if (mode === "grid") {
      gridBtn.className = "px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 bg-white text-purple-700 shadow-2xs border border-slate-200/80 cursor-pointer";
      listBtn.className = "px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 text-slate-600 hover:text-slate-900 cursor-pointer";
    } else {
      listBtn.className = "px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 bg-white text-purple-700 shadow-2xs border border-slate-200/80 cursor-pointer";
      gridBtn.className = "px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 text-slate-600 hover:text-slate-900 cursor-pointer";
    }
  }

  renderOfficialCatalog();
}

function loadMoreCatalog() {
  currentCatalogLimit += CATALOG_PAGE_STEP;
  renderOfficialCatalog();
}

function showAllCatalog() {
  currentCatalogLimit = 9999;
  renderOfficialCatalog();
}

function resetCatalogLimit() {
  currentCatalogLimit = 16;
  renderOfficialCatalog();
  const el = document.getElementById("katalog-resmi");
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

function getFilteredCatalog(category = 'all', tag = 'all', query = '') {
  const data = (typeof window !== 'undefined' && window.ARMEY_CATALOG_DATABASE) || 
               (typeof ARMEY_CATALOG_DATABASE !== 'undefined' ? ARMEY_CATALOG_DATABASE : []);
  const q = (query || '').toLowerCase().trim();

  return data.filter(item => {
    // 1. Filter Kategori Utama (konveksi, percetakan, sublim)
    const matchCategory = (category === 'all') || (item.category === category);

    // 2. Filter Sub-Kategori / Tag (sekolah, kampus, event, seminar, organisasi, komunitas)
    const matchTag = (tag === 'all') || (Array.isArray(item.tags) && item.tags.includes(tag));

    // 3. Filter Pencarian Text
    const matchQuery = !q || (
      (item.name && item.name.toLowerCase().includes(q)) ||
      (item.material && item.material.toLowerCase().includes(q)) ||
      (item.specs && item.specs.toLowerCase().includes(q)) ||
      (item.desc && item.desc.toLowerCase().includes(q)) ||
      (item.categoryName && item.categoryName.toLowerCase().includes(q))
    );

    return matchCategory && matchTag && matchQuery;
  });
}

function renderOfficialCatalog() {
  const container = document.getElementById("official-catalog-grid");
  const countBadge = document.getElementById("catalog-count-badge");
  const emptyState = document.getElementById("catalog-empty-state");
  const paginationContainer = document.getElementById("catalog-pagination-container");

  const catalogList = (typeof window !== 'undefined' && window.ARMEY_CATALOG_DATABASE) || 
                      (typeof ARMEY_CATALOG_DATABASE !== 'undefined' ? ARMEY_CATALOG_DATABASE : []);

  if (!container || catalogList.length === 0) return;

  const allItems = getFilteredCatalog(currentCatalogCategory, currentCatalogTag, currentCatalogSearch);
  const totalCount = allItems.length;

  if (countBadge) {
    countBadge.textContent = totalCount;
  }

  if (totalCount === 0) {
    container.innerHTML = "";
    if (emptyState) emptyState.classList.remove("hidden");
    if (paginationContainer) paginationContainer.innerHTML = "";
    return;
  }

  if (emptyState) emptyState.classList.add("hidden");

  // Potong item sesuai limit ringkas saat ini
  const visibleItems = allItems.slice(0, currentCatalogLimit);

  if (currentCatalogViewMode === "grid") {
    container.className = "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4.5";

    container.innerHTML = visibleItems.map((item, index) => {
      let catBadgeColor = "bg-purple-100/90 text-purple-800 border-purple-200";
      if (item.category === "percetakan") catBadgeColor = "bg-amber-100/90 text-amber-900 border-amber-200";
      if (item.category === "sublim") catBadgeColor = "bg-emerald-100/90 text-emerald-900 border-emerald-200";

      const defaultMat = item.material ? item.material.split('/')[0].trim() : "Bahan Standar";
      const isPriority = index < 8;

      return `
        <div class="group relative bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-purple-400 hover:shadow-lg transition-all duration-200 flex flex-col justify-between p-2.5 sm:p-3">
          
          <!-- Image Area (Compact Studio Mockup) -->
          <div class="relative h-36 sm:h-40 rounded-xl overflow-hidden bg-slate-100 flex items-center justify-center border border-slate-100">
            ${item.image ? `
              <img 
                src="${item.image}" 
                alt="${item.name}" 
                class="w-full h-full object-cover group-hover:scale-105 transition-all duration-200" 
                loading="${isPriority ? 'eager' : 'lazy'}"
                ${index < 4 ? 'fetchpriority="high"' : ''}
                decoding="async"
              >
            ` : `
              <div class="w-full h-full flex flex-col items-center justify-center p-2 text-center">
                <div class="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mb-1">
                  <i data-lucide="${item.category === 'percetakan' ? 'printer' : item.category === 'sublim' ? 'flame' : 'shirt'}" class="w-5 h-5"></i>
                </div>
                <span class="text-[10px] font-bold text-slate-700 line-clamp-1">${item.name}</span>
              </div>
            `}

            <!-- Category Pill (Top Left) -->
            <span class="absolute top-2 left-2 px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider backdrop-blur-md border ${catBadgeColor} shadow-2xs">
              ${item.categoryName.replace(/Apparel|Merchandise|& Sport/g, '').trim()}
            </span>

            <!-- Price Pill (Top Right) -->
            <span class="absolute top-2 right-2 px-2 py-0.5 rounded-md text-[11px] font-black bg-slate-950/90 text-amber-400 shadow-xs border border-white/20">
              ${item.price}
            </span>
          </div>

          <!-- Body Info Ringkas -->
          <div class="mt-2.5 flex-1 flex flex-col justify-between space-y-2">
            <div>
              <h4 class="text-xs sm:text-sm font-extrabold text-slate-900 group-hover:text-purple-700 transition-colors line-clamp-1 font-heading leading-tight" title="${escapeHtml(item.name)}">
                ${item.name}
              </h4>
              <div class="flex items-center gap-1.5 mt-1">
                <span class="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-semibold truncate max-w-[120px]" title="${escapeHtml(defaultMat)}">
                  ${defaultMat}
                </span>
                <span class="text-[10px] bg-purple-50 text-purple-700 px-1.5 py-0.5 rounded font-bold border border-purple-100">
                  ${item.moq}
                </span>
              </div>
            </div>

            <!-- Mini CTA Buttons -->
            <div class="grid grid-cols-2 gap-1.5 pt-1 border-t border-slate-100">
              <button 
                onclick="openCatalogModal('${item.id}')" 
                class="py-1.5 px-2 rounded-lg text-[11px] font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition flex items-center justify-center gap-1 cursor-pointer"
                title="Lihat Spesifikasi"
              >
                <i data-lucide="eye" class="w-3 h-3 text-purple-600"></i>
                <span>Detail</span>
              </button>
              
              <button 
                onclick="consultProductWhatsApp('${item.id}')" 
                class="py-1.5 px-2 rounded-lg text-[11px] font-extrabold bg-purple-600 hover:bg-purple-700 text-white transition shadow-2xs flex items-center justify-center gap-1 cursor-pointer"
                title="Konsultasi via WhatsApp"
              >
                <svg class="w-3.5 h-3.5 fill-amber-300 shrink-0" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm.01 1.67c2.2 0 4.26.86 5.82 2.41a8.17 8.17 0 012.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.17 8.17 0 01-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24zm4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.25-1.49-1.4-1.74-.14-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.13-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.34-.76-1.84-.2-.49-.4-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.11-.22-.18-.47-.31z"/></svg>
                <span>Order WA</span>
              </button>
            </div>
          </div>

        </div>
      `;
    }).join("");

  } else {
    // Mode List Ringkas / Compact Row List (Sangat cepat discan tanpa scroll panjang!)
    container.className = "flex flex-col space-y-2";

    container.innerHTML = visibleItems.map((item, index) => {
      let catBadgeColor = "bg-purple-50 text-purple-700 border-purple-200";
      if (item.category === "percetakan") catBadgeColor = "bg-amber-50 text-amber-800 border-amber-200";
      if (item.category === "sublim") catBadgeColor = "bg-emerald-50 text-emerald-800 border-emerald-200";

      return `
        <div class="p-3 rounded-2xl bg-white border border-slate-200 hover:border-purple-300 hover:shadow-md transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 group">
          <div class="flex items-center gap-3 w-full sm:w-auto">
            <div class="w-14 h-14 rounded-xl overflow-hidden bg-slate-100 border border-slate-100 shrink-0 flex items-center justify-center">
              ${item.image ? `
                <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover transition-all duration-200" loading="${index < 12 ? 'eager' : 'lazy'}" decoding="async">
              ` : `
                <i data-lucide="${item.category === 'percetakan' ? 'printer' : item.category === 'sublim' ? 'flame' : 'shirt'}" class="w-6 h-6 text-purple-600"></i>
              `}
            </div>
            <div>
              <div class="flex items-center gap-2">
                <h4 class="text-xs sm:text-sm font-extrabold text-slate-900 group-hover:text-purple-700 transition">
                  ${item.name}
                </h4>
                <span class="px-2 py-0.5 rounded text-[9px] font-black uppercase border ${catBadgeColor}">
                  ${item.categoryName}
                </span>
              </div>
              <p class="text-[11px] text-slate-500 mt-0.5">
                Bahan: <strong class="text-slate-700">${item.material}</strong> | MOQ: <strong class="text-purple-700">${item.moq}</strong>
              </p>
            </div>
          </div>

          <div class="flex items-center justify-between sm:justify-end gap-3 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
            <div class="text-left sm:text-right">
              <span class="text-xs sm:text-sm font-black text-slate-950 font-heading block">${item.price}</span>
              <span class="text-[10px] text-slate-400 font-semibold block">${item.leadTime || 'Standar Produksi'}</span>
            </div>
            <div class="flex items-center gap-1.5">
              <button onclick="openCatalogModal('${item.id}')" class="px-3 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 transition cursor-pointer">
                Spesifikasi
              </button>
              <button onclick="consultProductWhatsApp('${item.id}')" class="px-3 py-2 rounded-xl text-xs font-extrabold bg-purple-600 hover:bg-purple-700 text-white transition shadow-2xs flex items-center gap-1 cursor-pointer">
                <svg class="w-3.5 h-3.5 fill-white shrink-0" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm.01 1.67c2.2 0 4.26.86 5.82 2.41a8.17 8.17 0 012.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.17 8.17 0 01-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24zm4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.25-1.49-1.4-1.74-.14-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.13-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.34-.76-1.84-.2-.49-.4-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.11-.22-.18-.47-.31z"/></svg>
                <span>Tanya WA</span>
              </button>
            </div>
          </div>
        </div>
      `;
    }).join("");
  }

  // Render Pagination / Load More Bar
  if (paginationContainer) {
    if (totalCount <= CATALOG_PAGE_STEP) {
      paginationContainer.innerHTML = `
        <span class="text-xs text-slate-500 font-semibold">
          Menampilkan seluruh <strong>${totalCount}</strong> produk dalam kategori ini.
        </span>
      `;
    } else if (visibleItems.length < totalCount) {
      const remaining = totalCount - visibleItems.length;
      paginationContainer.innerHTML = `
        <div class="text-xs text-slate-500 font-medium">
          Menampilkan <strong>${visibleItems.length}</strong> dari <strong>${totalCount}</strong> produk
        </div>
        <div class="flex items-center gap-2">
          <button onclick="loadMoreCatalog()" class="px-5 py-2.5 rounded-xl text-xs font-extrabold text-white bg-purple-600 hover:bg-purple-700 transition shadow-sm flex items-center gap-1.5 cursor-pointer">
            <i data-lucide="chevron-down" class="w-3.5 h-3.5"></i>
            <span>Muat ${Math.min(CATALOG_PAGE_STEP, remaining)} Produk Lagi</span>
          </button>
          <button onclick="showAllCatalog()" class="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition border border-slate-200 cursor-pointer">
            Tampilkan Semua (${totalCount})
          </button>
        </div>
      `;
    } else {
      paginationContainer.innerHTML = `
        <div class="text-xs text-emerald-700 font-bold flex items-center gap-1.5">
          <i data-lucide="check-circle" class="w-4 h-4 text-emerald-600"></i>
          <span>Seluruh ${totalCount} produk telah ditampilkan di layar.</span>
        </div>
        <button onclick="resetCatalogLimit()" class="px-4 py-2 rounded-xl text-xs font-bold text-purple-700 bg-purple-50 hover:bg-purple-100 transition border border-purple-200 cursor-pointer flex items-center gap-1">
          <i data-lucide="arrow-up" class="w-3.5 h-3.5"></i>
          <span>Kembali ke Mode Ringkas (16 Teratas)</span>
        </button>
      `;
    }
  }

  // Re-initialize Lucide Icons on dynamic elements
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

function openCatalogModal(productId) {
  const modal = document.getElementById("catalog-modal");
  const modalBody = document.getElementById("catalog-modal-content");
  if (!modal || !modalBody || typeof ARMEY_CATALOG_DATABASE === 'undefined') return;

  const item = ARMEY_CATALOG_DATABASE.find(p => p.id === productId);
  if (!item) return;

  modalBody.innerHTML = `
    <div class="space-y-6">
      
      <!-- Header Product -->
      <div class="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <span class="text-xs font-extrabold text-purple-700 uppercase tracking-wider block">${item.categoryName}</span>
          <h3 class="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1 font-heading">${item.name}</h3>
          <p class="text-xs text-slate-500 mt-1">${item.desc}</p>
        </div>
        <div class="text-right shrink-0">
          <span class="text-xs text-slate-400 block font-semibold">Rentang Harga Resmi ERP</span>
          <span class="text-xl sm:text-2xl font-black text-amber-500 font-heading block">${item.priceRange || item.price}</span>
          <span class="text-[11px] text-emerald-600 font-bold block mt-0.5">MOQ: ${item.moq}</span>
        </div>
      </div>

      <!-- Image & Specs Split -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div class="rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 h-64 sm:h-72 flex items-center justify-center p-4">
          ${item.image ? `
            <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover rounded-xl">
          ` : `
            <div class="text-center">
              <div class="w-16 h-16 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center mx-auto mb-3 shadow-sm">
                <i data-lucide="${item.category === 'percetakan' ? 'printer' : item.category === 'sublim' ? 'flame' : 'shirt'}" class="w-8 h-8"></i>
              </div>
              <h5 class="text-sm font-extrabold text-slate-800">${item.name}</h5>
              <p class="text-[11px] text-slate-500 mt-1">Foto akan tersinkronisasi otomatis dari ARMEY PRO ERP</p>
            </div>
          `}
        </div>

        <div class="space-y-3.5 text-xs">
          <div class="p-3.5 rounded-xl bg-purple-50/70 border border-purple-200">
            <span class="text-[11px] font-bold text-purple-900 uppercase tracking-wider block">Bahan & Material Rekomendasi:</span>
            <p class="text-xs font-semibold text-slate-800 mt-1">${item.material}</p>
          </div>

          <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <span class="text-[11px] font-bold text-slate-700 uppercase tracking-wider block">Standar Pengerjaan / Teknik:</span>
            <p class="text-xs font-medium text-slate-600 mt-1 leading-relaxed">${item.specs}</p>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span class="text-[10px] text-slate-400 font-semibold block">Estimasi Pengerjaan:</span>
              <span class="text-xs font-bold text-slate-800 mt-0.5 block">${item.leadTime}</span>
            </div>
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span class="text-[10px] text-slate-400 font-semibold block">Keperluan / Kategori:</span>
              <span class="text-xs font-bold text-purple-700 mt-0.5 block uppercase">${item.tags.join(", ")}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Call to Action WA & Download Catalog PDF -->
      <div class="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div class="text-xs text-slate-500 text-center sm:text-left">
          <span class="font-bold text-slate-800 block">Butuh Penawaran Resmi & Mockup 3D?</span>
          <span>Konsultasikan langsung dengan Marketing Dedicated ARMEY CUSTOM.</span>
        </div>
        <div class="flex flex-col sm:flex-row items-center gap-2 w-full sm:w-auto">
          <a 
            href="docs/KATALOG_VISUAL_DAN_PRICELIST_ARMEY_CUSTOM.pdf" 
            target="_blank" 
            download="KATALOG_VISUAL_DAN_PRICELIST_ARMEY_CUSTOM.pdf"
            class="w-full sm:w-auto px-4 py-3.5 rounded-xl text-xs font-bold text-purple-700 bg-purple-50 hover:bg-purple-100 border border-purple-200 transition flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <i data-lucide="image" class="w-4 h-4 text-purple-600"></i>
            <span>Unduh Katalog Visual + Foto (10 Hal)</span>
          </a>
          <button 
            onclick="closeCatalogModal(); consultProductWhatsApp('${item.id}')" 
            class="w-full sm:w-auto px-5 py-3.5 rounded-xl text-xs font-extrabold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 transition shadow-lg shadow-purple-600/30 flex items-center justify-center gap-2 cursor-pointer"
          >
            <svg class="w-4 h-4 fill-white shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm.01 1.67c2.2 0 4.26.86 5.82 2.41a8.17 8.17 0 012.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.17 8.17 0 01-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24zm4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.25-1.49-1.4-1.74-.14-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.13-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.34-.76-1.84-.2-.49-.4-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.11-.22-.18-.47-.31z"/></svg>
            <span>Konsultasi via WhatsApp</span>
          </button>
        </div>
      </div>

    </div>
  `;

  modal.classList.remove("hidden");
  modal.classList.add("flex");

  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

window.downloadOfficialCatalogPDF = function() {
  const link = document.createElement('a');
  link.href = 'docs/KATALOG_VISUAL_DAN_PRICELIST_ARMEY_CUSTOM.pdf';
  link.download = 'KATALOG_VISUAL_DAN_PRICELIST_ARMEY_CUSTOM.pdf';
  link.target = '_blank';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

function closeCatalogModal() {
  const modal = document.getElementById("catalog-modal");
  if (modal) {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  }
}

// ==========================================
// G. WHATSAPP 2-ADMIN MODAL CONTROLLER
// ==========================================
let currentWaMessage = "";

function consultProductWhatsApp(productId) {
  // Check ARMEY_CATALOG_DATABASE first, then ARMEY_CATALOG_DATA fallback
  const catalogList = (typeof ARMEY_CATALOG_DATABASE !== 'undefined' && ARMEY_CATALOG_DATABASE.length > 0)
    ? ARMEY_CATALOG_DATABASE
    : (typeof ARMEY_CATALOG_DATA !== 'undefined' ? ARMEY_CATALOG_DATA : []);

  const item = catalogList.find(p => p.id === productId);

  if (!item) {
    openWhatsAppModal();
    return;
  }

  const msg = `Halo Sales ARMEY CUSTOM (PT ARMEY DIGITAMA NUSANTARA),\nsaya ingin konsultasi pemesanan produk:\n\n*${item.name}*\n• Kategori: ${item.categoryName || item.category || '-'}\n• Estimasi Harga: ${item.priceRange || item.price || '-'}\n• Bahan: ${item.material || '-'}\n• Min. Pemesanan: ${item.moq || '12 pcs'}\n• Estimasi Kuantiti: ... pcs\n\nMohon info ketersediaan antrean produksi dan diskon volume. Terima kasih!`;
  openWhatsAppModal(msg);
}


function openDirectWhatsApp(customMessage) {
  const text = customMessage || "Halo Admin ARMEY CUSTOM, saya ingin konsultasi pemesanan konveksi & percetakan.";
  const url = "https://api.whatsapp.com/send?phone=6282125633154&text=" + encodeURIComponent(text);
  
  if (typeof window.trackGoogleAdsConversion === "function") {
    window.trackGoogleAdsConversion();
  } else if (typeof gtag === "function") {
    gtag("event", "conversion", { "send_to": "AW-8610465320" });
    gtag("event", "generate_lead", { "value": 1.0, "currency": "IDR" });
  }
  
  window.open(url, "_blank");
}
window.openDirectWhatsApp = openDirectWhatsApp;

function openWhatsAppModal(customMessage) {
  const modal = document.getElementById("whatsapp-modal");
  const btn1 = document.getElementById("wa-btn-admin-1");
  const btn2 = document.getElementById("wa-btn-admin-2");

  currentWaMessage = customMessage || "";

  const defaultMsg1 = "Halo Admin 1 ARMEY CUSTOM, saya ingin konsultasi pemesanan konveksi/percetakan.";
  const defaultMsg2 = "Halo Admin 2 ARMEY CUSTOM, saya ingin konsultasi pemesanan konveksi/percetakan.";

  const text1 = customMessage || defaultMsg1;
  const text2 = customMessage || defaultMsg2;

  // Use reliable universal WhatsApp Web / App endpoint
  if (btn1) {
    btn1.href = `https://api.whatsapp.com/send?phone=${WA_ADMIN_1}&text=${encodeURIComponent(text1)}`;
  }
  if (btn2) {
    btn2.href = `https://api.whatsapp.com/send?phone=${WA_ADMIN_2}&text=${encodeURIComponent(text2)}`;
  }

  if (modal) {
    modal.classList.remove("hidden");
    modal.classList.add("flex");
  }

  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

function handleWhatsAppClick(event, adminNumber) {
  // Fire Google Ads Conversion Event
  if (typeof window.trackGoogleAdsConversion === "function") {
    window.trackGoogleAdsConversion();
  } else if (typeof gtag === "function") {
    gtag("event", "conversion", { "send_to": "AW-8610465320" });
    gtag("event", "generate_lead", { "value": 1.0, "currency": "IDR" });
  }

  // Allow default anchor navigation with target="_blank"
  // But also safely close modal after slight delay so browser doesn't cancel navigation
  setTimeout(() => {
    closeWhatsAppModal();
  }, 250);
}

// Global WhatsApp Click Tracker for Google Ads (Captures all WA buttons across website)
document.addEventListener("click", function(e) {
  const target = e.target.closest("a[href*='whatsapp.com'], a[href*='wa.me'], button[onclick*='WhatsApp'], button[onclick*='wa']");
  if (target) {
    if (typeof window.trackGoogleAdsConversion === "function") {
      window.trackGoogleAdsConversion();
    } else if (typeof gtag === "function") {
      gtag("event", "conversion", { "send_to": "AW-8610465320" });
      gtag("event", "generate_lead", { "value": 1.0, "currency": "IDR" });
    }
  }
}, true);

function closeWhatsAppModal() {
  const modal = document.getElementById("whatsapp-modal");
  if (modal) {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  }
}

// Close modals when clicking backdrop
window.addEventListener("click", (e) => {
  const spkModal = document.getElementById("spk-modal");
  const portModal = document.getElementById("portfolio-modal");
  const catModal = document.getElementById("catalog-modal");
  const waModal = document.getElementById("whatsapp-modal");
  if (e.target === spkModal) closeSpkModal();
  if (e.target === portModal) closePortfolioModal();
  if (e.target === catModal) closeCatalogModal();
  if (e.target === waModal) closeWhatsAppModal();
});

// ==========================================
// H. FITUR 1: 1-CLICK INSTANT OFFICIAL PDF QUOTATION
// ==========================================
function downloadOfficialQuotationPDF() {
  if (typeof window.jspdf === 'undefined' || typeof window.jspdf.jsPDF === 'undefined') {
    alert("Library PDF sedang dimuat. Silakan coba kembali dalam 2 detik.");
    return;
  }

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const currentProds = ESTIMATOR_DATA.products;
  const prod = currentProds[currentEstimatorState.category] || Object.values(currentProds)[0];
  const mat = prod.materials[currentEstimatorState.materialIndex] || prod.materials[0];
  const cust = prod.customizations[currentEstimatorState.customizationIndex] || prod.customizations[0];
  const qty = currentEstimatorState.quantity;
  const multiplier = ESTIMATOR_DATA.getDiscountMultiplier(qty);

  const baseAndAddons = Math.max(1000, prod.basePrice + mat.addPrice + cust.addPrice + (currentEstimatorState.ziplockPack ? 1500 : 0));
  const unitPrice = Math.round(baseAndAddons * multiplier);
  const totalPrice = unitPrice * qty;
  let leadDays = prod.leadTimeDays;
  if (qty > 500) leadDays += 4;
  if (qty > 2000) leadDays += 7;

  const dateNow = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  const sphNumber = "SPH-ARMEY-" + Math.floor(100000 + Math.random() * 900000);

  // 1. Header Kop Surat Resmi
  doc.setFillColor(76, 29, 149); // Royal Purple Header
  doc.rect(0, 0, 210, 26, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text("PT ARMEY DIGITAMA NUSANTARA", 14, 12);

  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.text("ARMEY CUSTOM GARMENT & APPAREL PRODUCTION | NIB: 2009220008007", 14, 18);
  doc.text("Workshop: Jl. Kp Baru No 38, Ujung Berung, Kota Bandung | WA: 0831-7310-3143 / 0821-2563-3154", 14, 22);

  // 2. Info Surat
  doc.setTextColor(30, 41, 59);
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text("SURAT PENAWARAN HARGA RESMI (OFFICIAL QUOTATION)", 14, 38);

  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.text(`Nomor Surat : ${sphNumber}`, 14, 45);
  doc.text(`Tanggal     : ${dateNow}`, 14, 50);
  doc.text(`Hal         : Penawaran Pengadaan Garment & Konveksi`, 14, 55);
  doc.text(`Kepada Yth  : Pimpinan / Bendahara / Panitia Pengadaan`, 14, 60);

  // 3. Tabel Rincian Order
  const tableData = [
    ["1", `${prod.name}\nBahan: ${mat.name}`, `${qty} Pcs`, `Rp ${unitPrice.toLocaleString('id-ID')}`, `Rp ${totalPrice.toLocaleString('id-ID')}`],
    ["2", `Aplikasi Logo: ${cust.name}`, `${qty} Titik`, "Termasuk", "Termasuk"],
    ["3", `Kemasan: ${currentEstimatorState.ziplockPack ? 'Individu Polybag Ziplock + Silica' : 'Standar Garmen Press'}`, `${qty} Pack`, currentEstimatorState.ziplockPack ? "Rp 1.500" : "Termasuk", currentEstimatorState.ziplockPack ? `Rp ${(qty * 1500).toLocaleString('id-ID')}` : "Rp 0"]
  ];

  if (doc.autoTable) {
    doc.autoTable({
      startY: 68,
      head: [["No", "Deskripsi Spesifikasi Produk", "Qty", "Harga Satuan", "Total Biaya"]],
      body: tableData,
      theme: 'grid',
      headStyles: { fillColor: [91, 33, 182], textColor: 255, fontStyle: 'bold' },
      styles: { fontSize: 8.5, cellPadding: 3 }
    });
  }

  const finalY = doc.lastAutoTable ? doc.lastAutoTable.finalY + 8 : 110;

  // 4. Ringkasan & Syarat Ketentuan
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(15, 23, 42);
  doc.text(`TOTAL ESTIMASI NILAI PROYEK: Rp ${totalPrice.toLocaleString('id-ID')}`, 14, finalY);

  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(71, 85, 105);
  doc.text(`* Estimasi waktu produksi: ${leadDays} - ${leadDays + 4} hari kerja terhitung setelah approval desain & DP diterima.`, 14, finalY + 6);
  doc.text("* Garansi 100% perbaikan/retur jika terjadi cacat produksi jahitan atau bordir tidak sesuai SPK.", 14, finalY + 11);
  doc.text("* Penawaran ini berlaku selama 14 hari kerja sejak tanggal penerbitan.", 14, finalY + 16);

  // 5. Tanda Tangan & Cap Digital
  const signY = finalY + 30;
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(15, 23, 42);
  doc.text("Bandung, " + dateNow, 140, signY);
  doc.text("PT ARMEY DIGITAMA NUSANTARA", 140, signY + 5);

  // Stempel Digital Box
  doc.setDrawColor(91, 33, 182);
  doc.setLineWidth(0.5);
  doc.rect(138, signY + 8, 48, 16);
  doc.setTextColor(91, 33, 182);
  doc.setFontSize(7.5);
  doc.text("VERIFIED LEGAL FACTORY", 142, signY + 14);
  doc.text("ARMEY CUSTOM SALES", 142, signY + 19);

  doc.setTextColor(15, 23, 42);
  doc.setFontSize(9);
  doc.text("Divisi Penjualan & Kemitraan", 140, signY + 30);

  // Unduh Berkas
  doc.save(`Surat_Penawaran_${prod.name.replace(/[^a-zA-Z0-9]/g, '_')}_ARMEY.pdf`);
}

// ==========================================
// I. FITUR 5: LIVE PRODUCTION QUEUE TICKER
// ==========================================
const PRODUCTION_TICKER_ITEMS = [
  { spk: "SPK-2026-001", client: "Universitas Pamulang (UNPAM)", item: "20.000 Pcs Jas Almamater", status: "Tahap Quality Control & Packing", time: "Baru Saja" },
  { spk: "SPK-2026-002", client: "PT Baja Multi Nasional", item: "350 Pcs Rompi Tambang Waterproof", status: "Tahap Bordir Komputer Tajima", time: "12 Menit Lalu" },
  { spk: "SPK-2026-003", client: "Universitas Padjadjaran (UNPAD)", item: "500 Pcs Kemeja PDH Himpunan", status: "Tahap Cutting Pola CAD", time: "25 Menit Lalu" },
  { spk: "SPK-2026-004", client: "Telkom University", item: "250 Pcs Jaket Varsity Korduroi", status: "Perakitan Sewing Lini Garmen", time: "40 Menit Lalu" },
  { spk: "SPK-2026-005", client: "Life Sport Gym Bandung", item: "600 Pcs Jersey Printing Sublimasi", status: "Selesai Packing & Siap Kirim", time: "1 Jam Lalu" }
];

let currentTickerIndex = 0;

function initProductionTicker() {
  const tickerEl = document.getElementById("live-production-ticker");
  if (!tickerEl) return;

  setInterval(() => {
    currentTickerIndex = (currentTickerIndex + 1) % PRODUCTION_TICKER_ITEMS.length;
    const item = PRODUCTION_TICKER_ITEMS[currentTickerIndex];

    tickerEl.style.opacity = '0';
    tickerEl.style.transform = 'translateY(-10px)';

    setTimeout(() => {
      tickerEl.innerHTML = `
        <span class="text-amber-300 font-bold">${item.spk}:</span>
        <span>${item.item} untuk <b>${item.client}</b> sedang ${item.status}.</span>
        <span class="text-purple-400 text-[10px]">&bull; ${item.time}</span>
      `;
      tickerEl.style.opacity = '1';
      tickerEl.style.transform = 'translateY(0)';
    }, 250);
  }, 4500);
}

// ==========================================
// J. FITUR 4: SMART SIZE CHART CALCULATOR & STANDAR UKURAN INDONESIA
// ==========================================
const ARMEY_SIZE_CHART_MASTER = {
  kemeja: {
    name: "Kemeja PDH / PDL / Workshirt",
    label: "Tabel Standar Ukuran Kemeja PDH / PDL (Asian Fit)",
    sizes: [
      { id: "S",   ld: 48, lingkar: 96,  pb: 67, tb: "150 – 165 cm", bb: "45 – 55 kg" },
      { id: "M",   ld: 51, lingkar: 102, pb: 70, tb: "160 – 170 cm", bb: "55 – 65 kg" },
      { id: "L",   ld: 54, lingkar: 108, pb: 72, tb: "165 – 175 cm", bb: "65 – 75 kg" },
      { id: "XL",  ld: 57, lingkar: 114, pb: 74, tb: "170 – 180 cm", bb: "75 – 85 kg" },
      { id: "XXL", ld: 60, lingkar: 120, pb: 76, tb: "175 – 185 cm", bb: "85 – 95 kg" },
      { id: "3XL", ld: 63, lingkar: 126, pb: 78, tb: "175 – 190 cm", bb: "95 – 105 kg" },
      { id: "4XL", ld: 66, lingkar: 132, pb: 80, tb: "175 – 195 cm", bb: "> 105 kg" }
    ]
  },
  kaos: {
    name: "Kaos Distro & Polo Shirt",
    label: "Tabel Standar Ukuran Kaos Distro & Polo Shirt (Asian Fit)",
    sizes: [
      { id: "S",   ld: 47, lingkar: 94,  pb: 66, tb: "150 – 165 cm", bb: "45 – 55 kg" },
      { id: "M",   ld: 50, lingkar: 100, pb: 69, tb: "160 – 170 cm", bb: "55 – 65 kg" },
      { id: "L",   ld: 53, lingkar: 106, pb: 71, tb: "165 – 175 cm", bb: "65 – 75 kg" },
      { id: "XL",  ld: 56, lingkar: 112, pb: 73, tb: "170 – 180 cm", bb: "75 – 85 kg" },
      { id: "XXL", ld: 59, lingkar: 118, pb: 75, tb: "175 – 185 cm", bb: "85 – 95 kg" },
      { id: "3XL", ld: 62, lingkar: 124, pb: 77, tb: "175 – 190 cm", bb: "95 – 105 kg" },
      { id: "4XL", ld: 65, lingkar: 130, pb: 79, tb: "175 – 195 cm", bb: "> 105 kg" }
    ]
  },
  jaket: {
    name: "Jaket Bomber, Varsity & Rompi",
    label: "Tabel Standar Ukuran Jaket & Rompi (Asian Fit Outerwear)",
    sizes: [
      { id: "S",   ld: 51, lingkar: 102, pb: 67, tb: "150 – 165 cm", bb: "45 – 55 kg" },
      { id: "M",   ld: 54, lingkar: 108, pb: 69, tb: "160 – 170 cm", bb: "55 – 65 kg" },
      { id: "L",   ld: 57, lingkar: 114, pb: 71, tb: "165 – 175 cm", bb: "65 – 75 kg" },
      { id: "XL",  ld: 60, lingkar: 120, pb: 74, tb: "170 – 180 cm", bb: "75 – 85 kg" },
      { id: "XXL", ld: 63, lingkar: 126, pb: 76, tb: "175 – 185 cm", bb: "85 – 95 kg" },
      { id: "3XL", ld: 66, lingkar: 132, pb: 78, tb: "175 – 190 cm", bb: "95 – 105 kg" },
      { id: "4XL", ld: 69, lingkar: 138, pb: 80, tb: "175 – 195 cm", bb: "> 105 kg" }
    ]
  }
};

window.currentSizeCategory = "kemeja";
window.currentRecommendedSize = "XL";

function getIndonesianRecommendedSize(h, w, fit, category) {
  let tier = 0;
  if (w < 53) tier = 0;       // S
  else if (w < 63) tier = 1;  // M
  else if (w < 73) tier = 2;  // L
  else if (w < 84) tier = 3;  // XL
  else if (w < 95) {
    // 85 - 95 kg:
    // If height <= 170cm and weight <= 87kg, in Indonesian regular fit, XL provides proper length (74cm)
    if (h <= 170 && w <= 87) tier = 3; // XL
    else tier = 4; // XXL
  }
  else if (w < 106) tier = 5; // 3XL
  else tier = 6;              // 4XL

  // Height checks for regular fit:
  if (fit === 'regular') {
    if (h >= 176 && tier <= 1) tier = 2; // tall needs L for proper length
    else if (h >= 183 && tier <= 2) tier = 3; // tall needs XL
  } else if (fit === 'slim') {
    if (tier > 0 && !(h <= 170 && w >= 84)) tier -= 1;
  } else if (fit === 'oversized') {
    if (tier < 6) tier += 1;
  }

  const sizes = ['S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL'];
  return sizes[tier];
}

function getIndonesianSizeTip(sizeId, h, w, fit, catKey) {
  if (w >= 84 && w <= 87 && h <= 170) {
    if (sizeId === "XL") {
      return "Panjang badan ukuran XL (74 cm) sangat proporsional untuk tinggi " + h + " cm. Jika lingkar perut di atas 105 cm atau menyukai potongan longgar, opsi XXL (lingkar 120 cm) juga dapat dipertimbangkan.";
    } else if (sizeId === "XXL") {
      return "Ukuran XXL memberikan ruang gerak ekstra leluasa di area perut/pinggang untuk berat badan " + w + " kg.";
    }
  }
  if (h >= 176 && w <= 65) {
    return "Tinggi badan " + h + " cm memerlukan panjang badan minimal ukuran " + sizeId + " agar tidak menggantung (ngatung) saat beraktivitas.";
  }
  if (fit === "slim") {
    return "Pilihan Slim Fit memberikan siluet pas badan yang ramping pada lingkar dada dan pinggang.";
  }
  if (fit === "oversized") {
    return "Pilihan Oversized memberikan tampilan longgar santai dengan siluet bahu turun (drop-shoulder).";
  }
  return "Ukuran " + sizeId + " memberikan kenyamanan optimal dan proporsi ideal standar konveksi Indonesia.";
}

function renderSizeChartTable(catKey, activeSizeId) {
  const tbody = document.getElementById("size-chart-tbody");
  if (!tbody) return;

  const catData = ARMEY_SIZE_CHART_MASTER[catKey] || ARMEY_SIZE_CHART_MASTER.kemeja;
  const labelEl = document.getElementById("label-table-category");
  if (labelEl) labelEl.innerText = catData.label;

  let html = "";
  catData.sizes.forEach(function(item) {
    const isActive = (item.id === activeSizeId);
    const rowClass = isActive 
      ? "bg-purple-100/90 text-purple-950 font-bold border-l-4 border-purple-600 shadow-2xs transition" 
      : "hover:bg-purple-50/60 text-slate-700 transition cursor-pointer";

    const badge = isActive 
      ? '<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-purple-600 text-white text-[10px] font-extrabold uppercase tracking-wider">✓ Terpilih</span>' 
      : '<span class="text-slate-400 text-[10px] hover:text-purple-600 font-bold">Pilih</span>';

    html += '<tr id="row-size-' + item.id.toLowerCase() + '" class="' + rowClass + '" onclick="window.selectSizeChartRow(\'' + item.id + '\')">';
    html += '  <td class="py-2.5 px-3 font-black text-purple-900 text-xs sm:text-sm">' + item.id + '</td>';
    html += '  <td class="py-2.5 px-3 font-semibold">' + item.ld + ' cm</td>';
    html += '  <td class="py-2.5 px-3">' + item.lingkar + ' cm</td>';
    html += '  <td class="py-2.5 px-3 font-semibold">' + item.pb + ' cm</td>';
    html += '  <td class="py-2.5 px-3 font-bold text-purple-900 bg-purple-50/30">' + item.tb + '</td>';
    html += '  <td class="py-2.5 px-3 font-bold text-purple-900 bg-purple-50/30">' + item.bb + '</td>';
    html += '  <td class="py-2.5 px-2">' + badge + '</td>';
    html += '</tr>';
  });

  tbody.innerHTML = html;
}

window.switchSizeChartCategory = function(catKey) {
  if (!ARMEY_SIZE_CHART_MASTER[catKey]) return;
  window.currentSizeCategory = catKey;

  const sel = document.getElementById("calc-category");
  if (sel && sel.value !== catKey) sel.value = catKey;

  const tabs = ['kemeja', 'kaos', 'jaket'];
  tabs.forEach(function(t) {
    const btn = document.getElementById("tab-cat-" + t);
    if (!btn) return;
    if (t === catKey) {
      btn.className = "px-2.5 py-1 rounded-lg bg-white text-purple-700 shadow-xs font-extrabold transition cursor-pointer";
    } else {
      btn.className = "px-2.5 py-1 rounded-lg text-slate-600 hover:text-purple-700 font-bold transition cursor-pointer";
    }
  });

  window.runCalculateSize();
};

window.selectSizeChartRow = function(sizeId) {
  window.currentRecommendedSize = sizeId;
  const catKey = window.currentSizeCategory || "kemeja";
  const catData = ARMEY_SIZE_CHART_MASTER[catKey] || ARMEY_SIZE_CHART_MASTER.kemeja;
  const item = catData.sizes.find(function(s) { return s.id === sizeId; }) || catData.sizes[3];

  const sizeEl = document.getElementById("calc-result-size");
  const labelEl = document.getElementById("calc-result-label");
  const idealEl = document.getElementById("calc-result-ideal");
  const tipText = document.getElementById("calc-tip-text");

  if (sizeEl) sizeEl.innerText = item.id;
  if (labelEl) labelEl.innerText = "Lebar Dada: " + item.ld + " cm (Lingkar: " + item.lingkar + " cm) | Panjang: " + item.pb + " cm";
  if (idealEl) idealEl.innerText = "Estimasi Ideal: TB " + item.tb + " • BB " + item.bb;
  if (tipText) tipText.innerText = "Ukuran " + item.id + " dipilih manual dari tabel (" + catData.name + ").";

  renderSizeChartTable(catKey, item.id);
  if (typeof lucide !== 'undefined') lucide.createIcons();
};

window.runCalculateSize = function() {
  const heightInput = document.getElementById("calc-height");
  const weightInput = document.getElementById("calc-weight");
  const fitSelect = document.getElementById("calc-fit");
  const catSelect = document.getElementById("calc-category");

  if (!heightInput || !weightInput) return;

  const h = parseFloat(heightInput.value) || 168;
  const w = parseFloat(weightInput.value) || 85;
  const fit = fitSelect ? fitSelect.value : "regular";
  const catKey = catSelect ? catSelect.value : (window.currentSizeCategory || "kemeja");
  window.currentSizeCategory = catKey;

  const recSize = getIndonesianRecommendedSize(h, w, fit, catKey);
  window.currentRecommendedSize = recSize;

  const catData = ARMEY_SIZE_CHART_MASTER[catKey] || ARMEY_SIZE_CHART_MASTER.kemeja;
  const item = catData.sizes.find(function(s) { return s.id === recSize; }) || catData.sizes[3];

  const sizeEl = document.getElementById("calc-result-size");
  const labelEl = document.getElementById("calc-result-label");
  const idealEl = document.getElementById("calc-result-ideal");
  const tipText = document.getElementById("calc-tip-text");

  if (sizeEl) sizeEl.innerText = item.id;
  if (labelEl) labelEl.innerText = "Lebar Dada: " + item.ld + " cm (Lingkar: " + item.lingkar + " cm) | Panjang: " + item.pb + " cm";
  if (idealEl) idealEl.innerText = "Estimasi Ideal: TB " + item.tb + " • BB " + item.bb;
  if (tipText) tipText.innerText = getIndonesianSizeTip(item.id, h, w, fit, catKey);

  renderSizeChartTable(catKey, item.id);
  if (typeof lucide !== 'undefined') lucide.createIcons();
};

function initSizeCalculator() {
  const heightInput = document.getElementById("calc-height");
  const weightInput = document.getElementById("calc-weight");
  const fitSelect = document.getElementById("calc-fit");
  const catSelect = document.getElementById("calc-category");

  if (!heightInput || !weightInput) return;

  heightInput.addEventListener("input", window.runCalculateSize);
  weightInput.addEventListener("input", window.runCalculateSize);
  if (fitSelect) fitSelect.addEventListener("change", window.runCalculateSize);
  if (catSelect) {
    catSelect.addEventListener("change", function() {
      window.switchSizeChartCategory(catSelect.value);
    });
  }

  // Initial calculation and table rendering
  setTimeout(window.runCalculateSize, 50);
}

function showOrderToast(msg) {
  let toast = document.getElementById("armey-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "armey-toast";
    toast.className = "fixed bottom-6 right-6 z-50 px-5 py-3 rounded-2xl bg-slate-950 text-white font-bold text-xs shadow-2xl border border-purple-500/40 flex items-center gap-2.5 transition-all transform duration-300 opacity-0 translate-y-4 pointer-events-none";
    document.body.appendChild(toast);
  }
  toast.innerHTML = '<svg class="w-4 h-4 text-emerald-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"></path></svg><span>' + msg + '</span>';
  toast.classList.remove("opacity-0", "translate-y-4", "pointer-events-none");
  toast.classList.add("opacity-100", "translate-y-0");
  setTimeout(function() {
    toast.classList.remove("opacity-100", "translate-y-0");
    toast.classList.add("opacity-0", "translate-y-4", "pointer-events-none");
  }, 3500);
}

window.applyCalculatedSizeToOrder = function() {
  const sizeEl = document.getElementById("calc-result-size");
  const size = sizeEl ? sizeEl.innerText.trim() : (window.currentRecommendedSize || "L");
  const labelEl = document.getElementById("calc-result-label");
  const labelText = labelEl ? labelEl.innerText.trim() : "";
  
  const fullSpec = size + " - " + labelText + " (Asian Fit Indonesia)";
  window.calculatedOrderSize = fullSpec;

  const hiddenInput = document.getElementById("order-ukuran-hidden");
  if (hiddenInput) hiddenInput.value = fullSpec;

  const badgeWrap = document.getElementById("wrap-order-ukuran-badge");
  const badgeLabel = document.getElementById("label-order-ukuran-terpilih");
  if (badgeLabel) badgeLabel.innerText = fullSpec;
  if (badgeWrap) badgeWrap.classList.remove("hidden");

  // Smooth scroll ke formulir pemesanan
  const formEl = document.getElementById("form-pemesanan");
  if (formEl) {
    formEl.scrollIntoView({ behavior: "smooth" });
  }

  showOrderToast("Ukuran " + size + " berhasil dipilih sebagai acuan pola pesanan Anda!");
};

// Backward-compatibility
function applyCalculatedSizeToEstimator() {
  window.applyCalculatedSizeToOrder();
}

window.clearSelectedSize = function() {
  window.calculatedOrderSize = "";
  const hiddenInput = document.getElementById("order-ukuran-hidden");
  if (hiddenInput) hiddenInput.value = "";
  const badgeWrap = document.getElementById("wrap-order-ukuran-badge");
  if (badgeWrap) badgeWrap.classList.add("hidden");
  showOrderToast("Pilihan acuan ukuran telah dihapus.");
};

// K. FITUR 2: INTERACTIVE 3D & REAL-TIME MOCKUP CUSTOMIZER
// ==========================================
let currentCustomizerState = {
  model: 'pdh',
  bodyColor: '#1e1b4b',
  bodyLabel: 'Midnight Navy',
  collarColor: '#f59e0b',
  collarLabel: 'Amber Gold',
  pocketColor: '#312e81'
};

function initCustomizerEvents() {
  const logoInput = document.getElementById("customizer-logo-input");
  if (logoInput) {
    logoInput.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const imgEl = document.getElementById("svg-custom-logo");
          const circleEl = document.getElementById("svg-logo-circle");
          const placeholderEl = document.getElementById("svg-logo-placeholder");
          if (imgEl) {
            imgEl.setAttribute("href", event.target.result);
            imgEl.classList.remove("hidden");
          }
          if (circleEl) circleEl.setAttribute("fill", "transparent");
          if (placeholderEl) placeholderEl.classList.add("hidden");
        };
        reader.readAsDataURL(file);
      }
    });
  }
}

function setCustomizerPartColor(part, colorHex, label) {
  if (part === 'body') {
    currentCustomizerState.bodyColor = colorHex;
    currentCustomizerState.bodyLabel = label;
    const bodyEl = document.getElementById("svg-body");
    const sleeveL = document.getElementById("svg-sleeve-left");
    const sleeveR = document.getElementById("svg-sleeve-right");
    const lbl = document.getElementById("label-body-color");
    if (bodyEl) bodyEl.setAttribute("fill", colorHex);
    if (sleeveL) sleeveL.setAttribute("fill", colorHex);
    if (sleeveR) sleeveR.setAttribute("fill", colorHex);
    if (lbl) lbl.innerText = label;
  } else if (part === 'collar') {
    currentCustomizerState.collarColor = colorHex;
    currentCustomizerState.collarLabel = label;
    const collarEl = document.getElementById("svg-collar");
    const pocketEl = document.getElementById("svg-pocket");
    const lbl = document.getElementById("label-collar-color");
    if (collarEl) collarEl.setAttribute("fill", colorHex);
    if (pocketEl) pocketEl.setAttribute("fill", colorHex);
    if (lbl) lbl.innerText = label;
  }
}

function setCustomizerModel(modelKey) {
  currentCustomizerState.model = modelKey;
  
  document.querySelectorAll(".customizer-model-btn").forEach(btn => {
    btn.classList.remove("active", "bg-purple-600", "text-white");
    btn.classList.add("bg-slate-900", "text-slate-300");
    const icon = btn.querySelector("i");
    if (icon) icon.classList.add("opacity-0");
  });

  const activeBtn = document.getElementById(`cmod-${modelKey}`);
  if (activeBtn) {
    activeBtn.classList.add("active", "bg-purple-600", "text-white");
    activeBtn.classList.remove("bg-slate-900", "text-slate-300");
    const icon = activeBtn.querySelector("i");
    if (icon) icon.classList.remove("opacity-0");
  }

  const badge = document.getElementById("customizer-model-badge");
  const pocketEl = document.getElementById("svg-pocket");
  const collarEl = document.getElementById("svg-collar");

  if (modelKey === 'kaos') {
    if (badge) badge.innerText = "Kaus Distro Crewneck (Cotton Combed)";
    if (pocketEl) pocketEl.classList.add("hidden");
    if (collarEl) collarEl.setAttribute("d", "M125 75 Q150 90 175 75 Z");
  } else if (modelKey === 'rompi') {
    if (badge) badge.innerText = "Rompi Safety Waterproof Multi-Pocket";
    if (pocketEl) pocketEl.classList.remove("hidden");
    if (collarEl) collarEl.setAttribute("d", "M115 65 L150 90 L185 65 Z");
  } else if (modelKey === 'hoodie') {
    if (badge) badge.innerText = "Jaket Hoodie Jumper Fleece";
    if (pocketEl) pocketEl.classList.remove("hidden");
    if (collarEl) collarEl.setAttribute("d", "M110 60 Q150 100 190 60 Z");
  } else {
    if (badge) badge.innerText = "Kemeja PDH / PDL Lengan Panjang";
    if (pocketEl) pocketEl.classList.remove("hidden");
    if (collarEl) collarEl.setAttribute("d", "M115 65 L150 100 L185 65 L165 60 L150 75 L135 60 Z");
  }
}

function resetCustomizerColors() {
  setCustomizerPartColor('body', '#1e1b4b', 'Midnight Navy');
  setCustomizerPartColor('collar', '#f59e0b', 'Amber Gold');
}

function consultCustomizerWhatsApp() {
  const msg = `Halo Admin ARMEY CUSTOM, saya telah membuat kombinasi warna di Studio Mockup Website:\n\n` +
    `• Model: ${document.getElementById('customizer-model-badge')?.innerText || 'Kemeja PDH'}\n` +
    `• Warna Badan Utama: ${currentCustomizerState.bodyLabel}\n` +
    `• Warna Kerah/Aksen: ${currentCustomizerState.collarLabel}\n\n` +
    `Mohon dibantu pembuatan preview 3D resmi dengan logo organisasi saya. Terima kasih!`;
  openWhatsAppModal(msg);
}

// ==========================================
// L. FITUR CEK ONGKIR EKSPEDISI TERINTEGRASI (J&T, JNE, SICEPAT, CARGO, LALAMOVE, GOSEND, DLL)
// ==========================================
let currentCourierFilter = 'all';

// Database Tarif Realistis per Wilayah dari Hub Workshop Bandung
const SHIPPING_RATE_DATABASE = {
  // Format: { basePerKg: number, minCargoKg: number, cargoPerKg: number, instantMotor: number, instantCar: number, leadDays: string }
  bandung_lokal: { name: "Kota Bandung & Cimahi", basePerKg: 8000, cargoPerKg: 2500, minCargoKg: 10, instantMotor: 25000, instantCar: 75000, lalamoveVan: 120000, barakaMinKg: 30, barakaRate: 2000, leadReg: "1 Hari", leadCargo: "1-2 Hari" },
  sumedang: { name: "Jatinangor / Sumedang", basePerKg: 10000, cargoPerKg: 3000, minCargoKg: 10, instantMotor: 45000, instantCar: 120000, lalamoveVan: 180000, barakaMinKg: 30, barakaRate: 2500, leadReg: "1-2 Hari", leadCargo: "1-2 Hari" },
  jakarta: { name: "DKI Jakarta", basePerKg: 11000, cargoPerKg: 3500, minCargoKg: 10, instantMotor: null, instantCar: null, lalamoveVan: 450000, barakaMinKg: 30, barakaRate: 2500, leadReg: "1-2 Hari", leadCargo: "2-3 Hari" },
  tangerang: { name: "Tangerang & Tangsel (UNPAM)", basePerKg: 12000, cargoPerKg: 3500, minCargoKg: 10, instantMotor: null, instantCar: null, lalamoveVan: 480000, barakaMinKg: 30, barakaRate: 2500, leadReg: "1-2 Hari", leadCargo: "2-3 Hari" },
  bekasi: { name: "Bekasi & Cikarang", basePerKg: 11000, cargoPerKg: 3500, minCargoKg: 10, instantMotor: null, instantCar: null, lalamoveVan: 400000, barakaMinKg: 30, barakaRate: 2500, leadReg: "1-2 Hari", leadCargo: "2-3 Hari" },
  depok: { name: "Depok & Sekitarnya", basePerKg: 12000, cargoPerKg: 3500, minCargoKg: 10, instantMotor: null, instantCar: null, lalamoveVan: 450000, barakaMinKg: 30, barakaRate: 2500, leadReg: "1-2 Hari", leadCargo: "2-3 Hari" },
  bogor: { name: "Bogor Kota & Kabupaten", basePerKg: 11000, cargoPerKg: 3500, minCargoKg: 10, instantMotor: null, instantCar: null, lalamoveVan: 420000, barakaMinKg: 30, barakaRate: 2500, leadReg: "1-2 Hari", leadCargo: "2-3 Hari" },
  serang: { name: "Serang & Cilegon Banten", basePerKg: 13000, cargoPerKg: 4000, minCargoKg: 10, instantMotor: null, instantCar: null, lalamoveVan: 550000, barakaMinKg: 30, barakaRate: 3000, leadReg: "2-3 Hari", leadCargo: "3-4 Hari" },
  karawang: { name: "Karawang & Subang", basePerKg: 11000, cargoPerKg: 3000, minCargoKg: 10, instantMotor: null, instantCar: null, lalamoveVan: 350000, barakaMinKg: 30, barakaRate: 2500, leadReg: "1-2 Hari", leadCargo: "2-3 Hari" },
  cirebon: { name: "Cirebon & Indramayu", basePerKg: 12000, cargoPerKg: 3500, minCargoKg: 10, instantMotor: null, instantCar: null, lalamoveVan: 500000, barakaMinKg: 30, barakaRate: 2500, leadReg: "1-2 Hari", leadCargo: "2-3 Hari" },
  garut: { name: "Garut & Tasikmalaya", basePerKg: 11000, cargoPerKg: 3000, minCargoKg: 10, instantMotor: null, instantCar: null, lalamoveVan: 380000, barakaMinKg: 30, barakaRate: 2500, leadReg: "1-2 Hari", leadCargo: "2-3 Hari" },
  sukabumi: { name: "Sukabumi & Cianjur", basePerKg: 11000, cargoPerKg: 3000, minCargoKg: 10, instantMotor: null, instantCar: null, lalamoveVan: 380000, barakaMinKg: 30, barakaRate: 2500, leadReg: "1-2 Hari", leadCargo: "2-3 Hari" },
  semarang: { name: "Semarang & Solo (Surakarta)", basePerKg: 18000, cargoPerKg: 4500, minCargoKg: 10, instantMotor: null, instantCar: null, lalamoveVan: null, barakaMinKg: 30, barakaRate: 3500, leadReg: "2-3 Hari", leadCargo: "3-4 Hari" },
  yogyakarta: { name: "Yogyakarta (UGM / UNY)", basePerKg: 18000, cargoPerKg: 4500, minCargoKg: 10, instantMotor: null, instantCar: null, lalamoveVan: null, barakaMinKg: 30, barakaRate: 3500, leadReg: "2-3 Hari", leadCargo: "3-4 Hari" },
  purwokerto: { name: "Purwokerto & Banyumas", basePerKg: 17000, cargoPerKg: 4000, minCargoKg: 10, instantMotor: null, instantCar: null, lalamoveVan: null, barakaMinKg: 30, barakaRate: 3000, leadReg: "2-3 Hari", leadCargo: "3-4 Hari" },
  surabaya: { name: "Surabaya & Sidoarjo", basePerKg: 20000, cargoPerKg: 5000, minCargoKg: 10, instantMotor: null, instantCar: null, lalamoveVan: null, barakaMinKg: 30, barakaRate: 4000, leadReg: "2-3 Hari", leadCargo: "3-5 Hari" },
  malang: { name: "Malang (UB / UM)", basePerKg: 21000, cargoPerKg: 5000, minCargoKg: 10, instantMotor: null, instantCar: null, lalamoveVan: null, barakaMinKg: 30, barakaRate: 4000, leadReg: "2-3 Hari", leadCargo: "3-5 Hari" },
  denpasar: { name: "Denpasar & Badung Bali", basePerKg: 25000, cargoPerKg: 6500, minCargoKg: 10, instantMotor: null, instantCar: null, lalamoveVan: null, barakaMinKg: 30, barakaRate: 5000, leadReg: "3-4 Hari", leadCargo: "4-6 Hari" },
  lampung: { name: "Bandar Lampung", basePerKg: 24000, cargoPerKg: 6000, minCargoKg: 10, instantMotor: null, instantCar: null, lalamoveVan: null, barakaMinKg: 30, barakaRate: 4500, leadReg: "3-4 Hari", leadCargo: "4-6 Hari" },
  palembang: { name: "Palembang & Riau", basePerKg: 28000, cargoPerKg: 7000, minCargoKg: 10, instantMotor: null, instantCar: null, lalamoveVan: null, barakaMinKg: 30, barakaRate: 5500, leadReg: "3-4 Hari", leadCargo: "5-7 Hari" },
  medan: { name: "Medan & Padang", basePerKg: 35000, cargoPerKg: 8500, minCargoKg: 10, instantMotor: null, instantCar: null, lalamoveVan: null, barakaMinKg: 30, barakaRate: 6500, leadReg: "4-5 Hari", leadCargo: "6-8 Hari" },
  balikpapan: { name: "Balikpapan & Samarinda", basePerKg: 42000, cargoPerKg: 12000, minCargoKg: 10, instantMotor: null, instantCar: null, lalamoveVan: null, barakaMinKg: 30, barakaRate: 9000, leadReg: "4-6 Hari", leadCargo: "7-10 Hari" },
  makassar: { name: "Makassar & Manado", basePerKg: 45000, cargoPerKg: 13000, minCargoKg: 10, instantMotor: null, instantCar: null, lalamoveVan: null, barakaMinKg: 30, barakaRate: 9500, leadReg: "4-6 Hari", leadCargo: "7-12 Hari" }
};

function initOngkirCalculator() {
  const destSelect = document.getElementById("ongkir-destination");
  const weightInput = document.getElementById("ongkir-weight");

  if (!destSelect || !weightInput) return;

  destSelect.addEventListener("change", calculateOngkir);
  weightInput.addEventListener("input", calculateOngkir);

  calculateOngkir();
}

function setOngkirWeightPreset(pcs, kg) {
  const weightInput = document.getElementById("ongkir-weight");
  const pcsHelper = document.getElementById("ongkir-pcs-helper");
  if (weightInput) weightInput.value = kg;
  if (pcsHelper) pcsHelper.innerText = `(± ${pcs} Pcs)`;
  calculateOngkir();
}

function setCourierFilter(filterKey) {
  currentCourierFilter = filterKey;

  document.querySelectorAll(".courier-tab-btn").forEach(btn => {
    btn.classList.remove("active", "bg-emerald-500", "text-slate-950");
    btn.classList.add("bg-slate-800", "text-slate-300");
  });

  const activeBtn = document.getElementById(`cfilter-${filterKey}`);
  if (activeBtn) {
    activeBtn.classList.add("active", "bg-emerald-500", "text-slate-950");
    activeBtn.classList.remove("bg-slate-800", "text-slate-300");
  }

  calculateOngkir();
}

function calculateOngkir() {
  const destSelect = document.getElementById("ongkir-destination");
  const weightInput = document.getElementById("ongkir-weight");
  const resultsGrid = document.getElementById("ongkir-results-grid");

  if (!destSelect || !weightInput || !resultsGrid) return;

  const destKey = destSelect.value;
  const weight = Math.max(1, parseFloat(weightInput.value) || 1);
  const rateData = SHIPPING_RATE_DATABASE[destKey] || SHIPPING_RATE_DATABASE.bandung_lokal;

  // Daftar Semua Ekspedisi yang Diminta User
  const couriers = [
    // 1. J&T REG
    {
      id: "jnt_reg",
      name: "J&T Express (REG)",
      category: "reguler",
      badge: "Reguler Kilat",
      badgeColor: "bg-red-500/20 text-red-400 border-red-500/30",
      cost: Math.round(weight * rateData.basePerKg),
      leadTime: rateData.leadReg,
      desc: "Antar jemput paket cepat ke alamat dengan resi tracking live 24 jam.",
      available: true
    },
    // 2. J&T EXPRESS
    {
      id: "jnt_express",
      name: "J&T Super / Express",
      category: "reguler",
      badge: "Layanan Express",
      badgeColor: "bg-rose-500/20 text-rose-300 border-rose-500/30",
      cost: Math.round(weight * (rateData.basePerKg * 1.35)),
      leadTime: "1 Hari (Besok Sampai)",
      desc: "Prioritas pengiriman urgent esok hari tiba di kota tujuan.",
      available: true
    },
    // 3. J&T CARGO
    {
      id: "jnt_cargo",
      name: "J&T Cargo (Kargo Partai Besar)",
      category: "cargo",
      badge: "Rekomendasi >10 Kg",
      badgeColor: "bg-amber-500/20 text-amber-300 border-amber-500/30",
      cost: Math.round(Math.max(10, weight) * rateData.cargoPerKg + 15000),
      leadTime: rateData.leadCargo,
      desc: `Tarif kargo ekonomis untuk paket seragam di atas 10 Kg (Min. bayar 10 Kg).`,
      available: true
    },
    // 4. JNE (REG / JTR TRUCKING)
    {
      id: "jne",
      name: weight >= 10 ? "JNE Trucking (JTR Kargo)" : "JNE REG",
      category: weight >= 10 ? "cargo" : "reguler",
      badge: weight >= 10 ? "Kargo Darat/Laut" : "Reguler Nasional",
      badgeColor: "bg-blue-500/20 text-blue-300 border-blue-500/30",
      cost: weight >= 10 
        ? Math.round(Math.max(10, weight) * (rateData.cargoPerKg * 1.1) + 10000)
        : Math.round(weight * (rateData.basePerKg * 1.05)),
      leadTime: weight >= 10 ? rateData.leadCargo : rateData.leadReg,
      desc: "Jaringan kantor cabang ekspedisi tertua dan terluas di Indonesia.",
      available: true
    },
    // 5. SICEPAT (REG / GOKIL KARGO)
    {
      id: "sicepat",
      name: weight >= 10 ? "SiCepat GOKIL (Cargo Kilat)" : "SiCepat REG",
      category: weight >= 10 ? "cargo" : "reguler",
      badge: weight >= 10 ? "Kargo Murah" : "Drop Point Aktif",
      badgeColor: "bg-red-600/20 text-red-300 border-red-500/30",
      cost: weight >= 10 
        ? Math.round(Math.max(10, weight) * (rateData.cargoPerKg * 0.95) + 12000)
        : Math.round(weight * rateData.basePerKg),
      leadTime: weight >= 10 ? rateData.leadCargo : rateData.leadReg,
      desc: "Pengiriman cepat dengan timbangan akurat tanpa selisih berat.",
      available: true
    },
    // 6. LION PARCEL
    {
      id: "lion_parcel",
      name: "Lion Parcel (REGPACK / JAGOPACK)",
      category: "reguler",
      badge: "Jalur Udara / Darat",
      badgeColor: "bg-red-500/20 text-red-300 border-red-500/30",
      cost: Math.round(weight * (rateData.basePerKg * 0.98)),
      leadTime: rateData.leadReg,
      desc: "Didukung armada bagasi pesawat Lion Group ke seluruh kepulauan.",
      available: true
    },
    // 7. BARAKA SARANA TAMA (BARAKA CARGO)
    {
      id: "baraka",
      name: "Baraka Sarana Tama (Kargo Truk)",
      category: "cargo",
      badge: "Spesialis >30 Kg Murah",
      badgeColor: "bg-amber-600/20 text-amber-300 border-amber-500/30",
      cost: Math.round(Math.max(30, weight) * rateData.barakaRate + 20000),
      leadTime: rateData.leadCargo,
      desc: "Pilihan utama order 300 - 1.200 pcs (Jas Almamater/PDH) via truk ekspedisi.",
      available: true
    },
    // 8. GOSEND MOTOR
    {
      id: "gosend_motor",
      name: "GoSend Instant (Motor)",
      category: "instant",
      badge: "Sameday 2-3 Jam",
      badgeColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
      cost: rateData.instantMotor ? rateData.instantMotor : null,
      leadTime: "2 - 3 Jam Tiba",
      desc: "Khusus paket sampel approval atau pesanan kecil (maks. 20 Kg) area Bandung Raya.",
      available: Boolean(rateData.instantMotor) && weight <= 20
    },
    // 9. GOSEND MOBIL (GOCAR INSTANT DELIVERY)
    {
      id: "gosend_mobil",
      name: "GoSend Car / Mobil",
      category: "instant",
      badge: "Mobil Muatan 100 Kg",
      badgeColor: "bg-emerald-600/20 text-emerald-300 border-emerald-500/30",
      cost: rateData.instantCar ? Math.round(rateData.instantCar + (weight > 50 ? 25000 : 0)) : null,
      leadTime: "2 - 4 Jam Tiba",
      desc: "Antar langsung sampai ke kantor/kampus tanpa transit. Muat sampai 100 Kg.",
      available: Boolean(rateData.instantCar) && weight <= 150
    },
    // 10. LALAMOVE (VAN / MPV / PICKUP)
    {
      id: "lalamove",
      name: "Lalamove (Van / Armada Bak)",
      category: "instant",
      badge: "Door to Door Instant",
      badgeColor: "bg-orange-500/20 text-orange-300 border-orange-500/30",
      cost: rateData.lalamoveVan ? Math.round(rateData.lalamoveVan) : null,
      leadTime: "Hari yang Sama (Sameday)",
      desc: "Pengiriman partai besar Bandung-Jabodetabek langsung diantar dari pabrik.",
      available: Boolean(rateData.lalamoveVan)
    }
  ];

  // Filter Kategori
  const filtered = couriers.filter(c => {
    if (currentCourierFilter === 'all') return true;
    return c.category === currentCourierFilter;
  });

  resultsGrid.innerHTML = filtered.map(item => {
    const isAvail = item.available && item.cost !== null;

    return `
      <div class="p-5 rounded-2xl bg-slate-50/80 border ${isAvail ? 'border-slate-200 hover:border-purple-400 hover:bg-white hover:shadow-md' : 'border-slate-200/50 opacity-60'} transition-all flex flex-col justify-between space-y-4">
        
        <div class="flex items-start justify-between gap-3">
          <div>
            <div class="flex items-center gap-2">
              <span class="text-xs font-black uppercase text-slate-950 font-heading">${item.name}</span>
              <span class="text-[10px] font-bold px-2 py-0.5 rounded-full border ${item.badgeColor}">
                ${item.badge}
              </span>
            </div>
            <p class="text-xs text-slate-600 mt-1 leading-relaxed">${item.desc}</p>
          </div>
        </div>

        <div class="pt-3 border-t border-slate-200 flex items-center justify-between">
          <div>
            <span class="text-[10px] text-slate-500 uppercase tracking-wider block">Estimasi Ongkos Kirim:</span>
            ${isAvail ? `
              <span class="text-lg font-extrabold text-emerald-600 font-heading">
                Rp ${item.cost.toLocaleString('id-ID')}
              </span>
            ` : `
              <span class="text-xs font-bold text-slate-400">
                Luar Area Layanan Instant
              </span>
            `}
          </div>

          <div class="text-right">
            <span class="text-[10px] text-slate-500 uppercase tracking-wider block">Estimasi Sampai:</span>
            <span class="text-xs font-extrabold text-slate-900">${item.leadTime}</span>
          </div>
        </div>

      </div>
    `;
  }).join("");

  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

function consultShippingWhatsApp() {
  const destSelect = document.getElementById("ongkir-destination");
  const weightInput = document.getElementById("ongkir-weight");
  const destText = destSelect ? destSelect.options[destSelect.selectedIndex].text : "Tujuan Klien";
  const w = weightInput ? weightInput.value : "4";

  const msg = `Halo Admin Logistik ARMEY CUSTOM,\nsaya ingin konsultasi ongkos kirim pesanan dari Workshop Bandung:\n\n` +
    `• Wilayah Tujuan: *${destText}*\n` +
    `• Estimasi Berat Paket: *${w} Kg*\n` +
    `• Pilihan Ekspedisi: (J&T / JNE / Sicepat / Cargo / Baraka / Instant)\n\n` +
    `Mohon info rekomendasi armada kargo termurah & nomor resi pengiriman. Terima kasih!`;
  openWhatsAppModal(msg);
}

// ========================================================
// MOCKUP SLIDER & QUICK POP-UP GALLERY ENGINE
// ========================================================
let currentMockupPopupProduct = null;
let isMockupSliderPaused = false;

function initMockupShowcaseSlider() {
  const row1 = document.getElementById("mockup-track-row1");
  const row2 = document.getElementById("mockup-track-row2");
  if (!row1 || !row2) return;

  const modal = document.getElementById("mockup-quick-popup");
  if (modal && !modal.dataset.bound) {
    modal.dataset.bound = "true";
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        closeMockupQuickPopup();
      }
    });
  }

  // Jika kartu sudah di-pre-render di HTML, kita pertahankan dan hanya inisialisasi ikon
  if (row1.children.length > 0 && row2.children.length > 0) {
    if (typeof lucide !== "undefined") {
      lucide.createIcons();
    }
    return;
  }

  const catalog = (typeof ARMEY_CATALOG_DATABASE !== "undefined" && Array.isArray(ARMEY_CATALOG_DATABASE))
    ? ARMEY_CATALOG_DATABASE
    : (window.ARMEY_CATALOG_DATABASE || []);

  if (!catalog || catalog.length === 0) return;

  const konveksiItems = catalog.filter(p => p.category === "konveksi" && p.image);
  const otherItems = catalog.filter(p => (p.category === "percetakan" || p.category === "sublim" || p.category === "jersey") && p.image);

  const row1List = konveksiItems.slice(0, 14);
  const row2List = (otherItems.length >= 8 ? otherItems : catalog.filter(p => p.image)).slice(0, 14);

  function renderCard(p) {
    const catLabel = p.category === "konveksi" 
      ? "Garmen Konveksi" 
      : (p.category === "percetakan" ? "Percetakan & Merchandise" : (p.category === "jersey" ? "Jersey Sublim" : "Merchandise"));
    const badgeColor = p.category === "konveksi" 
      ? "bg-purple-100 text-purple-700 border-purple-200" 
      : (p.category === "percetakan" ? "bg-amber-100 text-amber-800 border-amber-200" : "bg-emerald-100 text-emerald-700 border-emerald-200");

    return `
      <div class="mockup-item-card shrink-0 w-[210px] sm:w-[235px] bg-white rounded-2xl p-2.5 sm:p-3 border border-slate-200/90 shadow-sm cursor-pointer group select-none relative" 
           onclick="openMockupQuickPopupByEl(this)"
           data-id="${p.id}"
           data-name="${p.name}"
           data-price="${p.price || 'Rp 55.000'}"
           data-category="${catLabel}"
           data-min="${p.moq || 'Min 12 Pcs'}"
           data-material="${p.material || 'Standar Pabrik'}"
           data-image="${p.image}">
        <div class="relative w-full aspect-square rounded-xl overflow-hidden bg-slate-100 mb-2">
          <img src="${p.image}" alt="${p.name}" loading="lazy" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108">
          <span class="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wide border shadow-2xs ${badgeColor}">
            ${catLabel}
          </span>
          <div class="mockup-popup-badge absolute inset-0 bg-slate-950/45 backdrop-blur-[2px] flex items-center justify-center p-2">
            <div class="px-2.5 py-1.5 rounded-xl bg-white text-purple-900 text-[10px] font-extrabold flex items-center gap-1.5 shadow-lg transform -translate-y-1">
              <i data-lucide="zoom-in" class="w-3.5 h-3.5 text-purple-600"></i>
              <span>Quick Pop-Up</span>
            </div>
          </div>
        </div>
        <div>
          <h4 class="text-xs font-bold text-slate-900 group-hover:text-purple-600 transition line-clamp-1 mb-1" title="${p.name}">
            ${p.name}
          </h4>
          <div class="flex items-center justify-between text-[11px]">
            <span class="font-extrabold text-purple-700 font-heading">${p.price || 'Rp 55.000'}</span>
            <span class="text-[9px] text-slate-500 font-semibold bg-slate-100 px-1.5 py-0.5 rounded">${p.moq || 'Min 12 Pcs'}</span>
          </div>
        </div>
      </div>
    `;
  }

  const row1Html = row1List.map(renderCard).join("");
  const row2Html = row2List.map(renderCard).join("");

  row1.innerHTML = row1Html + row1Html + row1Html;
  row2.innerHTML = row2Html + row2Html + row2Html;

  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }
}

function openMockupQuickPopupByEl(el) {
  if (!el) return;
  const id = el.getAttribute("data-id") || "";
  const name = el.getAttribute("data-name") || "Mockup Pilihan ARMEY CUSTOM";
  const price = el.getAttribute("data-price") || "Rp 55.000";
  const cat = el.getAttribute("data-category") || "GARMEN KONVEKSI";
  const mat = el.getAttribute("data-material") || "Cotton Combed / Drill";
  const img = el.getAttribute("data-image") || "";
  const min = el.getAttribute("data-min") || "Min 12 Pcs";

  currentMockupPopupProduct = { id, name, price, category: cat, material: mat, image: img, min };

  const modal = document.getElementById("mockup-quick-popup");
  const nameEl = document.getElementById("popup-product-name");
  const imgEl = document.getElementById("popup-product-image");
  const catEl = document.getElementById("popup-badge-category");
  const priceEl = document.getElementById("popup-product-price");
  const matEl = document.getElementById("popup-product-material");
  const minEl = document.getElementById("popup-product-min");

  if (nameEl) nameEl.textContent = name;
  if (imgEl && img) {
    imgEl.src = img;
    imgEl.alt = name;
  }
  if (priceEl) priceEl.textContent = price;
  if (matEl) matEl.textContent = mat;
  if (minEl) minEl.textContent = min;
  if (catEl) {
    catEl.textContent = cat;
    if (cat.indexOf("PERCETAKAN") !== -1 || cat.indexOf("MERCHANDISE") !== -1) {
      catEl.className = "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wide bg-amber-100 text-amber-800 border border-amber-200";
    } else if (cat.indexOf("JERSEY") !== -1 || cat.indexOf("OLAHRAGA") !== -1) {
      catEl.className = "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wide bg-emerald-100 text-emerald-800 border border-emerald-200";
    } else {
      catEl.className = "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wide bg-purple-100 text-purple-700 border border-purple-200";
    }
  }

  if (modal) {
    modal.classList.remove("hidden");
    modal.classList.add("flex");
  }

  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }
}
window.openMockupQuickPopupByEl = openMockupQuickPopupByEl;

function toggleMockupSliderPlay() {
  const wrapper = document.getElementById("mockup-slider-wrapper");
  const playIcon = document.getElementById("slider-play-icon");
  const playText = document.getElementById("slider-play-text");
  if (!wrapper) return;

  isMockupSliderPaused = !isMockupSliderPaused;
  if (isMockupSliderPaused) {
    wrapper.classList.add("marquee-paused");
    if (playText) playText.textContent = "Putar Slide";
    if (playIcon) playIcon.setAttribute("data-lucide", "play");
  } else {
    wrapper.classList.remove("marquee-paused");
    if (playText) playText.textContent = "Pause Slide";
    if (playIcon) playIcon.setAttribute("data-lucide", "pause");
  }
  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }
}
window.toggleMockupSliderPlay = toggleMockupSliderPlay;

function openMockupQuickPopup(productId) {
  const catalog = (typeof ARMEY_CATALOG_DATABASE !== "undefined" && Array.isArray(ARMEY_CATALOG_DATABASE))
    ? ARMEY_CATALOG_DATABASE
    : (window.ARMEY_CATALOG_DATABASE || []);
  
  const product = catalog.find(p => p.id === productId);
  if (!product) return;

  currentMockupPopupProduct = product;

  const modal = document.getElementById("mockup-quick-popup");
  const nameEl = document.getElementById("popup-product-name");
  const imgEl = document.getElementById("popup-product-image");
  const catEl = document.getElementById("popup-badge-category");
  const priceEl = document.getElementById("popup-product-price");
  const matEl = document.getElementById("popup-product-material");

  if (nameEl) nameEl.textContent = product.name;
  if (imgEl) {
    imgEl.src = product.image;
    imgEl.alt = product.name;
  }
  if (priceEl) priceEl.textContent = product.price || "Rp 55.000";
  if (matEl) matEl.textContent = product.material || (product.category === 'konveksi' ? 'Cotton Combed / American Drill' : (product.category === 'jersey' ? 'Dryfit Milano / Brazil' : 'Kanvas / Premium'));
  if (catEl) {
    const catUpper = (product.category || "KONVEKSI").toUpperCase();
    catEl.textContent = catUpper + " ARMEY CUSTOM";
  }

  if (modal) {
    modal.classList.remove("hidden");
    modal.classList.add("flex");
  }

  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }
}

function closeMockupQuickPopup() {
  const modal = document.getElementById("mockup-quick-popup");
  if (modal) {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  }
  currentMockupPopupProduct = null;
}

function orderMockupViaWhatsApp() {
  if (!currentMockupPopupProduct) return;
  const p = currentMockupPopupProduct;
  closeMockupQuickPopup();
  const msg = `Halo Tim Penjualan ARMEY CUSTOM,\nsaya melihat mockup produk *${p.name}* (${p.price || 'Rp 55.000'}) di Galeri Showcase Website.\n\n` +
    `• Kategori: ${p.category || 'Garmen'}\n` +
    `• Rencana Jumlah: 24 - 100 pcs (atau lebih)\n` +
    `• Permintaan: Mau konsultasi desain custom, pemilihan warna, dan pembuatan mockup 3D berlogo instansi kami.\n\n` +
    `Mohon info estimasi pengerjaan dan penawaran harganya. Terima kasih!`;
  
  openWhatsAppModal(msg);
}

function goToCatalogFromPopup() {
  const p = currentMockupPopupProduct;
  closeMockupQuickPopup();
  const catalogSection = document.getElementById("katalog-resmi");
  if (catalogSection) {
    catalogSection.scrollIntoView({ behavior: "smooth" });
  }
  if (p && p.name) {
    if (p.category && (p.category.includes("JERSEY") || p.category.includes("OLAHRAGA") || p.category.includes("SUBLIM"))) {
      if (typeof setCatalogCategory === "function") setCatalogCategory("sublim");
    } else if (p.category && (p.category.includes("PERCETAKAN") || p.category.includes("MERCHANDISE") || p.category.includes("PACKAGING") || p.category.includes("STIKER") || p.category.includes("PROMOSI"))) {
      if (typeof setCatalogCategory === "function") setCatalogCategory("percetakan");
    } else {
      if (typeof setCatalogCategory === "function") setCatalogCategory("konveksi");
    }
    const searchInput = document.getElementById("catalog-search-input");
    if (searchInput) {
      const keyword = p.name.split(" ")[0];
      searchInput.value = keyword;
      if (typeof currentCatalogSearch !== "undefined") {
        currentCatalogSearch = keyword;
      }
      if (typeof renderOfficialCatalog === "function") {
        renderOfficialCatalog();
      } else if (typeof filterCatalogProducts === "function") {
        filterCatalogProducts();
      }
    }
  }
}

// ========================================================
// INTERAKTIF: KATALOG 50 BAHAN KAIN LIVE SYNC DENGAN ERP
// ========================================================
let allFabricsDatabase = Array.isArray(window.OFFICIAL_ERP_FABRICS) ? window.OFFICIAL_ERP_FABRICS : [];
let currentFabricFilter = 'all';
let currentFabricSearch = '';
let fabricCatalogDisplayLimit = 12;

function getFabricVisualHtml(fab) {
  // 1. Cek apakah ada foto lokal atau kustom dari ERP
  let customImg = fab.image || fab.customImage;
  if (customImg && typeof customImg === 'string' && customImg.trim().length > 0) {
    let imgSrc = customImg;
    // Jika path relatif /uploads/... dari ERP portal, tambahkan domain ERP
    if (imgSrc.startsWith('/uploads/')) {
      imgSrc = 'https://app.armeycustom.my.id' + imgSrc;
    }
    return `<img src="${imgSrc}" alt="${fab.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" onerror="this.onerror=null; this.src='images/fabrics/combed-30s.jpg';">`;
  }

  // 2. Fallback cerdas berdasarkan ID / nama bahan
  const id = (fab.id || '').toLowerCase();
  const name = (fab.name || '').toLowerCase();
  
  if (id.includes('drill') || name.includes('drill') || name.includes('dril') || id.includes('twist') || id.includes('belini')) {
    return `<img src="images/fabrics/american-drill.jpg" alt="${fab.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy">`;
  }
  if (id.includes('taslan') || name.includes('taslan') || id.includes('despo')) {
    return `<img src="images/fabrics/taslan-milky.jpg" alt="${fab.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy">`;
  }
  if (id.includes('fleece') || id.includes('rajut') || name.includes('fleece')) {
    return `<img src="images/fabrics/fleece-280.jpg" alt="${fab.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy">`;
  }
  if (id.includes('combed') || name.includes('combed') || id.includes('cotton') || name.includes('katun')) {
    return `<img src="images/fabrics/combed-30s.jpg" alt="${fab.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy">`;
  }
  if (id.includes('puring') || id.includes('pur-') || name.includes('puring')) {
    return `<img src="images/fabrics/mat-pasada.jpg" alt="${fab.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy">`;
  }

  return `<img src="images/fabrics/combed-30s.jpg" alt="${fab.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy">`;
}

function renderRatingStars(score, activeColor) {
  const s = Math.max(1, Math.min(5, score || 4));
  let starsHtml = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= s) {
      starsHtml += `<span class="${activeColor}">★</span>`;
    } else {
      starsHtml += `<span class="opacity-25 text-slate-400">★</span>`;
    }
  }
  return starsHtml;
}

function renderFabricCatalogGrid() {
  const container = document.getElementById("fabric-cards-container");
  if (!container) return;

  if (container.querySelectorAll('.portfolio-video-card').length > 0) {
    if (typeof window.initPortfolioVideoListeners === 'function') {
      window.initPortfolioVideoListeners();
    }
    return;
  }

  if (!allFabricsDatabase || allFabricsDatabase.length === 0) {
    if (Array.isArray(window.OFFICIAL_ERP_FABRICS) && window.OFFICIAL_ERP_FABRICS.length > 0) {
      allFabricsDatabase = window.OFFICIAL_ERP_FABRICS;
    }
  }

  // Filter berdasarkan kategori dan pencarian
  const search = (currentFabricSearch || '').toLowerCase().trim();
  const filtered = (allFabricsDatabase || []).filter(item => {
    // Kategori
    const matchCat = currentFabricFilter === 'all' || item.category === currentFabricFilter;
    if (!matchCat) return false;

    // Pencarian
    if (!search) return true;
    const name = (item.name || '').toLowerCase();
    const desc = (item.desc || '').toLowerCase();
    const pabrik = (item.pabrik || '').toLowerCase();
    const gsm = (item.gsm || '').toLowerCase();
    const comp = (item.composition || '').toLowerCase();
    const recs = (item.recommendedFor || []).join(' ').toLowerCase();

    return name.includes(search) || desc.includes(search) || pabrik.includes(search) || gsm.includes(search) || comp.includes(search) || recs.includes(search);
  });

  // Handle empty state
  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="col-span-full py-16 text-center bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
        <div class="w-16 h-16 mx-auto mb-4 rounded-2xl bg-purple-50 border border-purple-200 flex items-center justify-center text-purple-600">
          <i data-lucide="layers" class="w-8 h-8"></i>
        </div>
        <h3 class="text-base font-extrabold text-slate-900 font-heading">Bahan Kain Tidak Ditemukan</h3>
        <p class="text-xs text-slate-500 mt-1 max-w-md mx-auto">
          Tidak ada bahan kain yang sesuai dengan pencarian "<strong>${currentFabricSearch}</strong>". Coba gunakan kata kunci lain seperti <em>combed, drill, ripstop, parasut</em>, atau klik tombol bersihkan.
        </p>
        <button type="button" onclick="clearFabricSearch()" class="mt-4 px-4 py-2 rounded-xl bg-purple-600 text-white text-xs font-bold shadow-md hover:bg-purple-700 transition cursor-pointer">
          Tampilkan Semua Bahan
        </button>
      </div>
    `;
    const loadMoreContainer = document.getElementById("fabric-load-more-container");
    if (loadMoreContainer) loadMoreContainer.classList.add("hidden");
    if (window.lucide && typeof window.lucide.createIcons === "function") window.lucide.createIcons();
    return;
  }

  // Pagination logic: jika search aktif, tampilkan semua yang relevan; jika filter 'all', batasi displayLimit
  const shouldLimit = !search && filtered.length > fabricCatalogDisplayLimit;
  const displayItems = shouldLimit ? filtered.slice(0, fabricCatalogDisplayLimit) : filtered;

  let html = '';
  displayItems.forEach(fab => {
    const badgeText = fab.badge || (fab.popular ? 'Favorit Best Seller' : 'Standar Garmen');
    const badgeColor = fab.badge ? 'bg-amber-500 text-slate-950 font-black' : 'bg-purple-700 text-white font-extrabold';
    const visualHtml = getFabricVisualHtml(fab);
    const chars = fab.characteristics || { softness: 4, breathability: 4, durability: 4 };

    // Swatches preview
    const swatches = (fab.swatches || ['#000000', '#ffffff', '#1e293b', '#dc2626']).slice(0, 6);
    const swatchesHtml = swatches.map(c => `<span class="w-3 h-3 rounded-full border border-slate-300 inline-block shrink-0 shadow-2xs" style="background-color: ${c}"></span>`).join('');

    // Recommended pills
    const recs = (fab.recommendedFor || []).slice(0, 2);
    const recsHtml = recs.map(r => `<span class="text-[10px] font-bold px-2 py-0.5 rounded-md bg-purple-50 text-purple-700 border border-purple-100">${r}</span>`).join('');

    const safeName = (fab.name || '').replace(/'/g, "\\'");
    const safeGsm = (fab.gsm || '').replace(/'/g, "\\'");

    html += `
      <div class="fabric-catalog-card p-5 sm:p-6 rounded-3xl bg-white border border-slate-200/90 shadow-sm hover:border-purple-400 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group" data-fabric-cat="${fab.category}">
        <div>
          <!-- Visual Box: Image atau Tekstur -->
          <div class="h-44 rounded-2xl overflow-hidden mb-4 bg-slate-950 relative border border-slate-200 group">
            ${visualHtml}
            <span class="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[10px] shadow-sm ${badgeColor}">
              ${badgeText}
            </span>
            <span class="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-md text-[10px] font-black bg-slate-900/85 text-amber-300 backdrop-blur-xs border border-white/10">
              ${fab.gsm || 'Standar Garmen'}
            </span>
          </div>

          <!-- Title & Pabrik -->
          <div class="flex items-start justify-between gap-2 mb-1">
            <h3 class="text-base font-extrabold text-slate-950 font-heading leading-tight group-hover:text-purple-700 transition-colors">
              ${fab.name}
            </h3>
          </div>
          <p class="text-[11px] font-bold text-purple-700 mb-2">
            ${fab.pabrik || 'Pabrik Mitra ARMEY'}
          </p>
          <p class="text-xs text-slate-500 leading-relaxed line-clamp-2 mb-3">
            ${fab.desc || 'Bahan kain berkualitas tinggi untuk kebutuhan seragam kampus dan kantor.'}
          </p>

          <!-- Spesifikasi Box -->
          <div class="grid grid-cols-2 gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-[11px] mb-3">
            <div>
              <span class="text-[10px] text-slate-400 block font-bold">Gramasi:</span>
              <span class="font-extrabold text-slate-800">${fab.gsm || '-'}</span>
            </div>
            <div>
              <span class="text-[10px] text-slate-400 block font-bold">Komposisi:</span>
              <span class="font-bold text-slate-800 truncate block" title="${fab.composition || ''}">${fab.composition || '-'}</span>
            </div>
          </div>

          <!-- Karakteristik Star Ratings -->
          <div class="space-y-1 mb-3 text-[11px] bg-slate-50/60 p-2.5 rounded-xl border border-slate-100">
            <div class="flex items-center justify-between">
              <span class="text-slate-500 text-[10px] font-medium">Kelembutan:</span>
              <div class="flex gap-0.5 text-xs">${renderRatingStars(chars.softness, 'text-purple-600')}</div>
            </div>
            <div class="flex items-center justify-between">
              <span class="text-slate-500 text-[10px] font-medium">Kesejukan (Adem):</span>
              <div class="flex gap-0.5 text-xs">${renderRatingStars(chars.breathability, 'text-emerald-500')}</div>
            </div>
            <div class="flex items-center justify-between">
              <span class="text-slate-500 text-[10px] font-medium">Keawetan / Kuat:</span>
              <div class="flex gap-0.5 text-xs">${renderRatingStars(chars.durability, 'text-amber-500')}</div>
            </div>
          </div>

          <!-- Rekomendasi Pakaian -->
          <div class="mb-3">
            <span class="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block mb-1">Cocok Untuk:</span>
            <div class="flex flex-wrap gap-1">
              ${recsHtml || '<span class="text-[10px] text-slate-400 font-bold">Seragam Kantor & Kampus</span>'}
            </div>
          </div>
        </div>

        <!-- Footer Card: Swatches & WA Consult Button -->
        <div class="mt-4 pt-3 border-t border-slate-100 space-y-2.5">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-1">
              <span class="text-[10px] font-bold text-slate-400 mr-1">Warna:</span>
              ${swatchesHtml}
            </div>
            <span class="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
              ✓ Ready Stock
            </span>
          </div>

          <button 
            type="button"
            onclick="consultFabricWA('${safeName}', '${safeGsm}')" 
            class="w-full py-2.5 px-3 rounded-xl bg-purple-50 hover:bg-emerald-600 text-purple-700 hover:text-white text-xs font-bold transition flex items-center justify-center gap-2 border border-purple-200 shadow-2xs hover:shadow-md cursor-pointer group/btn"
          >
            <i class="fab fa-whatsapp text-emerald-600 group-hover/btn:text-white text-base transition-colors"></i>
            <span>Konsultasi Bahan Ini</span>
          </button>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;

  // Update visibility load more button
  const loadMoreContainer = document.getElementById("fabric-load-more-container");
  const loadMoreBtn = document.getElementById("btn-load-more-fabrics");
  if (loadMoreContainer && loadMoreBtn) {
    if (shouldLimit) {
      loadMoreContainer.classList.remove("hidden");
      loadMoreBtn.innerHTML = `
        <i data-lucide="chevron-down" class="w-4 h-4"></i>
        <span>Tampilkan Seluruh ${filtered.length} Bahan Kain (${currentFabricFilter === 'all' ? 'Lengkap' : 'Kategori Ini'})</span>
      `;
    } else {
      loadMoreContainer.classList.add("hidden");
    }
  }

  if (window.lucide && typeof window.lucide.createIcons === "function") {
    window.lucide.createIcons();
  }
}

// Window exports for HTML event handlers
window.renderFabricCatalogGrid = renderFabricCatalogGrid;
window.filterFabricCatalog = filterFabricCatalog;
window.onFabricSearch = onFabricSearch;
window.clearFabricSearch = clearFabricSearch;
window.loadMoreFabrics = loadMoreFabrics;
window.consultFabricWA = consultFabricWA;

function updateFabricTabCounts() {
  if (!allFabricsDatabase || allFabricsDatabase.length === 0) return;
  const counts = { all: allFabricsDatabase.length, katun: 0, drill: 0, fleece: 0, dryfit: 0, canvas: 0 };
  allFabricsDatabase.forEach(f => {
    if (counts[f.category] !== undefined) counts[f.category]++;
  });

  const buttons = document.querySelectorAll(".fabric-tab-btn");
  buttons.forEach(btn => {
    const tab = btn.getAttribute("data-fabric-tab");
    if (tab === 'all') btn.textContent = `Semua (${counts.all})`;
    if (tab === 'katun') btn.textContent = `🌿 Katun Combed (${counts.katun})`;
    if (tab === 'drill') btn.textContent = `👔 Drill & Ripstop (${counts.drill})`;
    if (tab === 'fleece') btn.textContent = `🧸 Fleece & Jaket (${counts.fleece})`;
    if (tab === 'dryfit') btn.textContent = `🏃 Sport & Olahraga (${counts.dryfit})`;
    if (tab === 'canvas') btn.textContent = `🎒 Kanvas, Parasut & Puring (${counts.canvas})`;
  });
}

function filterFabricCatalog(category) {
  currentFabricFilter = category;
  fabricCatalogDisplayLimit = (category === 'all') ? 12 : 50;

  const buttons = document.querySelectorAll(".fabric-tab-btn");
  buttons.forEach(btn => {
    if (btn.getAttribute("data-fabric-tab") === category) {
      btn.className = "fabric-tab-btn px-4 py-2 rounded-xl text-xs font-black transition cursor-pointer bg-purple-600 text-white shadow-md shadow-purple-600/30";
    } else {
      btn.className = "fabric-tab-btn px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer bg-white text-slate-700 hover:bg-purple-50 hover:text-purple-700 border border-slate-200";
    }
  });

  renderFabricCatalogGrid();
}

function onFabricSearch(query) {
  currentFabricSearch = (query || '').trim();
  const clearBtn = document.getElementById("fabric-search-clear");
  if (clearBtn) {
    if (currentFabricSearch.length > 0) {
      clearBtn.classList.remove("hidden");
    } else {
      clearBtn.classList.add("hidden");
    }
  }
  renderFabricCatalogGrid();
}

function clearFabricSearch() {
  const input = document.getElementById("fabric-search-input");
  if (input) input.value = '';
  onFabricSearch('');
}

function loadMoreFabrics() {
  fabricCatalogDisplayLimit = 999;
  renderFabricCatalogGrid();
}

async function fetchLiveFabricsFromERP() {
  try {
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timeoutId = controller ? setTimeout(() => controller.abort(), 1500) : null;

    const res = await fetch('https://app.armeycustom.my.id/api/fabrics?t=' + Date.now(), {
      cache: 'no-store',
      signal: controller ? controller.signal : undefined,
      headers: { 'Accept': 'application/json' }
    });
    if (timeoutId) clearTimeout(timeoutId);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    const fabrics = Array.isArray(data) ? data : (data.fabrics || data.data || []);
    if (Array.isArray(fabrics) && fabrics.length > 0) {
      // Normalisasi setiap customImage & fallback local image
      fabrics.forEach(f => {
        const safeId = (f.id || '').replace(/[^a-zA-Z0-9_-]/g, '_');
        f.image = `images/fabrics/${safeId}.jpg`;
        if (f.customImage && f.customImage.startsWith('/uploads/')) {
          f.customImage = 'https://app.armeycustom.my.id' + f.customImage;
        }
      });
      allFabricsDatabase = fabrics;
      window.allFabricsDatabase = fabrics;
      const indicator = document.getElementById("fabric-sync-indicator");
      if (indicator) {
        indicator.innerHTML = `
          <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>Tersinkron Real-Time dengan ERP ARMEY (${fabrics.length} Bahan Kain)</span>
        `;
      }
      updateFabricTabCounts();
      renderFabricCatalogGrid();
      console.log(`[ARMEY Live Sync] Berhasil memuat ${fabrics.length} bahan kain dari ERP`);
    }
  } catch (err) {
    // Jika timeout atau ERP slow, langsung pakai master data 50 kain lokal tanpa ada delay UI
    console.info('[ARMEY Cache] Master data kain aktif dari cache lokal (Zero Delay).');
  }
}

function initFabricCatalog() {
  if (Array.isArray(window.OFFICIAL_ERP_FABRICS) && window.OFFICIAL_ERP_FABRICS.length > 0) {
    allFabricsDatabase = window.OFFICIAL_ERP_FABRICS;
  }
  updateFabricTabCounts();
  renderFabricCatalogGrid();
  // Fetch live sync dari ERP
  fetchLiveFabricsFromERP();
}

function consultFabricWA(fabricName, gramasi) {
  const text = `Halo Admin ARMEY CUSTOM,\nsaya sedang melihat *Katalog Bahan Kain: ${fabricName}* (${gramasi || 'Standar Pabrik'}) di website resmi armeycustom.com.\n\n` +
    `Saya tertarik untuk membuat seragam menggunakan bahan ini. Apakah bisa dikirimkan sample fisik kain (swatch book) atau foto pilihan katalog warnanya?\n\nTerima kasih!`;
  openWhatsAppModal(text);
}

// INTERAKTIF: TOGGLE TESTIMONI PRODUK VS PENGIRIMAN
// ========================================================
function switchTestiTab(tabName) {
  const btnProduk = document.getElementById("tab-btn-testi-produk");
  const btnPengiriman = document.getElementById("tab-btn-testi-pengiriman");
  const secProduk = document.getElementById("testi-produk-section");
  const secPengiriman = document.getElementById("testi-pengiriman-section");

  if (!secProduk || !secPengiriman) return;

  if (tabName === "produk") {
    secProduk.classList.remove("hidden");
    secPengiriman.classList.add("hidden");
    if (btnProduk) {
      btnProduk.className = "px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-black transition flex items-center gap-2 cursor-pointer bg-purple-600 text-white shadow-lg shadow-purple-600/30";
    }
    if (btnPengiriman) {
      btnPengiriman.className = "px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition flex items-center gap-2 cursor-pointer bg-white/80 text-slate-700 hover:bg-purple-50 hover:text-purple-700 border border-slate-200";
    }
  } else {
    secProduk.classList.add("hidden");
    secPengiriman.classList.remove("hidden");
    if (btnProduk) {
      btnProduk.className = "px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition flex items-center gap-2 cursor-pointer bg-white/80 text-slate-700 hover:bg-purple-50 hover:text-purple-700 border border-slate-200";
    }
    if (btnPengiriman) {
      btnPengiriman.className = "px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-black transition flex items-center gap-2 cursor-pointer bg-purple-600 text-white shadow-lg shadow-purple-600/30";
    }
  }

  if (window.lucide && typeof window.lucide.createIcons === "function") {
    window.lucide.createIcons();
  }
}

// Ambient Background Video dihilangkan - fokus pada 1 video utama di sebelah kanan hero
function initHeroAmbientVideo() {
  // no-op: background video removed
}

function openSponsorshipModal() {
  const modal = document.getElementById('sponsorship-modal');
  if (modal) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }
}

function closeSponsorshipModal() {
  const modal = document.getElementById('sponsorship-modal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
  }
}

async function handleSponsorshipSubmit(event) {
  if (event) event.preventDefault();
  
  const picName = (document.getElementById('sp-pic-name')?.value || '').trim();
  const picWa = (document.getElementById('sp-pic-wa')?.value || '').trim();
  const institution = (document.getElementById('sp-institution')?.value || '').trim();
  const eventName = (document.getElementById('sp-event-name')?.value || '').trim();
  const eventDate = (document.getElementById('sp-event-date')?.value || '').trim();
  const attendees = document.getElementById('sp-attendees')?.value || '-';
  const benefitType = document.getElementById('sp-benefit-type')?.value || '-';

  let produceApparel = document.getElementById('sp-produce-apparel')?.value || '-';
  if (produceApparel === 'Opsi Sendiri') {
    const customApparel = (document.getElementById('sp-produce-apparel-custom')?.value || '').trim();
    produceApparel = customApparel ? `Opsi Sendiri (${customApparel})` : 'Opsi Sendiri (Kustom)';
  }

  let produceSouvenir = document.getElementById('sp-produce-souvenir')?.value || '-';
  if (produceSouvenir === 'Opsi Sendiri') {
    const customSouvenir = (document.getElementById('sp-produce-souvenir-custom')?.value || '').trim();
    produceSouvenir = customSouvenir ? `Opsi Sendiri (${customSouvenir})` : 'Opsi Sendiri (Kustom)';
  }

  const driveLink = (document.getElementById('sp-drive-link')?.value || '').trim();
  const notes = (document.getElementById('sp-notes')?.value || '').trim();

  const alertBox = document.getElementById('sp-alert-box');
  const submitBtn = document.getElementById('sp-submit-btn');
  const submitText = document.getElementById('sp-submit-text');

  // Validasi Input Wajib
  if (!picName || !picWa || !eventName) {
    if (alertBox) {
      alertBox.className = "p-3.5 rounded-2xl text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200 block";
      alertBox.innerHTML = "⚠️ Mohon lengkapi Nama PIC, Nomor WhatsApp, dan Nama Event.";
    }
    return;
  }

  // Set Loading State
  if (submitBtn) submitBtn.disabled = true;
  if (submitText) submitText.textContent = "Mengirim ke Tabel Sponsorship ERP...";

  try {
    const payload = {
      picName: picName,
      picWhatsapp: picWa,
      institution: institution,
      eventName: eventName,
      eventDateLocation: eventDate,
      estimatedAudience: attendees,
      sponsorshipType: benefitType,
      planPanitia: produceApparel,
      planMerchandise: produceSouvenir,
      proposalLink: driveLink,
      benefitNotes: notes
    };

    const endpoints = [
      '/api/sponsorship',
      'https://app.armeycustom.my.id/api/sponsorship'
    ];

    let res = null;
    let data = null;
    let lastError = null;

    for (const url of endpoints) {
      try {
        const response = await fetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(payload)
        });
        if (response.ok) {
          const json = await response.json();
          if (json && json.success) {
            res = response;
            data = json;
            break;
          }
        }
      } catch (errOne) {
        lastError = errOne;
      }
    }

    if (res && res.ok && data && data.success) {
      // Tampilkan notifikasi sukses langsung di formulir
      if (alertBox) {
        alertBox.className = "p-4 rounded-2xl text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-300 block space-y-1 shadow-sm";
        alertBox.innerHTML = `
          <div class="flex items-center gap-2 text-emerald-700 font-extrabold text-sm">
            <span>✅ Proposal Sponsorship Berhasil Terkirim!</span>
          </div>
          <p class="text-slate-700 font-medium">Data proposal telah otomatis tersimpan ke <strong>Tabel Kemitraan & Sponsorship ERP</strong> (ID: <code>${data.data?.id || 'Tersimpan'}</code>).</p>
          <p class="text-slate-600 text-[11px]">Tim kami akan segera meninjau proposal Anda dan menghubungi WhatsApp PIC (${picWa}). Terima kasih!</p>
        `;
      }

      // Reset form
      const form = document.getElementById('form-sponsorship');
      if (form) form.reset();
      
      const apparelCustomBox = document.getElementById('sp-produce-apparel-custom-box');
      if (apparelCustomBox) apparelCustomBox.classList.add('hidden');
      const souvenirCustomBox = document.getElementById('sp-produce-souvenir-custom-box');
      if (souvenirCustomBox) souvenirCustomBox.classList.add('hidden');

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.classList.remove('from-purple-700', 'via-indigo-700', 'to-purple-800');
        submitBtn.classList.add('bg-emerald-600', 'hover:bg-emerald-700');
      }
      if (submitText) submitText.textContent = "Pengajuan Berhasil Disimpan di ERP ✓";

      // Scroll modal to top so user sees the success box clearly
      const modalScroll = document.getElementById('sponsorship-modal');
      if (modalScroll) modalScroll.scrollTo({ top: 0, behavior: 'smooth' });

      // Tutup otomatis setelah 4 detik
      setTimeout(() => {
        closeSponsorshipModal();
        if (alertBox) alertBox.classList.add('hidden');
        if (submitBtn) {
          submitBtn.classList.add('from-purple-700', 'via-indigo-700', 'to-purple-800');
          submitBtn.classList.remove('bg-emerald-600', 'hover:bg-emerald-700');
        }
        if (submitText) submitText.textContent = "Kirim Pengajuan Sponsorship ke Database ERP";
      }, 4000);

    } else {
      throw new Error(data.error || data.message || 'Gagal menyimpan ke server ERP');
    }

  } catch (err) {
    console.error('Gagal kirim sponsorship ke ERP:', err);
    if (alertBox) {
      alertBox.className = "p-3.5 rounded-2xl text-xs font-bold bg-amber-50 text-amber-800 border border-amber-300 block";
      alertBox.innerHTML = `⚠️ Terjadi kendala saat menghubungkan ke ERP: ${err.message}. Silakan coba lagi sejenak.`;
    }
    if (submitBtn) submitBtn.disabled = false;
    if (submitText) submitText.textContent = "Kirim Pengajuan Sponsorship ke Database ERP";
  }
}

function toggleSponsorshipCustomField(type) {
  if (type === 'apparel') {
    const sel = document.getElementById('sp-produce-apparel');
    const box = document.getElementById('sp-produce-apparel-custom-box');
    const input = document.getElementById('sp-produce-apparel-custom');
    if (sel && box) {
      if (sel.value === 'Opsi Sendiri') {
        box.classList.remove('hidden');
        if (input) input.focus();
      } else {
        box.classList.add('hidden');
      }
    }
  } else if (type === 'souvenir') {
    const sel = document.getElementById('sp-produce-souvenir');
    const box = document.getElementById('sp-produce-souvenir-custom-box');
    const input = document.getElementById('sp-produce-souvenir-custom');
    if (sel && box) {
      if (sel.value === 'Opsi Sendiri') {
        box.classList.remove('hidden');
        if (input) input.focus();
      } else {
        box.classList.add('hidden');
      }
    }
  }
}

// ==========================================
// F. EVENT & SPONSORSHIP VIDEO SHOWCASE
// ==========================================
const EVENT_SPONSORSHIP_ITEMS = (typeof ARMEY_DATA_CONFIG !== 'undefined' && ARMEY_DATA_CONFIG.eventSponsorships)
  ? ARMEY_DATA_CONFIG.eventSponsorships
  : [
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

function toggleEventVideo(id, e) {
  if (e) {
    if (e.stopPropagation) e.stopPropagation();
  }
  const video = document.getElementById(`event-video-${id}`);
  if (!video) return;

  if (video.paused) {
    if (typeof window.pauseAllOtherMedia === 'function') {
      window.pauseAllOtherMedia(video);
    }
    document.querySelectorAll(".event-video-element").forEach(other => {
      if (other !== video && !other.paused) {
        other.pause();
        const oid = other.getAttribute("data-id");
        if (oid) updateEventVideoUIState(oid, false);
      }
    });

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.then(() => {
        updateEventVideoUIState(id, true);
      }).catch(() => {
        video.muted = true;
        updateEventAudioUIState(id, true);
        video.play().then(() => {
          updateEventVideoUIState(id, true);
        }).catch(err => {
          console.warn("Autoplay rejected:", err);
        });
      });
    }
  } else {
    video.pause();
    updateEventVideoUIState(id, false);
  }
}

function updateEventVideoUIState(id, isPlaying) {
  const centerBtn = document.getElementById(`event-center-btn-${id}`);
  const btnSvg = document.getElementById(`event-btn-svg-${id}`);
  const btnIcon = document.getElementById(`event-btn-icon-${id}`);
  const btnLabel = document.getElementById(`event-btn-label-${id}`);

  if (isPlaying) {
    if (centerBtn) {
      centerBtn.classList.add("opacity-0", "pointer-events-none");
    }
    if (btnLabel) btnLabel.textContent = "Jeda";
    if (btnSvg) {
      btnSvg.innerHTML = '<svg class="w-3.5 h-3.5 fill-white" viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>';
    }
    if (btnIcon) btnIcon.setAttribute("data-lucide", "pause");
  } else {
    if (centerBtn) {
      centerBtn.classList.remove("opacity-0", "pointer-events-none");
    }
    if (btnLabel) btnLabel.textContent = "Putar";
    if (btnSvg) {
      btnSvg.innerHTML = '<svg class="w-3.5 h-3.5 fill-white" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>';
    }
    if (btnIcon) btnIcon.setAttribute("data-lucide", "play");
  }
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

function updateEventAudioUIState(id, isMuted) {
  const audioSvg = document.getElementById(`event-audio-svg-${id}`);
  const audioIcon = document.getElementById(`event-audio-icon-${id}`);
  const audioLabel = document.getElementById(`event-audio-label-${id}`);

  if (isMuted) {
    if (audioLabel) audioLabel.textContent = "Mute";
    if (audioSvg) {
      audioSvg.innerHTML = '<svg class="w-3.5 h-3.5 fill-none stroke-current" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>';
    }
    if (audioIcon) audioIcon.setAttribute("data-lucide", "volume-x");
  } else {
    if (audioLabel) audioLabel.textContent = "Suara On";
    if (audioSvg) {
      audioSvg.innerHTML = '<svg class="w-3.5 h-3.5 fill-none stroke-current" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>';
    }
    if (audioIcon) audioIcon.setAttribute("data-lucide", "volume-2");
  }
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

function toggleEventAudio(id, e) {
  if (e) e.stopPropagation();
  const video = document.getElementById(`event-video-${id}`);
  if (!video) return;

  video.muted = !video.muted;
  if (!video.muted && typeof window.pauseAllOtherMedia === 'function') {
    window.pauseAllOtherMedia(video);
  }
  updateEventAudioUIState(id, video.muted);
}

function seekEventVideo(id, e) {
  if (e) e.stopPropagation();
  const video = document.getElementById(`event-video-${id}`);
  const bar = e.currentTarget;
  if (!video || !bar) return;

  const rect = bar.getBoundingClientRect();
  const clickX = e.clientX - rect.left;
  const pct = Math.max(0, Math.min(1, clickX / rect.width));

  if (video.duration) {
    video.currentTime = pct * video.duration;
  }
}

function initEventVideoListeners() {
  document.querySelectorAll(".event-video-element").forEach(v => {
    const id = v.getAttribute("data-id");
    if (!id || v._listenersAttached) return;
    v._listenersAttached = true;
    v.addEventListener("timeupdate", () => {
      const prog = document.getElementById(`event-progress-${id}`);
      if (prog && v.duration) {
        const pct = (v.currentTime / v.duration) * 100;
        prog.style.width = `${pct}%`;
      }
    });
    v.addEventListener("ended", () => {
      updateEventVideoUIState(id, false);
      const prog = document.getElementById(`event-progress-${id}`);
      if (prog) prog.style.width = "0%";
    });
    v.addEventListener("pause", () => {
      updateEventVideoUIState(id, false);
    });
    v.addEventListener("play", () => {
      updateEventVideoUIState(id, true);
    });
  });
}

function filterEventVideos(category) {
  const cards = document.querySelectorAll(".event-video-card");
  const buttons = document.querySelectorAll(".event-filter-btn");

  buttons.forEach(btn => {
    if (btn.getAttribute("data-filter") === category) {
      btn.className = "event-filter-btn px-4 py-2 rounded-xl text-xs font-extrabold bg-purple-600 text-white shadow-md shadow-purple-600/25 border border-purple-600 transition cursor-pointer";
    } else {
      btn.className = "event-filter-btn px-4 py-2 rounded-xl text-xs font-bold bg-white text-slate-700 hover:bg-slate-100 border border-slate-200 transition shadow-2xs cursor-pointer";
    }
  });

  cards.forEach(card => {
    const cardCat = card.getAttribute("data-category");
    if (category === "all" || cardCat === category) {
      card.classList.remove("hidden");
    } else {
      card.classList.add("hidden");
      const v = card.querySelector("video");
      if (v) try { v.pause(); } catch(e) {}
    }
  });
}

function openEventModal(id) {
  const item = EVENT_SPONSORSHIP_ITEMS.find(p => p.id === id);
  if (!item) return;

  if (typeof window.pauseAllOtherMedia === 'function') {
    window.pauseAllOtherMedia();
  }

  const modal = document.getElementById("event-detail-modal");
  const modalContent = document.getElementById("event-detail-modal-content");
  if (!modal || !modalContent) return;

  modalContent.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
      <!-- Left: Big Video Reel Player / Instagram Embed -->
      <div class="space-y-3">
        <div class="rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 shadow-xl relative aspect-[4/5] max-h-[500px]" id="modal-event-media-box">
          <div id="modal-event-player-area" class="w-full h-full">
            <video 
              id="modal-event-video"
              class="w-full h-full object-cover"
              controls 
              autoplay 
              playsinline 
              loop 
              poster="${item.image}" 
              src="${item.videoUrl}">
            </video>
          </div>
          <div class="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-white text-xs font-bold border border-white/20 flex items-center gap-1.5 pointer-events-none z-10">
            <i data-lucide="sparkles" class="w-3.5 h-3.5 text-purple-400"></i>
            <span>Official Event Sponsor • @armey_custom</span>
          </div>
        </div>

        <!-- Media Switcher Tab (Putar Cuplikan Langsung / Embed Reel Instagram) -->
        <div class="flex items-center gap-2">
          <button id="modal-btn-view-video" onclick="switchEventModalMedia(${item.id}, 'video')" class="flex-1 py-2 px-3 rounded-xl text-xs font-extrabold bg-purple-600 text-white shadow-xs transition flex items-center justify-center gap-1.5 cursor-pointer">
            <i data-lucide="play" class="w-3.5 h-3.5 fill-white"></i>
            <span>Video Player Langsung</span>
          </button>
          <button id="modal-btn-view-ig" onclick="switchEventModalMedia(${item.id}, 'instagram')" class="flex-1 py-2 px-3 rounded-xl text-xs font-extrabold bg-slate-100 hover:bg-slate-200 text-slate-700 transition flex items-center justify-center gap-1.5 cursor-pointer">
            <i data-lucide="instagram" class="w-3.5 h-3.5 text-pink-600"></i>
            <span>Tonton Reel Instagram</span>
          </button>
        </div>
      </div>

      <!-- Right: Detailed Info & CTA -->
      <div class="flex flex-col justify-between space-y-4 text-left">
        <div>
          <div class="flex items-center gap-2 mb-2 flex-wrap">
            <span class="inline-block px-3 py-1 rounded-full text-xs font-bold bg-purple-50 text-purple-700 border border-purple-200">
              ${item.categoryName}
            </span>
            <span class="inline-block px-3 py-1 rounded-full text-xs font-extrabold bg-pink-100 text-pink-800 border border-pink-200">
              ${item.role}
            </span>
            <span class="inline-block px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200">
              ${item.eventDate}
            </span>
          </div>
          <h3 class="text-xl sm:text-2xl font-black text-slate-950 font-heading leading-tight">
            ${item.title}
          </h3>
          <p class="text-xs text-purple-700 font-extrabold mt-1 flex items-center gap-1">
            <i data-lucide="map-pin" class="w-3.5 h-3.5"></i>
            <span>${item.organizer} • ${item.location}</span>
          </p>
          <p class="text-xs sm:text-sm text-slate-600 mt-3 leading-relaxed">
            ${item.description}
          </p>
        </div>

        <!-- Specs Box -->
        <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
          <div class="flex justify-between text-xs py-1 border-b border-slate-200/60">
            <span class="text-slate-500 font-semibold">Item &amp; Volume Disponsori:</span>
            <span class="text-slate-900 font-bold">${item.qty}</span>
          </div>
          <div class="flex justify-between text-xs py-1 border-b border-slate-200/60">
            <span class="text-slate-500 font-semibold">Skema Kerjasama:</span>
            <span class="text-purple-700 font-extrabold">${item.scheme}</span>
          </div>
          <div class="pt-1">
            <span class="text-[11px] font-bold text-slate-500 block mb-1">Testimoni Panitia:</span>
            <p class="text-xs italic text-slate-700 bg-white p-3 rounded-xl border border-slate-200/60">
              "${item.testimonial}"
            </p>
          </div>
        </div>

        <!-- Official Link Reel Instagram & Action CTAs -->
        <div class="space-y-2 pt-1">
          <a href="${item.reelUrl}" target="_blank" rel="noopener noreferrer" class="w-full py-2.5 px-3 rounded-xl bg-pink-50 hover:bg-pink-100 border border-pink-200 text-pink-700 font-extrabold text-xs transition flex items-center justify-center gap-2">
            <i data-lucide="instagram" class="w-4 h-4 text-pink-600"></i>
            <span>Buka Postingan Reel di Aplikasi Instagram</span>
            <i data-lucide="external-link" class="w-3.5 h-3.5 opacity-70"></i>
          </a>

          <div class="flex flex-col sm:flex-row items-center gap-2.5">
            <button onclick="closeEventModal(); openWhatsAppModal('Halo Tim Kemitraan ARMEY CUSTOM, kami dari kepanitiaan event ingin mengajukan kemitraan sponsorship serupa dengan event *${item.title}*. Mohon info paket dan formulir proposal resmi. Terima kasih!')" class="w-full sm:flex-1 text-center py-3.5 rounded-xl text-sm font-extrabold bg-purple-600 hover:bg-purple-700 text-white transition shadow-lg shadow-purple-600/25 cursor-pointer flex items-center justify-center gap-2">
              <i data-lucide="heart-handshake" class="w-4 h-4"></i>
              <span>Ajukan Sponsor untuk Event Anda</span>
            </button>
            <button onclick="closeEventModal()" class="w-full sm:w-auto px-5 py-3.5 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition cursor-pointer">
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  modal.classList.remove("hidden");
  modal.classList.add("flex");

  const modalVideo = document.getElementById("modal-event-video");
  if (modalVideo) {
    const start = parseFloat(item.startTime) || 0;
    try { modalVideo.currentTime = start; } catch(e) {}
    modalVideo.muted = false;
    modalVideo.play().catch(() => {
      modalVideo.muted = true;
      modalVideo.play().catch(() => {});
    });
  }

  if (typeof lucide !== 'undefined') lucide.createIcons();
}

function switchEventModalMedia(id, mode) {
  const item = EVENT_SPONSORSHIP_ITEMS.find(p => p.id === id);
  if (!item) return;
  const playerArea = document.getElementById("modal-event-player-area");
  const btnVideo = document.getElementById("modal-btn-view-video");
  const btnIg = document.getElementById("modal-btn-view-ig");
  if (!playerArea) return;

  if (mode === 'instagram') {
    const video = document.getElementById("modal-event-video");
    if (video) try { video.pause(); } catch(e) {}
    playerArea.innerHTML = `
      <iframe 
        src="https://www.instagram.com/reel/${item.reelId}/embed/" 
        class="w-full h-full min-h-[460px] rounded-2xl border-0" 
        frameborder="0" 
        scrolling="no" 
        allowtransparency="true" 
        allowfullscreen="true">
      </iframe>
    `;
    if (btnVideo) btnVideo.className = "flex-1 py-2 px-3 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition flex items-center justify-center gap-1.5 cursor-pointer";
    if (btnIg) btnIg.className = "flex-1 py-2 px-3 rounded-xl text-xs font-extrabold bg-pink-600 text-white shadow-xs transition flex items-center justify-center gap-1.5 cursor-pointer";
  } else {
    playerArea.innerHTML = `
      <video 
        id="modal-event-video"
        class="w-full h-full object-cover"
        controls 
        autoplay 
        playsinline 
        loop 
        poster="${item.image}" 
        src="${item.videoUrl}">
      </video>
    `;
    const v = document.getElementById("modal-event-video");
    if (v) {
      v.currentTime = item.startTime || 0;
      v.play().catch(() => {});
    }
    if (btnVideo) btnVideo.className = "flex-1 py-2 px-3 rounded-xl text-xs font-extrabold bg-purple-600 text-white shadow-xs transition flex items-center justify-center gap-1.5 cursor-pointer";
    if (btnIg) btnIg.className = "flex-1 py-2 px-3 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition flex items-center justify-center gap-1.5 cursor-pointer";
  }
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

function closeEventModal() {
  const modal = document.getElementById("event-detail-modal");
  const modalContent = document.getElementById("event-detail-modal-content");
  if (modal) {
    if (modalContent) {
      const videos = modalContent.querySelectorAll("video");
      videos.forEach(v => { try { v.pause(); v.currentTime = 0; } catch(e) {} });
    }
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  }
}

// Expose globally
window.openSponsorshipModal = openSponsorshipModal;
window.closeSponsorshipModal = closeSponsorshipModal;
window.handleSponsorshipSubmit = handleSponsorshipSubmit;
window.toggleSponsorshipCustomField = toggleSponsorshipCustomField;
window.toggleEventVideo = toggleEventVideo;
window.toggleEventAudio = toggleEventAudio;
window.seekEventVideo = seekEventVideo;
window.filterEventVideos = filterEventVideos;
window.openEventModal = openEventModal;
window.closeEventModal = closeEventModal;
window.switchEventModalMedia = switchEventModalMedia;
window.initEventVideoListeners = initEventVideoListeners;

if (typeof document !== 'undefined') {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initEventVideoListeners);
  } else {
    initEventVideoListeners();
  }
}
window.filterFabricCatalog = filterFabricCatalog;
window.consultFabricWA = consultFabricWA;
window.switchTestiTab = switchTestiTab;
window.onFabricSearch = onFabricSearch;
window.clearFabricSearch = clearFabricSearch;
window.loadMoreFabrics = loadMoreFabrics;
window.fetchLiveFabricsFromERP = fetchLiveFabricsFromERP;
window.initFabricCatalog = initFabricCatalog;
window.initHeroAmbientVideo = initHeroAmbientVideo;

// ==========================================
// FORMULIR PEMESANAN RESMI & SINKRONISASI MASTER DATA ERP
// ==========================================
window.calculatedOrderSize = "";

// 1. Switch Mode Produk: Pilih dari List VS Ketik Sendiri
window.switchProdukInputMode = function(mode) {
  const wrapList = document.getElementById("wrap-produk-list");
  const wrapManual = document.getElementById("wrap-produk-manual");
  const tabList = document.getElementById("tab-produk-list");
  const tabManual = document.getElementById("tab-produk-manual");
  const inputManual = document.getElementById("order-produk-manual");

  if (mode === 'manual') {
    if (wrapList) wrapList.classList.add("hidden");
    if (wrapManual) wrapManual.classList.remove("hidden");
    if (tabList) tabList.className = "px-3 py-1 rounded-lg text-slate-600 hover:text-purple-700 font-bold transition cursor-pointer";
    if (tabManual) tabManual.className = "px-3 py-1 rounded-lg bg-white text-purple-700 shadow-xs font-extrabold transition cursor-pointer";
    if (inputManual) inputManual.focus();
  } else {
    if (wrapList) wrapList.classList.remove("hidden");
    if (wrapManual) wrapManual.classList.add("hidden");
    if (tabList) tabList.className = "px-3 py-1 rounded-lg bg-white text-purple-700 shadow-xs font-extrabold transition cursor-pointer";
    if (tabManual) tabManual.className = "px-3 py-1 rounded-lg text-slate-600 hover:text-purple-700 font-bold transition cursor-pointer";
  }
  if (typeof lucide !== 'undefined') lucide.createIcons();
};

// 2. Switch Mode Bahan: Pilih dari List VS Ketik Sendiri
window.switchBahanInputMode = function(mode) {
  const wrapList = document.getElementById("wrap-bahan-list");
  const wrapManual = document.getElementById("wrap-bahan-manual");
  const tabList = document.getElementById("tab-bahan-list");
  const tabManual = document.getElementById("tab-bahan-manual");
  const inputManual = document.getElementById("order-bahan-manual");

  if (mode === 'manual') {
    if (wrapList) wrapList.classList.add("hidden");
    if (wrapManual) wrapManual.classList.remove("hidden");
    if (tabList) tabList.className = "px-3 py-1 rounded-lg text-slate-600 hover:text-purple-700 font-bold transition cursor-pointer";
    if (tabManual) tabManual.className = "px-3 py-1 rounded-lg bg-white text-purple-700 shadow-xs font-extrabold transition cursor-pointer";
    if (inputManual) inputManual.focus();
  } else {
    if (wrapList) wrapList.classList.remove("hidden");
    if (wrapManual) wrapManual.classList.add("hidden");
    if (tabList) tabList.className = "px-3 py-1 rounded-lg bg-white text-purple-700 shadow-xs font-extrabold transition cursor-pointer";
    if (tabManual) tabManual.className = "px-3 py-1 rounded-lg text-slate-600 hover:text-purple-700 font-bold transition cursor-pointer";
  }
  if (typeof lucide !== 'undefined') lucide.createIcons();
};

// Backward-compatibility aliases
window.toggleCustomProductInput = function(show) {
  window.switchProdukInputMode(show ? 'manual' : 'list');
};
window.toggleCustomMaterialInput = function(show) {
  window.switchBahanInputMode(show ? 'manual' : 'list');
};

// Update bahan dinamis saat produk di-select
window.populateOrderFormMaterials = function(productId) {
  const orderBahanSelect = document.getElementById("order-bahan");
  if (!orderBahanSelect) return;

  const catalogList = (typeof ARMEY_CATALOG_DATABASE !== 'undefined' && ARMEY_CATALOG_DATABASE.length > 0)
    ? ARMEY_CATALOG_DATABASE
    : (typeof ARMEY_CATALOG_DATA !== 'undefined' ? ARMEY_CATALOG_DATA : []);

  const master = (typeof getEstimatorMasterProducts === 'function') ? getEstimatorMasterProducts() : {};
  const currentProd = master[productId] || (catalogList ? catalogList.find(p => p.id === productId) : null);

  let materials = [];
  if (currentProd && currentProd.materials && currentProd.materials.length > 0) {
    materials = currentProd.materials;
  } else if (currentProd && currentProd.material) {
    const parts = currentProd.material.split('/');
    materials = parts.map((m, idx) => ({ id: 'mat_' + idx, name: m.trim() }));
  }

  if (materials.length > 0) {
    let html = '<option value="">Pilih Bahan Baku Kain...</option>';
    html += '<optgroup label="Bahan Rekomendasi Resmi Master ERP">';
    materials.forEach(m => {
      html += '<option value="' + m.name + '">' + m.name + '</option>';
    });
    html += '</optgroup>';
    orderBahanSelect.innerHTML = html;
    orderBahanSelect.selectedIndex = 1;
  }
};

// Inisialisasi sinkronisasi
window.initOrderFormSync = function() {
  const estCategory = document.getElementById("est-category");
  const estMaterial = document.getElementById("est-material");
  const estQty = document.getElementById("est-qty");
  const estSlider = document.getElementById("est-slider");
  const orderProduct = document.getElementById("order-produk");
  const orderQty = document.getElementById("order-qty");
  const orderBahan = document.getElementById("order-bahan");

  if (orderProduct) {
    orderProduct.addEventListener("change", function() {
      const selectedVal = orderProduct.value;
      if (selectedVal) {
        window.populateOrderFormMaterials(selectedVal);
        if (estCategory && estCategory.querySelector('option[value="' + selectedVal + '"]')) {
          estCategory.value = selectedVal;
          estCategory.dispatchEvent(new Event("change"));
        }
      }
    });

    if (orderProduct.value) {
      window.populateOrderFormMaterials(orderProduct.value);
    } else if (orderProduct.options.length > 2) {
      if (orderProduct.querySelector('option[value="knv-01"]')) {
        orderProduct.value = "knv-01";
        window.populateOrderFormMaterials("knv-01");
      }
    }
  }

  if (estCategory && orderProduct) {
    estCategory.addEventListener("change", function() {
      if (orderProduct.value !== estCategory.value) {
        orderProduct.value = estCategory.value;
        window.populateOrderFormMaterials(estCategory.value);
      }
    });
  }

  if (estMaterial && orderBahan) {
    estMaterial.addEventListener("change", function() {
      const selectedMatText = estMaterial.options[estMaterial.selectedIndex] ? estMaterial.options[estMaterial.selectedIndex].text : "";
      for (let i = 0; i < orderBahan.options.length; i++) {
        if (orderBahan.options[i].text.includes(selectedMatText) || selectedMatText.includes(orderBahan.options[i].text)) {
          orderBahan.selectedIndex = i;
          break;
        }
      }
    });
  }

  const syncQty = function() {
    const val = estQty ? estQty.value : (estSlider ? estSlider.value : "");
    if (orderQty && (!orderQty.dataset.manual || orderQty.dataset.manual !== "true")) {
      orderQty.value = val;
    }
  };

  if (estQty) estQty.addEventListener("input", syncQty);
  if (estSlider) estSlider.addEventListener("input", syncQty);
  if (orderQty) {
    orderQty.addEventListener("input", function() {
      orderQty.dataset.manual = "true";
    });
  }
};

// Submit WhatsApp dengan dukungan penuh Mode Pilih vs Mode Ketik Sendiri
window.submitOrderFormToWhatsApp = function() {
  const nama = document.getElementById("order-nama") ? document.getElementById("order-nama").value.trim() : "";
  const wa = document.getElementById("order-wa") ? document.getElementById("order-wa").value.trim() : "";
  const instansi = document.getElementById("order-instansi") ? document.getElementById("order-instansi").value.trim() : "";
  const sumber = document.getElementById("order-sumber") ? document.getElementById("order-sumber").value : "";
  const qty = document.getElementById("order-qty") ? document.getElementById("order-qty").value.trim() : "";
  const deadlinePrioritas = document.getElementById("order-deadline-prioritas") ? document.getElementById("order-deadline-prioritas").value : "";
  const deadlineTanggal = document.getElementById("order-deadline-date") ? document.getElementById("order-deadline-date").value : "";
  const budget = document.getElementById("order-budget") ? document.getElementById("order-budget").value : "";
  const catatan = document.getElementById("order-catatan") ? document.getElementById("order-catatan").value.trim() : "";
  const adminRadio = document.querySelector('input[name="order-admin-choice"]:checked');
  const adminChoice = adminRadio ? adminRadio.value : "6283173103143";

  // 1. Ambil Nama Produk (Ketik Sendiri VS Pilih dari List)
  let produkFinal = "";
  const wrapProdukManual = document.getElementById("wrap-produk-manual");
  const isProdukManual = wrapProdukManual && !wrapProdukManual.classList.contains("hidden");
  const inputProdukManual = document.getElementById("order-produk-manual");
  const selectProduk = document.getElementById("order-produk");

  if (isProdukManual && inputProdukManual && inputProdukManual.value.trim()) {
    produkFinal = inputProdukManual.value.trim() + " (Ketik Sendiri / Request Khusus)";
  } else if (inputProdukManual && inputProdukManual.value.trim() && (!selectProduk || !selectProduk.value)) {
    produkFinal = inputProdukManual.value.trim() + " (Ketik Sendiri / Request Khusus)";
  } else if (selectProduk && selectProduk.selectedIndex >= 0 && selectProduk.value) {
    const opt = selectProduk.options[selectProduk.selectedIndex];
    produkFinal = (opt && opt.getAttribute("data-name")) ? opt.getAttribute("data-name") : (opt ? opt.text : selectProduk.value);
  } else if (inputProdukManual && inputProdukManual.value.trim()) {
    produkFinal = inputProdukManual.value.trim() + " (Ketik Sendiri / Request Khusus)";
  }

  // 2. Ambil Pilihan Bahan (Ketik Sendiri VS Pilih dari List)
  let bahanFinal = "";
  const wrapBahanManual = document.getElementById("wrap-bahan-manual");
  const isBahanManual = wrapBahanManual && !wrapBahanManual.classList.contains("hidden");
  const inputBahanManual = document.getElementById("order-bahan-manual");
  const selectBahan = document.getElementById("order-bahan");

  if (isBahanManual && inputBahanManual && inputBahanManual.value.trim()) {
    bahanFinal = inputBahanManual.value.trim() + " (Ketik Sendiri / Custom Fabric)";
  } else if (inputBahanManual && inputBahanManual.value.trim() && (!selectBahan || !selectBahan.value)) {
    bahanFinal = inputBahanManual.value.trim() + " (Ketik Sendiri / Custom Fabric)";
  } else if (selectBahan && selectBahan.selectedIndex >= 0 && selectBahan.value) {
    const opt = selectBahan.options[selectBahan.selectedIndex];
    bahanFinal = opt ? opt.text : selectBahan.value;
  } else if (inputBahanManual && inputBahanManual.value.trim()) {
    bahanFinal = inputBahanManual.value.trim() + " (Ketik Sendiri / Custom Fabric)";
  }

  // Validasi field wajib
  if (!nama) {
    alert("Mohon masukkan Nama Lengkap / Kontak Person Anda.");
    const el = document.getElementById("order-nama");
    if (el) el.focus();
    return;
  }
  if (!wa) {
    alert("Mohon masukkan Nomor WhatsApp aktif Anda.");
    const el = document.getElementById("order-wa");
    if (el) el.focus();
    return;
  }
  if (!instansi) {
    alert("Mohon masukkan Nama Instansi, Perusahaan, atau Komunitas Anda.");
    const el = document.getElementById("order-instansi");
    if (el) el.focus();
    return;
  }
  if (!produkFinal || produkFinal.includes("Pilih Jenis Seragam")) {
    alert("Mohon pilih jenis produk atau ketik nama produk yang ingin dipesan.");
    if (isProdukManual && inputProdukManual) {
      inputProdukManual.focus();
    } else if (selectProduk) {
      selectProduk.focus();
    }
    return;
  }
  if (!qty || parseInt(qty) < 1) {
    alert("Mohon masukkan rencana jumlah pemesanan (minimal 12 pcs).");
    const el = document.getElementById("order-qty");
    if (el) el.focus();
    return;
  }

  // Format Deadline
  let infoDeadline = deadlinePrioritas || "Standar Workshop";
  if (deadlineTanggal) {
    infoDeadline += " (Target Tiba: " + deadlineTanggal + ")";
  }

  // Cek apakah ada kalkulasi aktif dari Quick Estimator
  let infoEstimasiKalkulator = "";
  const totalCostEl = document.getElementById("calc-total-cost");
  const unitPriceEl = document.getElementById("calc-unit-price");
  if (totalCostEl && totalCostEl.innerText && totalCostEl.innerText !== "Rp 0") {
    infoEstimasiKalkulator = "• *Estimasi Kalkulator:* " + totalCostEl.innerText + (unitPriceEl ? " (" + unitPriceEl.innerText + "/pcs)" : "");
  }

  // Cek apakah ada ukuran dari Smart Size Calculator
  let infoUkuran = "";
  const hiddenSize = document.getElementById("order-ukuran-hidden");
  if (hiddenSize && hiddenSize.value) {
    infoUkuran = "• *Ukuran Acuan:* " + hiddenSize.value;
  } else if (window.calculatedOrderSize) {
    infoUkuran = "• *Ukuran Acuan:* " + window.calculatedOrderSize;
  } else {
    const sizeEl = document.getElementById("calc-result-size");
    if (sizeEl && sizeEl.innerText && sizeEl.innerText !== "-" && sizeEl.innerText !== "") {
      infoUkuran = "• *Ukuran Acuan:* " + sizeEl.innerText + " (Standar Asian Fit Indonesia)";
    }
  }

  // Rangkum pesan WhatsApp resmi
  let text = "*FORMULIR PEMESANAN RESMI - ARMEY CUSTOM*\n";
  text += "_PT ARMEY DIGITAMA NUSANTARA_\n";
  text += "--------------------------------------------------\n";
  text += "*DATA PEMESAN:*\n";
  text += "• *Nama PIC:* " + nama + "\n";
  text += "• *No. WhatsApp:* " + wa + "\n";
  text += "• *Instansi/Organisasi:* " + instansi + "\n";
  if (sumber) {
    text += "• *Sumber Referensi:* " + sumber + "\n";
  }
  text += "\n*RINCIAN RENCANA ORDER:*\n";
  text += "• *Rencana Produk:* " + produkFinal + "\n";
  text += "• *Jumlah Rencana (Qty):* " + qty + " pcs\n";
  if (bahanFinal) {
    text += "• *Pilihan Bahan:* " + bahanFinal + "\n";
  }
  text += "• *Target Deadline:* " + infoDeadline + "\n";
  if (budget) {
    text += "• *Estimasi Budget:* " + budget + "\n";
  }
  if (infoUkuran) {
    text += infoUkuran + "\n";
  }
  if (infoEstimasiKalkulator) {
    text += infoEstimasiKalkulator + "\n";
  }

  if (catatan) {
    text += "\n*CATATAN & KONSEP DESAIN:*\n";
    text += '"' + catatan + '"\n';
  }

  text += "--------------------------------------------------\n";
  text += "Halo Tim Marketing ARMEY CUSTOM, saya telah mengisi formulir pemesanan ini melalui website armeycustom.com. Mohon dibantu untuk konsultasi desain mockup 3D dan penawaran resminya. Terima kasih!";

  // Track Google Ads Conversion
  if (typeof window.trackGoogleAdsConversion === "function") {
    try {
      window.trackGoogleAdsConversion();
    } catch (e) {
      console.warn("Conversion tracking error:", e);
    }
  }

  // Buka WhatsApp
  const waUrl = "https://api.whatsapp.com/send?phone=" + adminChoice + "&text=" + encodeURIComponent(text);
  window.open(waUrl, "_blank");
};

// Inisialisasi otomatis saat DOM siap
if (typeof document !== 'undefined') {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function() {
      setTimeout(window.initOrderFormSync, 50);
    });
  } else {
    setTimeout(window.initOrderFormSync, 50);
  }
}
