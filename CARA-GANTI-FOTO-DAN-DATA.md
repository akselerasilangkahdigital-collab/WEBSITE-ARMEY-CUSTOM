# PANDUAN CARA MENGGANTI FOTO & EDIT DATA WEBSITE ARMEY CUSTOM

Halo! Website ARMEY CUSTOM telah dirancang dengan sistem **Modular Data**. 
Artinya, Anda **TIDAK PERLU** mengutak-atik kode rumit HTML atau CSS sama sekali saat ingin:
1. Ganti Foto Portofolio / Foto Workshop
2. Tambah Portofolio Proyek Baru
3. Ganti Nomor WhatsApp atau Jam Buka
4. Ganti Harga Dasar Kalkulator
5. Tambah/Ubah Nomor SPK Pelacakan ERP

---

## 📁 1. STRUKTUR FOLDER YANG PERLU ANDA TAHU

Di dalam folder proyek Anda: `C:\Users\INTEL INSIDE\.gemini\antigravity\scratch\armey-website`
Telah disediakan folder-folder praktis:

- 📂 **`images/portfolio/`** : Tempat Anda meletakkan foto-foto produk (PDH, Rompi, Jas, Jersey, Jaket, Box, dll).
- 📂 **`images/workshop/`** : Tempat Anda meletakkan foto dokumentasi workshop/pabrik.
- 📄 **`data/website-data.js`** : File pengaturan profil perusahaan, portofolio utama, dan harga kalkulator estimator.
- 📄 **`data/catalog-data.js`** : **DATABASE KATALOG 120+ PRODUK**. Berisi seluruh produk Konveksi, Percetakan, dan Sublimasi lengkap dengan bahan, harga start from, dan spesifikasi.

---

## 🛍️ CARA EDIT HARGA & PRODUK KATALOG (120+ PRODUK)

Buka file **`data/catalog-data.js`** menggunakan Notepad / VS Code:
- Anda bisa mengubah harga (`price: "Rp 115.000"`), nama bahan (`material`), minimal order (`moq`), atau mengganti fotonya (`image: "images/portfolio/nama-foto.jpg"`).
- Perubahan akan langsung tampil di website tanpa reload berulang!

---

## 📸 2. CARA MENGGANTI FOTO PORTOFOLIO

### Langkah-langkah:
1. Siapkan foto produk Anda (format `.jpg`, `.png`, atau `.webp`).
2. Masukkan foto tersebut ke dalam folder: `images/portfolio/`
   *(Misalkan nama file fotonya: `almamater-unpam.jpg`)*
3. Buka file **`data/website-data.js`** dengan Notepad.
4. Cari bagian `portfolio: [` lalu ganti baris `image`:

```javascript
// CONTOH SEBELUMNYA (MEMAKAI FOTO CONTOH DARI INTERNET):
image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?...",

// GANTI MENJADI FOTO ASLI MILIK ANDA:
image: "images/portfolio/almamater-unpam.jpg",
```
5. Simpan file (**Ctrl + S**), lalu buka website di browser dan tekan **Refresh (F5)**. Foto langsung berubah!

> **Tips:** Anda juga bisa tetap menggunakan link foto online/Instagram jika fotonya sudah diupload ke internet.

---

## ➕ 3. CARA MENAMBAH PORTOFOLIO BARU

Di dalam file **`data/website-data.js`**, pada bagian `portfolio: [`, cukup salin salah satu kotak `{ ... }`, lalu ubah isinya:

```javascript
{
  id: 9,
  title: "Rompi Safety K3 Proyek Tol",
  category: "rompi", // Pilihan: pdh | rompi | jersey | jas | jaket | kaos | packaging
  categoryName: "Rompi Custom",
  image: "images/portfolio/rompi-tol.jpg", // Foto Anda
  client: "PT Waskita Karya",
  qty: "500 Pcs",
  priceTag: "Start from 115K",
  material: "Taslan Milky Anti Air + Scotlight 3M",
  technique: "Bordir Komputer Tajima",
  description: "Rompi lapangan tambang dan konstruksi tahan air dengan visibilitas tinggi."
},
```

---

## 💰 4. CARA EDIT HARGA DASAR ESTIMATOR

Buka file **`data/website-data.js`**, cari bagian `pricing`:

```javascript
pricing: {
  pdh: {
    name: "PDH / Kemeja Drill Jurusan & Kantor",
    basePrice: 115000, // Cukup ubah angka ini, misal jadi 120000
    leadTimeDays: 10
  },
  jersey: {
    name: "Jersey Custom Full Printing Sublimasi",
    basePrice: 85000, // Misal jadi 90000
    leadTimeDays: 8
  },
  ...
}
```

---

## 📦 5. CARA UPDATE DATA SPK PELACAKAN (LIVE ERP SIMULATOR)

Buka file **`data/website-data.js`**, cari bagian `spkOrders`:
Anda bisa menambah nomor SPK baru dengan mudah:

```javascript
"SPK-ARMEY-2026-003": {
  spkNumber: "SPK-ARMEY-2026-003",
  clientName: "Nama Klien Anda",
  projectName: "Kemeja PDH Angkatan 2026",
  category: "Seragam PDH",
  itemDetails: "American Drill + Bordir 3 Titik",
  quantity: "150 Pcs",
  orderDate: "10 Oktober 2026",
  targetDate: "24 Oktober 2026",
  picWorkshop: "Ahmad Fauzi",
  currentStatusIndex: 2, // Tahap ke berapa (0 - 5)
  statusText: "Proses Bordir Komputer Tajima",
  progressPercent: 45, // Persentase bar (0 - 100)
  courierInfo: "Siap dikirim via JNE Trucking",
  timeline: [
    ...
  ]
}
```

---

## 📞 6. GANTI NOMOR WHATSAPP ATAU ALAMAT

Cari bagian `company` paling atas di `data/website-data.js`:

```javascript
company: {
  whatsappAdmin1: "6282125633154", // Ganti jika nomor admin berubah
  whatsappAdmin2: "6283173103143",
  operationalHours: "Senin - Jumat: 08:00 - 17:00 WIB",
  ...
}
```

---
*Semua perubahan akan langsung aktif begitu file `website-data.js` disimpan (Save) dan browser di-Refresh (F5).*
