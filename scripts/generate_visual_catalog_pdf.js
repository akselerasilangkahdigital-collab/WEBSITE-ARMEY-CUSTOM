const fs = require('fs');
const path = require('path');
const { jsPDF } = require('jspdf');
const autoTable = require('jspdf-autotable').default || require('jspdf-autotable');

// Load catalog database
const catalogCode = fs.readFileSync(path.join(__dirname, '..', 'data', 'catalog-data.js'), 'utf8');
eval(catalogCode.replace('var ARMEY_CATALOG_DATABASE', 'global.ARMEY_CATALOG_DATABASE'));
const products = global.ARMEY_CATALOG_DATABASE;

console.log(`Loaded ${products.length} products from catalog-data.js`);

const doc = new jsPDF({
  orientation: 'portrait',
  unit: 'mm',
  format: 'a4'
});

const pageWidth = 210;
const pageHeight = 297;
const margin = 12;
const contentWidth = pageWidth - (margin * 2);

// Colors (Fresh & Clean Modern Palette)
const PURPLE_DARK = [30, 27, 75];    // #1e1b4b (Deep Indigo/Purple)
const PURPLE_MAIN = [91, 33, 182];   // #5b21b6 (Vibrant Purple)
const PURPLE_LIGHT = [243, 232, 255];// #f3e8ff (Soft Lavender)
const AMBER_DARK = [180, 83, 9];     // #b45309 (Rich Amber)
const AMBER_LIGHT = [254, 243, 199]; // #fef3c7 (Soft Amber Pill)
const TEXT_DARK = [15, 23, 42];      // #0f172a (Deep Slate)
const TEXT_MUTED = [100, 116, 139];  // #64748b (Slate 500)
const BORDER_COLOR = [226, 232, 240];// #e2e8f0
const BG_CARD = [248, 250, 252];     // #f8fafc
const EMERALD_DARK = [5, 150, 105];  // #059669
const EMERALD_LIGHT = [209, 250, 229];// #d1fae5

// Helper to load image as base64 data URI
function getBase64Image(relPath) {
  try {
    const fullPath = path.resolve(__dirname, '..', relPath);
    if (!fs.existsSync(fullPath)) return null;
    const ext = path.extname(fullPath).toLowerCase();
    const mime = ext === '.png' ? 'image/png' : 'image/jpeg';
    const data = fs.readFileSync(fullPath).toString('base64');
    return `data:${mime};base64,${data}`;
  } catch (e) {
    return null;
  }
}

// Running Header for inner pages
function drawHeader(title, subtitle) {
  doc.setFillColor(...PURPLE_DARK);
  doc.rect(0, 0, pageWidth, 24, 'F');
  
  doc.setFillColor(...AMBER_DARK);
  doc.rect(0, 24, pageWidth, 1.2, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.text("ARMEY CUSTOM  |  PT ARMEY DIGITAMA NUSANTARA", margin, 10);

  doc.setFontSize(7.5);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(216, 180, 254);
  doc.text("Kapasitas Pabrik: 10.000 Pcs/Bulan  •  NIB: 2009220008007  •  Garansi Kualitas 100%  •  WA: 0831-7310-3143", margin, 15);

  doc.setFontSize(8.5);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(254, 243, 199);
  doc.text(title.toUpperCase(), pageWidth - margin, 11, { align: 'right' });
  doc.setFontSize(7);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(226, 232, 240);
  doc.text(subtitle || "Katalog Visual & Pricelist Resmi 2026", pageWidth - margin, 16, { align: 'right' });
}

// Running Footer for all pages
function drawFooter(pageNumber, totalPages) {
  doc.setDrawColor(...BORDER_COLOR);
  doc.line(margin, pageHeight - 12, pageWidth - margin, pageHeight - 12);

  doc.setFontSize(7);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...TEXT_MUTED);
  doc.text("PT ARMEY DIGITAMA NUSANTARA - Dokumen Resmi Spesifikasi & Pricelist (www.armeycustom.com)", margin, pageHeight - 7);
  doc.text(`Halaman ${pageNumber} dari ${totalPages}`, pageWidth - margin, pageHeight - 7, { align: 'right' });
}

// ==========================================
// 1. PAGE 1: COVER LOOKBOOK ELEGAN
// ==========================================
console.log("Generating Page 1: Cover Lookbook...");

// Deep Gradient Header
doc.setFillColor(...PURPLE_DARK);
doc.rect(0, 0, pageWidth, 75, 'F');

doc.setFillColor(...AMBER_DARK);
doc.rect(0, 75, pageWidth, 2.5, 'F');

// Top Company Info
doc.setTextColor(255, 255, 255);
doc.setFontSize(18);
doc.setFont('helvetica', 'bold');
doc.text("ARMEY CUSTOM", margin, 18);

doc.setFontSize(9);
doc.setFont('helvetica', 'bold');
doc.setTextColor(254, 243, 199);
doc.text("PT ARMEY DIGITAMA NUSANTARA", margin, 24);

doc.setFontSize(8);
doc.setFont('helvetica', 'normal');
doc.setTextColor(226, 232, 240);
doc.text("Pusat Konveksi Garmen Pabrik, Percetakan Merchandise & Sublimasi Digital Mimaki", margin, 30);
doc.text("Legalitas Sah | NIB: 2009220008007 | NPWP & Faktur Pajak Resmi PPN 11%", margin, 35);
doc.text("Workshop: Jl. Kp Baru No 38, Cigending, Kec. Ujung Berung, Kota Bandung, Jawa Barat", margin, 40);

// Cover Hero Badges
doc.setFillColor(...AMBER_DARK);
doc.roundedRect(margin, 50, 48, 6.5, 1.5, 1.5, 'F');
doc.setTextColor(255, 255, 255);
doc.setFontSize(7.5);
doc.setFont('helvetica', 'bold');
doc.text("OFFICIAL LOOKBOOK 2026", margin + 24, 54.5, { align: 'center' });

doc.setFillColor(255, 255, 255, 0.15);
doc.roundedRect(margin + 52, 50, 56, 6.5, 1.5, 1.5, 'F');
doc.text("KAPASITAS 10.000 PCS/BULAN", margin + 80, 54.5, { align: 'center' });

