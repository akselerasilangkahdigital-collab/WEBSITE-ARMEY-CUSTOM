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

// Colors
const PURPLE_DARK = [76, 29, 149];
const PURPLE_MAIN = [91, 33, 182];
const PURPLE_LIGHT = [243, 232, 255];
const AMBER_DARK = [180, 83, 9];
const AMBER_LIGHT = [254, 243, 199];
const TEXT_DARK = [15, 23, 42];
const TEXT_MUTED = [100, 116, 139];
const BORDER_COLOR = [226, 232, 240];

// ==========================================
// 1. COVER PAGE (PAGE 1)
// ==========================================
// Header Banner
doc.setFillColor(...PURPLE_DARK);
doc.rect(0, 0, pageWidth, 42, 'F');

// Top Accent Line
doc.setFillColor(...AMBER_DARK);
doc.rect(0, 42, pageWidth, 2.5, 'F');

doc.setTextColor(255, 255, 255);
doc.setFontSize(17);
doc.setFont('helvetica', 'bold');
doc.text("PT ARMEY DIGITAMA NUSANTARA", margin, 15);

doc.setFontSize(9);
doc.setFont('helvetica', 'normal');
doc.text("Pusat Konveksi Garmen, Percetakan Merchandise & Sublimasi Digital Bandung", margin, 22);
doc.text("Legalitas Sah | NIB: 2009220008007 | PKP & Faktur Pajak Resmi PPN 11%", margin, 27);
doc.text("Workshop: Jl. Kp Baru No 38, Cigending, Ujung Berung, Kota Bandung | WA: 0831-7310-3143", margin, 32);

// Cover Hero Title
doc.setTextColor(...PURPLE_DARK);
doc.setFontSize(22);
doc.setFont('helvetica', 'bold');
doc.text("KATALOG PRODUK & PRICELIST RESMI", margin, 58);

doc.setTextColor(...AMBER_DARK);
doc.setFontSize(13);
doc.setFont('helvetica', 'bold');
doc.text("EDISI RESMI 2026 - TANGAN PERTAMA LANGSUNG PABRIK", margin, 65);

doc.setTextColor(...TEXT_MUTED);
doc.setFontSize(8.5);
doc.setFont('helvetica', 'normal');
const introText = "Dokumen ini merupakan panduan spesifikasi teknis dan daftar harga resmi (pricelist) untuk pengadaan seragam instansi, pakaian kampus/BEM, seragam korporat, komunitas, serta aneka merchandise seminar kit berstandar industri garmen ekspor.";
doc.text(doc.splitTextToSize(introText, contentWidth), margin, 71);

// Box 1: Keunggulan Pabrik & Fasilitas Produksi
doc.setFillColor(248, 250, 252);
doc.setDrawColor(...BORDER_COLOR);
doc.roundedRect(margin, 82, contentWidth, 48, 3, 3, 'FD');

doc.setTextColor(...PURPLE_MAIN);
doc.setFontSize(10.5);
doc.setFont('helvetica', 'bold');
doc.text("FASILITAS PRODUKSI & KAPABILITAS PABRIK ARMEY CUSTOM", margin + 4, 89);

doc.setTextColor(...TEXT_DARK);
doc.setFontSize(8);
doc.setFont('helvetica', 'normal');
const pointsLeft = [
  "• Kapasitas Workshop Terpasang: 10.000 Pcs Pakaian / Bulan",
  "• Mesin Bordir Komputer Tajima 12 Kepala Asli Jepang (Presisi Tinggi)",
  "• Mesin Printing Digital Sublimasi Mimaki Roll-to-Roll (Anti Luntur)",
  "• Meja Sablon Rel Panjang dengan Conveyor Oven Curing Otomatis"
];
const pointsRight = [
  "• Lini Jahit Stik 3 & Jahit Rantai Standar Garmen Ekspor",
  "• Quality Control 3 Lapis (Trimming, Steam Boiler & Packing Higienis)",
  "• GRATIS 1 Sample Proofing Fisik Sebelum Produksi Massal (>= 50 Pcs)",
  "• GARANSI PABRIK 100% Ganti Baru / Retur jika Ada Cacat Produksi"
];
let yP = 95;
pointsLeft.forEach((p, idx) => {
  doc.text(p, margin + 4, yP + (idx * 6));
  doc.text(pointsRight[idx], margin + (contentWidth / 2) + 2, yP + (idx * 6));
});

// Box 2: Ringkasan Skema Diskon Volume (Tiering)
doc.setFillColor(...PURPLE_LIGHT);
doc.setDrawColor(...PURPLE_MAIN);
doc.roundedRect(margin, 135, contentWidth, 38, 3, 3, 'FD');

