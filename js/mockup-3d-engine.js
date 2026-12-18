/**
 * ARMEY CUSTOM - PT ARMEY DIGITAMA NUSANTARA
 * STUDIO CUSTOM MOCKUP ENGINE 100% REALISTIS
 * 
 * Mendukung seluruh lini produk resmi:
 * 1. Kemeja PDH / PDL Tactical (Foto Asli Katalog 1080p Workshop)
 * 2. Jas Almamater Kampus Formal (Foto Asli Katalog 1080p Workshop)
 * 3. Rompi Safety Tactical K3 (Foto Asli Katalog 1080p Workshop)
 * 4. Jaket Parasut Windbreaker (Foto Asli Katalog 1080p Workshop)
 * 5. Jaket Hoodie Jumper Fleece (Foto Asli Katalog 1080p Workshop)
 * 6. Polo Shirt & Kaos Boxy Fit (Foto Asli Katalog 1080p Workshop)
 * 7. Jersey Sublimasi & Kaos Distro (Foto Asli Katalog & 3D WebGL Orbit)
 * 8. Merchandise: Tumbler Stainless, Lanyard ID Card, Buku Agenda
 */

(function () {
  'use strict';

  // 1. MASTER DATA PRODUK ARMEY CUSTOM (SINKRON ERP)
  const MASTER_3D_PRODUCTS = {
    jersey: {
      id: "jrs-01",
      group: "apparel",
      name: "Jersey Sublimasi Full Printing",
      category: "Jersey Olahraga & E-Sports",
      material: "Dryfit Milano / Brazil Super Adem",
      price: "Rp 95.000",
      priceNum: 95000,
      moq: "12 Pcs",
      leadTime: "5 - 7 Hari Kerja",
      badge: "Full Custom Nama, Nomor & Sponsor",
      desc: "Jersey olahraga full printing sublimasi tajam warna cerah anti-luntur. Pori sirkulasi udara maksimal untuk futsal, sepakbola, sepeda, lari, basket, dan tim esports."
    },
    pdh: {
      id: "knv-01",
      group: "apparel",
      name: "Kemeja PDH / PDL Tactical",
      category: "Garmen Konveksi",
      material: "American Drill / Nagata Drill High Grade",
      price: "Rp 125.000",
      priceNum: 125000,
      moq: "12 Pcs",
      leadTime: "7 - 10 Hari Kerja",
      badge: "Best Seller Kampus & Instansi",
      desc: "Kemeja dinas resmi lapangan & kantor berstandar garmen pabrik. Dilengkapi lidah pangkat pundak (epaulette), 2 saku dada bertutup flap, jahitan rantai jarum dua, dan kancing pearl berlogo."
    },
    kaos: {
      id: "knv-34",
      group: "apparel",
      name: "Kaos Distro Crewneck",
      category: "Garmen Konveksi",
      material: "100% Cotton Combed 24s / 30s Reaktif",
      price: "Rp 65.000",
      priceNum: 65000,
      moq: "24 Pcs",
      leadTime: "5 - 7 Hari Kerja",
      badge: "Kain Katun Murni Adem",
      desc: "Kaos oblong garmen reguler fit. Dilengkapi rib leher katun elastis anti-melar, jahitan rantai pundak (shoulder tape), dan tekstur katun halus siap sablon DTF atau plastisol."
    },
    polo: {
      id: "knv-30",
      group: "apparel",
      name: "Polo Shirt & Kaos Boxy Fit",
      category: "Garmen Konveksi",
      material: "Lacoste CVC 24s / Heavyweight Cotton",
      price: "Rp 85.000",
      priceNum: 85000,
      moq: "12 Pcs",
      leadTime: "7 - 9 Hari Kerja",
      badge: "Elegan & Semi Formal",
      desc: "Polo shirt berpori sarang lebah mewah dan kaos potongan boxy. Kerah rajut rib kokoh, placket depan 2 kancing bertekstur, manset rib di ujung lengan, dan belahan samping bawah."
    },
    hoodie: {
      id: "knv-28",
      group: "apparel",
      name: "Jaket Hoodie Jumper Fleece",
      category: "Garmen Konveksi",
      material: "Cotton Fleece Tebal 280-330 GSM",
      price: "Rp 130.000",
      priceNum: 130000,
      moq: "12 Pcs",
      leadTime: "8 - 12 Hari Kerja",
      badge: "Hangat & Nyaman Seharian",
      desc: "Jaket hoodie kupluk double layer bertali serut garmen. Bagian dalam berbulu katun lembut hangat, saku kangguru berjahit ganda, dan rib pinggang elastis tebal."
    },
    jaket: {
      id: "knv-21",
      group: "apparel",
      name: "Jaket Parasut Windbreaker / Bomber",
      category: "Garmen Konveksi",
      material: "Taslan JN / Micro Parasut Tebal + Furing Asahi",
      price: "Rp 135.000",
      priceNum: 135000,
      moq: "12 Pcs",
      leadTime: "8 - 12 Hari Kerja",
      badge: "Tahan Angin & Gerimis",
      desc: "Jaket lapangan taslan windbreaker tahan angin berstandar pabrik. Dilengkapi kupluk bertali serut, resleting YKK anti-macet, 2 saku resleting samping, dan karet rib elastis pada ujung lengan & pinggang."
    },
    rompi: {
      id: "knv-15",
      group: "apparel",
      name: "Rompi Safety Tactical K3",
      category: "Rompi & Vest",
      material: "Ripstop Tornado + Scothlite 3M Reflektif",
      price: "Rp 110.000",
      priceNum: 110000,
      moq: "12 Pcs",
      leadTime: "7 - 10 Hari Kerja",
      badge: "Standar Keselamatan Proyek",
      desc: "Rompi kerja lapangan dengan pita reflektor 3M menyala terang saat tersorot lampu di malam hari. Dilengkapi 4 saku tactical multifungsi dan resleting YKK kokoh."
    },
    almamater: {
      id: "knv-06",
      group: "apparel",
      name: "Jas Almamater Kampus & Sekolah",
      category: "Jas & Blazer",
      material: "High Twist Twist Halus + Furing Dormeuil",
      price: "Rp 135.000",
      priceNum: 135000,
      moq: "24 Pcs",
      leadTime: "10 - 14 Hari Kerja",
      badge: "Resmi Universitas & Organisasi",
      desc: "Jas resmi berpotongan slim-fit formal. Memiliki busa padding pundak tegak rapi, kerah notch lapel kaku berstruktur, 2 kancing kuningan eksklusif, dan saku paspol dada."
    },
    tumbler: {
      id: "mrc-01",
      group: "merchandise",
      name: "Tumbler Stainless Steel Custom UV",
      category: "Merchandise & Souvenir",
      material: "Stainless Steel SUS 304 Double Wall Vacuum",
      price: "Rp 45.000",
      priceNum: 45000,
      moq: "24 Pcs",
      leadTime: "3 - 5 Hari Kerja",
      badge: "Tahan Panas/Dingin 12 Jam",
      desc: "Tumbler minum elegan dengan cetak logo Print UV full color 360° atau Grafir Laser permanen. Bebas BPA, anti-karat, dan cocok untuk souvenir kantor & event."
    },
    lanyard: {
      id: "mrc-08",
      group: "merchandise",
      name: "Lanyard ID Card Sublim + Holder",
      category: "Merchandise & Souvenir",
      material: "Tisu Polyester Halus 2cm + Mika / Kulit",
      price: "Rp 15.000",
      priceNum: 15000,
      moq: "50 Pcs",
      leadTime: "3 - 5 Hari Kerja",
      badge: "Cetak 2 Sisi Full Color",
      desc: "Tali gantungan ID card cetak sublimasi cerah 2 sisi dilengkapi stopper klik dan kait nikel anti-karat + wadah ID card holder berlogo perusahaan."
    },
    notebook: {
      id: "mrc-04",
      group: "merchandise",
      name: "Buku Agenda / Notebook Hardcover",
      category: "Merchandise & Souvenir",
      material: "Kulit PU Sintetis / Hardcover Matte 100gr Bookpaper",
      price: "Rp 35.000",
      priceNum: 35000,
      moq: "30 Pcs",
      leadTime: "4 - 7 Hari Kerja",
      badge: "Emboss Emas / Deboss Mewah",
      desc: "Buku catatan kerja eksklusif dengan jilid jahit garmen, tali karet pengunci, pita pembatas, dan cetak hotprint foil emas/perak logo instansi di cover."
    }
  };

  // 2. ASET FOTO ASLI STUDIO PABRIK (1920x1080 REALISTIS)
  const PHOTO_STUDIO_ASSETS = {
    jersey: { src: 'images/catalog/stelan-olahraga-sma.png', frontBox: { x: 130, y: 30, w: 840, h: 1020 }, backBox: { x: 930, y: 30, w: 840, h: 1020 }, chestLogo: { x: 405, y: 220, w: 60, h: 60 }, chestText: { x: 570, y: 340, font: 22 }, backName: { x: 1350, y: 220, font: 26 }, backNumber: { x: 1350, y: 380, font: 96 }, backSponsor: { x: 1350, y: 490, font: 15 } },
    pdh: { src: 'images/catalog/kemeja-pdh-pdl.png', frontBox: { x: 130, y: 30, w: 840, h: 1020 }, backBox: { x: 930, y: 30, w: 840, h: 1020 }, chestLogo: { x: 710, y: 295, w: 70, h: 70 }, chestText: { x: 390, y: 360, font: 14 }, backName: { x: 1360, y: 280, font: 22 }, backNumber: { x: 1360, y: 440, font: 75 }, backSponsor: { x: 1360, y: 550, font: 15 } },
    kaos: { src: 'images/catalog/kaos-oblong.png', frontBox: { x: 130, y: 30, w: 840, h: 1020 }, backBox: { x: 930, y: 30, w: 840, h: 1020 }, chestLogo: { x: 700, y: 340, w: 75, h: 75 }, chestText: { x: 560, y: 440, font: 24 }, backName: { x: 1360, y: 310, font: 26 }, backNumber: { x: 1360, y: 470, font: 90 }, backSponsor: { x: 1360, y: 570, font: 16 } },
    polo: { src: 'images/catalog/kaos-boxy.png', frontBox: { x: 130, y: 30, w: 840, h: 1020 }, backBox: { x: 930, y: 30, w: 840, h: 1020 }, chestLogo: { x: 700, y: 320, w: 65, h: 65 }, chestText: { x: 560, y: 440, font: 22 }, backName: { x: 1360, y: 320, font: 24 }, backNumber: { x: 1360, y: 460, font: 85 }, backSponsor: { x: 1360, y: 560, font: 15 } },
    hoodie: { src: 'images/catalog/hoodie.png', frontBox: { x: 130, y: 30, w: 840, h: 1020 }, backBox: { x: 930, y: 30, w: 840, h: 1020 }, chestLogo: { x: 560, y: 360, w: 80, h: 80 }, chestText: { x: 560, y: 470, font: 24 }, backName: { x: 1360, y: 370, font: 24 }, backNumber: { x: 1360, y: 510, font: 90 }, backSponsor: { x: 1360, y: 600, font: 15 } },
    jaket: { src: 'images/catalog/jaket.png', frontBox: { x: 130, y: 30, w: 840, h: 1020 }, backBox: { x: 930, y: 30, w: 840, h: 1020 }, chestLogo: { x: 700, y: 380, w: 70, h: 70 }, chestText: { x: 560, y: 470, font: 22 }, backName: { x: 1360, y: 350, font: 24 }, backNumber: { x: 1360, y: 490, font: 85 }, backSponsor: { x: 1360, y: 580, font: 15 } },
    rompi: { src: 'images/catalog/rompi.png', frontBox: { x: 130, y: 30, w: 840, h: 1020 }, backBox: { x: 930, y: 30, w: 840, h: 1020 }, chestLogo: { x: 380, y: 360, w: 75, h: 75 }, chestText: { x: 720, y: 375, font: 15 }, backName: { x: 1360, y: 360, font: 22 }, backNumber: { x: 1360, y: 490, font: 75 }, backSponsor: { x: 1360, y: 580, font: 15 } },
    almamater: { src: 'images/catalog/jas-almamater.png', frontBox: { x: 130, y: 30, w: 840, h: 1020 }, backBox: { x: 930, y: 30, w: 840, h: 1020 }, chestLogo: { x: 730, y: 400, w: 80, h: 80 }, chestText: { x: 560, y: 540, font: 20 }, backName: { x: 1360, y: 300, font: 24 }, backNumber: { x: 1360, y: 450, font: 80 }, backSponsor: { x: 1360, y: 560, font: 16 } }
  };

  // 3. STUDIO STATE
  const state = {
    // DEFAULT KE 'photo' AGAR SELALU 100% MENAMPILKAN FOTO ASLI PRODUK
    engineMode: 'photo',
    model: 'jersey',
    view: 'front',
    angle: 0,
    bodyColor: '#1d4ed8',
    bodyLabel: 'Biru Benhur',
    collarColor: '#f59e0b',
    collarLabel: 'Amber Gold',
    accentColor: '#ffffff',
    pattern: 'hexagon',
    playerName: 'ARMEY',
    playerNumber: '10',
    sponsorText: 'ARMEY CUSTOM',
    fontStyle: 'athletic',
    logoDataUrl: null,
    logoPos: 'chest-left',
    logoScale: 1.0,
    isAutoSpin: false,
    autoSpinTimer: null
  };

  // 4. PALET WARNA KAIN GARMEN
  const FABRIC_COLORS = {
    '#1d4ed8': { label: 'Biru Benhur', filter: 'brightness(1.15) contrast(1.1) hue-rotate(15deg) saturate(2.0)' },
    '#161c2e': { label: 'Midnight Navy', filter: 'brightness(0.85) contrast(1.15) hue-rotate(0deg) saturate(1.2)' },
    '#0f172a': { label: 'Hitam Pekat', filter: 'brightness(0.55) contrast(1.3) grayscale(0.85)' },
    '#6b1426': { label: 'Maroon Tua', filter: 'brightness(0.85) contrast(1.2) hue-rotate(145deg) saturate(1.7)' },
    '#1e3a2f': { label: 'Army Tactical', filter: 'brightness(0.8) contrast(1.1) hue-rotate(275deg) saturate(1.1)' },
    '#9a7b56': { label: 'Khaki / Krem', filter: 'brightness(1.35) contrast(0.95) sepia(0.65) saturate(1.1)' },
    '#f8fafc': { label: 'Putih Bersih', filter: 'brightness(1.85) contrast(1.15) grayscale(1)' },
    '#475569': { label: 'Abu Misty Garmen', filter: 'brightness(1.2) contrast(1.0) grayscale(0.9)' },
    '#065f46': { label: 'Hijau Botol', filter: 'brightness(0.85) contrast(1.15) hue-rotate(240deg) saturate(1.5)' },
    '#d97706': { label: 'Kuning Mustard', filter: 'brightness(1.3) contrast(1.2) hue-rotate(195deg) saturate(2.2)' },
    '#dc2626': { label: 'Merah Cabai', filter: 'brightness(1.0) contrast(1.2) hue-rotate(155deg) saturate(2.4)' }
  };

  function getGarmentCssFilter(hex) {
    if (FABRIC_COLORS[hex] && FABRIC_COLORS[hex].filter) {
      return FABRIC_COLORS[hex].filter;
    }
    return 'none';
  }

  // =========================================================================
  // 5. RENDER FOTO STUDIO HD KATALOG RESMI (100% NYATA & REALISTIS)
  // =========================================================================
  function renderPhotoStudioMockup() {
    const isApparel = !!PHOTO_STUDIO_ASSETS[state.model];
    if (isApparel) {
      return renderApparelPhotorealistic();
    } else {
      return renderMerchandiseSvgModel();
    }
  }

  function renderApparelPhotorealistic() {
    const asset = PHOTO_STUDIO_ASSETS[state.model] || PHOTO_STUDIO_ASSETS.jersey;
    const filterStyle = getGarmentCssFilter(state.bodyColor);
    const view = state.view;

    let viewBox = "130 30 840 1020";
    let isDual = view === 'dual';
    let isBack = view === 'back';

    if (isDual) {
      viewBox = "80 20 1760 1040";
    } else if (isBack) {
      viewBox = `${asset.backBox.x} ${asset.backBox.y} ${asset.backBox.w} ${asset.backBox.h}`;
    } else {
      viewBox = `${asset.frontBox.x} ${asset.frontBox.y} ${asset.frontBox.w} ${asset.frontBox.h}`;
    }

    const baseScale = state.logoScale || 1.0;
    let logoFrontHtml = '';
    let logoBackHtml = '';

    if (state.logoDataUrl) {
      const flw = asset.chestLogo.w * baseScale;
      const flh = asset.chestLogo.h * baseScale;
      const flx = asset.chestLogo.x - (flw / 2);
      const fly = asset.chestLogo.y - (flh / 2);

      logoFrontHtml = `
        <g filter="url(#embroideryShadow)">
          <image href="${state.logoDataUrl}" x="${flx}" y="${fly}" width="${flw}" height="${flh}" preserveAspectRatio="xMidYMid meet"/>
        </g>
      `;

      const blw = 90 * baseScale;
      const blh = 90 * baseScale;
      const blx = asset.backName.x - (blw / 2);
      const bly = asset.backNumber.y - (blh / 2);

      logoBackHtml = `
        <g filter="url(#embroideryShadow)">
          <image href="${state.logoDataUrl}" x="${blx}" y="${bly}" width="${blw}" height="${blh}" preserveAspectRatio="xMidYMid meet"/>
        </g>
      `;
    }

    const frontPersonalization = `
      ${state.sponsorText ? `
        <g filter="url(#embroideryShadow)">
          <text x="${asset.chestText.x}" y="${asset.chestText.y}" font-size="${asset.chestText.font}" font-weight="900" fill="#ffffff" stroke="#0f172a" stroke-width="1" text-anchor="middle" font-family="'Space Grotesk', Impact, sans-serif" letter-spacing="2">
            ${state.sponsorText}
          </text>
        </g>
      ` : ''}

      ${state.model === 'jersey' && state.playerNumber ? `
        <text x="${asset.chestLogo.x}" y="${asset.chestLogo.y + 45}" font-size="20" font-weight="900" fill="${state.collarColor}" text-anchor="middle" font-family="'Space Grotesk', sans-serif">
          ${state.playerNumber}
        </text>
      ` : ''}

      ${logoFrontHtml}
    `;

    const backPersonalization = `
      ${state.playerName ? `
        <g filter="url(#embroideryShadow)">
          <text x="${asset.backName.x}" y="${asset.backName.y}" font-size="${asset.backName.font}" font-weight="900" fill="#ffffff" stroke="#000000" stroke-width="1.2" text-anchor="middle" font-family="'Space Grotesk', Impact, sans-serif" letter-spacing="3">
            ${state.playerName}
          </text>
        </g>
      ` : ''}

      ${state.playerNumber ? `
        <g filter="url(#embroideryShadow)">
          <text x="${asset.backNumber.x}" y="${asset.backNumber.y}" font-size="${asset.backNumber.font}" font-weight="900" fill="#ffffff" stroke="#000000" stroke-width="2.5" text-anchor="middle" font-family="'Space Grotesk', Impact, sans-serif">
            ${state.playerNumber}
          </text>
        </g>
      ` : ''}

      ${state.sponsorText ? `
        <text x="${asset.backSponsor.x}" y="${asset.backSponsor.y}" font-size="${asset.backSponsor.font}" font-weight="800" fill="${state.collarColor}" text-anchor="middle" font-family="'Space Grotesk', sans-serif" letter-spacing="2">
          ${state.sponsorText}
        </text>
      ` : ''}

      ${state.logoPos === 'back-center' ? logoBackHtml : ''}
    `;

    const dualLabels = isDual ? `
      <g opacity="0.85">
        <rect x="440" y="990" width="240" height="32" rx="8" fill="#0f172a" stroke="#334155" stroke-width="1.5"/>
        <text x="560" y="1011" font-size="12" font-weight="900" fill="#38bdf8" text-anchor="middle" font-family="'Space Grotesk', sans-serif" letter-spacing="2">
          &bull; TAMPAK DEPAN (FRONT) &bull;
        </text>

        <rect x="1240" y="990" width="240" height="32" rx="8" fill="#0f172a" stroke="#334155" stroke-width="1.5"/>
        <text x="1360" y="1011" font-size="12" font-weight="900" fill="#a855f7" text-anchor="middle" font-family="'Space Grotesk', sans-serif" letter-spacing="2">
          &bull; TAMPAK BELAKANG (BACK) &bull;
        </text>
      </g>
    ` : '';

    return `
      <svg id="mockup-svg-canvas" viewBox="${viewBox}" class="w-full h-full drop-shadow-2xl transition-all duration-300 select-none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="embroideryShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="1.5" dy="3.5" stdDeviation="2.5" flood-color="#020617" flood-opacity="0.85"/>
          </filter>
        </defs>

        <image href="${asset.src}" x="0" y="0" width="1920" height="1080" style="filter: ${filterStyle};" preserveAspectRatio="none"/>

        ${isDual ? (frontPersonalization + backPersonalization + dualLabels) : (isBack ? backPersonalization : frontPersonalization)}
      </svg>
    `;
  }

  function renderMerchandiseSvgModel() {
    const m = state.model;
    let content = '';

    if (m === 'tumbler') {
      content = `
        <g transform="translate(100, 35)">
          <rect x="40" y="20" width="120" height="35" rx="6" fill="${state.collarColor}" stroke="#0f172a" stroke-width="2"/>
          <rect x="55" y="12" width="90" height="12" rx="4" fill="#0f172a" stroke="#334155" stroke-width="1.5"/>
          <path d="M45 55 L40 340 C40 355 50 365 65 365 L135 365 C150 365 160 355 160 340 L155 55 Z" fill="${state.bodyColor}"/>
          <line x1="68" y1="65" x2="65" y2="350" stroke="#ffffff" stroke-width="8" stroke-opacity="0.32" stroke-linecap="round"/>
          <text x="100" y="220" font-size="14" font-weight="900" fill="#ffffff" text-anchor="middle" font-family="'Space Grotesk', sans-serif" letter-spacing="3" transform="rotate(-90 100 220)">
            ${state.sponsorText || 'ARMEY CUSTOM'}
          </text>
          <text x="100" y="335" font-size="11" font-weight="bold" fill="#cbd5e1" text-anchor="middle">
            ${state.playerName || 'Official Partner'}
          </text>
        </g>
      `;
    } else if (m === 'lanyard') {
      content = `
        <g transform="translate(70, 20)">
          <path d="M40 0 C40 90 120 160 125 180" fill="none" stroke="${state.bodyColor}" stroke-width="24" stroke-linecap="round"/>
          <path d="M220 0 C220 90 140 160 135 180" fill="none" stroke="${state.bodyColor}" stroke-width="24" stroke-linecap="round"/>
          <rect x="65" y="215" width="130" height="195" rx="10" fill="${state.collarColor}" stroke="#0f172a" stroke-width="2.5"/>
          <rect x="73" y="223" width="114" height="179" rx="6" fill="#ffffff"/>
          <rect x="73" y="223" width="114" height="38" rx="6" fill="${state.bodyColor}"/>
          <text x="130" y="246" font-size="10" font-weight="900" fill="#ffffff" text-anchor="middle">
            ${state.sponsorText || 'ARMEY CUSTOM'}
          </text>
          <text x="130" y="345" font-size="12" font-weight="900" fill="#0f172a" text-anchor="middle">
            ${state.playerName || 'RIZKY PRATAMA'}
          </text>
        </g>
      `;
    } else if (m === 'notebook') {
      content = `
        <g transform="translate(85, 45)">
          <rect x="20" y="10" width="180" height="340" rx="10" fill="${state.bodyColor}" stroke="#0f172a" stroke-width="2"/>
          <rect x="175" y="10" width="15" height="340" fill="${state.collarColor}" opacity="0.9"/>
          <text x="110" y="215" font-size="14" font-weight="900" fill="#f59e0b" text-anchor="middle" letter-spacing="3">
            ${state.sponsorText || 'AGENDA KERJA'}
          </text>
          <text x="110" y="295" font-size="10" font-weight="bold" fill="#cbd5e1" text-anchor="middle">
            ${state.playerName || 'PT ARMEY DIGITAMA NUSANTARA'}
          </text>
        </g>
      `;
    }

    return `
      <svg id="mockup-svg-canvas" viewBox="0 0 400 460" class="w-full h-full drop-shadow-2xl select-none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="200" cy="432" rx="145" ry="16" fill="#020617" opacity="0.65"/>
        ${content}
      </svg>
    `;
  }

  // =========================================================================
  // 6. THREE.JS WEBGL 3D ENGINE (KHUSUS KAOS & JERSEY YANG SUDAH ADA 3D MODEL)
  // =========================================================================
  let webglApp = {
    isInit: false,
    scene: null,
    camera: null,
    renderer: null,
    controls: null,
    currentMeshGroup: null,
    animFrameId: null
  };

  let cached3DShirtModel = null;

  function initThreeJsEngine() {
    if (typeof THREE === 'undefined') return;

    const container = document.getElementById('mockup-stage-wrapper');
    if (!container) return;

    container.innerHTML = '';

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 400;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0, 4.6);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.id = 'three-canvas-stage';
    renderer.domElement.className = 'w-full h-full cursor-grab active:cursor-grabbing drop-shadow-2xl outline-none select-none';
    container.appendChild(renderer.domElement);

    let controls = null;
    if (typeof THREE.OrbitControls !== 'undefined') {
      controls = new THREE.OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
      controls.enablePan = false;
      controls.minDistance = 2.5;
      controls.maxDistance = 6.5;
      controls.autoRotate = state.isAutoSpin;
      controls.autoRotateSpeed = 2.5;

      controls.addEventListener('change', () => {
        const azimuth = controls.getAzimuthalAngle();
        let deg = ((-azimuth * 180 / Math.PI) % 360 + 360) % 360;
        state.angle = deg;
        const angleDisplay = document.getElementById('customizer-angle-display');
        const angleSlider = document.getElementById('customizer-angle-slider');
        if (angleDisplay) angleDisplay.textContent = `${Math.round(deg)}°`;
        if (angleSlider) angleSlider.value = Math.round(deg);
      });
    }

    // Balanced 360° Studio Lighting (Pencahayaan studio merata depan-belakang tanpa area hitam)
    const ambLight = new THREE.AmbientLight(0xffffff, 0.95);
    scene.add(ambLight);

    // Front Key Light
    const frontLight = new THREE.DirectionalLight(0xffffff, 1.1);
    frontLight.position.set(3, 4, 4);
    scene.add(frontLight);

    // Back Key Light (Menerangi bagian belakang agar tampak bersih, cerah & tidak gelap saat diputar 360°)
    const backLight = new THREE.DirectionalLight(0xffffff, 1.05);
    backLight.position.set(-3, 4, -4);
    scene.add(backLight);

    // Side Fill Lights
    const leftLight = new THREE.DirectionalLight(0xf1f5f9, 0.6);
    leftLight.position.set(-4, 2, 0);
    scene.add(leftLight);

    const rightLight = new THREE.DirectionalLight(0xf1f5f9, 0.6);
    rightLight.position.set(4, 2, 0);
    scene.add(rightLight);

    // Top Soft Light
    const topLight = new THREE.DirectionalLight(0xffffff, 0.5);
    topLight.position.set(0, 5, 0);
    scene.add(topLight);

    webglApp = {
      isInit: true,
      scene,
      camera,
      renderer,
      controls,
      currentMeshGroup: null,
      animFrameId: null
    };

    function animate() {
      webglApp.animFrameId = requestAnimationFrame(animate);
      if (webglApp.controls) webglApp.controls.update();
      renderer.render(scene, camera);
    }
    animate();

    loadOrBuild3DModel();
  }

  function loadOrBuild3DModel() {
    if (!webglApp.isInit || !webglApp.scene) return;

    if (webglApp.currentMeshGroup) {
      webglApp.scene.remove(webglApp.currentMeshGroup);
      webglApp.currentMeshGroup = null;
    }

    // 1. MERCHANDISE 3D
    if (state.model === 'tumbler') {
      const group = buildTumbler3DModel();
      apply3DGroupToScene(group);
      return;
    }
    if (state.model === 'notebook') {
      const group = buildNotebook3DModel();
      apply3DGroupToScene(group);
      return;
    }
    if (state.model === 'lanyard') {
      const group = buildLanyard3DModel();
      apply3DGroupToScene(group);
      return;
    }

    // 2. APPAREL & GARMEN 3D (KAOS, JERSEY, POLO, PDH, ALMAMATER, ROMPI, JAKET, HOODIE)
    if (cached3DShirtModel) {
      const group = buildApparel3DModel(state.model, cached3DShirtModel);
      apply3DGroupToScene(group);
    } else if (typeof THREE.GLTFLoader !== 'undefined') {
      const loader = new THREE.GLTFLoader();
      loader.load('models/3d/shirt_baked.glb', (gltf) => {
        cached3DShirtModel = gltf.scene;
        const group = buildApparel3DModel(state.model, gltf.scene);
        apply3DGroupToScene(group);
      }, undefined, (err) => {
        console.warn('Menggunakan model 3D prosedural:', err);
        const group = buildApparel3DModel(state.model, null);
        apply3DGroupToScene(group);
      });
    } else {
      const group = buildApparel3DModel(state.model, null);
      apply3DGroupToScene(group);
    }
  }

  function apply3DGroupToScene(group) {
    if (!webglApp.isInit || !webglApp.scene) return;
    if (webglApp.currentMeshGroup) {
      webglApp.scene.remove(webglApp.currentMeshGroup);
    }
    webglApp.scene.add(group);
    webglApp.currentMeshGroup = group;
  }

  // --- BUILDER MERCHANDISE 3D ---
  function buildTumbler3DModel() {
    const group = new THREE.Group();
    const bodyGeo = new THREE.CylinderGeometry(0.72, 0.65, 2.7, 48);
    const bodyMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(state.bodyColor),
      roughness: 0.22,
      metalness: 0.85
    });
    const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
    bodyMesh.castShadow = true;
    group.add(bodyMesh);

    // Bottom Rim Chrome
    const rimGeo = new THREE.CylinderGeometry(0.66, 0.66, 0.18, 48);
    const rimMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.1,
      metalness: 0.95
    });
    const rimMesh = new THREE.Mesh(rimGeo, rimMat);
    rimMesh.position.y = -1.35;
    group.add(rimMesh);

    // Lid
    const lidGeo = new THREE.CylinderGeometry(0.76, 0.74, 0.45, 48);
    const lidMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(state.collarColor),
      roughness: 0.35,
      metalness: 0.45
    });
    const lidMesh = new THREE.Mesh(lidGeo, lidMat);
    lidMesh.position.y = 1.5;
    lidMesh.castShadow = true;
    group.add(lidMesh);

    // Carry ring handle
    const handleGeo = new THREE.TorusGeometry(0.24, 0.05, 12, 24);
    const handleMesh = new THREE.Mesh(handleGeo, rimMat);
    handleMesh.position.set(0, 1.8, 0);
    handleMesh.rotation.x = Math.PI / 2;
    group.add(handleMesh);

    group.position.y = -0.15;
    return group;
  }

  function buildNotebook3DModel() {
    const group = new THREE.Group();
    // Hardcover Front & Back
    const coverGeo = new THREE.BoxGeometry(1.6, 2.3, 0.08);
    const coverMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(state.bodyColor),
      roughness: 0.55,
      metalness: 0.05
    });
    const frontCover = new THREE.Mesh(coverGeo, coverMat);
    frontCover.position.z = 0.12;
    frontCover.castShadow = true;
    group.add(frontCover);

    const backCover = new THREE.Mesh(coverGeo, coverMat);
    backCover.position.z = -0.12;
    backCover.castShadow = true;
    group.add(backCover);

    // Spine
    const spineGeo = new THREE.CylinderGeometry(0.14, 0.14, 2.3, 16, 1, false, Math.PI * 0.5, Math.PI);
    const spineMesh = new THREE.Mesh(spineGeo, coverMat);
    spineMesh.position.set(-0.8, 0, 0);
    spineMesh.rotation.y = Math.PI;
    group.add(spineMesh);

    // Paper Block with gilded gold edges
    const paperGeo = new THREE.BoxGeometry(1.5, 2.2, 0.20);
    const paperMat = new THREE.MeshStandardMaterial({
      color: 0xfae8b2,
      roughness: 0.4,
      metalness: 0.6
    });
    const paperMesh = new THREE.Mesh(paperGeo, paperMat);
    paperMesh.position.x = 0.03;
    group.add(paperMesh);

    // Elastic Closure Band
    const bandGeo = new THREE.BoxGeometry(0.08, 2.34, 0.02);
    const bandMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(state.collarColor),
      roughness: 0.7,
      metalness: 0.1
    });
    const bandMesh = new THREE.Mesh(bandGeo, bandMat);
    bandMesh.position.set(0.55, 0, 0.17);
    group.add(bandMesh);

    // Bookmark Ribbon
    const ribbonGeo = new THREE.BoxGeometry(0.05, 1.2, 0.015);
    const ribbonMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(state.accentColor || '#ffffff'),
      roughness: 0.5
    });
    const ribbonMesh = new THREE.Mesh(ribbonGeo, ribbonMat);
    ribbonMesh.position.set(0.1, -0.9, 0.14);
    group.add(ribbonMesh);

    group.position.set(0, 0, 0);
    return group;
  }

  function buildLanyard3DModel() {
    const group = new THREE.Group();
    // Sublimation Strap Ribbon
    const strapGeo = new THREE.TorusGeometry(0.75, 0.045, 12, 48);
    const strapMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(state.bodyColor),
      roughness: 0.65,
      metalness: 0.05
    });
    const strapMesh = new THREE.Mesh(strapGeo, strapMat);
    strapMesh.scale.set(0.85, 1.85, 0.6);
    strapMesh.position.set(0, 0.6, 0);
    strapMesh.castShadow = true;
    group.add(strapMesh);

    // Metal Trigger Swivel Clasp
    const claspMat = new THREE.MeshStandardMaterial({
      color: 0xd1d5db,
      metalness: 0.95,
      roughness: 0.15
    });
    const claspGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.22, 16);
    const claspMesh = new THREE.Mesh(claspGeo, claspMat);
    claspMesh.position.set(0, -0.42, 0);
    group.add(claspMesh);

    const ringGeo = new THREE.TorusGeometry(0.10, 0.02, 8, 20);
    const ringMesh = new THREE.Mesh(ringGeo, claspMat);
    ringMesh.position.set(0, -0.55, 0);
    group.add(ringMesh);

    // Acrylic ID Card Holder
    const holderGeo = new THREE.BoxGeometry(0.95, 1.45, 0.04);
    const holderMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.12,
      metalness: 0.1,
      transparent: true,
      opacity: 0.65
    });
    const holderMesh = new THREE.Mesh(holderGeo, holderMat);
    holderMesh.position.set(0, -1.25, 0);
    holderMesh.castShadow = true;
    group.add(holderMesh);

    // ID Card Insert Inside Holder
    const cardGeo = new THREE.BoxGeometry(0.85, 1.35, 0.01);
    const cardMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(state.collarColor),
      roughness: 0.5,
      metalness: 0.1
    });
    const cardMesh = new THREE.Mesh(cardGeo, cardMat);
    cardMesh.position.set(0, -1.25, 0.005);
    group.add(cardMesh);

    group.position.set(0, 0.2, 0);
    return group;
  }

  // --- BUILDER APPAREL & GARMEN 3D LENGKAP ---
  function buildApparel3DModel(modelKey, baseGltfScene) {
    const root = new THREE.Group();

    // Sesuaikan sifat fisik bahan kain master ERP
    let fabricRoughness = 0.72;
    let fabricMetalness = 0.04;
    if (modelKey === 'jersey') {
      fabricRoughness = 0.40;
      fabricMetalness = 0.14;
    } else if (modelKey === 'kaos') {
      fabricRoughness = 0.76;
      fabricMetalness = 0.02;
    } else if (modelKey === 'polo') {
      fabricRoughness = 0.72;
      fabricMetalness = 0.02;
    } else if (modelKey === 'pdh') {
      fabricRoughness = 0.82;
      fabricMetalness = 0.02;
    } else if (modelKey === 'almamater') {
      fabricRoughness = 0.58;
      fabricMetalness = 0.06;
    } else if (modelKey === 'rompi') {
      fabricRoughness = 0.84;
      fabricMetalness = 0.02;
    } else if (modelKey === 'jaket') {
      fabricRoughness = 0.36;
      fabricMetalness = 0.16;
    } else if (modelKey === 'hoodie') {
      fabricRoughness = 0.92;
      fabricMetalness = 0.01;
    }

    const garmentMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(state.bodyColor),
      roughness: fabricRoughness,
      metalness: fabricMetalness
    });

    const shirtContainer = new THREE.Group();

    if (baseGltfScene) {
      const cloned = baseGltfScene.clone();
      cloned.traverse((child) => {
        if (child.isMesh) {
          const origMat = child.material;
          const mat = garmentMat.clone();
          if (origMat && origMat.normalMap) {
            mat.normalMap = origMat.normalMap;
            mat.normalScale = new THREE.Vector2(1.2, 1.2);
          }
          child.castShadow = false;
          child.receiveShadow = false;
          child.material = mat;
        }
      });
      shirtContainer.add(cloned);
    } else {
      // Model torso parametrik jika GLB belum siap
      const torsoGeo = new THREE.CylinderGeometry(0.24, 0.20, 0.60, 32);
      const torsoMesh = new THREE.Mesh(torsoGeo, garmentMat);
      torsoMesh.position.y = -0.05;
      torsoMesh.castShadow = true;
      shirtContainer.add(torsoMesh);

      const chestGeo = new THREE.SphereGeometry(0.25, 32, 16);
      const chestMesh = new THREE.Mesh(chestGeo, garmentMat);
      chestMesh.position.set(0, 0.12, 0);
      chestMesh.scale.set(1.1, 0.65, 0.85);
      shirtContainer.add(chestMesh);

      const armGeo = new THREE.CylinderGeometry(0.08, 0.07, 0.35, 24);
      const leftArm = new THREE.Mesh(armGeo, garmentMat);
      leftArm.position.set(-0.25, 0.08, 0);
      leftArm.rotation.z = 0.45;
      shirtContainer.add(leftArm);

      const rightArm = new THREE.Mesh(armGeo, garmentMat);
      rightArm.position.set(0.25, 0.08, 0);
      rightArm.rotation.z = -0.45;
      shirtContainer.add(rightArm);
    }

    // Material aksesoris 3D
    const collarMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(state.collarColor),
      roughness: fabricRoughness,
      metalness: fabricMetalness
    });
    const accentMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(state.accentColor || '#ffffff'),
      roughness: fabricRoughness,
      metalness: fabricMetalness
    });
    const pearlButtonMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.3,
      metalness: 0.4
    });
    const goldButtonMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      metalness: 0.9,
      roughness: 0.18
    });
    const chromeZipMat = new THREE.MeshStandardMaterial({
      color: 0xcccccc,
      metalness: 0.95,
      roughness: 0.15
    });

    const accGroup = new THREE.Group();

    if (modelKey === 'pdh') {
      // 1. Kerah Kemeja (Stand Collar & Pointed Wings)
      const collarBand = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.12, 0.04, 32), garmentMat);
      collarBand.position.set(0, 0.22, -0.01);
      accGroup.add(collarBand);

      const leftCollarPoint = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.07, 0.014), collarMat);
      leftCollarPoint.position.set(-0.065, 0.18, 0.065);
      leftCollarPoint.rotation.set(0.25, 0.1, -0.35);
      accGroup.add(leftCollarPoint);

      const rightCollarPoint = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.07, 0.014), collarMat);
      rightCollarPoint.position.set(0.065, 0.18, 0.065);
      rightCollarPoint.rotation.set(0.25, -0.1, 0.35);
      accGroup.add(rightCollarPoint);

      // 2. Lidah Pangkat Pundak (Epaulettes)
      const epauletteGeo = new THREE.BoxGeometry(0.06, 0.016, 0.16);
      const epauletteBtnGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.012, 16);

      const leftEp = new THREE.Mesh(epauletteGeo, garmentMat);
      leftEp.position.set(-0.19, 0.225, -0.01);
      leftEp.rotation.set(0, 0, -0.12);
      accGroup.add(leftEp);
      const leftEpBtn = new THREE.Mesh(epauletteBtnGeo, pearlButtonMat);
      leftEpBtn.position.set(-0.14, 0.235, 0.01);
      accGroup.add(leftEpBtn);

      const rightEp = new THREE.Mesh(epauletteGeo, garmentMat);
      rightEp.position.set(0.19, 0.225, -0.01);
      rightEp.rotation.set(0, 0, 0.12);
      accGroup.add(rightEp);
      const rightEpBtn = new THREE.Mesh(epauletteBtnGeo, pearlButtonMat);
      rightEpBtn.position.set(0.14, 0.235, 0.01);
      accGroup.add(rightEpBtn);

      // 3. 2 Saku Dada Berpenutup Flap Kancing
      const pocketBodyGeo = new THREE.BoxGeometry(0.11, 0.12, 0.018);
      const pocketFlapGeo = new THREE.BoxGeometry(0.115, 0.035, 0.022);
      const pocketBtnGeo = new THREE.CylinderGeometry(0.006, 0.006, 0.01, 16);

      const leftPocket = new THREE.Mesh(pocketBodyGeo, garmentMat);
      leftPocket.position.set(-0.11, 0.08, 0.08);
      accGroup.add(leftPocket);
      const leftFlap = new THREE.Mesh(pocketFlapGeo, garmentMat);
      leftFlap.position.set(-0.11, 0.14, 0.083);
      accGroup.add(leftFlap);
      const leftPocketBtn = new THREE.Mesh(pocketBtnGeo, pearlButtonMat);
      leftPocketBtn.position.set(-0.11, 0.13, 0.095);
      leftPocketBtn.rotation.x = Math.PI / 2;
      accGroup.add(leftPocketBtn);

      const rightPocket = new THREE.Mesh(pocketBodyGeo, garmentMat);
      rightPocket.position.set(0.11, 0.08, 0.08);
      accGroup.add(rightPocket);
      const rightFlap = new THREE.Mesh(pocketFlapGeo, garmentMat);
      rightFlap.position.set(0.11, 0.14, 0.083);
      accGroup.add(rightFlap);
      const rightPocketBtn = new THREE.Mesh(pocketBtnGeo, pearlButtonMat);
      rightPocketBtn.position.set(0.11, 0.13, 0.095);
      rightPocketBtn.rotation.x = Math.PI / 2;
      accGroup.add(rightPocketBtn);

      // 4. Placket Kancing Tengah & 5 Kancing
      const placket = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.54, 0.012), collarMat);
      placket.position.set(0, -0.06, 0.08);
      accGroup.add(placket);

      [0.17, 0.07, -0.03, -0.13, -0.23].forEach(y => {
        const btn = new THREE.Mesh(pocketBtnGeo, pearlButtonMat);
        btn.position.set(0, y, 0.088);
        btn.rotation.x = Math.PI / 2;
        accGroup.add(btn);
      });

    } else if (modelKey === 'almamater') {
      // Jas Almamater Formal Blazer
      const innerShirtMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6 });

      const leftLapel = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.28, 0.018), garmentMat);
      leftLapel.position.set(-0.075, 0.08, 0.08);
      leftLapel.rotation.set(0.1, 0.12, -0.22);
      accGroup.add(leftLapel);

      const rightLapel = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.28, 0.018), garmentMat);
      rightLapel.position.set(0.075, 0.08, 0.08);
      rightLapel.rotation.set(0.1, -0.12, 0.22);
      accGroup.add(rightLapel);

      // Dalaman kemeja putih & dasi formal
      const innerShirt = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.16, 0.01), innerShirtMat);
      innerShirt.position.set(0, 0.15, 0.072);
      accGroup.add(innerShirt);

      const tieMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(state.collarColor), roughness: 0.45 });
      const tie = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.24, 0.015), tieMat);
      tie.position.set(0, 0.08, 0.077);
      accGroup.add(tie);

      // 2 Kancing Kuningan Jas
      const brassBtnGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.012, 16);
      const bBtn1 = new THREE.Mesh(brassBtnGeo, goldButtonMat);
      bBtn1.position.set(0, -0.06, 0.086);
      bBtn1.rotation.x = Math.PI / 2;
      accGroup.add(bBtn1);

      const bBtn2 = new THREE.Mesh(brassBtnGeo, goldButtonMat);
      bBtn2.position.set(0, -0.16, 0.086);
      bBtn2.rotation.x = Math.PI / 2;
      accGroup.add(bBtn2);

      // Saku paspol & pocket square
      const weltPocket = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.018, 0.015), garmentMat);
      weltPocket.position.set(-0.11, 0.10, 0.082);
      accGroup.add(weltPocket);

      const sq = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.02, 0.008), innerShirtMat);
      sq.position.set(-0.11, 0.115, 0.083);
      accGroup.add(sq);

      // Saku flap bawah
      const lowerFlapGeo = new THREE.BoxGeometry(0.12, 0.03, 0.018);
      const leftLower = new THREE.Mesh(lowerFlapGeo, garmentMat);
      leftLower.position.set(-0.12, -0.18, 0.082);
      accGroup.add(leftLower);

      const rightLower = new THREE.Mesh(lowerFlapGeo, garmentMat);
      rightLower.position.set(0.12, -0.18, 0.082);
      accGroup.add(rightLower);

    } else if (modelKey === 'rompi') {
      // Rompi Safety K3 Tactical
      const limeMat = new THREE.MeshStandardMaterial({ color: 0x84cc16, roughness: 0.5 });
      const reflectiveMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        metalness: 0.95,
        roughness: 0.08,
        emissive: 0xffffff,
        emissiveIntensity: 0.55
      });

      // Pita Reflektor Dada
      const upperLime = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.045, 0.22), limeMat);
      upperLime.position.set(0, 0.02, 0);
      accGroup.add(upperLime);
      const upperRefl = new THREE.Mesh(new THREE.BoxGeometry(0.462, 0.025, 0.222), reflectiveMat);
      upperRefl.position.set(0, 0.02, 0);
      accGroup.add(upperRefl);

      // Pita Reflektor Pinggang
      const lowerLime = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.045, 0.20), limeMat);
      lowerLime.position.set(0, -0.18, 0);
      accGroup.add(lowerLime);
      const lowerRefl = new THREE.Mesh(new THREE.BoxGeometry(0.442, 0.025, 0.202), reflectiveMat);
      lowerRefl.position.set(0, -0.18, 0);
      accGroup.add(lowerRefl);

      // Pita Selempang Pundak Vertikal
      const leftShoulderRefl = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.45, 0.24), reflectiveMat);
      leftShoulderRefl.position.set(-0.11, 0.08, 0);
      accGroup.add(leftShoulderRefl);

      const rightShoulderRefl = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.45, 0.24), reflectiveMat);
      rightShoulderRefl.position.set(0.11, 0.08, 0);
      accGroup.add(rightShoulderRefl);

      // Resleting Tengah K3
      const vestZip = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.54, 0.015), chromeZipMat);
      vestZip.position.set(0, -0.06, 0.084);
      accGroup.add(vestZip);

      // Saku Radio HT & ID Badge
      const radioPocket = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.10, 0.025), garmentMat);
      radioPocket.position.set(-0.11, 0.12, 0.085);
      accGroup.add(radioPocket);

      const idPocket = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.10, 0.015), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.7 }));
      idPocket.position.set(0.11, 0.12, 0.085);
      accGroup.add(idPocket);

      // Saku Cargo Bawah
      const cargoGeo = new THREE.BoxGeometry(0.11, 0.11, 0.025);
      const leftCargo = new THREE.Mesh(cargoGeo, garmentMat);
      leftCargo.position.set(-0.11, -0.09, 0.085);
      accGroup.add(leftCargo);
      const rightCargo = new THREE.Mesh(cargoGeo, garmentMat);
      rightCargo.position.set(0.11, -0.09, 0.085);
      accGroup.add(rightCargo);

    } else if (modelKey === 'jaket') {
      // Jaket Parasut Windbreaker
      const stormCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.128, 0.13, 0.075, 32), collarMat);
      stormCollar.position.set(0, 0.23, 0);
      accGroup.add(stormCollar);

      const frontZip = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.58, 0.015), chromeZipMat);
      frontZip.position.set(0, -0.05, 0.082);
      accGroup.add(frontZip);

      const puller = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.03, 0.018), chromeZipMat);
      puller.position.set(0, 0.12, 0.092);
      accGroup.add(puller);

      const slantZipGeo = new THREE.BoxGeometry(0.09, 0.014, 0.012);
      const leftSlant = new THREE.Mesh(slantZipGeo, chromeZipMat);
      leftSlant.position.set(-0.13, -0.16, 0.082);
      leftSlant.rotation.z = 0.35;
      accGroup.add(leftSlant);

      const rightSlant = new THREE.Mesh(slantZipGeo, chromeZipMat);
      rightSlant.position.set(0.13, -0.16, 0.082);
      rightSlant.rotation.z = -0.35;
      accGroup.add(rightSlant);

      const ribHem = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.05, 32), collarMat);
      ribHem.position.set(0, -0.34, 0);
      accGroup.add(ribHem);

    } else if (modelKey === 'hoodie') {
      // Jaket Hoodie Fleece
      const hoodGeo = new THREE.TorusGeometry(0.15, 0.07, 16, 32);
      const hood = new THREE.Mesh(hoodGeo, garmentMat);
      hood.position.set(0, 0.20, -0.06);
      hood.rotation.set(0.55, 0, 0);
      accGroup.add(hood);

      const cordGeo = new THREE.CylinderGeometry(0.005, 0.005, 0.22, 12);
      const agletGeo = new THREE.CylinderGeometry(0.006, 0.006, 0.025, 12);
      const cordMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5 });

      const leftCord = new THREE.Mesh(cordGeo, cordMat);
      leftCord.position.set(-0.04, 0.07, 0.086);
      accGroup.add(leftCord);
      const leftAglet = new THREE.Mesh(agletGeo, chromeZipMat);
      leftAglet.position.set(-0.04, -0.05, 0.086);
      accGroup.add(leftAglet);

      const rightCord = new THREE.Mesh(cordGeo, cordMat);
      rightCord.position.set(0.04, 0.07, 0.086);
      accGroup.add(rightCord);
      const rightAglet = new THREE.Mesh(agletGeo, chromeZipMat);
      rightAglet.position.set(0.04, -0.05, 0.086);
      accGroup.add(rightAglet);

      // Saku kangguru
      const pouch = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.15, 0.025), garmentMat);
      pouch.position.set(0, -0.16, 0.085);
      accGroup.add(pouch);

      const fleeceRib = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.06, 32), collarMat);
      fleeceRib.position.set(0, -0.34, 0);
      accGroup.add(fleeceRib);

    } else if (modelKey === 'polo') {
      // Polo Shirt
      const poloCollarBand = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.12, 0.035, 32), collarMat);
      poloCollarBand.position.set(0, 0.22, -0.01);
      accGroup.add(poloCollarBand);

      const leftSpread = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.065, 0.014), collarMat);
      leftSpread.position.set(-0.06, 0.18, 0.068);
      leftSpread.rotation.set(0.25, 0.1, -0.32);
      accGroup.add(leftSpread);

      const rightSpread = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.065, 0.014), collarMat);
      rightSpread.position.set(0.06, 0.18, 0.068);
      rightSpread.rotation.set(0.25, -0.1, 0.32);
      accGroup.add(rightSpread);

      const placket = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.18, 0.014), collarMat);
      placket.position.set(0, 0.11, 0.082);
      accGroup.add(placket);

      const pBtnGeo = new THREE.CylinderGeometry(0.007, 0.007, 0.01, 16);
      const pBtn1 = new THREE.Mesh(pBtnGeo, pearlButtonMat);
      pBtn1.position.set(0, 0.15, 0.09);
      pBtn1.rotation.x = Math.PI / 2;
      accGroup.add(pBtn1);

      const pBtn2 = new THREE.Mesh(pBtnGeo, pearlButtonMat);
      pBtn2.position.set(0, 0.07, 0.09);
      pBtn2.rotation.x = Math.PI / 2;
      accGroup.add(pBtn2);

    } else if (modelKey === 'kaos') {
      // Kaos Distro Crewneck Rib
      const ribNeck = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.016, 16, 32), collarMat);
      ribNeck.position.set(0, 0.21, -0.01);
      ribNeck.rotation.x = Math.PI / 2;
      accGroup.add(ribNeck);

    } else if (modelKey === 'jersey') {
      // Jersey Sublimasi Sport Trim & Flank Stripes
      const vNeckL = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.08, 0.012), collarMat);
      vNeckL.position.set(-0.035, 0.18, 0.07);
      vNeckL.rotation.z = -0.45;
      accGroup.add(vNeckL);

      const vNeckR = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.08, 0.012), collarMat);
      vNeckR.position.set(0.035, 0.18, 0.07);
      vNeckR.rotation.z = 0.45;
      accGroup.add(vNeckR);

      const flankL = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.45, 0.015), accentMat);
      flankL.position.set(-0.21, -0.08, 0.05);
      accGroup.add(flankL);

      const flankR = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.45, 0.015), accentMat);
      flankR.position.set(0.21, -0.08, 0.05);
      accGroup.add(flankR);
    }

    // Gabungkan aksesoris ke dalam container garmen
    shirtContainer.add(accGroup);

    // Skala & centering agar selalu pas di viewport kamera
    shirtContainer.scale.set(1.85, 1.85, 1.85);
    shirtContainer.position.set(0, -0.32, 0);
    root.add(shirtContainer);

    return root;
  }

  // =========================================================================
  // 7. ORCHESTRATOR & SYNC
  // =========================================================================
  function updateStudioStage() {
    const container = document.getElementById('mockup-stage-wrapper');
    if (!container) return;

    if (state.engineMode === 'webgl' && typeof THREE !== 'undefined') {
      if (!webglApp.isInit) {
        initThreeJsEngine();
      } else {
        loadOrBuild3DModel();
      }
    } else {
      // Photo Mode (100% Foto Studio Garmen Asli)
      if (webglApp.animFrameId) {
        cancelAnimationFrame(webglApp.animFrameId);
        webglApp.animFrameId = null;
      }
      webglApp.isInit = false;
      container.innerHTML = renderPhotoStudioMockup();
    }

    const containerInner = document.getElementById('mockup-stage-3d-inner');
    if (containerInner && state.engineMode === 'photo') {
      if (state.view === 'dual') {
        containerInner.style.transform = 'none';
      } else {
        const normAngle = ((state.angle % 360) + 360) % 360;
        const tiltAngle = (normAngle > 180 ? normAngle - 360 : normAngle) * 0.12;
        containerInner.style.transform = `perspective(1000px) rotateY(${tiltAngle}deg)`;
      }
    }

    updateProductMasterInfo();
    updateAngleButtonsUI();
  }

  function updateEngineUI() {
    const btnPhoto = document.getElementById('btn-engine-photo');
    const btnWebgl = document.getElementById('btn-engine-webgl');

    if (btnPhoto && btnWebgl) {
      const isPhoto = state.engineMode === 'photo';

      btnPhoto.className = isPhoto
        ? 'px-3 py-1.5 rounded-xl text-xs font-extrabold transition flex items-center gap-1.5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-xs cursor-pointer border border-purple-400/50'
        : 'px-3 py-1.5 rounded-xl text-xs font-extrabold transition flex items-center gap-1.5 bg-slate-800 text-slate-300 hover:text-white cursor-pointer border border-slate-700';

      btnWebgl.innerHTML = '<i data-lucide="box" class="w-3.5 h-3.5 text-purple-400"></i><span>3D WebGL (Orbit Bebas)</span>';
      btnWebgl.className = !isPhoto
        ? 'px-3 py-1.5 rounded-xl text-xs font-extrabold transition flex items-center gap-1.5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-xs cursor-pointer border border-purple-400/50'
        : 'px-3 py-1.5 rounded-xl text-xs font-extrabold transition flex items-center gap-1.5 bg-slate-800 text-slate-300 hover:text-white cursor-pointer border border-slate-700';
    }
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }

  function updateAngleButtonsUI() {
    const angleText = document.getElementById('customizer-angle-display');
    const sliderInput = document.getElementById('customizer-angle-slider');
    if (angleText) angleText.textContent = state.view === 'dual' ? 'DUAL VIEW' : `${Math.round(state.angle)}°`;
    if (sliderInput && state.view !== 'dual') sliderInput.value = Math.round(state.angle);

    document.querySelectorAll('.view-angle-btn').forEach(btn => {
      const v = btn.getAttribute('data-view');
      const isActive = v === state.view;
      btn.classList.toggle('bg-purple-600', isActive);
      btn.classList.toggle('text-white', isActive);
      btn.classList.toggle('border-purple-400', isActive);
      btn.classList.toggle('bg-slate-800', !isActive);
      btn.classList.toggle('text-slate-300', !isActive);
    });
  }

  function updateProductMasterInfo() {
    const p = MASTER_3D_PRODUCTS[state.model] || MASTER_3D_PRODUCTS.jersey;
    const badgeEl = document.getElementById('customizer-model-badge');
    const nameEl = document.getElementById('mockup-info-name');
    const matEl = document.getElementById('mockup-info-material');
    const priceEl = document.getElementById('mockup-info-price');
    const moqEl = document.getElementById('mockup-info-moq');
    const leadEl = document.getElementById('mockup-info-lead');
    const descEl = document.getElementById('mockup-info-desc');

    const modeTag = state.engineMode === 'photo' ? 'FOTO STUDIO ASLI KATALOG' : '3D WEBGL (ORBIT BEBAS)';
    if (badgeEl) badgeEl.innerHTML = `<span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span> ${p.name} (${modeTag})`;
    if (nameEl) nameEl.textContent = p.name;
    if (matEl) matEl.textContent = p.material;
    if (priceEl) priceEl.textContent = p.price;
    if (moqEl) moqEl.textContent = p.moq;
    if (leadEl) leadEl.textContent = p.leadTime;
    if (descEl) descEl.textContent = p.desc;
  }

  // =========================================================================
  // 8. PUBLIC API CONTROLS
  // =========================================================================
  window.setStudioEngineMode = function (mode) {
    state.engineMode = (mode === 'webgl') ? 'webgl' : 'photo';
    updateEngineUI();
    updateStudioStage();
  };

  window.setCustomizerModel = function (modelKey) {
    if (!MASTER_3D_PRODUCTS[modelKey]) return;
    state.model = modelKey;

    document.querySelectorAll('.customizer-model-btn').forEach(btn => {
      const isTarget = btn.id === `cmod-${modelKey}`;
      btn.classList.toggle('active', isTarget);
      btn.classList.toggle('bg-purple-600', isTarget);
      btn.classList.toggle('text-white', isTarget);
      btn.classList.toggle('border-purple-400/50', isTarget);
      btn.classList.toggle('bg-slate-900', !isTarget);
      btn.classList.toggle('text-slate-300', !isTarget);
      const icon = btn.querySelector('i');
      if (icon) icon.classList.toggle('opacity-0', !isTarget);
    });

    const customTextRow = document.getElementById('customizer-jersey-text-row');
    if (customTextRow) {
      customTextRow.classList.toggle('hidden', state.model === 'tumbler' || state.model === 'lanyard' || state.model === 'notebook');
    }

    updateEngineUI();
    updateStudioStage();
  };

  window.setCustomizerPartColor = function (part, hex, label) {
    if (part === 'body') {
      state.bodyColor = hex;
      state.bodyLabel = label;
      const lbl = document.getElementById('label-body-color');
      if (lbl) lbl.textContent = label;
    } else if (part === 'collar') {
      state.collarColor = hex;
      state.collarLabel = label;
      const lbl = document.getElementById('label-collar-color');
      if (lbl) lbl.textContent = label;
    }

    if (state.engineMode === 'webgl') {
      loadOrBuild3DModel();
    } else {
      updateStudioStage();
    }
  };

  window.setCustomizerPattern = function (patKey) {
    state.pattern = patKey;
    document.querySelectorAll('.pattern-select-btn').forEach(btn => {
      const isTarget = btn.getAttribute('data-pattern') === patKey;
      btn.classList.toggle('bg-purple-600', isTarget);
      btn.classList.toggle('text-white', isTarget);
      btn.classList.toggle('bg-slate-800', !isTarget);
    });
    updateStudioStage();
  };

  window.onCustomizerPlayerNameChange = function (val) {
    state.playerName = val.toUpperCase();
    updateStudioStage();
  };

  window.onCustomizerPlayerNumberChange = function (val) {
    state.playerNumber = val;
    updateStudioStage();
  };

  window.onCustomizerSponsorTextChange = function (val) {
    state.sponsorText = val;
    updateStudioStage();
  };

  window.setCustomizerViewAngle = function (angleDeg, viewName) {
    state.angle = angleDeg;
    state.view = viewName;

    if (state.engineMode === 'webgl' && webglApp.controls) {
      const rad = -(angleDeg * Math.PI / 180);
      const dist = webglApp.camera.position.length();
      webglApp.camera.position.x = Math.sin(rad) * dist;
      webglApp.camera.position.z = Math.cos(rad) * dist;
      webglApp.camera.position.y = 0;
      webglApp.controls.update();
    } else {
      updateStudioStage();
    }
    updateAngleButtonsUI();
  };

  window.setCustomizerDualView = function () {
    state.view = 'dual';
    state.engineMode = 'photo';
    updateEngineUI();
    updateStudioStage();
  };

  window.onCustomizerSliderRotate = function (val) {
    const deg = parseFloat(val);
    state.angle = deg;
    state.view = 'custom';

    if (state.engineMode === 'webgl' && webglApp.controls) {
      const rad = -(deg * Math.PI / 180);
      const dist = webglApp.camera.position.length();
      webglApp.camera.position.x = Math.sin(rad) * dist;
      webglApp.camera.position.z = Math.cos(rad) * dist;
      webglApp.controls.update();
    } else {
      updateStudioStage();
    }
    updateAngleButtonsUI();
  };

  window.toggleCustomizerAutoSpin = function () {
    state.isAutoSpin = !state.isAutoSpin;
    const btn = document.getElementById('btn-autospin-toggle');
    const icon = document.getElementById('autospin-icon');
    const label = document.getElementById('autospin-label');

    if (webglApp.controls) {
      webglApp.controls.autoRotate = state.isAutoSpin;
    }

    if (state.isAutoSpin) {
      if (btn) btn.classList.add('bg-emerald-600', 'text-white');
      if (label) label.textContent = 'Auto Spin: ON';
      if (icon) icon.classList.add('animate-spin');

      if (state.engineMode === 'photo') {
        state.autoSpinTimer = setInterval(() => {
          state.angle = (state.angle + 2.5) % 360;
          if (state.angle >= 90 && state.angle < 270) {
            state.view = 'back';
          } else {
            state.view = 'front';
          }
          updateStudioStage();
        }, 50);
      }
    } else {
      if (btn) btn.classList.remove('bg-emerald-600', 'text-white');
      if (label) label.textContent = 'Auto Spin: OFF';
      if (icon) icon.classList.remove('animate-spin');

      if (state.autoSpinTimer) {
        clearInterval(state.autoSpinTimer);
        state.autoSpinTimer = null;
      }
    }
  };

  window.resetCustomizerColors = function () {
    state.bodyColor = '#1d4ed8';
    state.bodyLabel = 'Biru Benhur';
    state.collarColor = '#f59e0b';
    state.collarLabel = 'Amber Gold';
    state.angle = 0;
    state.view = 'front';
    state.pattern = 'hexagon';
    state.playerName = 'ARMEY';
    state.playerNumber = '10';
    state.sponsorText = 'ARMEY CUSTOM';
    updateStudioStage();
  };

  window.setLogoPlacement = function (pos) {
    state.logoPos = pos;
    document.querySelectorAll('.logo-pos-btn').forEach(btn => {
      const match = btn.getAttribute('data-pos') === pos;
      btn.classList.toggle('bg-purple-600', match);
      btn.classList.toggle('text-white', match);
      btn.classList.toggle('bg-slate-800', !match);
    });
    updateStudioStage();
  };

  window.setLogoSize = function (val) {
    state.logoScale = parseFloat(val);
    updateStudioStage();
  };

  // 9. EXPORT HD PNG SNAPSHOT
  window.downloadMockupPng = function () {
    if (state.engineMode === 'webgl' && webglApp.renderer) {
      const webglCanvas = webglApp.renderer.domElement;
      const exportCanvas = document.createElement('canvas');
      exportCanvas.width = 1200;
      exportCanvas.height = 1200;
      const ctx = exportCanvas.getContext('2d');

      ctx.fillStyle = '#090d16';
      ctx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);
      ctx.drawImage(webglCanvas, 100, 100, 1000, 1000);

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 28px sans-serif';
      ctx.fillText('ARMEY CUSTOM - PT ARMEY DIGITAMA NUSANTARA', 50, 60);
      ctx.font = '18px sans-serif';
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(`Model: ${MASTER_3D_PRODUCTS[state.model].name} | Warna: ${state.bodyLabel}`, 50, 95);

      const a = document.createElement('a');
      a.download = `ARMEY-3D-${state.model}-${Date.now()}.png`;
      a.href = exportCanvas.toDataURL('image/png');
      a.click();
    } else {
      const asset = PHOTO_STUDIO_ASSETS[state.model];
      if (asset) {
        const canvas = document.createElement('canvas');
        canvas.width = 1920;
        canvas.height = 1080;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
          ctx.filter = getGarmentCssFilter(state.bodyColor);
          ctx.drawImage(img, 0, 0, 1920, 1080);
          ctx.filter = 'none';

          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 36px sans-serif';
          ctx.fillText('ARMEY CUSTOM - PT ARMEY DIGITAMA NUSANTARA', 60, 70);

          const a = document.createElement('a');
          a.download = `ARMEY-STUDIO-${state.model}-${Date.now()}.png`;
          a.href = canvas.toDataURL('image/png');
          a.click();
        };
        img.src = asset.src;
      }
    }
  };

  // 10. KONSULTASI VIA WHATSAPP & VOUCHER PROMO
  state.appliedVoucher = null;
  state.voucherDetails = null;

  window.applyVoucherDiscount = function (code) {
    const statusEl = document.getElementById('voucher-applied-status');
    const inputEl = document.getElementById('input-voucher-code');
    if (!code || !code.trim()) {
      if (statusEl) {
        statusEl.className = 'mt-1.5 p-1.5 rounded-lg text-[10px] font-bold flex items-center gap-1.5 bg-rose-950/80 text-rose-300 border border-rose-700/60';
        statusEl.innerHTML = '<i data-lucide="alert-circle" class="w-3 h-3 text-rose-400"></i><span>Harap masukkan kode voucher promo</span>';
        statusEl.classList.remove('hidden');
        if (typeof lucide !== 'undefined') lucide.createIcons();
      }
      return;
    }

    const promo = (typeof ARMEY_PROMOS_DATA !== 'undefined') ? ARMEY_PROMOS_DATA.getByCode(code) : null;
    if (promo && promo.isActive !== false) {
      state.appliedVoucher = promo.code;
      state.voucherDetails = promo;

      if (statusEl) {
        statusEl.className = 'mt-1.5 p-1.5 rounded-lg text-[10px] font-bold flex items-center gap-1.5 bg-emerald-950/80 text-emerald-300 border border-emerald-700/60';
        statusEl.innerHTML = `<i data-lucide="check-circle" class="w-3.5 h-3.5 text-emerald-400"></i><span>Voucher <strong>${promo.code}</strong> Terpasang! (${promo.badge})</span>`;
        statusEl.classList.remove('hidden');
        if (typeof lucide !== 'undefined') lucide.createIcons();
      }
      if (inputEl) inputEl.value = promo.code;
    } else {
      if (statusEl) {
        statusEl.className = 'mt-1.5 p-1.5 rounded-lg text-[10px] font-bold flex items-center gap-1.5 bg-rose-950/80 text-rose-300 border border-rose-700/60';
        statusEl.innerHTML = '<i data-lucide="x-circle" class="w-3.5 h-3.5 text-rose-400"></i><span>Kode voucher tidak ditemukan atau sudah tidak aktif</span>';
        statusEl.classList.remove('hidden');
        if (typeof lucide !== 'undefined') lucide.createIcons();
      }
    }
  };

  window.consultCustomizerWhatsApp = function () {
    const p = MASTER_3D_PRODUCTS[state.model] || MASTER_3D_PRODUCTS.jersey;
    let extraText = '';
    if (state.model !== 'tumbler' && state.model !== 'lanyard' && state.model !== 'notebook') {
      extraText = `• Nama Pemain/Teks: *${state.playerName}*\n` +
                  `• Nomor Punggung: *${state.playerNumber}*\n` +
                  `• Sponsor/Instansi: *${state.sponsorText}*\n` +
                  `• Motif Pattern: *${state.pattern.toUpperCase()}*\n`;
    }

    let voucherText = '';
    if (state.appliedVoucher) {
      voucherText = `• Klaim Voucher Promo: *${state.appliedVoucher}* (${state.voucherDetails ? state.voucherDetails.name : 'Voucher Diskon'})\n`;
    }

    const modeName = state.engineMode === 'photo' ? 'Foto Studio HD Katalog' : '3D WebGL Orbit';
    const msg = `Halo Tim Produksi ARMEY CUSTOM,\nsaya telah membuat rancangan di *Studio Desain 3D (${modeName})* www.armeycustom.com:\n\n` +
      `• Model Produk: *${p.name}* (${p.category})\n` +
      `• Bahan Rekomendasi: *${p.material}*\n` +
      `• Warna Pilihan: *${state.bodyLabel}*\n` +
      `${extraText}` +
      `${voucherText}` +
      `• Sudut Preview: *Tampak ${state.view.toUpperCase()} (${Math.round(state.angle)}°)*\n` +
      `• Estimasi Biaya Pabrik: *${p.price}* (Min. Order ${p.moq})\n\n` +
      `Mohon info simulasi produksi resmi & surat penawaran harganya. Terima kasih!`;
    
    if (typeof openWhatsAppModal === 'function') {
      openWhatsAppModal(msg);
    } else {
      window.open('https://wa.me/6283173103143?text=' + encodeURIComponent(msg), '_blank');
    }
  };

  // 11. SETUP LOGO UPLOAD
  function setupLogoUpload() {
    const input = document.getElementById('customizer-logo-input');
    if (!input) return;

    input.addEventListener('change', function (e) {
      const file = e.target.files && e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = function (evt) {
          state.logoDataUrl = evt.target.result;
          updateStudioStage();
        };
        reader.readAsDataURL(file);
      }
    });
  }

  // 12. INITIALIZATION
  function init() {
    if (!document.getElementById("customizer-3d")) return;
    setupLogoUpload();
    updateEngineUI();
    updateStudioStage();
    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