doc.setFillColor(...EMERALD_DARK);
doc.roundedRect(margin + 112, 50, 46, 6.5, 1.5, 1.5, 'F');
doc.text("GARANSI MUTU 100%", margin + 135, 54.5, { align: 'center' });

// Main Big Title
doc.setTextColor(...PURPLE_DARK);
doc.setFontSize(22);
doc.setFont('helvetica', 'bold');
doc.text("KATALOG VISUAL & LOOKBOOK PRODUK", margin, 92);

doc.setFontSize(11);
doc.setFont('helvetica', 'normal');
doc.setTextColor(...TEXT_MUTED);
doc.text("Showcase Foto Produk Real, Spesifikasi Bahan Standar Pabrik & Estimasi Harga Transparan", margin, 99);

// 4 Hero Images Grid on Cover
const heroImg1 = getBase64Image('images/portfolio/hd-reel-pdh-ulbi.jpg');
const heroImg2 = getBase64Image('images/portfolio/hd-reel-jaket-varsity.jpg');
const heroImg3 = getBase64Image('images/portfolio/hd-reel-rompi-almunacrew.jpg');
const heroImg4 = getBase64Image('images/portfolio/hd-reel-jersey-lifesport.jpg');

const coverCards = [
  { img: heroImg1, title: "Kemeja PDH / PDL Pabrik", sub: "Bahan Japan / American Drill", tag: "KORPORAT & BEM" },
  { img: heroImg2, title: "Jaket Varsity & Korduroi", sub: "Bordir Tajima & Woll Tebal", tag: "OUTERWEAR" },
  { img: heroImg3, title: "Rompi Tactical & Waterproof", sub: "Taslan Milky & Jaring Puring", tag: "K3 & EVENT" },
  { img: heroImg4, title: "Jersey Sublimasi Mimaki", sub: "Dryfit Milano Full Color", tag: "SPORT & KOMUNITAS" }
];

const cW = 89;
const cH = 62;
const startY = 106;

