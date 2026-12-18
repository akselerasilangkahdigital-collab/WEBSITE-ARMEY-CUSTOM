# 🔌 PANDUAN INTEGRASI LIVE ERP ARMEY CUSTOM (POSTGRESQL API BRIDGE)

Dokumen ini menjelaskan arsitektur dan panduan teknis bagaimana website resmi **ARMEY CUSTOM** tersinkronisasi otomatis dengan database **PostgreSQL** dari sistem ERP ARMEY (`https://app.armeycustom.my.id/katalog`).

---

## 🏗️ 1. Arsitektur Integrasi (Opsi 2: API Bridge)

```
┌─────────────────────────────────┐
│     PENGUNJUNG WEBSITE RESMI    │
└────────────────┬────────────────┘
                 │
                 ▼
┌─────────────────────────────────┐
│       WEBSITE ARMEY CUSTOM      │
│  (Landing Page & 121 Katalog)   │
│   - Cache Browser / LocalStorage│
│   - Fallback Database Standar   │
└────────────────┬────────────────┘
                 │  REST API (HTTPS / JSON)
                 ▼
┌─────────────────────────────────┐
│      PORTAL ARMEY PRO ERP       │
│   (https://app.armeycustom.my.id)
└────────────────┬────────────────┘
                 │  Koneksi Internal (Private)
                 ▼
┌─────────────────────────────────┐
│       DATABASE POSTGRESQL       │
│    (Tabel products & categories)│
└─────────────────────────────────┘
```

### Keunggulan Arsitektur Ini:
1. **Keamanan Maksimal**: Port database PostgreSQL (`5432`) tidak terbuka langsung ke publik internet.
2. **Realtime**: Setiap kali tim owner/admin mengubah harga, MOQ, atau foto di ERP, website publik langsung terupdate otomatis.
3. **High Availability**: Jika server ERP sedang maintenance, website tetap berjalan normal tanpa error menggunakan database lokal standar 121 produk.

---

## 🚀 2. File Database PostgreSQL yang Disediakan

Di dalam folder `database/` telah disediakan:
1. **`database/schema.sql`**:
   - Struktur DDL tabel `categories` dan `products`.
   - Kolom lengkap: `id`, `erp_id`, `category_id`, `name`, `tags`, `base_selling_price`, `price_formatted`, `price_range`, `moq`, `lead_time`, `material`, `specs`, `image_url`, `description`.
   - Index pencarian cepat untuk query katalog.
2. **`database/seed.sql`**:
   - Berisi script `INSERT ... ON CONFLICT DO UPDATE` untuk **121 produk resmi ARMEY** lengkap dengan harga asli ERP, rentang harga resmi, MOQ, spesifikasi, dan deskripsi.

### Cara Import ke PostgreSQL ERP:
Cukup jalankan perintah berikut di server database ERP:
```bash
psql -h <host_postgresql> -U <username> -d <nama_database> -f database/schema.sql
psql -h <host_postgresql> -U <username> -d <nama_database> -f database/seed.sql
```

---

## 📡 3. Spesifikasi Endpoint API ERP untuk Website

Website secara otomatis memanggil endpoint berikut saat dibuka oleh pengunjung:

### A. Endpoint Produk Lengkap (Opsional / Rekomendasi)
- **URL**: `GET https://app.armeycustom.my.id/api/catalog`
- **Format Response (JSON)**:
```json
[
  {
    "id": "knv-01",
    "erp_id": "knv-001",
    "name": "Kemeja PDH / PDL Lengan Panjang & Pendek",
    "category": "konveksi",
    "price": "Rp 125.000",
    "price_range": "Rp 125.000 - Rp 169.000",
    "moq": "12 Pcs",
    "image": "https://app.armeycustom.my.id/uploads/kemeja-pdh.jpg"
  }
]
```

### B. Endpoint Foto Kustom
- **URL**: `GET https://app.armeycustom.my.id/api/catalog/images`
- **Format Response (JSON)**:
```json
{
  "knv-001": "https://app.armeycustom.my.id/uploads/kemeja-pdh.jpg",
  "prt-001": "https://app.armeycustom.my.id/uploads/id-card.jpg"
}
```

---

## ⚙️ 4. Pengaturan di Website

Konfigurasi integrasi dapat diatur di file `data/website-data.js`:
```javascript
erpCatalogSync: {
  syncEnabled: true,                          // Aktifkan sinkronisasi live
  erpBaseUrl: "https://app.armeycustom.my.id", // URL ERP ARMEY
  apiEndpoint: "/api/catalog/images",         // Endpoint foto
  apiProductsEndpoint: "/api/catalog",        // Endpoint produk & harga
  syncIntervalMinutes: 30                     // Interval refresh
}
```