doc.setTextColor(...PURPLE_DARK);
doc.setFontSize(10.5);
doc.setFont('helvetica', 'bold');
doc.text("SKEMA DISKON VOLUME & BENEFIT PEMESANAN PARTAI BESAR", margin + 4, 142);

autoTable(doc, {
  startY: 145,
  margin: { left: margin + 3, right: margin + 3 },
  head: [["Kuantiti Order", "Diskon Volume", "Fasilitas & Keuntungan Tambahan"]],
  body: [
    ["12 - 23 Pcs", "Harga Standar", "Free Desain 3D Mockup + Garansi 100% Mutu Pabrik"],
    ["24 - 49 Pcs", "Diskon 3%", "Klaim Voucher GRATIS ONGKIR Se-Indonesia (ARMEYFREEONGKIR)"],
    ["50 - 99 Pcs", "Diskon 5%", "GRATIS 1 Sample Proofing Fisik sebelum produksi massal"],
    ["100 - 299 Pcs", "Diskon 8%", "Sample Proofing Gratis + Voucher Bebas Ongkir Kargo"],
    [">= 300 Pcs", "Diskon VIP 12%", "Sample Fisik Gratis + Prioritas Antrean VIP + Free Ongkir Kargo"]
  ],
  theme: 'plain',
  styles: { fontSize: 7.5, cellPadding: 1.2, textColor: TEXT_DARK },
  headStyles: { fontStyle: 'bold', textColor: PURPLE_DARK },
  columnStyles: {
    0: { cellWidth: 26, fontStyle: 'bold' },
    1: { cellWidth: 24, fontStyle: 'bold', textColor: AMBER_DARK },
    2: { cellWidth: 'auto' }
  }
});

// Box 3: Daftar Isi Katalog Resmi
doc.setFillColor(255, 255, 255);
doc.setDrawColor(...BORDER_COLOR);
doc.roundedRect(margin, 192, contentWidth, 88, 3, 3, 'FD');

doc.setTextColor(...PURPLE_DARK);
doc.setFontSize(11);
doc.setFont('helvetica', 'bold');
doc.text("DAFTAR ISI & STRUKTUR KATALOG LENGKAP", margin + 6, 200);

const tocItems = [
  { sec: "SEKSI I", title: "KONVEKSI APPAREL, KEMEJA PDH/PDL, WORKSHIRT & SERAGAM DINAS", page: "Hal. 2 - 3" },
  { sec: "SEKSI II", title: "JAKET VARSITY, HOODIE, BOMBER & SWEATER FLEECE PREMIUM", page: "Hal. 4" },
  { sec: "SEKSI III", title: "KAOS COMBED DISTRO, POLO SHIRT CVC, ROMPI K3 & WEARPACK SAFETY", page: "Hal. 5" },
  { sec: "SEKSI IV", title: "SUBLIMASI MIMAKI DIGITAL, JERSEY OLAHRAGA & HIJAB VOAL PRINT", page: "Hal. 6" },
  { sec: "SEKSI V", title: "PERCETAKAN MERCHANDISE, LANYARD, TUMBLER & LUXURY PACKAGING", page: "Hal. 7 - 8" },
  { sec: "SEKSI VI", title: "SOP PEMESANAN, PANDUAN UKURAN & STEMPEL PENGESAHAN RESMI", page: "Hal. 9" }
];

let yToc = 208;
tocItems.forEach((item, idx) => {
  doc.setFillColor(...(idx % 2 === 0 ? [248, 250, 252] : [255, 255, 255]));
  doc.rect(margin + 4, yToc - 4.5, contentWidth - 8, 9, 'F');
  
  doc.setTextColor(...PURPLE_MAIN);
  doc.setFontSize(8);
  doc.setFont('helvetica', 'bold');
  doc.text(item.sec, margin + 7, yToc + 1);

  doc.setTextColor(...TEXT_DARK);
  doc.setFont('helvetica', 'bold');
  doc.text(item.title, margin + 28, yToc + 1);

  doc.setTextColor(...AMBER_DARK);
  doc.setFont('helvetica', 'bold');
  doc.text(item.page, margin + contentWidth - 22, yToc + 1);

  yToc += 10.5;
});

doc.setTextColor(...TEXT_MUTED);
doc.setFontSize(7.5);
doc.setFont('helvetica', 'italic');
doc.text("Catatan: Seluruh harga tercantum merupakan estimasi harga dasar pabrik tangan pertama (termasuk bordir/sablon standar).", margin + 6, 274);