coverCards.forEach((c, idx) => {
  const col = idx % 2;
  const row = Math.floor(idx / 2);
  const x = margin + (col * (cW + 8));
  const y = startY + (row * (cH + 7));

  // Card outline
  doc.setFillColor(...BG_CARD);
  doc.setDrawColor(...BORDER_COLOR);
  doc.roundedRect(x, y, cW, cH, 2.5, 2.5, 'FD');

  // Embed image
  if (c.img) {
    try {
      doc.addImage(c.img, 'JPEG', x + 2.5, y + 2.5, cW - 5, 42);
    } catch (e) {}
  }

  // Label banner
  doc.setFillColor(...PURPLE_DARK);
  doc.roundedRect(x + 4, y + 4, 30, 4.5, 1, 1, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(6);
  doc.setFont('helvetica', 'bold');
  doc.text(c.tag, x + 19, y + 7.2, { align: 'center' });

  // Title & Subtitle below image
  doc.setTextColor(...PURPLE_DARK);
  doc.setFontSize(8.5);
  doc.setFont('helvetica', 'bold');
  doc.text(c.title, x + 4, y + 50);

  doc.setTextColor(...TEXT_MUTED);
  doc.setFontSize(7);
  doc.setFont('helvetica', 'normal');
  doc.text(c.sub, x + 4, y + 55);
});

// Bottom Summary Box on Cover
const boxY = startY + (cH * 2) + 18;
doc.setFillColor(...PURPLE_LIGHT);
doc.setDrawColor(216, 180, 254);
doc.roundedRect(margin, boxY, contentWidth, 24, 2, 2, 'FD');

doc.setTextColor(...PURPLE_DARK);
doc.setFontSize(8.5);
doc.setFont('helvetica', 'bold');
doc.text("PANDUAN LENGKAP PENGADAAN & KONSULTASI PRODUKSI", margin + 5, boxY + 7);

doc.setFontSize(7.5);
doc.setFont('helvetica', 'normal');
doc.setTextColor(...TEXT_DARK);
doc.text("• Seluruh produk dikerjakan di workshop utama sendiri (in-house) di Kota Bandung dengan standar mesin garmen industri.", margin + 5, boxY + 12);
doc.text("• Tersedia fasilitas 1 pcs Sample Fisik Jadi GRATIS untuk pesanan 50 pcs ke atas sebelum produksi massal.", margin + 5, boxY + 16.5);
doc.text("• Dapatkan Layanan Rancang Desain & Simulasi Mockup Visual 3D GRATIS 100% tanpa dipungut biaya apapun.", margin + 5, boxY + 21);

drawFooter(1, 10);

// ==========================================
// 2. PAGE 2: FASILITAS WORKSHOP & SWATCH MATERIAL KAIN
// ==========================================
doc.addPage();
console.log("Generating Page 2: Workshop Tour & Fabric Swatches...");
drawHeader("FASILITAS WORKSHOP & MATERIAL", "Standar Mutu Pabrik & Swatch Kain Asli");

// Section 1: Workshop Facilities
doc.setTextColor(...PURPLE_DARK);
doc.setFontSize(13);
doc.setFont('helvetica', 'bold');
doc.text("1. Fasilitas Workshop Utama & Mesin Produksi In-House", margin, 34);

doc.setFontSize(8);
doc.setFont('helvetica', 'normal');
doc.setTextColor(...TEXT_MUTED);
doc.text("Kapasitas riil 10.000 pcs per bulan dengan kontrol mutu ketat di setiap tahapan produksi.", margin, 39);

const wsImg1 = getBase64Image('images/workshop/workshop-cutting.jpg');
const wsImg2 = getBase64Image('images/workshop/workshop-embroidery.jpg');

// 2 Workshop Photos
const wsW = 89;
const wsH = 50;
if (wsImg1) {
  doc.addImage(wsImg1, 'JPEG', margin, 43, wsW, wsH);
  doc.setFillColor(0, 0, 0, 0.6);
  doc.rect(margin, 43 + wsH - 9, wsW, 9, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(7.5);
  doc.setFont('helvetica', 'bold');
  doc.text("AREA CUTTING POLA DIGITAL", margin + 4, 43 + wsH - 3.5);
}

if (wsImg2) {
  doc.addImage(wsImg2, 'JPEG', margin + wsW + 8, 43, wsW, wsH);
  doc.setFillColor(0, 0, 0, 0.6);
  doc.rect(margin + wsW + 8, 43 + wsH - 9, wsW, 9, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(7.5);
  doc.setFont('helvetica', 'bold');
  doc.text("MESIN BORDIR KOMPUTER TAJIMA 12 JARUM", margin + wsW + 12, 43 + wsH - 3.5);
}

// Section 2: Fabric Swatches
const swY = 104;
doc.setTextColor(...PURPLE_DARK);
doc.setFontSize(13);
doc.setFont('helvetica', 'bold');
doc.text("2. Spesifikasi Material Tekstil & Swatch Kain Asli", margin, swY);

doc.setFontSize(8);
doc.setFont('helvetica', 'normal');
doc.setTextColor(...TEXT_MUTED);
doc.text("Kain berstandar grade A anti luntur, tidak panas, dan memiliki ketahanan serat tinggi.", margin, swY + 5);

const fb1 = getBase64Image('images/fabrics/american-drill-1919.jpg');
const fb2 = getBase64Image('images/fabrics/japan-drill.jpg');
const fb3 = getBase64Image('images/fabrics/taslan-milky.jpg');

const fabrics = [
  { img: fb1, name: "American Drill 1919", desc: "Serat twill diagonal tegas, ketebalan pas, awet bertahun-tahun. Sangat populer untuk seragam kemeja dinas, BEM, dan wearpack lapangan." },
  { img: fb2, name: "Japan Drill Original Nagata", desc: "Komposisi katun tinggi, sangat adem, lembut di kulit, dan tidak mudah kusut. Pilihan no.1 untuk kemeja PDH formal dan jas almamater." },
  { img: fb3, name: "Taslan Milky Coating", desc: "Kain parasut teknis tahan angin (windproof) & cipratan air (water-repellent) dengan lapisan coating putih susu. Untuk jaket coach & rompi." }
];

const fW = 58;
const fH = 75;
fabrics.forEach((f, idx) => {
  const fx = margin + (idx * (fW + 6));
  const fy = swY + 10;

  doc.setFillColor(...BG_CARD);
  doc.setDrawColor(...BORDER_COLOR);
  doc.roundedRect(fx, fy, fW, fH, 2, 2, 'FD');

  if (f.img) {
    try {
      doc.addImage(f.img, 'JPEG', fx + 2.5, fy + 2.5, fW - 5, 36);
    } catch(e) {}
  }

  doc.setTextColor(...PURPLE_DARK);
  doc.setFontSize(8.5);
  doc.setFont('helvetica', 'bold');
  doc.text(f.name, fx + 3, fy + 43);

  doc.setTextColor(...TEXT_DARK);
  doc.setFontSize(7);
  doc.setFont('helvetica', 'normal');
  const splitD = doc.splitTextToSize(f.desc, fW - 6);
  doc.text(splitD, fx + 3, fy + 48);
});

// Section 3: 4 Factory Pillars
const pilY = swY + fH + 18;
doc.setFillColor(...AMBER_LIGHT);
doc.setDrawColor(251, 191, 36);
doc.roundedRect(margin, pilY, contentWidth, 30, 2, 2, 'FD');

doc.setTextColor(...AMBER_DARK);
doc.setFontSize(9);
doc.setFont('helvetica', 'bold');
doc.text("KOMITMEN STANDAR PRODUKSI ARMEY CUSTOM", margin + 6, pilY + 7);

doc.setFontSize(7.5);
doc.setFont('helvetica', 'normal');
doc.setTextColor(...TEXT_DARK);
doc.text("1. Mesin Bordir Komputer Tajima: Rapat benang padat, sudut logo 100% presisi, tidak mudah mbrudul.", margin + 6, pilY + 13);
doc.text("2. Jahitan Rantai Stik 3: Jahitan standar garmen industri ekspor dengan pengunci jahitan di setiap titik beban.", margin + 6, pilY + 18);
doc.text("3. Free Sample Proofing 50 Pcs+: Kami kirim 1 pcs sample jadi fisik gratis sebelum produksi massal agar 100% tenang.", margin + 6, pilY + 23);
doc.text("4. Garansi Kualitas 100%: Barang cacat jahit atau salah bordir langsung kami perbaiki atau ganti baru tanpa ribet.", margin + 6, pilY + 27.5);

drawFooter(2, 10);

// Helper function to draw 4 product cards on a showcase page
function drawProductShowcasePage(pageNum, catTitle, catSub, cardData) {
  doc.addPage();
  console.log(`Generating Page ${pageNum}: ${catTitle}...`);
  drawHeader(catTitle, catSub);

  const cardW = 89;
  const cardH = 114;
  const startTopY = 32;

  cardData.forEach((item, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const cx = margin + (col * (cardW + 8));
    const cy = startTopY + (row * (cardH + 7));

    // Card Box
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(...BORDER_COLOR);
    doc.roundedRect(cx, cy, cardW, cardH, 2.5, 2.5, 'FD');

    // Product Photo Container
    doc.setFillColor(...BG_CARD);
    doc.roundedRect(cx + 2.5, cy + 2.5, cardW - 5, 52, 2, 2, 'F');

    const imgBase64 = getBase64Image(item.imgPath);
    if (imgBase64) {
      try {
        doc.addImage(imgBase64, 'JPEG', cx + 3.5, cy + 3.5, cardW - 7, 50);
      } catch (e) {}
    } else {
      doc.setTextColor(...TEXT_MUTED);
      doc.setFontSize(8);
      doc.setFont('helvetica', 'italic');
      doc.text("Foto Produk Resmi", cx + (cardW / 2), cy + 28, { align: 'center' });
    }

    // Category / Tag Badge (Top Left of image)
    doc.setFillColor(...PURPLE_DARK);
    doc.roundedRect(cx + 4, cy + 4, 34, 4.5, 1, 1, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(6);
    doc.setFont('helvetica', 'bold');
    doc.text(item.tag || "OFFICIAL PRODUCT", cx + 21, cy + 7.2, { align: 'center' });

    // Product Title
    doc.setTextColor(...PURPLE_DARK);
    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    const titleLines = doc.splitTextToSize(item.name, cardW - 6);
    doc.text(titleLines, cx + 4, cy + 59);

    // Price Pill Box
    doc.setFillColor(...AMBER_LIGHT);
    doc.roundedRect(cx + 3.5, cy + 67, cardW - 7, 7, 1.5, 1.5, 'F');
    doc.setTextColor(...AMBER_DARK);
    doc.setFontSize(8.5);
    doc.setFont('helvetica', 'bold');
    doc.text(item.price, cx + 5, cy + 72);

    doc.setFontSize(6.5);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...TEXT_MUTED);
    doc.text(item.priceRange || "Harga Pabrik", cx + cardW - 6, cy + 72, { align: 'right' });

    // Technical Specs Details
    const textStartY = cy + 77;
    doc.setFontSize(6.8);
    
    // Bahan
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...TEXT_DARK);
    doc.text("Bahan Rekomendasi:", cx + 4, textStartY);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...PURPLE_MAIN);
    const matLines = doc.splitTextToSize(item.material, cardW - 6);
    doc.text(matLines, cx + 4, textStartY + 3.8);

    // Spesifikasi
    const specStartY = textStartY + 9;
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...TEXT_DARK);
    doc.text("Standar Pengerjaan:", cx + 4, specStartY);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...TEXT_MUTED);
    const specLines = doc.splitTextToSize(item.specs, cardW - 6);
    doc.text(specLines, cx + 4, specStartY + 3.8);

    // MOQ & Lead Time Bar
    const moqStartY = cy + 99;
    doc.setFillColor(...BG_CARD);
    doc.roundedRect(cx + 3.5, moqStartY, cardW - 7, 5.5, 1, 1, 'F');
    doc.setFontSize(6.5);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...EMERALD_DARK);
    doc.text(`MOQ: ${item.moq}`, cx + 5, moqStartY + 3.8);
    doc.setTextColor(...TEXT_MUTED);
    doc.text(`Waktu: ${item.leadTime}`, cx + cardW - 6, moqStartY + 3.8, { align: 'right' });

    // Discount Tier Badge
    const discStartY = cy + 106.5;
    doc.setFillColor(...EMERALD_LIGHT);
    doc.roundedRect(cx + 3.5, discStartY, cardW - 7, 5, 1, 1, 'F');
    doc.setFontSize(6.5);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...EMERALD_DARK);
    doc.text("★ Diskon Partai 50 - 500+ pcs: Potongan 3% s/d 12%", cx + (cardW / 2), discStartY + 3.5, { align: 'center' });
  });

  drawFooter(pageNum, 10);
}

