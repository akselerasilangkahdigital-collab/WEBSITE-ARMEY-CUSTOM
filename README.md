# ARMEY CUSTOM - PT ARMEY DIGITAMA NUSANTARA
### Website Resmi Company Profile & Landing Page Konveksi & Percetakan Industri

Selamat datang di repositori website resmi **ARMEY CUSTOM** (bernaung di bawah badan hukum **PT ARMEY DIGITAMA NUSANTARA**). Website ini dirancang dengan gaya modern, elegan, berstandar industri garmen korporat, responsif di seluruh perangkat (Mobile, Tablet, Desktop), serta dilengkapi fitur operasional terpadu.

---

## 🌟 Fitur Utama Website

1. **Company Profile & Workshop Tour (PT ARMEY DIGITAMA NUSANTARA)**
   - Menampilkan legalitas resmi perusahaan (NIB, status PKP, dokumen pengadaan tender).
   - Pengenalan fasilitas mesin industri: Mesin Bordir Komputer Tajima 12-Head, Mesin Cetak Offset 4 Warna Heidelberg, Mesin DTF (Direct-to-Film) i3200, Meja Sablon 50 meter, dan SOP Quality Control (QC) 3 tahap.
   - Galeri foto workshop untuk membangun kredibilitas dan kepercayaan calon klien korporat / BUMN.

2. **Counter Statistik & Pencapaian Orderan**
   - Animasi counter interaktif menghitung pencapaian:
     - **750.000+ Pcs** produk telah digarap selama ini.
     - **2.450+ Klien** korporat, BUMN, perbankan, dan komunitas.
     - **99.4% On-Time Delivery Rate** (ketepatan tenggat waktu pengerjaan).
     - **12+ Tahun** pengalaman dedikasi di bidang garmen dan percetakan.

3. **Layanan Unggulan (2 Divisi Terpadu)**
   - **Divisi Konveksi & Garmen**: Kemeja PDH/PDL, Wearpack, Polo Shirt Bordir, Kaos Sablon Distro/Event, Jaket Bomber & Rompi Safety K3.
   - **Divisi Percetakan & Packaging**: Box Kemasan Duplex/Ivory/Kraft, Hardbox Greyboard Kosmetik, Paper Bag, Goodie Bag Seminar Kit, Brosur & Merchandise.

4. **Quick Estimator / Kalkulator Pemesanan Interaktif**
   - Pemilihan kategori produk, varian bahan kain/kertas, dan metode kustomisasi (Sablon DTF, Plastisol, Bordir Komputer).
   - Slider dan input kuantitas otomatis dengan penyesuaian diskon volume (Tier 50, 100, 500, 1.000+ pcs).
   - Menghitung harga per-pcs dan estimasi total biaya secara real-time.
   - Tombol **"Kirim Rincian ke WhatsApp Sales"** yang otomatis memformat rincian spek dan harga siap kirim ke tim marketing.

5. **Live Tracking Order / Kolom Cari SPK (Terhubung Portal ERP ARMEY)**
   - Kolom pencarian nomor SPK (*Surat Perintah Kerja*) untuk memantau progres pesanan secara transparan.
   - Dilengkapi database demo nomor SPK nyata:
     - `SPK-ARMEY-2026-001` (PT Pertamina Patra Niaga - 650 pcs PDH)
     - `SPK-ARMEY-2026-002` (Bank Mandiri Tbk - 1.200 pcs Polo)
     - `SPK-ARMEY-2026-003` (Honda Riders Club - 350 pcs Jaket)
     - `SPK-ARMEY-2026-004` (Paragon / Wardah - 2.500 pcs Hardbox & Totebag)
     - `SPK-ARMEY-2026-005` (BEM Universitas Indonesia - 850 pcs Kaos)
   - Visualisasi stepper timeline pengerjaan (Order Approval &rarr; Pola & Cutting &rarr; Sablon/Bordir &rarr; Jahit Assembling &rarr; QC & Packing &rarr; Ekspedisi/Siap Ambil).
   - Tombol **Cetak Lembar SPK** (*print-ready layout*).