// Function to draw header & footer on content pages
function addPageHeaderFooter(pdfDoc, pageNum, totalPages, titleSection) {
  // Mini Header
  pdfDoc.setFillColor(...PURPLE_DARK);
  pdfDoc.rect(0, 0, pageWidth, 14, 'F');

  pdfDoc.setTextColor(255, 255, 255);
  pdfDoc.setFontSize(8);
  pdfDoc.setFont('helvetica', 'bold');
  pdfDoc.text("PT ARMEY DIGITAMA NUSANTARA | WWW.ARMEYCUSTOM.COM", margin, 7);

  pdfDoc.setFontSize(7.5);
  pdfDoc.setFont('helvetica', 'normal');
  pdfDoc.text(titleSection, pageWidth - margin, 7, { align: 'right' });

  // Mini Footer
  pdfDoc.setDrawColor(...BORDER_COLOR);
  pdfDoc.line(margin, pageHeight - 12, pageWidth - margin, pageHeight - 12);

  pdfDoc.setTextColor(...TEXT_MUTED);
  pdfDoc.setFontSize(7);
  pdfDoc.text("Katalog & Pricelist Resmi ARMEY CUSTOM | NIB: 2009220008007 | Hotline WA: 0831-7310-3143", margin, pageHeight - 7);
  pdfDoc.text(`Halaman ${pageNum}`, pageWidth - margin, pageHeight - 7, { align: 'right' });
}

// ==========================================
// 2. HELPER TO RENDER CATEGORY TABLES
// ==========================================
function renderProductTable(pdfDoc, catName, subFilterList, startNewPage = true) {
  if (startNewPage) {
    pdfDoc.addPage();
  }

  const filtered = products.filter(p => {
    if (subFilterList && subFilterList.length > 0) {
      return subFilterList.some(k => p.name.toLowerCase().includes(k.toLowerCase()) || (p.categoryName || '').toLowerCase().includes(k.toLowerCase()));
    }
    return (p.categoryName || '').toLowerCase().includes(catName.toLowerCase());
  });

  const tableRows = filtered.map((p, idx) => {
    const normalPrice = p.priceNum ? "Rp " + p.priceNum.toLocaleString('id-ID') : p.price;
    const discount5 = p.priceNum ? "Rp " + Math.round(p.priceNum * 0.95).toLocaleString('id-ID') : "-";
    const discount12 = p.priceNum ? "Rp " + Math.round(p.priceNum * 0.88).toLocaleString('id-ID') : "-";

    return [
      String(idx + 1),
      `${p.name}\n(Kode: ${p.erpId || p.id})`,
      `Bahan: ${p.material || 'Grade A'}\nSpek: ${p.specs || '-'}`,
      `${p.moq || '12 Pcs'}\n${p.leadTime || '10-14 Hari'}`,
      `${normalPrice}\n(${p.priceRange || 'Harga Dasar'})`,
      `Qty >=50: ${discount5}\nQty >=300: ${discount12}`
    ];
  });

  autoTable(pdfDoc, {
    startY: startNewPage ? 20 : (pdfDoc.lastAutoTable ? pdfDoc.lastAutoTable.finalY + 10 : 20),
    margin: { left: margin, right: margin },
    head: [["No", "Nama Produk & Kode", "Rekomendasi Bahan & Spesifikasi", "MOQ &\nLead Time", "Harga Satuan\n(Normal)", "Harga Partai\n(Diskon 5-12%)"]],
    body: tableRows,
    theme: 'grid',
    styles: { fontSize: 7, cellPadding: 2, textColor: TEXT_DARK, overflow: 'linebreak' },
    headStyles: { fillColor: PURPLE_MAIN, textColor: 255, fontStyle: 'bold', fontSize: 7.5, halign: 'center' },
    alternateRowStyles: { fillColor: [248, 250, 252] },
    columnStyles: {
      0: { cellWidth: 7, halign: 'center' },
      1: { cellWidth: 42, fontStyle: 'bold' },
      2: { cellWidth: 62 },
      3: { cellWidth: 20, halign: 'center' },
      4: { cellWidth: 27, halign: 'right', fontStyle: 'bold' },
      5: { cellWidth: 28, halign: 'right', textColor: AMBER_DARK, fontStyle: 'bold' }
    }
  });
}

// ==========================================
// 3. GENERATE SECTION PAGES
// ==========================================