// ==========================================
// 3. PAGE 3: LINI KEMEJA PDH, PDL & WORKSHIRT
// ==========================================
drawProductShowcasePage(3, "LINI KEMEJA PDH & PDL", "Kemeja Organisasi, BEM Kampus & Perusahaan", [
  {
    name: "Kemeja PDH / PDL Lengan Panjang & Pendek",
    imgPath: "images/portfolio/hd-reel-pdh-ulbi.jpg",
    tag: "KAMPUS & KORPORAT",
    price: "Rp 125.000 / pcs",
    priceRange: "Rp 125.000 - Rp 169.000",
    material: "American Drill 1919 / Japan Drill Original Nagata",
    specs: "Bordir Tajima 3-4 titik, skoder pundak, ventilasi punggung, kancing kuat jahitan stik 3 rantai.",
    moq: "12 Pcs",
    leadTime: "10-14 Hari"
  },
  {
    name: "Kemeja PDH Eksklusif Resort & Hospitality",
    imgPath: "images/portfolio/hd-reel-kemeja-luxcamp.jpg",
    tag: "RESORT & HOTEL",
    price: "Rp 135.000 / pcs",
    priceRange: "Rp 135.000 - Rp 175.000",
    material: "Taipan Tropical Grade A / Cotton Oxford",
    specs: "Serat halus premium tidak gerah, saku paspol rapi, kancing custom logo, finishing steam garmen.",
    moq: "12 Pcs",
    leadTime: "10-14 Hari"
  },
  {
    name: "Kemeja PDH Kombinasi Batik Nusantara",
    imgPath: "images/portfolio/hd-reel-pdh-batik.jpg",
    tag: "DINAS & BUDAYA",
    price: "Rp 138.000 / pcs",
    priceRange: "Rp 138.000 - Rp 180.000",
    material: "Japan Drill Nagata x Batik Katun Primisima",
    specs: "Aksen batik pada dada/manset kerah presisi, bordir komputer HD, lapisan trikot pada kerah.",
    moq: "12 Pcs",
    leadTime: "12-16 Hari"
  },
  {
    name: "Kemeja Workshirt Industri & Bengkel Vintage",
    imgPath: "images/catalog/knv-002.jpg",
    tag: "VINTAGE & KRU",
    price: "Rp 120.000 / pcs",
    priceRange: "Rp 120.000 - Rp 162.000",
    material: "Nagoya Drill / Baby Canvas Cotton Tebal",
    specs: "Dua saku tempel dengan flap kancing, slot pulpen khusus, jahitan benang tebal kontras.",
    moq: "12 Pcs",
    leadTime: "10-14 Hari"
  }
]);