6. **Galeri Portofolio & Modal Spesifikasi**
   - Filter kategori interaktif (*Semua, Kemeja & PDH, Kaos & Polo, Jaket & Rompi, Percetakan, Merchandise*).
   - Kartu portofolio dengan gambar tajam, rincian bahan, teknik aplikasi, dan popup modal spesifikasi lengkap.

7. **Klien & Mitra Kerjasama**
   - Showcase klien ternama (Pertamina, Mandiri, Telkom, WIKA, UI, Paragon Corp, Kemen BUMN, Honda Club) beserta ulasan/testimoni kepuasan.

8. **Program Join Reseller & Maklon (White-Label)**
   - Peluang kemitraan tanpa modal mesin bagi toko, distro, atau agency.
   - Sistem pengiriman *white-label* atas nama brand reseller sendiri.
   - Formulir pendaftaran instan yang langsung terhubung ke WhatsApp dedicated manager.

9. **Floating WhatsApp Konsultasi**
   - Tombol mengambang di pojok kanan bawah dengan notifikasi badge dan pesan pembuka ramah.

---

## 📂 Struktur File Proyek

```
armey-website/
├── index.html         # Halaman utama landing page & company profile
├── css/
│   └── custom.css     # Styling kustom (glassmorphism, anim, fonts, print SPK)
├── js/
│   └── app.js         # Logic ERP tracking SPK, Quick Estimator, filter, WhatsApp link
└── README.md          # Dokumentasi proyek & panduan kustomisasi
```

---

## 🚀 Cara Menjalankan Website

### Opsi 1: Langsung Buka di Browser (Paling Mudah)
Cukup klik ganda (double-click) file `index.html` di file explorer:
```
C:\Users\INTEL INSIDE\.gemini\antigravity\scratch\armey-website\index.html
```
Website akan langsung terbuka di Google Chrome, Microsoft Edge, atau browser favorit Anda tanpa perlu install aplikasi apapun.

### Opsi 2: Menggunakan Local Web Server (Node.js)
Jika ingin menjalankan web server lokal:
1. Buka PowerShell atau Command Prompt di folder proyek:
   ```powershell
   cd "C:\Users\INTEL INSIDE\.gemini\antigravity\scratch\armey-website"
   ```
2. Jalankan server lokal:
   ```powershell
   npx.cmd serve -l 3000
   ```
3. Buka browser di alamat: `http://localhost:3000`

---

## ⚙️ Panduan Kustomisasi

### 1. Mengubah Nomor WhatsApp & Kontak
Buka file `js/app.js` dan `index.html`, lalu cari nomor `6281234567890`. Ganti dengan nomor WhatsApp resmi ARMEY CUSTOM Anda (gunakan format internasional diawali 62 tanpa spasi dan tanda +).

### 2. Menambah Data SPK ERP
Buka file `js/app.js` pada objek `ERP_DATABASE`. Anda dapat menambahkan nomor SPK baru dengan menyalin format objek yang sudah ada:
```javascript
"SPK-ARMEY-2026-006": {
  spkNumber: "SPK-ARMEY-2026-006",
  clientName: "PT Nama Klien Anda",
  projectName: "Seragam Pabrik 500 Pcs",
  category: "Konveksi Kemeja & Seragam",
  ...
}
```

### 3. Mengubah Tarif & Matriks Harga Estimator
Buka file `js/app.js` pada objek `ESTIMATOR_DATA`. Anda bisa mengubah `basePrice`, harga varian kain `materials`, atau persentase diskon volume di `getDiscountMultiplier(qty)`.

---

## 🏢 Hak Cipta & Legalitas
© 2026 **PT ARMEY DIGITAMA NUSANTARA** (ARMEY CUSTOM). Seluruh hak cipta dilindungi undang-undang.