// Page 2: Konveksi Kemeja & PDH/PDL
doc.addPage();
doc.setTextColor(...PURPLE_DARK);
doc.setFontSize(12);
doc.setFont('helvetica', 'bold');
doc.text("SEKSI I: KEMEJA SERAGAM, PDH / PDL, WORKSHIRT & DINAS KORPORAT", margin, 20);
doc.setFontSize(7.5);
doc.setFont('helvetica', 'normal');
doc.setTextColor(...TEXT_MUTED);
doc.text("Spesialis seragam resmi instansi pemerintah, BEM kampus, BUMN, perbankan, dan komunitas.", margin, 25);

const kemejaProducts = products.filter(p => p.category === 'konveksi' && (/kemeja|pdh|pdl|workshirt|safari|baju\s*kerja|blouse|tunik/i.test(p.name)));
autoTable(doc, {
  startY: 28,
  margin: { left: margin, right: margin },
  head: [["No", "Nama Produk & Kode", "Rekomendasi Bahan & Fitur", "MOQ &\nLead Time", "Harga Standar\n(12-49 Pcs)", "Pricelist Partai\n(Diskon 5-12%)"]],
  body: kemejaProducts.map((p, idx) => {
    const normalPrice = p.priceNum ? "Rp " + p.priceNum.toLocaleString('id-ID') : p.price;
    const discount5 = p.priceNum ? "Rp " + Math.round(p.priceNum * 0.95).toLocaleString('id-ID') : "-";
    const discount12 = p.priceNum ? "Rp " + Math.round(p.priceNum * 0.88).toLocaleString('id-ID') : "-";
    return [
      String(idx + 1),
      `${p.name}\n(Kode: ${p.erpId || p.id})`,
      `Bahan: ${p.material || 'American / Japan Drill'}\nSpek: ${p.specs || '-'}`,
      `${p.moq || '12 Pcs'}\n${p.leadTime || '10-14 Hari'}`,
      `${normalPrice}`,
      `>=50 Pcs: ${discount5}\n>=300 Pcs: ${discount12}`
    ];
  }),
  theme: 'grid',
  styles: { fontSize: 7, cellPadding: 2, textColor: TEXT_DARK },
  headStyles: { fillColor: PURPLE_MAIN, textColor: 255, fontStyle: 'bold', fontSize: 7.5, halign: 'center' },
  alternateRowStyles: { fillColor: [248, 250, 252] },
  columnStyles: {
    0: { cellWidth: 7, halign: 'center' },
    1: { cellWidth: 42, fontStyle: 'bold' },
    2: { cellWidth: 62 },
    3: { cellWidth: 20, halign: 'center' },
    4: { cellWidth: 27, halign: 'right', fontStyle: 'bold' },
    5: { cellWidth: 28, halign: 'right', textColor: AMBER_DARK, fontStyle: 'bold' }
  }
});

// Page 3: Jaket, Varsity, Hoodie, Bomber
doc.addPage();
doc.setTextColor(...PURPLE_DARK);
doc.setFontSize(12);
doc.setFont('helvetica', 'bold');
doc.text("SEKSI II: JAKET VARSITY, HOODIE, BOMBER & SWEATER FLEECE", margin, 20);
doc.setFontSize(7.5);
doc.setFont('helvetica', 'normal');
doc.setTextColor(...TEXT_MUTED);
doc.text("Pilihan outerwear kelas atas dengan bordir chenille handuk timbul, kulit sintetis, dan cotton fleece tebal.", margin, 25);

const jaketProducts = products.filter(p => p.category === 'konveksi' && (/jaket|varsity|hoodie|bomber|sweater|coach|windbreaker/i.test(p.name)));
autoTable(doc, {
  startY: 28,
  margin: { left: margin, right: margin },
  head: [["No", "Nama Produk & Kode", "Rekomendasi Bahan & Fitur", "MOQ &\nLead Time", "Harga Standar\n(12-49 Pcs)", "Pricelist Partai\n(Diskon 5-12%)"]],
  body: jaketProducts.map((p, idx) => {
    const normalPrice = p.priceNum ? "Rp " + p.priceNum.toLocaleString('id-ID') : p.price;
    const discount5 = p.priceNum ? "Rp " + Math.round(p.priceNum * 0.95).toLocaleString('id-ID') : "-";
    const discount12 = p.priceNum ? "Rp " + Math.round(p.priceNum * 0.88).toLocaleString('id-ID') : "-";
    return [
      String(idx + 1),
      `${p.name}\n(Kode: ${p.erpId || p.id})`,
      `Bahan: ${p.material || 'Cotton Fleece 300 GSM'}\nSpek: ${p.specs || '-'}`,
      `${p.moq || '12 Pcs'}\n${p.leadTime || '12-16 Hari'}`,
      `${normalPrice}`,
      `>=50 Pcs: ${discount5}\n>=300 Pcs: ${discount12}`
    ];
  }),
  theme: 'grid',
  styles: { fontSize: 7, cellPadding: 2, textColor: TEXT_DARK },
  headStyles: { fillColor: PURPLE_MAIN, textColor: 255, fontStyle: 'bold', fontSize: 7.5, halign: 'center' },
  alternateRowStyles: { fillColor: [248, 250, 252] },
  columnStyles: {
    0: { cellWidth: 7, halign: 'center' },
    1: { cellWidth: 42, fontStyle: 'bold' },
    2: { cellWidth: 62 },
    3: { cellWidth: 20, halign: 'center' },
    4: { cellWidth: 27, halign: 'right', fontStyle: 'bold' },
    5: { cellWidth: 28, halign: 'right', textColor: AMBER_DARK, fontStyle: 'bold' }
  }
});