// ==========================================
// 4. PAGE 4: LINI JAKET VARSITY, KORDUROI & OUTERWEAR
// ==========================================
drawProductShowcasePage(4, "LINI JAKET & OUTERWEAR", "Varsity Baseball, Korduroi & Tactical Outer", [
  {
    name: "Jaket Varsity Baseball Leather & Woll",
    imgPath: "images/portfolio/hd-reel-jaket-varsity.jpg",
    tag: "PREMIUM VARSITY",
    price: "Rp 185.000 / pcs",
    priceRange: "Rp 185.000 - Rp 260.000",
    material: "Cotton Fleece 330gsm x Kulit Sintetis Oscar / Woll Laken",
    specs: "Bordir handuk chenille timbul (towel embroidery), kancing snap metal besi, rib rajut katun elastis.",
    moq: "12 Pcs",
    leadTime: "14-18 Hari"
  },
  {
    name: "Jaket Korduroi Vintage Modern Streetwear",
    imgPath: "images/portfolio/hd-reel-jaket-korduroi.jpg",
    tag: "STREETWEAR",
    price: "Rp 175.000 / pcs",
    priceRange: "Rp 175.000 - Rp 235.000",
    material: "Corduroy Cotton Wale 12 / Wale 8 Premium",
    specs: "Tekstur garis korduroi timbul elegan, furing satin dormeuil adem, resleting YKK metal antik.",
    moq: "12 Pcs",
    leadTime: "14-18 Hari"
  },
  {
    name: "Kemeja Tactical 5.11 Blackhawk Lapangan",
    imgPath: "images/catalog/knv-004.jpg",
    tag: "TACTICAL OUTDOOR",
    price: "Rp 145.000 / pcs",
    priceRange: "Rp 145.000 - Rp 185.000",
    material: "Ripstop Tornado Waterproof / Drill Kanvas",
    specs: "Saku dada tersembunyi resleting, ventilasi jaring punggung anti gerah, velcro patch bendera.",
    moq: "12 Pcs",
    leadTime: "10-14 Hari"
  },
  {
    name: "Jas Almamater Kampus & Sekolah Formal",
    imgPath: "images/portfolio/hd-reel-jas-unpam.jpg",
    tag: "ALMAMATER BEM",
    price: "Rp 115.000 / pcs",
    priceRange: "Rp 115.000 - Rp 155.000",
    material: "American Drill / Japan Drill / Twist High Quality",
    specs: "Bordir badge kampus Tajima timbul, furing badan penuh / separuh, kancing berlogo kuningan.",
    moq: "24 Pcs",
    leadTime: "14-21 Hari"
  }
]);

// ==========================================
// 5. PAGE 5: LINI ROMPI TACTICAL, K3 & MERCHANDISE
// ==========================================
drawProductShowcasePage(5, "LINI ROMPI & MERCHANDISE", "Rompi Tactical, Safety K3 & Lanyard Printing", [
  {
    name: "Rompi Tactical Waterproof Almunacrew",
    imgPath: "images/portfolio/hd-reel-rompi-almunacrew.jpg",
    tag: "OUTDOOR VEST",
    price: "Rp 120.000 / pcs",
    priceRange: "Rp 120.000 - Rp 160.000",
    material: "Taslan Milky Coating x Puring Jaring Poly",
    specs: "Tahan angin & percikan air, saku kantong banyak fungsional, resleting waterproof seal.",
    moq: "12 Pcs",
    leadTime: "10-14 Hari"
  },
  {
    name: "Rompi Event Festival & Panitia Gathering",
    imgPath: "images/portfolio/hd-reel-rompi-festival.jpg",
    tag: "EVENT PANITIA",
    price: "Rp 110.000 / pcs",
    priceRange: "Rp 110.000 - Rp 145.000",
    material: "Baby Canvas Katun / Ripstop Drill",
    specs: "Model kasual rompi kru fotografer/panitia, saku ritsleting ganda, bordir logo punggung jelas.",
    moq: "12 Pcs",
    leadTime: "10-12 Hari"
  },
  {
    name: "Rompi Safety K3 Tambang & Proyek PT SBB",
    imgPath: "images/portfolio/hd-reel-rompi-ptsbb.jpg",
    tag: "SAFETY K3",
    price: "Rp 95.000 / pcs",
    priceRange: "Rp 95.000 - Rp 135.000",
    material: "Drill Poliester x Scotlight 3M Reflective",
    specs: "Pita scotlight menyala terang di kegelapan, slot ID card mika di dada, resleting tengah tebal.",
    moq: "24 Pcs",
    leadTime: "10-14 Hari"
  },
  {
    name: "Lanyard Tisu Printing & ID Card PVC Set",
    imgPath: "images/portfolio/hd-reel-rompi-lanyard.jpg",
    tag: "MERCHANDISE KIT",
    price: "Rp 12.000 / set",
    priceRange: "Rp 10.000 - Rp 16.000",
    material: "Tali Tisu Halus 2cm x Sublimasi Full Color",
    specs: "Kait besi nikel tebal, stopper putar plastik kokoh, cetak 2 sisi tajam tidak luntur, card holder.",
    moq: "50 Pcs",
    leadTime: "3-5 Hari"
  }
]);

// ==========================================
// 6. PAGE 6: LINI KAOS DISTRO, POLO & JERSEY SUBLIM
// ==========================================
drawProductShowcasePage(6, "KAOS DISTRO, POLO & JERSEY", "Cotton Combed, Polo Lacoste & Jersey Mimaki", [
  {
    name: "Kaos Cotton Combed 24s/30s Distro DTF",
    imgPath: "images/portfolio/hd-reel-kaos-queforia.jpg",
    tag: "DISTRO APPAREL",
    price: "Rp 65.000 / pcs",
    priceRange: "Rp 55.000 - Rp 85.000",
    material: "100% Cotton Combed 24s / 30s Gramasi 185gsm",
    specs: "Sablon DTF High Definition multi-warna / Plastisol karet elastis, jahit rantai pundak standar distro.",
    moq: "24 Pcs",
    leadTime: "7-10 Hari"
  },
  {
    name: "Jersey Futsal / Bola Sublimasi Life Sport",
    imgPath: "images/portfolio/hd-reel-jersey-lifesport.jpg",
    tag: "SUBLIM SPORT",
    price: "Rp 95.000 / stel",
    priceRange: "Rp 85.000 - Rp 135.000",
    material: "Dryfit Milano / Dryfit Jarum / Pique UV",
    specs: "Cetak mesin Mimaki tinta original Jepang menyerap ke pori kain, celana senada, nomor nama custom.",
    moq: "12 Stel",
    leadTime: "7-12 Hari"
  },
  {
    name: "Jersey Running & Sepeda Mimaki Print",
    imgPath: "images/portfolio/test-sharp-jersey.jpg",
    tag: "CYCLING & RUN",
    price: "Rp 85.000 / pcs",
    priceRange: "Rp 75.000 - Rp 120.000",
    material: "Dryfit Brazil Super Ringan & Breathable",
    specs: "Sirkulasi udara optimal, cepat kering (quick-dry), jahitan flatlock anti gesek di kulit.",
    moq: "12 Pcs",
    leadTime: "7-10 Hari"
  },
  {
    name: "Polo Shirt Kerah Lacoste CVC Bordir Tajima",
    imgPath: "images/catalog/knv-012.png",
    tag: "CORPORATE POLO",
    price: "Rp 85.000 / pcs",
    priceRange: "Rp 75.000 - Rp 115.000",
    material: "Lacoste CVC Pique Cotton Premium 24s",
    specs: "Kerah rajut tidak mudah melipat/keriting, belahan samping bawah, bordir dada & lengan rapi.",
    moq: "24 Pcs",
    leadTime: "8-12 Hari"
  }
]);