// Page 4: Kaos Combed, Polo Shirt, Rompi & Wearpack
doc.addPage();
doc.setTextColor(...PURPLE_DARK);
doc.setFontSize(12);
doc.setFont('helvetica', 'bold');
doc.text("SEKSI III: KAOS COMBED DISTRO, POLO SHIRT, ROMPI K3 & WEARPACK", margin, 20);
doc.setFontSize(7.5);
doc.setFont('helvetica', 'normal');
doc.setTextColor(...TEXT_MUTED);
doc.text("Koleksi pakaian kasual, rompi lapangan pertambangan, dan pakaian keselamatan K3 berstandar migas.", margin, 25);

const casualProducts = products.filter(p => p.category === 'konveksi' && (/kaos|tshirt|polo|wangki|rompi|wearpack|jas|almamater|celana/i.test(p.name)));
autoTable(doc, {
  startY: 28,
  margin: { left: margin, right: margin },
  head: [["No", "Nama Produk & Kode", "Rekomendasi Bahan & Fitur", "MOQ &\nLead Time", "Harga Standar\n(12-49 Pcs)", "Pricelist Partai\n(Diskon 5-12%)"]],
  body: casualProducts.map((p, idx) => {
    const normalPrice = p.priceNum ? "Rp " + p.priceNum.toLocaleString('id-ID') : p.price;
    const discount5 = p.priceNum ? "Rp " + Math.round(p.priceNum * 0.95).toLocaleString('id-ID') : "-";
    const discount12 = p.priceNum ? "Rp " + Math.round(p.priceNum * 0.88).toLocaleString('id-ID') : "-";
    return [
      String(idx + 1),
      `${p.name}\n(Kode: ${p.erpId || p.id})`,
      `Bahan: ${p.material || 'Cotton Combed / Lacoste'}\nSpek: ${p.specs || '-'}`,
      `${p.moq || '12 Pcs'}\n${p.leadTime || '7-12 Hari'}`,
      `${normalPrice}`,
      `>=50 Pcs: ${discount5}\n>=300 Pcs: ${discount12}`
    ];
  }),
  theme: 'grid',
  styles: { fontSize: 7, cellPadding: 2, textColor: TEXT_DARK },
  headStyles: { fillColor: PURPLE_MAIN, textColor: 255, fontStyle: 'bold', fontSize: 7.5, halign: 'center' },
  alternateRowStyles: { fillColor: [248, 250, 252] },
  columnStyles: {
    0: { cellWidth: 7, halign: 'center' },
    1: { cellWidth: 42, fontStyle: 'bold' },
    2: { cellWidth: 62 },
    3: { cellWidth: 20, halign: 'center' },
    4: { cellWidth: 27, halign: 'right', fontStyle: 'bold' },
    5: { cellWidth: 28, halign: 'right', textColor: AMBER_DARK, fontStyle: 'bold' }
  }
});

// Page 5: Sublimasi Mimaki Digital & Jersey Olahraga
doc.addPage();
doc.setTextColor(...PURPLE_DARK);
doc.setFontSize(12);
doc.setFont('helvetica', 'bold');
doc.text("SEKSI IV: SUBLIMASI DIGITAL MIMAKI & JERSEY OLAHRAGA", margin, 20);
doc.setFontSize(7.5);
doc.setFont('helvetica', 'normal');
doc.setTextColor(...TEXT_MUTED);
doc.text("Teknologi cetak sublimasi digital Mimaki Jepang roll-to-roll bersertifikat OEKO-TEX, 100% anti luntur.", margin, 25);

const sublimProducts = products.filter(p => p.category === 'sublimasi' || /jersey|sublim|futsal|bola|basket|sepeda|hijab|voal/i.test(p.name));
autoTable(doc, {
  startY: 28,
  margin: { left: margin, right: margin },
  head: [["No", "Nama Produk & Kode", "Rekomendasi Bahan & Fitur", "MOQ &\nLead Time", "Harga Standar\n(12-49 Pcs)", "Pricelist Partai\n(Diskon 5-12%)"]],
  body: sublimProducts.map((p, idx) => {
    const normalPrice = p.priceNum ? "Rp " + p.priceNum.toLocaleString('id-ID') : p.price;
    const discount5 = p.priceNum ? "Rp " + Math.round(p.priceNum * 0.95).toLocaleString('id-ID') : "-";
    const discount12 = p.priceNum ? "Rp " + Math.round(p.priceNum * 0.88).toLocaleString('id-ID') : "-";
    return [
      String(idx + 1),
      `${p.name}\n(Kode: ${p.erpId || p.id})`,
      `Bahan: ${p.material || 'Dryfit Milano / Benzema'}\nSpek: ${p.specs || '-'}`,
      `${p.moq || '12 Pcs'}\n${p.leadTime || '7-10 Hari'}`,
      `${normalPrice}`,
      `>=50 Pcs: ${discount5}\n>=300 Pcs: ${discount12}`
    ];
  }),
  theme: 'grid',
  styles: { fontSize: 7, cellPadding: 2, textColor: TEXT_DARK },
  headStyles: { fillColor: PURPLE_MAIN, textColor: 255, fontStyle: 'bold', fontSize: 7.5, halign: 'center' },
  alternateRowStyles: { fillColor: [248, 250, 252] },
  columnStyles: {
    0: { cellWidth: 7, halign: 'center' },
    1: { cellWidth: 42, fontStyle: 'bold' },
    2: { cellWidth: 62 },
    3: { cellWidth: 20, halign: 'center' },
    4: { cellWidth: 27, halign: 'right', fontStyle: 'bold' },
    5: { cellWidth: 28, halign: 'right', textColor: AMBER_DARK, fontStyle: 'bold' }
  }
});

// Page 6: Percetakan Merchandise & Seminar Kit
doc.addPage();
doc.setTextColor(...PURPLE_DARK);
doc.setFontSize(12);
doc.setFont('helvetica', 'bold');
doc.text("SEKSI V: PERCETAKAN MERCHANDISE, SEMINAR KIT & PACKAGING", margin, 20);
doc.setFontSize(7.5);
doc.setFont('helvetica', 'normal');
doc.setTextColor(...TEXT_MUTED);
doc.text("Perlengkapan identitas kantor, event seminar, kartu e-money UV, tumbler stainless, dan packaging luxury.", margin, 25);

const merchProducts = products.filter(p => p.category === 'percetakan' || /lanyard|tumbler|box|packaging|stiker|id\s*card|e-money|totebag|map|buku|nota/i.test(p.name));
autoTable(doc, {
  startY: 28,
  margin: { left: margin, right: margin },
  head: [["No", "Nama Produk & Kode", "Rekomendasi Bahan & Fitur", "MOQ &\nLead Time", "Harga Standar", "Pricelist Partai\n(Diskon 5-12%)"]],
  body: merchProducts.slice(0, 32).map((p, idx) => {
    const normalPrice = p.priceNum ? "Rp " + p.priceNum.toLocaleString('id-ID') : p.price;
    const discount5 = p.priceNum ? "Rp " + Math.round(p.priceNum * 0.95).toLocaleString('id-ID') : "-";
    const discount12 = p.priceNum ? "Rp " + Math.round(p.priceNum * 0.88).toLocaleString('id-ID') : "-";
    return [
      String(idx + 1),
      `${p.name}\n(Kode: ${p.erpId || p.id})`,
      `Bahan: ${p.material || 'Grade A'}\nSpek: ${p.specs || '-'}`,
      `${p.moq || '24 Pcs'}\n${p.leadTime || '5-10 Hari'}`,
      `${normalPrice}`,
      `>=50 Pcs: ${discount5}\n>=300 Pcs: ${discount12}`
    ];
  }),
  theme: 'grid',
  styles: { fontSize: 7, cellPadding: 1.8, textColor: TEXT_DARK },
  headStyles: { fillColor: PURPLE_MAIN, textColor: 255, fontStyle: 'bold', fontSize: 7.5, halign: 'center' },
  alternateRowStyles: { fillColor: [248, 250, 252] },
  columnStyles: {
    0: { cellWidth: 7, halign: 'center' },
    1: { cellWidth: 42, fontStyle: 'bold' },
    2: { cellWidth: 62 },
    3: { cellWidth: 20, halign: 'center' },
    4: { cellWidth: 27, halign: 'right', fontStyle: 'bold' },
    5: { cellWidth: 28, halign: 'right', textColor: AMBER_DARK, fontStyle: 'bold' }
  }
});