// ==========================================
// 7. PAGE 7: DAFTAR PRICELIST LENGKAP - KONVEKSI (56 SKU)
// ==========================================
doc.addPage();
console.log("Generating Page 7: Pricelist Table (Konveksi)...");
drawHeader("PRICELIST RESMI KONVEKSI PABRIK", "Kemeja, Polo, Kaos, Jaket, Rompi, Almamater");

doc.setTextColor(...PURPLE_DARK);
doc.setFontSize(11);
doc.setFont('helvetica', 'bold');
doc.text("Daftar Harga Resmi Kategori Konveksi Garmen (In-House Production)", margin, 32);

doc.setFontSize(7.5);
doc.setFont('helvetica', 'normal');
doc.setTextColor(...TEXT_MUTED);
doc.text("Harga berlaku per pcs untuk pemesanan standar MOQ. Belum termasuk diskon partai 3% - 12%.", margin, 36.5);

const konveksiItems = products.filter(p => p.category === 'konveksi').slice(0, 28);
const tableDataKnv = konveksiItems.map((p, idx) => [
  (idx + 1).toString(),
  p.name,
  p.material ? p.material.substring(0, 32) : 'Grade A',
  p.moq || '12 Pcs',
  p.leadTime || '10-14 Hari',
  p.price || 'Rp 120.000'
]);

autoTable(doc, {
  startY: 40,
  head: [['No', 'Nama Produk', 'Bahan Rekomendasi', 'MOQ', 'Waktu', 'Harga Mulai']],
  body: tableDataKnv,
  theme: 'grid',
  headStyles: {
    fillColor: PURPLE_DARK,
    textColor: [255, 255, 255],
    fontSize: 7.5,
    fontStyle: 'bold',
    halign: 'left'
  },
  bodyStyles: {
    fontSize: 6.8,
    textColor: TEXT_DARK,
    cellPadding: 1.8
  },
  columnStyles: {
    0: { cellWidth: 8, halign: 'center' },
    1: { cellWidth: 68, fontStyle: 'bold' },
    2: { cellWidth: 50 },
    3: { cellWidth: 18, halign: 'center' },
    4: { cellWidth: 20, halign: 'center' },
    5: { cellWidth: 22, halign: 'right', fontStyle: 'bold', textColor: AMBER_DARK }
  },
  alternateRowStyles: {
    fillColor: [248, 250, 252]
  },
  margin: { left: margin, right: margin }
});

drawFooter(7, 10);

// ==========================================
// 8. PAGE 8: DAFTAR PRICELIST - PERCETAKAN & SUBLIMASI
// ==========================================
doc.addPage();
console.log("Generating Page 8: Pricelist Table (Percetakan & Sublim)...");
drawHeader("PRICELIST SUBLIMASI & PERCETAKAN", "Jersey Mimaki, Merchandise, Lanyard & Seminar Kit");

doc.setTextColor(...PURPLE_DARK);
doc.setFontSize(11);
doc.setFont('helvetica', 'bold');
doc.text("Daftar Harga Sublimasi Digital & Percetakan Merchandise", margin, 32);

doc.setFontSize(7.5);
doc.setFont('helvetica', 'normal');
doc.setTextColor(...TEXT_MUTED);
doc.text("Dilengkapi fasilitas packaging plastik bening satuan gratis dan jaminan warna tajam anti pudar.", margin, 36.5);

const otherItems = products.filter(p => p.category === 'sublim' || p.category === 'percetakan').slice(0, 28);
const tableDataOther = otherItems.map((p, idx) => [
  (idx + 1).toString(),
  p.name,
  p.material ? p.material.substring(0, 32) : 'Standar Pabrik',
  p.moq || '12 Pcs',
  p.leadTime || '7-12 Hari',
  p.price || 'Rp 50.000'
]);

autoTable(doc, {
  startY: 40,
  head: [['No', 'Nama Produk', 'Bahan / Material', 'MOQ', 'Waktu', 'Harga Mulai']],
  body: tableDataOther,
  theme: 'grid',
  headStyles: {
    fillColor: PURPLE_DARK,
    textColor: [255, 255, 255],
    fontSize: 7.5,
    fontStyle: 'bold',
    halign: 'left'
  },
  bodyStyles: {
    fontSize: 6.8,
    textColor: TEXT_DARK,
    cellPadding: 1.8
  },
  columnStyles: {
    0: { cellWidth: 8, halign: 'center' },
    1: { cellWidth: 68, fontStyle: 'bold' },
    2: { cellWidth: 50 },
    3: { cellWidth: 18, halign: 'center' },
    4: { cellWidth: 20, halign: 'center' },
    5: { cellWidth: 22, halign: 'right', fontStyle: 'bold', textColor: AMBER_DARK }
  },
  alternateRowStyles: {
    fillColor: [248, 250, 252]
  },
  margin: { left: margin, right: margin }
});

drawFooter(8, 10);

// ==========================================
// 9. PAGE 9: TABEL SIMULASI DISKON PARTAI BESAR
// ==========================================
doc.addPage();
console.log("Generating Page 9: Volume Discount Tiering & Size Chart...");
drawHeader("SIMULASI DISKON PARTAI & SIZE CHART", "Potongan Harga Grosir & Panduan Standar Ukuran");