// Page 7: SOP Pemesanan, Panduan Ukuran & Stempel Pengesahan Legalitas
doc.addPage();
doc.setTextColor(...PURPLE_DARK);
doc.setFontSize(13);
doc.setFont('helvetica', 'bold');
doc.text("SEKSI VI: STANDAR OPERASIONAL PROSEDUR (SOP) & PENGESAHAN RESMI", margin, 20);

// Box SOP 5 Langkah
doc.setFillColor(248, 250, 252);
doc.setDrawColor(...BORDER_COLOR);
doc.roundedRect(margin, 26, contentWidth, 54, 3, 3, 'FD');

doc.setTextColor(...PURPLE_MAIN);
doc.setFontSize(9.5);
doc.setFont('helvetica', 'bold');
doc.text("5 LANGKAH ALUR PEMESANAN MUDAH DI ARMEY CUSTOM", margin + 4, 33);

doc.setTextColor(...TEXT_DARK);
doc.setFontSize(7.5);
doc.setFont('helvetica', 'normal');
const sopSteps = [
  "1. KONSULTASI & DESAIN: Diskusikan kebutuhan bahan, model, dan kuantiti ke CS/AI. Tim desainer membuatkan 3D Mockup Gratis.",
  "2. PENAWARAN RESMI & DRAF SPK: Kami terbitkan Surat Penawaran Harga (SPH) resmi ber-kop surat dan Surat Perintah Kerja (SPK).",
  "3. DP 50% & SAMPLE PROOFING: Pembayaran DP 50% untuk aktivasi antrean lini garmen. Order >= 50 Pcs dibuatkan sample fisik gratis.",
  "4. PRODUKSI MASSAL & QC 3 LAPIS: Pemotongan pola CAD, bordir komputer Tajima, jahit stik garmen, steam uap, dan inspeksi QC.",
  "5. PELUNASAN & PENGIRIMAN: Foto hasil produksi dikirimkan ke klien. Pelunasan sisa 50% dan pengiriman via kargo resmi berasuransi."
];
sopSteps.forEach((s, idx) => {
  doc.text(s, margin + 4, 40 + (idx * 7.5));
});

// Box Size Chart Standard Asian Fit
doc.setFillColor(255, 255, 255);
doc.setDrawColor(...PURPLE_MAIN);
doc.roundedRect(margin, 84, contentWidth, 70, 3, 3, 'FD');

doc.setTextColor(...PURPLE_DARK);
doc.setFontSize(9.5);
doc.setFont('helvetica', 'bold');
doc.text("PANDUAN SIZE CHART RESMI GARMEN ARMEY (ASIAN ERGONOMIC FIT - CM)", margin + 4, 91);

autoTable(doc, {
  startY: 94,
  margin: { left: margin + 3, right: margin + 3 },
  head: [["Ukuran", "Lebar Dada (LD)", "Panjang Badan (PB)", "Panjang Lengan Pendek", "Panjang Lengan Panjang"]],
  body: [
    ["S", "48 - 50 cm", "66 - 68 cm", "22 cm", "56 cm"],
    ["M", "51 - 53 cm", "69 - 71 cm", "23 cm", "58 cm"],
    ["L", "54 - 56 cm", "72 - 74 cm", "24 cm", "60 cm"],
    ["XL", "57 - 59 cm", "75 - 77 cm", "25 cm", "62 cm"],
    ["XXL", "60 - 62 cm", "78 - 80 cm", "26 cm", "64 cm"],
    ["3XL - 5XL", "63 - 72 cm", "81 - 85 cm", "27 - 29 cm", "65 - 67 cm"]
  ],
  theme: 'grid',
  styles: { fontSize: 7.5, cellPadding: 2, halign: 'center', textColor: TEXT_DARK },
  headStyles: { fillColor: PURPLE_MAIN, textColor: 255, fontStyle: 'bold' }
});

// Box Legalitas & Kontak Resmi
doc.setFillColor(...PURPLE_LIGHT);
doc.setDrawColor(...PURPLE_MAIN);
doc.roundedRect(margin, 160, contentWidth, 40, 3, 3, 'FD');

doc.setTextColor(...PURPLE_DARK);
doc.setFontSize(9.5);
doc.setFont('helvetica', 'bold');
doc.text("INFORMASI REKENING RESMI PERUSAHAAN & VERIFIKASI PEMBAYARAN", margin + 4, 167);