// Volume Discount Tiering Cards
doc.setTextColor(...PURPLE_DARK);
doc.setFontSize(11);
doc.setFont('helvetica', 'bold');
doc.text("1. Skema Potongan Harga Volume Diskon Partai Besar", margin, 33);

doc.setFontSize(7.5);
doc.setFont('helvetica', 'normal');
doc.setTextColor(...TEXT_MUTED);
doc.text("Semakin banyak jumlah pesanan pakaian Anda, harga satuan pabrik menjadi jauh lebih ekonomis:", margin, 37.5);

const tiers = [
  { qty: "12 - 24 Pcs", disc: "Harga Normal", note: "Free Bordir Tajima 3 Titik + Free Desain 3D + Free Ongkir se-Indonesia*", color: PURPLE_LIGHT, textColor: PURPLE_DARK },
  { qty: "25 - 49 Pcs", disc: "Diskon -2%", note: "Potongan harga langsung per potong baju + Bonus bendera / spanduk kegiatan", color: PURPLE_LIGHT, textColor: PURPLE_DARK },
  { qty: "50 - 99 Pcs", disc: "Diskon -3% s/d -5%", note: "GRATIS 1 Pcs Sample Fisik Jadi Dikirim Duluan + Free Ongkir Ekspedisi Kargo", color: AMBER_LIGHT, textColor: AMBER_DARK },
  { qty: "100 - 299 Pcs", disc: "Diskon -5% s/d -8%", note: "Prioritas Line Produksi Express + Sample Fisik + Free Mockup Visual 3D Presentasi", color: AMBER_LIGHT, textColor: AMBER_DARK },
  { qty: "300 - 500+ Pcs", disc: "Diskon -8% s/d -12%", note: "Harga Partai Industri Pabrik Terbaik + Dedicated QC Inspector + Gratis Kirim", color: EMERALD_LIGHT, textColor: EMERALD_DARK }
];

let tierY = 42;
tiers.forEach(t => {
  doc.setFillColor(...t.color);
  doc.setDrawColor(...BORDER_COLOR);
  doc.roundedRect(margin, tierY, contentWidth, 11, 1.5, 1.5, 'FD');

  doc.setFontSize(8.5);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...t.textColor);
  doc.text(t.qty, margin + 4, tierY + 7);

  doc.text(t.disc, margin + 42, tierY + 7);

  doc.setFontSize(7);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...TEXT_DARK);
  doc.text(t.note, margin + 82, tierY + 7);

  tierY += 13.5;
});

// Size Chart Standard
doc.setTextColor(...PURPLE_DARK);
doc.setFontSize(11);
doc.setFont('helvetica', 'bold');
doc.text("2. Standar Size Chart Pakaian Dewasa (Unisex Regular Fit)", margin, 116);

doc.setFontSize(7.5);
doc.setFont('helvetica', 'normal');
doc.setTextColor(...TEXT_MUTED);
doc.text("Toleransi jahit pabrik ± 1-2 cm. Tersedia ukuran khusus Jumbo s/d 5XL.", margin, 120.5);

const sizeData = [
  ['S', '48 cm', '68 cm', '56 cm', '45 - 55 kg', '150 - 162 cm'],
  ['M', '51 cm', '70 cm', '58 cm', '55 - 65 kg', '160 - 170 cm'],
  ['L', '54 cm', '72 cm', '60 cm', '65 - 75 kg', '165 - 175 cm'],
  ['XL', '57 cm', '74 cm', '62 cm', '75 - 85 kg', '170 - 180 cm'],
  ['XXL', '60 cm', '76 cm', '64 cm', '85 - 95 kg', '175 - 185 cm'],
  ['3XL', '64 cm', '78 cm', '65 cm', '95 - 108 kg', '175 - 190 cm'],
  ['4XL', '68 cm', '80 cm', '66 cm', '> 108 kg', '> 180 cm']
];

autoTable(doc, {
  startY: 124,
  head: [['Size', 'Lebar Dada', 'Panjang Badan', 'Panjang Lengan', 'Estimasi Berat', 'Estimasi Tinggi']],
  body: sizeData,
  theme: 'grid',
  headStyles: {
    fillColor: PURPLE_DARK,
    textColor: [255, 255, 255],
    fontSize: 7.5,
    fontStyle: 'bold',
    halign: 'center'
  },
  bodyStyles: {
    fontSize: 7,
    textColor: TEXT_DARK,
    halign: 'center',
    cellPadding: 2
  },
  columnStyles: {
    0: { fontStyle: 'bold', textColor: PURPLE_MAIN }
  },
  alternateRowStyles: {
    fillColor: [248, 250, 252]
  },
  margin: { left: margin, right: margin }
});

drawFooter(9, 10);

// ==========================================
// 10. PAGE 10: SOP PEMESANAN, GARANSI 100% & LEGALITAS
// ==========================================
doc.addPage();
console.log("Generating Page 10: SOP, Warranty & Legal Seals...");
drawHeader("SOP ORDER & LEGALITAS RESMI", "Alur Pemesanan, Garansi Kualitas & Pengesahan");

// 5 Steps Order Flow
doc.setTextColor(...PURPLE_DARK);
doc.setFontSize(11);
doc.setFont('helvetica', 'bold');
doc.text("1. Prosedur Operasional Standar (SOP) Pemesanan Resmi", margin, 33);

const sopSteps = [
  { no: "1", title: "Konsultasi & Penawaran", desc: "Diskusikan jenis pakaian, bahan, jumlah pcs, dan tanggal deadline melalui WhatsApp resmi. Kami terbitkan Surat Penawaran Resmi." },
  { no: "2", title: "Simulasi Mockup 3D Gratis", desc: "Tim desainer ARMEY membuatkan visualisasi 3D pakaian tampak depan/belakang sampai disetujui (ACC Desain)." },
  { no: "3", title: "Pembayaran DP & Sample Fisik", desc: "DP 50% masuk. Khusus pesanan 50 pcs+, dibuatkan 1 pcs SAMPLE JADI ASLI DULUAN GRATIS sebelum produksi massal." },
  { no: "4", title: "Produksi Mesin Tajima & QC", desc: "Produksi massal dijalankan dengan mesin bordir Tajima dan jahit standar garmen. Tim QC memeriksa jahitan dan ukuran." },
  { no: "5", title: "Pelunasan & Pengiriman Kargo", desc: "Foto dan video hasil jadi dikirimkan. Setelah pelunasan sisa 50%, paket dikirim via kargo aman bergaransi (J&T/Indah Cargo)." }
];