doc.setTextColor(...TEXT_DARK);
doc.setFontSize(8);
doc.setFont('helvetica', 'normal');
doc.text("Pembayaran invoice resmi PT ARMEY DIGITAMA NUSANTARA hanya dilakukan melalui rekening resmi perusahaan / Virtual Account resmi. Harap selalu waspada terhadap penipuan yang mengatasnamakan rekening pribadi karyawan.", margin + 4, 174, { maxWidth: contentWidth - 8 });
doc.setFont('helvetica', 'bold');
doc.text("• Bank Mandiri Corporate: Hubungi Finance Resmi via WhatsApp", margin + 4, 185);
doc.text("• Bank BCA Corporate    : Hubungi Finance Resmi via WhatsApp", margin + 4, 191);
doc.text("• Layanan Pelanggan 24 Jam: 0831-7310-3143 / 0821-2563-3154 | Email: marketing@armeycustom.com", margin + 4, 197);

// Area Tanda Tangan & Cap Legalitas Perusahaan
const sigY = 210;
doc.setTextColor(...TEXT_DARK);
doc.setFontSize(8);
doc.setFont('helvetica', 'normal');
doc.text("Bandung, " + new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }), margin + contentWidth - 60, sigY);
doc.text("Diterbitkan Secara Sah Oleh:", margin + contentWidth - 60, sigY + 5);
doc.setFont('helvetica', 'bold');
doc.text("PT ARMEY DIGITAMA NUSANTARA", margin + contentWidth - 60, sigY + 10);

// Cap Stempel Bulat Visual (Vector Circle)
doc.setDrawColor(...PURPLE_DARK);
doc.setLineWidth(0.8);
doc.circle(margin + contentWidth - 30, sigY + 28, 14);
doc.setDrawColor(...AMBER_DARK);
doc.setLineWidth(0.4);
doc.circle(margin + contentWidth - 30, sigY + 28, 12);

doc.setTextColor(...PURPLE_DARK);
doc.setFontSize(6.5);
doc.setFont('helvetica', 'bold');
doc.text("PT ARMEY DIGITAMA", margin + contentWidth - 30, sigY + 24, { align: 'center' });
doc.text("★ NUSANTARA ★", margin + contentWidth - 30, sigY + 28, { align: 'center' });
doc.setTextColor(...AMBER_DARK);
doc.setFontSize(5.5);
doc.text("OFFICIAL STAMP", margin + contentWidth - 30, sigY + 32, { align: 'center' });

doc.setTextColor(...TEXT_DARK);
doc.setFontSize(8.5);
doc.setFont('helvetica', 'bold');
doc.text("MANAJEMEN GARMEN ARMEY", margin + contentWidth - 60, sigY + 48);
doc.setFontSize(7.5);
doc.setFont('helvetica', 'normal');
doc.text("NIB: 2009220008007", margin + contentWidth - 60, sigY + 53);

// Apply headers and footers to all content pages (pages 2 to 7)
const totalPages = doc.getNumberOfPages();
for (let i = 2; i <= totalPages; i++) {
  doc.setPage(i);
  let title = "KATALOG PRODUK & PRICELIST RESMI 2026";
  if (i === 2) title = "SEKSI I: KEMEJA PDH/PDL & WORKSHIRT";
  else if (i === 3) title = "SEKSI II: JAKET VARSITY & HOODIE";
  else if (i === 4) title = "SEKSI III: KAOS COMBED & POLO SHIRT";
  else if (i === 5) title = "SEKSI IV: SUBLIMASI MIMAKI & JERSEY";
  else if (i === 6) title = "SEKSI V: PERCETAKAN & MERCHANDISE";
  else if (i === 7) title = "SEKSI VI: SOP ORDER & PENGESAHAN RESMI";
  addPageHeaderFooter(doc, i, totalPages, title);
}

// Ensure docs folder exists
const docsDir = path.join(__dirname, '..', 'docs');
if (!fs.existsSync(docsDir)) fs.mkdirSync(docsDir, { recursive: true });

const targetFile = path.join(docsDir, 'KATALOG_RESMI_DAN_PRICELIST_ARMEY_CUSTOM.pdf');
const pdfBytes = doc.output('arraybuffer');
fs.writeFileSync(targetFile, Buffer.from(pdfBytes));

console.log(`✅ SUCCESS! Official Catalog PDF generated successfully!`);
console.log(`File: ${targetFile}`);
console.log(`Size: ${(fs.statSync(targetFile).size / 1024).toFixed(1)} KB`);
console.log(`Total Pages: ${totalPages}`);