let sopY = 38;
sopSteps.forEach(s => {
  doc.setFillColor(...PURPLE_LIGHT);
  doc.roundedRect(margin, sopY, 8, 8, 1.5, 1.5, 'F');
  doc.setTextColor(...PURPLE_DARK);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.text(s.no, margin + 4, sopY + 5.5, { align: 'center' });

  doc.setTextColor(...PURPLE_DARK);
  doc.setFontSize(8.5);
  doc.setFont('helvetica', 'bold');
  doc.text(s.title, margin + 12, sopY + 4);

  doc.setFontSize(7);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...TEXT_DARK);
  doc.text(s.desc, margin + 12, sopY + 8);

  sopY += 12;
});

// Quality Warranty Box
const warY = sopY + 3;
doc.setFillColor(...EMERALD_LIGHT);
doc.setDrawColor(52, 211, 153);
doc.roundedRect(margin, warY, contentWidth, 26, 2, 2, 'FD');

doc.setTextColor(...EMERALD_DARK);
doc.setFontSize(9.5);
doc.setFont('helvetica', 'bold');
doc.text("KOMITMEN JAMINAN GARANSI KUALITAS 100% GANTI BARU", margin + 6, warY + 7);

doc.setFontSize(7.5);
doc.setFont('helvetica', 'normal');
doc.setTextColor(...TEXT_DARK);
doc.text("• Seluruh pesanan yang diproduksi di pabrik ARMEY CUSTOM dilindungi jaminan Garansi Penuh 100%.", margin + 6, warY + 12);
doc.text("• Apabila terdapat cacat bahan kain (bolong/sobek), salah warna bordir, atau salah pola jahitan dari pihak kami,", margin + 6, warY + 16.5);
doc.text("  kami siap melakukan REPAIR GRATIS atau GANTI BARU TANPA BIAYA TAMBAHAN dalam tempo 7 hari sejak barang diterima.", margin + 6, warY + 21);

// Legal Authorization & Seal Block
const legY = warY + 31;
doc.setFillColor(...BG_CARD);
doc.setDrawColor(...BORDER_COLOR);
doc.roundedRect(margin, legY, contentWidth, 48, 2, 2, 'FD');

// Left Column: Legal Company Data
doc.setTextColor(...PURPLE_DARK);
doc.setFontSize(8.5);
doc.setFont('helvetica', 'bold');
doc.text("LEGALITAS PERUSAHAAN & WORKSHOP UTAMA", margin + 6, legY + 8);

doc.setFontSize(7);
doc.setFont('helvetica', 'normal');
doc.setTextColor(...TEXT_DARK);
doc.text("Nama Badan Hukum : PT ARMEY DIGITAMA NUSANTARA", margin + 6, legY + 14);
doc.text("Nomor Induk Berusaha : 2009220008007 (NIB Berizin Operasional Industri)", margin + 6, legY + 19);
doc.text("Status Perpajakan   : Pengusaha Kena Pajak (PKP) - Siap Terbitkan Faktur PPN 11%", margin + 6, legY + 24);
doc.text("Alamat Workshop    : Jl. Kp Baru No 38, Cigending, Kec. Ujung Berung, Kota Bandung", margin + 6, legY + 29);
doc.text("Head Office         : G-land Cilengkrang No B4, Palasari, Cibiru, Kota Bandung", margin + 6, legY + 34);
doc.text("Website Resmi       : www.armeycustom.com  |  Email: armeycustom@gmail.com", margin + 6, legY + 39);
doc.text("Hotline WhatsApp    : 0831-7310-3143 (Admin 1)  |  0821-2563-3154 (Admin 2)", margin + 6, legY + 44);

// Right Column: Official Stamp & Director Signature Box
const stampX = margin + contentWidth - 52;
doc.setFillColor(255, 255, 255);
doc.setDrawColor(216, 180, 254);
doc.roundedRect(stampX, legY + 5, 46, 38, 2, 2, 'FD');

doc.setTextColor(...PURPLE_DARK);
doc.setFontSize(7);
doc.setFont('helvetica', 'bold');
doc.text("Bandung, 2026", stampX + 23, legY + 10, { align: 'center' });
doc.text("PT ARMEY DIGITAMA NUSANTARA", stampX + 23, legY + 14, { align: 'center' });

// Red Official Seal Stamp Simulation
doc.setDrawColor(220, 38, 38);
doc.setFillColor(254, 242, 242);
doc.circle(stampX + 23, legY + 25, 8.5, 'FD');
doc.setTextColor(220, 38, 38);
doc.setFontSize(5);
doc.setFont('helvetica', 'bold');
doc.text("ARMEY CUSTOM", stampX + 23, legY + 23.5, { align: 'center' });
doc.text("OFFICIAL STAMP", stampX + 23, legY + 26.5, { align: 'center' });

doc.setTextColor(...PURPLE_DARK);
doc.setFontSize(7);
doc.setFont('helvetica', 'bold');
doc.text("Direksi Utama", stampX + 23, legY + 39, { align: 'center' });

drawFooter(10, 10);

// Save generated PDF to docs folder
const outPath = path.resolve(__dirname, '..', 'docs', 'KATALOG_VISUAL_DAN_PRICELIST_ARMEY_CUSTOM.pdf');
const pdfBytes = doc.output('arraybuffer');
fs.writeFileSync(outPath, Buffer.from(pdfBytes));

const fileSizeKB = (fs.statSync(outPath).size / 1024).toFixed(1);
console.log(`\n✅ BERHASIL! File PDF Katalog Visual & Lookbook resmi tersimpan di:`);
console.log(`📁 ${outPath}`);
console.log(`📊 Ukuran File: ${fileSizeKB} KB | Total Halaman: 10 Halaman`);
