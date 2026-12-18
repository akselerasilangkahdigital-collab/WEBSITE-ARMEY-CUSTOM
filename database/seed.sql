-- ========================================================
-- PT ARMEY DIGITAMA NUSANTARA
-- SEED DATA: 121 PRODUK RESMI ARMEY CUSTOM KE POSTGRESQL
-- Terintegrasi & Sinkron Penuh dengan ERP https://app.armeycustom.my.id/katalog
-- ========================================================

-- Kategori Utama
INSERT INTO categories (id, name, slug, description) VALUES
('konveksi', 'Konveksi Apparel', 'konveksi', 'Produk apparel seragam kerja, pdh, kemeja, jaket, rompi, dan kaos'),
('percetakan', 'Percetakan & Merchandise', 'percetakan', 'Produk cetak promosi, packaging, tumbler, ganci, id card, dan souvenir'),
('sublim', 'Sublimasi & Jersey', 'sublim', 'Jersey full printing olahraga sepak bola, badminton, basket, hijab, dll')
ON CONFLICT (id) DO UPDATE SET 
  name = EXCLUDED.name, 
  slug = EXCLUDED.slug, 
  description = EXCLUDED.description;

-- Data 121 Produk Resmi
INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-01', 'knv-001', 'konveksi', 'Konveksi Apparel', 'Kemeja PDH / PDL Lengan Panjang & Pendek', ARRAY['kampus', 'organisasi', 'seminar', 'komunitas']::TEXT[],
  125000, 'Rp 125.000', 'Rp 125.000 - Rp 169.000', '12 Pcs',
  '10-14 Hari', 'American Drill 1919 / Japan Drill Original', 'Bordir Tajima 3-4 titik, skoder pundak, ventilasi punggung, kancing kuat jahitan stik 3.', NULL, 'Seragam standar himpunan mahasiswa, BEM, instansi dinas, dan korporat dengan bahan kokoh dan adem.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-02', 'knv-002', 'konveksi', 'Konveksi Apparel', 'Kemeja Workshirt Industri & Bengkel', ARRAY['organisasi', 'komunitas', 'seminar']::TEXT[],
  120000, 'Rp 120.000', 'Rp 120.000 - Rp 162.000', '12 Pcs',
  '10-14 Hari', 'Nagoya Drill / Baby Canvas Cotton', 'Dua saku tempel dengan tutup kancing, slot pulpen, jahitan benang tebal kontras.', NULL, 'Workshirt kasual ala American vintage yang nyaman digunakan untuk kerja bengkel, kru, dan dailywear.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-03', 'knv-003', 'konveksi', 'Konveksi Apparel', 'Kemeja PDH 2 IN 1 (Lengan Lipat Kancing)', ARRAY['kampus', 'organisasi', 'komunitas']::TEXT[],
  135000, 'Rp 135.000', 'Rp 135.000 - Rp 182.000', '12 Pcs',
  '10-14 Hari', 'Taipan Tropical / Japan Drill', 'Tali kancing dalam lengan untuk digulung jadi lengan pendek rapi, bordir presisi.', NULL, 'Model kemeja fleksibel serbaguna yang bisa digunakan formal panjang atau semi-santai saat lengan digulung.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-04', 'knv-004', 'konveksi', 'Konveksi Apparel', 'Kemeja Tactical 5.11 / Blackhawk', ARRAY['organisasi', 'komunitas', 'event']::TEXT[],
  145000, 'Rp 145.000', 'Rp 145.000 - Rp 196.000', '12 Pcs',
  '12-14 Hari', 'Ripstop Tornado Quick-Dry', 'Saku rahasia sleting dada, velcro patch lengan kanan-kiri, jaring sirkulasi udara punggung.', NULL, 'Kemeja taktikal lapangan anti robek yang sering digunakan organisasi SAR, relawan, dan instansi sekuriti.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-05', 'knv-005', 'konveksi', 'Konveksi Apparel', 'Wearpack Kerja Lapangan & Coverall', ARRAY['sekolah', 'organisasi', 'seminar']::TEXT[],
  185000, 'Rp 185.000', 'Rp 185.000 - Rp 250.000', '12 Pcs',
  '12-16 Hari', 'American Drill Drill / Drill Flame Retardant', 'Scotlight 3M reflektor dada-lengan-kaki, resleting YKK 2 arah, kantong multi-tools.', NULL, 'Wearpack stelan atau terusan untuk SMK kejuruan, praktikum tambang, bengkel, dan industri pabrik.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-06', 'knv-006', 'konveksi', 'Konveksi Apparel', 'Jas Almamater Kampus & Sekolah', ARRAY['kampus', 'sekolah', 'organisasi']::TEXT[],
  135000, 'Rp 135.000', 'Rp 135.000 - Rp 182.000', '24 Pcs',
  '14-20 Hari', 'American Drill Grade A / High Twist', 'Bordir Tajima logo kampus dada kiri, furing pundak, kancing kuningan cor emboss berlogo.', NULL, 'Jas resmi kebanggaan mahasiswa perguruan tinggi (seperti Universitas Pamulang, UNPAD) & OSIS sekolah.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-07', 'knv-007', 'konveksi', 'Konveksi Apparel', 'Jas Blazer Formal & Jas Panitia', ARRAY['kampus', 'seminar', 'event']::TEXT[],
  210000, 'Rp 210.000', 'Rp 210.000 - Rp 284.000', '12 Pcs',
  '12-16 Hari', 'Semi Wool / High Twist Jet Black', 'Full furing badan dormeuil, busa pundak simetris, kerah rever rapi berkelas.', NULL, 'Blazer eksekutif elegan untuk MC, panitia seminar nasional, dosen, dan seragam perbankan/hotel.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-08', 'knv-008', 'konveksi', 'Konveksi Apparel', 'Jasket (Jas Jaket Formal Santri & Guru)', ARRAY['sekolah', 'organisasi', 'seminar']::TEXT[],
  175000, 'Rp 175.000', 'Rp 175.000 - Rp 236.000', '12 Pcs',
  '12-15 Hari', 'High Twist / Valextra / Milano', 'Kerah tegang mandarin, resleting depan tersembunyi, furing halus, manset kancing.', NULL, 'Paduan formal jas dengan kepraktisan jaket, sangat favorit untuk guru sekolah, dosen, dan organisasi pesantren.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-09', 'knv-009', 'konveksi', 'Konveksi Apparel', 'Toga Wisuda Lengkap (Topi + Kalung + Tabung)', ARRAY['kampus', 'sekolah', 'event']::TEXT[],
  45000, 'Rp 45.000', 'Rp 45.000 - Rp 61.000', '20 Pcs',
  '14-18 Hari', 'Bestway / Saten Silk / Gabardine', 'Termasuk topi toga beludru kuncir, medali gordon kuningan, kalung saten, dan tabung ijazah.', NULL, 'Paket komplit toga wisuda sarjana, diploma, maupun perpisahan TK/SD/SMA berkualitas ekspor.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-10', 'knv-010', 'konveksi', 'Konveksi Apparel', 'Jubah Wisuda Sarjana & Magister', ARRAY['kampus', 'sekolah']::TEXT[],
  120000, 'Rp 120.000', 'Rp 120.000 - Rp 162.000', '20 Pcs',
  '12-16 Hari', 'Bestway Matte / Matador', 'Ritsleting depan tersembunyi, rempel dada simetris, potongan lebar elegan.', NULL, 'Jubah hitam wisudawan berkualitas jatuh anggun tidak mudah kusut saat prosesi senat.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-11', 'knv-011', 'konveksi', 'Konveksi Apparel', 'Slempang Wisuda Bordir Komputer Bludru', ARRAY['kampus', 'sekolah', 'event']::TEXT[],
  45000, 'Rp 45.000', 'Rp 45.000 - Rp 61.000', '10 Pcs',
  '3-5 Hari', 'Kain Bludru Kabulon / Satin Double', 'Bordir komputer benang metalik emas/perak, renda tepi rumbai kilap premium.', NULL, 'Slempang nama wisudawan dan gelar sarjana bergaransi bordir rapi dan rapat.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-12', 'knv-012', 'konveksi', 'Konveksi Apparel', 'Rompi Reguler Bordir Komunitas', ARRAY['organisasi', 'komunitas', 'seminar']::TEXT[],
  95000, 'Rp 95.000', 'Rp 95.000 - Rp 128.000', '12 Pcs',
  '8-12 Hari', 'American Drill / Canvas Baby', 'Kerah V atau bulat, 2-4 saku depan, furing katun adem, bordir dada & punggung.', NULL, 'Rompi santai untuk panitia acara, ormas, klub motor, dan seragam magang kantor.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-13', 'knv-013', 'konveksi', 'Konveksi Apparel', 'Rompi Parasut Ringan (Windbreaker Vest)', ARRAY['komunitas', 'event']::TEXT[],
  105000, 'Rp 105.000', 'Rp 105.000 - Rp 142.000', '12 Pcs',
  '8-12 Hari', 'Micro Parasut / Despo Quick-Dry', 'Tahan angin, furing jaring ventilasi, saku sleting YKK, elastis pinggang.', NULL, 'Rompi anti angin untuk pesepeda, lari pagi, maupun panitia event luar ruangan.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-14', 'knv-014', 'konveksi', 'Konveksi Apparel', 'Rompi Gelembung Puffer Tebal (Winter Vest)', ARRAY['komunitas', 'organisasi']::TEXT[],
  145000, 'Rp 145.000', 'Rp 145.000 - Rp 196.000', '12 Pcs',
  '12-15 Hari', 'Taslan JN / Parasut Milky + Dakron 6oz', 'Jahitan quilted quilting silang, tebal menghangatkan tubuh, bordir woven emblem.', NULL, 'Rompi tebal gaya kekinian untuk touring malam hari, cuaca dingin, atau pekerja dataran tinggi.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-15', 'knv-015', 'konveksi', 'Konveksi Apparel', 'Rompi Tactical Multi-Pocket (K3 Tambang)', ARRAY['organisasi', 'komunitas', 'seminar']::TEXT[],
  110000, 'Rp 110.000', 'Rp 110.000 - Rp 149.000', '12 Pcs',
  '10-14 Hari', 'Taslan Milky Waterproof / Ripstop', 'Scotlight reflektor 3M berstandar K3, 6 saku serbaguna, furing jaring anti gerah.', NULL, 'Rompi safety wajib untuk staf lapangan tambang batubara/emas (seperti pesanan PT Baja Multi Nasional).'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-16', 'knv-016', 'konveksi', 'Konveksi Apparel', 'Rompi Rajut Knit Vest Ala Korean Style', ARRAY['sekolah', 'kampus', 'komunitas']::TEXT[],
  95000, 'Rp 95.000', 'Rp 95.000 - Rp 128.000', '24 Pcs',
  '14-18 Hari', 'Benang Rajut Akrilik 7 Gauge Halus', 'Rajutan elastis lembut tidak gatal di kulit, motif kerah V garis warna kampus/sekolah.', NULL, 'Rompi rajut stylish seragam sekolah internasional, himpunan fashion, dan angkatan mahasiswa.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-17', 'knv-017', 'konveksi', 'Konveksi Apparel', 'Rompi Tactical Molle Ala Anti-Peluru', ARRAY['organisasi', 'komunitas']::TEXT[],
  200000, 'Rp 200.000', 'Rp 200.000 - Rp 270.000', '12 Pcs',
  '12-16 Hari', 'Cordura 1000D Tebal Heavyweight', 'Anyaman webbing Molle system, slot plat busa EVA tebal, velcro perekat emblem dada.', NULL, 'Rompi body armor replika taktikal untuk airsoft gun, pengawalan, sekuriti, dan komunitas motor ekstrem.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-18', 'knv-018', 'konveksi', 'Konveksi Apparel', 'Rompi Jaket Lengan Pendek Berhoodie', ARRAY['kampus', 'komunitas']::TEXT[],
  125000, 'Rp 125.000', 'Rp 125.000 - Rp 169.000', '12 Pcs',
  '10-14 Hari', 'Fleece Katun + Parasut Taslan', 'Kombinasi bahan hoodie fleece dengan badan rompi parasut tahan angin, tali serut leher.', NULL, 'Rompi trendi berkerudung favorit mahasiswa dan komunitas jalanan.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-19', 'knv-019', 'konveksi', 'Konveksi Apparel', 'Jaket Parka Outdoor 4 Saku', ARRAY['kampus', 'organisasi', 'komunitas']::TEXT[],
  195000, 'Rp 195.000', 'Rp 195.000 - Rp 263.000', '12 Pcs',
  '12-16 Hari', 'Baby Canvas Premium / Taslan JN', 'Full furing katun kotak tartans, tali pinggang serut, hoodie lepas-pasang, kancing cetet.', NULL, 'Jaket parka klasik panjang sepinggul yang gagah untuk angkatan kampus dan seragam ormawa.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-20', 'knv-020', 'konveksi', 'Konveksi Apparel', 'Jaket Parasut Waterproof Anti-Gerimis', ARRAY['komunitas', 'organisasi', 'event']::TEXT[],
  165000, 'Rp 165.000', 'Rp 165.000 - Rp 223.000', '12 Pcs',
  '10-14 Hari', 'Taslan Milky Coating Anti Air', 'Air mengalir seperti di daun talas, furing polar hangat, sleting waterproof seam-sealed.', NULL, 'Pilihan utama para pengendara motor dan rombongan pecinta alam saat cuaca hujan.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-21', 'knv-021', 'konveksi', 'Konveksi Apparel', 'Jaket Windbreaker Ringan (Sport & Kru)', ARRAY['event', 'komunitas', 'seminar']::TEXT[],
  155000, 'Rp 155.000', 'Rp 155.000 - Rp 209.000', '12 Pcs',
  '8-12 Hari', 'Micro NS Halus & Adem', 'Bobot sangat ringan, bisa dilipat kecil masuk pouch, saku sleting sembunyi.', NULL, 'Jaket seragam kru konser musik, panitia lomba maraton, dan perlengkapan olahraga kantor.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-22', 'knv-022', 'konveksi', 'Konveksi Apparel', 'Jaket Corduroy Vintage Himpunan', ARRAY['kampus', 'komunitas']::TEXT[],
  220000, 'Rp 220.000', 'Rp 220.000 - Rp 297.000', '12 Pcs',
  '12-16 Hari', 'Corduroy Ribbed 14-Wale Retro', 'Tekstur salur vintage berkelas, furing dormeuil mengkilap, kancing logam bakar (seperti Physton Tel-U).', NULL, 'Produk primadona hits mahasiswa Telkom University dan ITB yang menyukai estetika retro vintage.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-23', 'knv-023', 'konveksi', 'Konveksi Apparel', 'Jaket Himpunan Mahasiswa (Coach Jacket)', ARRAY['kampus', 'organisasi']::TEXT[],
  170000, 'Rp 170.000', 'Rp 170.000 - Rp 230.000', '12 Pcs',
  '10-14 Hari', 'Taslan JN / Micro Ripstop', 'Kancing snap button cetet besi, kerah kemeja runcing, sablon grafis punggung besar DTF/Plastisol.', NULL, 'Coach jacket minimalis streetwear yang sangat disukai himpunan jurusan kampus seluruh Indonesia.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-24', 'knv-024', 'konveksi', 'Konveksi Apparel', 'Jaket Jeans Denim Custom Bordir', ARRAY['komunitas', 'kampus']::TEXT[],
  240000, 'Rp 240.000', 'Rp 240.000 - Rp 324.000', '12 Pcs',
  '14-20 Hari', 'Denim Badjatex 14 Oz Non-Stretch', 'Washing bio bleach/garment wash, bordir emblem punggung tebal, kancing jean rivet berkarakter.', NULL, 'Jaket denim tangguh tahan banting untuk klub otomotif, anak band, dan angkatan seni rupa.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-25', 'knv-025', 'konveksi', 'Konveksi Apparel', 'Jaket Varsity Baseball Bordir Handuk (Chenille)', ARRAY['kampus', 'sekolah', 'komunitas']::TEXT[],
  195000, 'Rp 195.000', 'Rp 195.000 - Rp 263.000', '12 Pcs',
  '12-16 Hari', 'Cotton Fleece Taiwan 330gsm + Lengan Kulit Sintetis Oscar', 'Bordir handuk 3D tebal huruf dada, manset rib belang katun tebal, furing dakron quilting.', NULL, 'Jaket varsity otentik gaya universitas Ivy League Amerika untuk kelulusan angkatan SMA/kampus.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-26', 'knv-026', 'konveksi', 'Konveksi Apparel', 'Jaket Gelembung Tebal (Puffer Jacket)', ARRAY['komunitas', 'organisasi']::TEXT[],
  225000, 'Rp 225.000', 'Rp 225.000 - Rp 304.000', '12 Pcs',
  '14-18 Hari', 'Parasut Metalik / Taslan Coating + Isian Dakron Silikon', 'Lapisan tebal empuk menahan angin kencang, ritsleting YKK waterblock, karet manset tangan.', NULL, 'Jaket musim dingin puffer modern untuk perjalanan ke Bromo, luar negeri, dan komunitas motor.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-27', 'knv-027', 'konveksi', 'Konveksi Apparel', 'Jaket Bulak-Balik 2 IN 1 (Reversible Jacket)', ARRAY['organisasi', 'komunitas']::TEXT[],
  210000, 'Rp 210.000', 'Rp 210.000 - Rp 284.000', '12 Pcs',
  '12-16 Hari', 'Sisi Luar: Taslan Waterproof | Sisi Dalam: Fleece Cotton', 'Kepala sleting bisa diputar bolak-balik, dua gaya dalam satu jaket serbaguna.', NULL, 'Beli satu jaket dapat dua tampilan: sisi parasut saat hujan dan sisi katun fleece saat santai.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-28', 'knv-028', 'konveksi', 'Konveksi Apparel', 'Jaket Hoodie Jumper / Zipper Custom', ARRAY['kampus', 'sekolah', 'komunitas']::TEXT[],
  130000, 'Rp 130.000', 'Rp 130.000 - Rp 176.000', '12 Pcs',
  '8-12 Hari', 'Cotton Fleece Gramasi 280-300 GSM', 'Kantung kanguru depan, tali pipih rajut, sablon DTF gradasi tajam atau bordir dada.', NULL, 'Hoodie hangat paling laris untuk merchandise kelas, fanbase, dan seragam panitia.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-29', 'knv-029', 'konveksi', 'Konveksi Apparel', 'Sweater Basic Hangat Non-Hoodie', ARRAY['kampus', 'komunitas']::TEXT[],
  120000, 'Rp 120.000', 'Rp 120.000 - Rp 162.000', '12 Pcs',
  '8-12 Hari', 'Baby Terry Lembut / Fleece', 'Rib kerah melingkar fleksibel, pergelangan tangan elastis, serat kain menyerap keringat.', NULL, 'Sweater kasual minimalis untuk hangout santai dan seragam divisi kreatif kantor.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-30', 'knv-030', 'konveksi', 'Konveksi Apparel', 'Crewneck Bordir Minimalis Distro', ARRAY['kampus', 'sekolah', 'komunitas']::TEXT[],
  115000, 'Rp 115.000', 'Rp 115.000 - Rp 155.000', '12 Pcs',
  '8-12 Hari', 'Cotton Fleece 300 GSM Premium', 'Bordir micro lettering dada kiri, jahitan obras rantai 3 jarum, anti berbulu setelah dicuci.', NULL, 'Crewneck bergaya distro Bandung premium yang sangat nyaman dipakai sehari-hari.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-31', 'knv-031', 'konveksi', 'Konveksi Apparel', 'Celana Cargo Panjang Multi-Pocket', ARRAY['organisasi', 'komunitas']::TEXT[],
  130000, 'Rp 130.000', 'Rp 130.000 - Rp 176.000', '12 Pcs',
  '10-14 Hari', 'Twill Stretch / Ripstop Katun', '6 saku fungsional berpenutup kancing velcro, kancing tembak besi, jahitan bar-tack.', NULL, 'Celana kargo kuat untuk pendakian gunung, relawan lapangan, dan seragam kru panggung.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-32', 'knv-032', 'konveksi', 'Konveksi Apparel', 'Celana Tactical Blackhawk PDL', ARRAY['organisasi', 'komunitas']::TEXT[],
  140000, 'Rp 140.000', 'Rp 140.000 - Rp 189.000', '12 Pcs',
  '10-14 Hari', 'Ripstop Tornado Water Repellent', 'Karet elastis pinggang belakang, busa lutut empuk, ring D-ring gantungan kunci/HT.', NULL, 'Celana taktis serbaguna untuk pelatihan militer, kepolisian, dan satpam perusahaan.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-33', 'knv-033', 'konveksi', 'Konveksi Apparel', 'Celana Training Olahraga Panjang', ARRAY['sekolah', 'kampus', 'seminar']::TEXT[],
  75000, 'Rp 75.000', 'Rp 75.000 - Rp 101.000', '12 Pcs',
  '8-12 Hari', 'Diadora Taiwan / Lotto Super', 'Garis lis samping dinamis, tali serut pinggang, saku samping kanan-kiri.', NULL, 'Celana senam dan olahraga seragam untuk instansi pemerintah, sekolah, dan kampus.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-34', 'knv-034', 'konveksi', 'Konveksi Apparel', 'Kaos Oblong Polos Cotton Combed', ARRAY['komunitas', 'event', 'seminar']::TEXT[],
  65000, 'Rp 65.000', 'Rp 65.000 - Rp 88.000', '12 Pcs',
  '5-7 Hari', '100% Cotton Combed 30s / 24s Reaktif', 'Adem, lembut, menyerap keringat maksimal, rib leher anti melar, jahitan rantai pundak.', NULL, 'Kaos basic standar distro ternama untuk reseller pakaian polos dan seragam harian santai.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-35', 'knv-035', 'konveksi', 'Konveksi Apparel', 'Kaos Custom Sablon DTF High-Def', ARRAY['event', 'kampus', 'komunitas']::TEXT[],
  70000, 'Rp 70.000', 'Rp 70.000 - Rp 95.000', '12 Pcs',
  '5-8 Hari', 'Cotton Combed 30s + Tinta Dupont USA', 'Sablon cetak warna gradasi tajam foto asli, lentur anti retak, tahan cuci mesin berulang.', NULL, 'Kaos sablon desain bebas tanpa batas warna untuk event gathering, konser musik, dan reuni akbar.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-36', 'knv-036', 'konveksi', 'Konveksi Apparel', 'Kaos Olahraga Dryfit Berkerah Wangky', ARRAY['seminar', 'organisasi', 'sekolah']::TEXT[],
  65000, 'Rp 65.000', 'Rp 65.000 - Rp 88.000', '12 Pcs',
  '8-12 Hari', 'Pique Cotton / Dryfit Pique Cepat Kering', 'Kerah rajut tebal dengan 2-3 kancing depan, belahan bawah samping, logo bordir dada.', NULL, 'Kaos polo olahraga semi-formal untuk senam pagi kantor BUMN, guru, dan peserta seminar olahraga.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-37', 'knv-037', 'konveksi', 'Konveksi Apparel', 'Stelan Kaos Olahraga SD Lengkap', ARRAY['sekolah']::TEXT[],
  90000, 'Rp 90.000', 'Rp 90.000 - Rp 122.000', '24 Pcs',
  '14-20 Hari', 'Baju PE Double + Celana Lotto Super', 'Baju lengan pendek + celana panjang berlis warna sekolah, sablon nama sekolah dada & punggung.', NULL, 'Paket seragam baju olahraga murid Sekolah Dasar dengan jahitan kuat tahan aktivitas bermain anak.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-38', 'knv-038', 'konveksi', 'Konveksi Apparel', 'Stelan Kaos Olahraga SMP Lengkap', ARRAY['sekolah']::TEXT[],
  105000, 'Rp 105.000', 'Rp 105.000 - Rp 142.000', '24 Pcs',
  '14-20 Hari', 'Baju TC / Dryfit Brazil + Celana Diadora', 'Desain dinamis sporty, sablon rubber/DTF identitas sekolah, elastis pinggang celana nyaman.', NULL, 'Seragam olahraga siswa Sekolah Menengah Pertama se-Indonesia.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-39', 'knv-039', 'konveksi', 'Konveksi Apparel', 'Stelan Kaos Olahraga SMA / SMK', ARRAY['sekolah']::TEXT[],
  120000, 'Rp 120.000', 'Rp 120.000 - Rp 162.000', '24 Pcs',
  '14-20 Hari', 'Baju Dryfit Milano Anti-UV + Celana Diadora Taiwan', 'Kombinasi warna modern, potongan pola anatomi remaja, cepat menyerap & menguapkan keringat.', NULL, 'Seragam olahraga SMA kekinian yang keren untuk ekstrakurikuler dan pelajaran jasmani.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-40', 'knv-040', 'konveksi', 'Konveksi Apparel', 'Stelan Jaket Training Olahraga Guru / Instansi', ARRAY['sekolah', 'seminar', 'organisasi']::TEXT[],
  200000, 'Rp 200.000', 'Rp 200.000 - Rp 270.000', '12 Pcs',
  '12-16 Hari', 'Micro Parasut / Diadora Taiwan Super', 'Satu set jaket berkerah sleting penuh + celana panjang serasi berfuring jaring.', NULL, 'Stelan training resmi untuk kontingen PORDA, guru olahraga, dan seragam dinas kebugaran.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-41', 'knv-041', 'konveksi', 'Konveksi Apparel', 'Seragam Batik Siswa SD Custom Logo', ARRAY['sekolah']::TEXT[],
  65000, 'Rp 65.000', 'Rp 65.000 - Rp 88.000', '30 Pcs',
  '14-21 Hari', 'Kain Bsy Sanwos / Katun Prima 70/90', 'Printing motif batik kustom logo tut wuri handayani / logo yayasan sekolah sendiri.', NULL, 'Baju kemeja batik resmi hari Kamis/Jumat untuk sekolah dasar negeri maupun swasta.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-42', 'knv-042', 'konveksi', 'Konveksi Apparel', 'Seragam Batik Siswa SMP Custom Logo', ARRAY['sekolah']::TEXT[],
  75000, 'Rp 75.000', 'Rp 75.000 - Rp 101.000', '30 Pcs',
  '14-21 Hari', 'Katun Prima / Poplin Dingin', 'Pola motif batik khas daerah atau identitas khusus sekolah, jahitan obras rapi.', NULL, 'Seragam batik resmi siswa-siswi tingkat SMP dengan warna cerah tidak luntur saat dicuci.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-43', 'knv-043', 'konveksi', 'Konveksi Apparel', 'Seragam Batik Siswa SMA / SMK', ARRAY['sekolah']::TEXT[],
  85000, 'Rp 85.000', 'Rp 85.000 - Rp 115.000', '30 Pcs',
  '14-21 Hari', 'Katun Berkolin / Bsy Halus', 'Potongan kemeja pria dan blus wanita dengan kancing tertutup rapi.', NULL, 'Batik resmi siswa SMA/SMK dengan desain motif elegan dan bahan adem dipakai seharian di kelas.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-44', 'knv-044', 'konveksi', 'Konveksi Apparel', 'Totebag Canvas Twill Tebal (Resleting)', ARRAY['seminar', 'kampus', 'event']::TEXT[],
  35000, 'Rp 35.000', 'Rp 35.000 - Rp 47.000', '25 Pcs',
  '5-8 Hari', 'Canvas Twill 10 Oz Kuat', 'Resleting utama YKK, kantong dalam kecil, sablon DTF cetak foto atau sablon manual.', NULL, 'Tas totebag kanvas hits mahasiswa dan souvenir eksklusif seminar kit perusahaan.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-45', 'knv-045', 'konveksi', 'Konveksi Apparel', 'Totebag D300 Water Repellent', ARRAY['seminar', 'event']::TEXT[],
  28000, 'Rp 28.000', 'Rp 28.000 - Rp 38.000', '50 Pcs',
  '5-8 Hari', 'Polyester D300 Tahan Percikan Air', 'Tekstur semi-glossy, tali jahit silang X pengunci beban berat, sablon logo presisi.', NULL, 'Tas seminar ekonomis namun tangguh menampung buku tebal dan laptop.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-46', 'knv-046', 'konveksi', 'Konveksi Apparel', 'Totebag Blacu Natural Ecopack', ARRAY['seminar', 'event', 'komunitas']::TEXT[],
  22000, 'Rp 22.000', 'Rp 22.000 - Rp 30.000', '50 Pcs',
  '5-7 Hari', 'Blacu Katun Natural Warna Broken White', 'Ramah lingkungan go-green, tali tali jinjing nyaman di pundak, sablon 1-2 warna.', NULL, 'Goodiebag alami untuk pameran seni, workshop ramah lingkungan, dan event kampus.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-47', 'knv-047', 'konveksi', 'Konveksi Apparel', 'Totebag Spunbond Press (Goodie Bag Murah)', ARRAY['event', 'seminar']::TEXT[],
  10000, 'Rp 10.000', 'Rp 10.000 - Rp 14.000', '100 Pcs',
  '3-5 Hari', 'Kain Spunbond 75 GSM Tebal', 'Teknologi ultrasonic press anti robek, gagang plong atau tali jinjing, cetak sablon.', NULL, 'Tas bingkisan hajatan, souvenir jalan sehat, dan wadah berkas seminar hemat biaya.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-48', 'knv-048', 'konveksi', 'Konveksi Apparel', 'Tas Serut (Drawstring String Bag Gym)', ARRAY['komunitas', 'event']::TEXT[],
  25000, 'Rp 25.000', 'Rp 25.000 - Rp 34.000', '25 Pcs',
  '5-8 Hari', 'Taslan / Parasut Cordura Ringan', 'Tali kur tebal empuk, lubang mata ayam anti karat, sablon logo komunitas besar.', NULL, 'Tas ransel serut praktis untuk membawa sepatu futsal, botol minum gym, atau baju ganti.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-49', 'knv-049', 'konveksi', 'Konveksi Apparel', 'Topi Trucker Jaring Udara', ARRAY['komunitas', 'event']::TEXT[],
  28000, 'Rp 28.000', 'Rp 28.000 - Rp 38.000', '24 Pcs',
  '5-8 Hari', 'Busa Lotto Depan + Jaring Polyester Belakang', 'Pengatur ukuran snap gesper plastik, sirkulasi angin sejuk, sablon DTF/Polyflex timbul.', NULL, 'Topi santai favorit kru panggung, anak nongkrong, dan merchandise konser.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-50', 'knv-050', 'konveksi', 'Konveksi Apparel', 'Topi Baseball Cakop Besi Premium', ARRAY['kampus', 'komunitas', 'seminar']::TEXT[],
  32000, 'Rp 32.000', 'Rp 32.000 - Rp 43.000', '24 Pcs',
  '7-10 Hari', 'Twill Sueding Katun Halus / Rafel Denim', 'Bordir komputer 3D tebal, gesper belakang cakop besi anti karat, pola lengkung pas di kepala.', NULL, 'Topi kasual premium standar distro untuk merchandise angkatan dan brand pakaian.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-51', 'knv-051', 'konveksi', 'Konveksi Apparel', 'Topi Snapback Rata Ala Hip-Hop', ARRAY['komunitas']::TEXT[],
  40000, 'Rp 40.000', 'Rp 40.000 - Rp 54.000', '24 Pcs',
  '7-10 Hari', 'Laken / Wool Rafel Tebal', 'Visor datar kaku dilapisi busa keras, bordir timbul busa 3D padat, snap 7 lubang.', NULL, 'Topi streetwear gaya skater dan penari modern yang menyukai tampilan berani.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-52', 'knv-052', 'konveksi', 'Konveksi Apparel', 'Topi Rimba Outdoor Tali Stopper', ARRAY['organisasi', 'komunitas', 'event']::TEXT[],
  45000, 'Rp 45.000', 'Rp 45.000 - Rp 61.000', '24 Pcs',
  '7-10 Hari', 'Ripstop / Twill Drill Kuat', 'Daun topi lebar pelindung matahari, tali dagu dengan pengunci stopper plastik, bordir logo.', NULL, 'Topi penjelajah untuk mahasiswa pecinta alam (Mapala), KKN pedesaan, dan ekspedisi hutan.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-53', 'knv-053', 'konveksi', 'Konveksi Apparel', 'Topi Bucket Hat Bulak-Balik', ARRAY['kampus', 'komunitas']::TEXT[],
  35000, 'Rp 35.000', 'Rp 35.000 - Rp 47.000', '24 Pcs',
  '7-10 Hari', 'Canvas Katun / Ripstop Reversible', 'Bisa dipakai bolak-balik dua warna berbeda, sablon bordir detail di kedua sisi.', NULL, 'Bucket hat kekinian untuk festival musik dan liburan pantai.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-54', 'knv-054', 'konveksi', 'Konveksi Apparel', 'Topi Miki Hat Peci Gaul Tanpa Pet', ARRAY['komunitas']::TEXT[],
  38000, 'Rp 38.000', 'Rp 38.000 - Rp 51.000', '24 Pcs',
  '7-10 Hari', 'Rafel Katun 7s Tebal', 'Model brimless peci modern, perekat velcro belakang kulit sintetis, bordir rapi.', NULL, 'Topi miki hat bergaya islami kontemporer untuk pengajian pemuda dan gaya kasual harian.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-55', 'knv-055', 'konveksi', 'Konveksi Apparel', 'Slayer Segitiga & Bandana Komunitas', ARRAY['organisasi', 'komunitas', 'event']::TEXT[],
  15000, 'Rp 15.000', 'Rp 15.000 - Rp 20.000', '50 Pcs',
  '4-6 Hari', 'Kain Saten Silk Halus / Katun Asahi', 'Bentuk segitiga atau segi empat 50x50cm, jahit neci keliling tepi rapi, sablon full logo.', NULL, 'Slayer identitas pelantikan anggota baru organisasi ormawa, pramuka, dan rombongan motor.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'knv-56', 'knv-056', 'konveksi', 'Konveksi Apparel', 'ARM Band Lengan Kapten & Panitia', ARRAY['event', 'organisasi', 'sekolah']::TEXT[],
  22000, 'Rp 22.000', 'Rp 22.000 - Rp 30.000', '10 Pcs',
  '4-6 Hari', 'Karet Elastis Tebal + Velcro Gesper', 'Dipasang di lengan atas, sablon tulisan ''KAPTEN'', ''PANITIA'', ''MEDIS'', warna stabilo terang.', NULL, 'Ban lengan elastis pengenal resmi petugas keamanan, medis, dan kapten turnamen.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'prc-01', 'prt-001', 'percetakan', 'Percetakan & Merchandise', 'ID Card PVC Standar ATM (Anti Luntur)', ARRAY['kampus', 'sekolah', 'seminar', 'event']::TEXT[],
  10000, 'Rp 10.000', 'Rp 10.000 - Rp 14.000', '5 Pcs',
  '2-4 Hari', 'PVC Solid Tebal 0.76 mm', 'Cetak 2 sisi high resolution glossy, anti terkelupas, sudut tumpul presisi.', NULL, 'Kartu tanda pengenal karyawan perusahaan, panitia acara, dan kartu pelajar sekolah.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'prc-02', 'prt-002', 'percetakan', 'Percetakan & Merchandise', 'Tali Lanyard Full Printing + Stopper', ARRAY['kampus', 'sekolah', 'seminar', 'event']::TEXT[],
  15000, 'Rp 15.000', 'Rp 15.000 - Rp 20.000', '20 Pcs',
  '3-5 Hari', 'Tissue Polyester Halus Lebar 2 cm', 'Printing sublimasi 2 sisi full color, kait cantolan besi tebal, sambungan stopper lepas-pasang.', NULL, 'Tali gantungan ID Card lembut di leher dengan warna tajam permanen yang tidak pudar.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'prc-03', 'prt-003', 'percetakan', 'Percetakan & Merchandise', 'KTA (Kartu Tanda Anggota) Hologram', ARRAY['organisasi', 'komunitas']::TEXT[],
  10000, 'Rp 10.000', 'Rp 10.000 - Rp 14.000', '10 Pcs',
  '3-5 Hari', 'PVC Rigid + Laminasi Hologram Pengaman', 'Dilengkapi barcode/QR code unik per anggota, nomor urut timbul (emboss) opsional.', NULL, 'Kartu legalitas resmi keanggotaan paguyuban, ormas, klub otomotif, dan asosiasi profesi.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'prc-04', 'prt-004', 'percetakan', 'Percetakan & Merchandise', 'E-Money / Flazz / Brizzi Custom Cetak UV', ARRAY['seminar', 'komunitas', 'event']::TEXT[],
  50000, 'Rp 50.000', 'Rp 50.000 - Rp 68.000', '1 Pcs',
  '3-5 Hari', 'Kartu Asli Bank Mandiri / BCA / BRI', 'Print mesin UV Flatbed Jepang tekstur doff/glossy, saldo nol, berfungsi normal di gerbang tol & KRL.', NULL, 'Souvenir premium bernilai guna tinggi yang bisa dipakai bayar tol dan belanja harian.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'prc-05', 'prt-005', 'percetakan', 'Percetakan & Merchandise', 'Notebook Hardcover Spiral / Jahit Jilid', ARRAY['seminar', 'kampus', 'sekolah']::TEXT[],
  35000, 'Rp 35.000', 'Rp 35.000 - Rp 47.000', '20 Pcs',
  '5-8 Hari', 'Cover Greyboard 30 dilapisi Art Paper Doff + Isi HVS 80gr Bergaris', 'Isi 50-100 lembar berlogo watermarked perusahaan, jilid ring kawat spiral hitam elegan.', NULL, 'Buku catatan seminar kit resmi untuk pelatihan kantor, rapat kerja tahunan, dan simposium.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'prc-06', 'prt-006', 'percetakan', 'Percetakan & Merchandise', 'Gantungan Kunci Art Paper 2 Sisi Laminasi', ARRAY['event', 'komunitas', 'sekolah']::TEXT[],
  7000, 'Rp 7.000', 'Rp 7.000 - Rp 9.000', '50 Pcs',
  '2-4 Hari', 'Art Paper 310gr + Laminasi Glossy/Doff', 'Ring gantung putar kuat, gambar bolak-balik bisa beda, bentuk pin bulat atau persegi.', NULL, 'Merchandise murah meriah untuk souvenir pemilu, doorprize reuni, dan promosi toko.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'prc-07', 'prt-007', 'percetakan', 'Percetakan & Merchandise', 'Gantungan Kunci Akrilik Laser Cutting', ARRAY['kampus', 'komunitas', 'event']::TEXT[],
  12000, 'Rp 12.000', 'Rp 12.000 - Rp 16.000', '30 Pcs',
  '3-5 Hari', 'Akrilik Bening Tebal 3 mm-4 mm', 'Potongan laser presisi mengikuti lekuk desain, cetak UV print 2 sisi tidak luntur, gantungan ring tebal.', NULL, 'Gantungan kunci estetik benang kaca mewah favorit karakter anime, band, dan organisasi kampus.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'prc-08', 'prt-008', 'percetakan', 'Percetakan & Merchandise', 'Medali Akrilik Wisuda & Kejuaraan', ARRAY['sekolah', 'kampus', 'event']::TEXT[],
  20000, 'Rp 20.000', 'Rp 20.000 - Rp 27.000', '20 Pcs',
  '3-5 Hari', 'Akrilik Bening / Mirror Gold 3 mm', 'Print UV high detail, include tali pita satin warna sekolah/juara siap pakai.', NULL, 'Medali penghargaan kelulusan siswa TK/SD/SMA serta turnamen futsal, basket, dan olimpiade.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'prc-09', 'prt-009', 'percetakan', 'Percetakan & Merchandise', 'Medali Logam Kuningan Cor / Etsa', ARRAY['event', 'kampus', 'seminar']::TEXT[],
  35000, 'Rp 35.000', 'Rp 35.000 - Rp 47.000', '20 Pcs',
  '10-14 Hari', 'Logam Kuningan / Timah Cor Dilapisi Gold/Silver/Bronze', 'Tekstur timbul emboss 3D mewah berbobot berat, dilapisi coating bening anti karat.', NULL, 'Medali bergengsi untuk lomba maraton internasional, kejuaraan PON, dan apresiasi purna bakti.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'prc-10', 'prt-010', 'percetakan', 'Percetakan & Merchandise', 'Cangkir Stainless Steel Vintage Camping', ARRAY['komunitas', 'seminar']::TEXT[],
  45000, 'Rp 45.000', 'Rp 45.000 - Rp 61.000', '20 Pcs',
  '4-6 Hari', 'Stainless Steel Food Grade Anti Karat', 'Gagang cangkir carabiner atau las paten, sablon logo laser grafir permanen perak.', NULL, 'Mug cangkir petualang tahan panas untuk seduh kopi di gunung dan merchandise kopi shop.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'prc-11', 'prt-011', 'percetakan', 'Percetakan & Merchandise', 'Stiker Vinyl Waterproof Anti-Air & Robek', ARRAY['komunitas', 'event', 'seminar']::TEXT[],
  15000, 'Rp 15.000', 'Rp 15.000 - Rp 20.000', '5 Pcs',
  '1-2 Hari', 'Bahan Vinyl Sintetis Putih Susu', 'Tahan panas matahari dan air, daya rekat lem sangat kuat untuk motor, laptop, botol minum.', NULL, 'Stiker outdoor awet bertahun-tahun tanpa pudar untuk stiker komunitas dan label botol.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'prc-12', 'prt-012', 'percetakan', 'Percetakan & Merchandise', 'Stiker Chromo Glossy Label Kemasan', ARRAY['event', 'seminar']::TEXT[],
  12000, 'Rp 12.000', 'Rp 12.000 - Rp 16.000', '5 Pcs',
  '1-2 Hari', 'Kertas Chromo Kilap Mengkilap', 'Hasil cetak warna cerah ekonomis, cocok ditempel di toples kue, box kardus, dan paperbag.', NULL, 'Label stiker produk makanan kemasan UMKM dan stiker segel box paket jualan.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'prc-13', 'prt-013', 'percetakan', 'Percetakan & Merchandise', 'Stiker Cutting Kiss-Cut & Die-Cut', ARRAY['komunitas', 'kampus']::TEXT[],
  20000, 'Rp 20.000', 'Rp 20.000 - Rp 27.000', '5 Pcs',
  '2-3 Hari', 'Vinyl Oracal / Camel + Laminasi Doff', 'Sudah dipotong presisi memakai mesin cutting Mimaki, tinggal kelupas dan tempel langsung.', NULL, 'Lembaran stiker pack lucu dan keren untuk bonus belanja kaos clothing distro.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'prc-14', 'prt-014', 'percetakan', 'Percetakan & Merchandise', 'Plastik Packing Klip Ziplock Sablon Baju', ARRAY['komunitas', 'seminar']::TEXT[],
  45000, 'Rp 45.000', 'Rp 45.000 - Rp 61.000', '5 Pcs',
  '3-5 Hari', 'Plastik Buram (Doff Frosted) Tebal 0.5 mm', 'Klip penutup ziplock kedap udara, lubang angin kecil, sablon merk pakaian Anda di depan.', NULL, 'Bungkus pakaian mewah layaknya brand distro mall ternama yang membuat produk semakin berkelas.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'prc-15', 'prt-015', 'percetakan', 'Percetakan & Merchandise', 'Box Packing Corrugated & Hardbox Mewah', ARRAY['seminar', 'komunitas']::TEXT[],
  9000, 'Rp 9.000', 'Rp 9.000 - Rp 12.000', '50 Pcs',
  '7-10 Hari', 'Karton E-Flute / Hardbox Rigid Board', 'Cetak offset fullcolor Heidelberg, laminasi doff, hot stamp foil emas/perak opsional.', NULL, 'Kotak kemasan baju kemeja, sepatu, kosmetik skincare, dan box hampers kado eksklusif.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'prc-16', 'prt-016', 'percetakan', 'Percetakan & Merchandise', 'Standing Pouch Zipper Sablon Makanan', ARRAY['seminar', 'komunitas']::TEXT[],
  5000, 'Rp 5.000', 'Rp 5.000 - Rp 7.000', '100 Pcs',
  '4-7 Hari', 'Kertas Kraft Coklat / Aluminium Foil Window', 'Bisa berdiri tegak di rak display, zipper pengunci renyah, jendela intip transparan.', NULL, 'Kemasan cemilan keripik, biji kopi arabika, dan bumbu dapur UMKM naik kelas.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'prc-17', 'prt-017', 'percetakan', 'Percetakan & Merchandise', 'Buku Yasin & Majmu Syarif Eksklusif', ARRAY['komunitas', 'event']::TEXT[],
  18000, 'Rp 18.000', 'Rp 18.000 - Rp 24.000', '30 Pcs',
  '4-7 Hari', 'Hardcover Bludru / Art Paper Emboss Foil Emas', 'Isi 128 - 256 halaman HVS/Art Paper, sisipan lembar foto & nama keluarga yang wafat.', NULL, 'Buku doa tahlil peringatan 40 hari, 100 hari, dan 1000 hari dengan jilid rapi kuat.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'prc-18', 'prt-018', 'percetakan', 'Percetakan & Merchandise', 'Buku Tahunan Sekolah (Yearbook / Buku Kenangan)', ARRAY['sekolah', 'kampus']::TEXT[],
  140000, 'Rp 140.000', 'Rp 140.000 - Rp 189.000', '30 Pcs',
  '14-25 Hari', 'Hardcover Doff + Kertas Matte Paper 150gr', 'Full color offset cetak tajam, jilid jahit benang hard binding, include box kemasan eksklusif.', NULL, 'Buku kenangan kenang-kenangan perpisahan siswa SD, SMP, SMA, dan wisuda angkatan kampus.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'prc-19', 'prt-019', 'percetakan', 'Percetakan & Merchandise', 'Map Ijazah & Raport Emboss Foil Emas', ARRAY['sekolah', 'kampus']::TEXT[],
  25000, 'Rp 25.000', 'Rp 25.000 - Rp 34.000', '50 Pcs',
  '7-12 Hari', 'ASE Tebal / PVC Mika Doff Timbul', 'Tulisan & lambang sekolah foil emas mengkilap timbul, dalam isi mika bening anti lengket.', NULL, 'Map tempat menyimpan sertifikat ijazah kelulusan dan raport siswa aman anti air.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'prc-20', 'prt-020', 'percetakan', 'Percetakan & Merchandise', 'Nota NCR Karbon Tembus (2-3 Ply)', ARRAY['seminar', 'komunitas']::TEXT[],
  22000, 'Rp 22.000', 'Rp 22.000 - Rp 30.000', '10 Pcs',
  '2-4 Hari', 'Kertas Karbon NCR Otomatis Tembus', 'Isi 50 set per buku, nomorator angka urut merah, garis porporasi sobek mudah rapi.', NULL, 'Kwitansi transaksi, nota penjualan kasir toko, dan bukti pembayaran resmi perusahaan.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'prc-21', 'prt-021', 'percetakan', 'Percetakan & Merchandise', 'Surat Jalan & Formulir Rangkap Kantor', ARRAY['seminar', 'organisasi']::TEXT[],
  22000, 'Rp 22.000', 'Rp 22.000 - Rp 30.000', '10 Pcs',
  '2-4 Hari', 'NCR 3-4 Ply (Putih, Merah, Kuning, Biru)', 'Kop surat resmi perusahaan, kolom tanda tangan penerima dan driver pengantar.', NULL, 'Dokumen operasional pengiriman barang logistik armada truk pabrik.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'prc-22', 'prt-022', 'percetakan', 'Percetakan & Merchandise', 'Stempel Flash Otomatis (Tanpa Bantalan)', ARRAY['organisasi', 'sekolah', 'seminar']::TEXT[],
  50000, 'Rp 50.000', 'Rp 50.000 - Rp 68.000', '1 Pcs',
  '1 Hari', 'Gagang Plastik Kuat + Karet Busa Flash Khusus', 'Bisa 1 sampai 3 warna tinta sekaligus, siap pakai ratusan kali cap, bisa diisi ulang.', NULL, 'Stempel cap resmi basah untuk legalisir surat keputusan, stempel PT, dan panitia event.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'prc-23', 'prt-023', 'percetakan', 'Percetakan & Merchandise', 'Kipas Tangan Promosi Plastik PVC', ARRAY['event', 'seminar', 'komunitas']::TEXT[],
  8000, 'Rp 8.000', 'Rp 8.000 - Rp 11.000', '100 Pcs',
  '3-5 Hari', 'Art Cartoon 310gr Doff / Plastik PP Tebal', 'Gagang jepit plastik warna-warni, cetak 2 sisi full color, tahan angin kencang.', NULL, 'Souvenir penyejuk saat kampanye pameran outdoor, tabligh akbar, dan jalan santai.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'prc-24', 'prt-024', 'percetakan', 'Percetakan & Merchandise', 'Gelang Karet (Rubber Wristband Timbul)', ARRAY['komunitas', 'event', 'kampus']::TEXT[],
  12000, 'Rp 12.000', 'Rp 12.000 - Rp 16.000', '50 Pcs',
  '7-10 Hari', 'Silikon Karet Sintetis Lentur Anti Putus', 'Tulisan timbul emboss/deboss berwarna, anti air aman dipakai mandi dan berenang.', NULL, 'Gelang gaya komunitas anak muda, aksesoris donasi amal, dan suporter olahraga.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'prc-25', 'prt-025', 'percetakan', 'Percetakan & Merchandise', 'Gelang Tiket Konser / Event (Bahan Tyvek Anti Air)', ARRAY['event', 'kampus']::TEXT[],
  3000, 'Rp 3.000', 'Rp 3.000 - Rp 4.000', '100 Pcs',
  '2-3 Hari', 'Kertas Sintetis Tyvek DuPont USA', 'Anti sobek, tahan air, perekat segel sekali pakai rusak (anti kecurangan pindah tangan).', NULL, 'Tiket gelang masuk wahana wisata kolam renang, konser musik, dan festival kuliner.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'prc-26', 'prt-026', 'percetakan', 'Percetakan & Merchandise', 'Pulpen Promosi Custom Cetak Logo', ARRAY['seminar', 'kampus', 'sekolah']::TEXT[],
  6000, 'Rp 6.000', 'Rp 6.000 - Rp 8.000', '50 Pcs',
  '2-4 Hari', 'Plastik ABS / Pulpen Stylus Touchscreen', 'Tinta hitam pekat lancar tidak macet, sablon logo/nama perusahaan di badan pulpen.', NULL, 'Alat tulis souvenir wajib dalam paket seminar kit rapat kerja dan perhotelan.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'prc-27', 'prt-027', 'percetakan', 'Percetakan & Merchandise', 'Tumbler Sakura Stainless Steel Panas-Dingin', ARRAY['seminar', 'kampus', 'komunitas']::TEXT[],
  42000, 'Rp 42.000', 'Rp 42.000 - Rp 57.000', '20 Pcs',
  '3-5 Hari', 'Stainless Steel SUS 304 Vacuum Flask', 'Menjaga suhu panas/dingin hingga 8 jam, kapasitas 500ml, grafir laser / sablon UV.', NULL, 'Botol minum paling populer untuk merchandise kantor, kado pimpinan, dan relasi bisnis.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'prc-28', 'prt-028', 'percetakan', 'Percetakan & Merchandise', 'Tumbler Niagara Lock Tutup Pengunci', ARRAY['seminar', 'komunitas']::TEXT[],
  45000, 'Rp 45.000', 'Rp 45.000 - Rp 61.000', '20 Pcs',
  '3-5 Hari', 'Stainless 304 Tahan Banting 500ml', 'Tombol one-touch push lid dengan kancing pengaman anti tumpah di dalam tas.', NULL, 'Tumbler modern berpenampilan ramping yang mudah dibuka dengan satu tangan.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'prc-29', 'prt-029', 'percetakan', 'Percetakan & Merchandise', 'Tumbler LED Touchscreen Indikator Suhu Air', ARRAY['seminar', 'event']::TEXT[],
  55000, 'Rp 55.000', 'Rp 55.000 - Rp 74.000', '20 Pcs',
  '3-5 Hari', 'Smart Thermos Sensor Suhu Layar Sentuh', 'Layar digital LED menampilkan suhu celcius air saat tutup disentuh, include saringan teh.', NULL, 'Tumbler canggih futuristik yang sangat berkesan saat dijadikan bingkisan narasumber.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'prc-30', 'prt-030', 'percetakan', 'Percetakan & Merchandise', 'Tumbler Insert Paper (Art Paper Custom)', ARRAY['sekolah', 'event', 'komunitas']::TEXT[],
  30000, 'Rp 30.000', 'Rp 30.000 - Rp 41.000', '30 Pcs',
  '2-4 Hari', 'Plastik BPA Free Food Grade', 'Kertas gambar di dalam dinding ganda mika bening, bisa ganti foto sendiri sesuka hati.', NULL, 'Botol minum murah bergambar foto angkatan murid sekolah dan suvenir ulang tahun anak.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'prc-31', 'prt-031', 'percetakan', 'Percetakan & Merchandise', 'Gelas Mug Keramik Coating Putih Bersih', ARRAY['seminar', 'kampus', 'komunitas']::TEXT[],
  25000, 'Rp 25.000', 'Rp 25.000 - Rp 34.000', '20 Pcs',
  '2-4 Hari', 'Keramik Porselen Putih Standar SNI', 'Cetak digital sublim warna tajam mengkilap, aman untuk microwave dan mesin cuci piring.', NULL, 'Mug kopi favorit untuk kenang-kenangan perpisahan kantor dan merchandise kafe.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'prc-32', 'prt-032', 'percetakan', 'Percetakan & Merchandise', 'Banner Spanduk Flexy Outdoor (China / Korea)', ARRAY['event', 'seminar', 'organisasi', 'sekolah']::TEXT[],
  25000, 'Rp 25.000', 'Rp 25.000 - Rp 34.000', '1 Pcs',
  '1 Hari', 'Flexi 280gr - 440gr Korea Tebal', 'Mesin cetak outdoor berkecepatan tinggi, mata ayam pengikat di tiap sudut, tahan terik hujan.', NULL, 'Spanduk rentang panggung seminar, ucapan selamat datang wisuda, dan baliho promosi jalanan.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'prc-33', 'prt-033', 'percetakan', 'Percetakan & Merchandise', 'X-Banner Stand Promosi Portable (Ukuran 60x160)', ARRAY['seminar', 'event', 'kampus']::TEXT[],
  80000, 'Rp 80.000', 'Rp 80.000 - Rp 108.000', '1 Pcs',
  '1 Hari', 'Bahan Albatros Doff / Luster + Kaki Rangka Fiber Colok', 'Sudah lengkap cetak banner + tiang rangka X elastis + sarung tas pembungkus hitam.', NULL, 'Display berdiri praktis di depan pintu ruangan sidang skripsi, loket informasi, dan toko.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'prc-34', 'prt-034', 'percetakan', 'Percetakan & Merchandise', 'Roll Up Banner Aluminium Kokoh (Ukuran 80x200)', ARRAY['seminar', 'event', 'organisasi']::TEXT[],
  200000, 'Rp 200.000', 'Rp 200.000 - Rp 270.000', '1 Pcs',
  '1-2 Hari', 'Bahan Albatros Anti Kerut + Kerangka Tabung Aluminium Mewah', 'Mekanisme gulung otomatis praktis ditarik ke atas, berbobot kokoh anti jatuh tertiup angin.', NULL, 'Display promosi pameran hotel bintang 5 dan presentasi perusahaan terhormat.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'prc-35', 'prt-035', 'percetakan', 'Percetakan & Merchandise', 'Brosur Promosi Flyer Full Color (A5 / A4)', ARRAY['seminar', 'event', 'sekolah']::TEXT[],
  275000, 'Rp 275.000', 'Rp 275.000 - Rp 371.000', '1 Pcs',
  '2-4 Hari', 'Art Paper 120gr - 150gr Kilap', 'Cetak 2 sisi mesin Heidelberg, lipat 2 atau lipat 3 rapi presisi.', NULL, 'Brosur pendaftaran murid baru sekolah/kampus dan selebaran menu makanan restoran.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'prc-36', 'prt-036', 'percetakan', 'Percetakan & Merchandise', 'Kartu Nama Bisnis Box Eksklusif', ARRAY['seminar', 'organisasi']::TEXT[],
  35000, 'Rp 35.000', 'Rp 35.000 - Rp 47.000', '1 Pcs',
  '1 Hari', 'Art Carton 260gr + Laminasi Doff Halus', 'Sudah include kotak plastik mika bening, cetak 2 sisi tajam tidak luntur.', NULL, 'Kartu identitas relasi kerja untuk direktur, manajer, dosen, dan staf marketing.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'prc-37', 'prt-037', 'percetakan', 'Percetakan & Merchandise', 'Spinwheel Roda Putar Undian Doorprize', ARRAY['event', 'seminar']::TEXT[],
  450000, 'Rp 450.000', 'Rp 450.000 - Rp 608.000', '1 Pcs',
  '3-5 Hari', 'Papan MDF / PVC Foam + Tiang Kaki Tripod Besi', 'Roda berputar mulus dengan jarum penunjuk bunyi ''klik-klik'', stiker bisa diubah-ubah.', NULL, 'Permainan game pemikat keramaian di booth pameran, bazaar kampus, dan gathering instansi.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'prc-38', 'prt-038', 'percetakan', 'Percetakan & Merchandise', 'Stand Booth Portable Lipat (Event / Bazaar)', ARRAY['event', 'seminar']::TEXT[],
  850000, 'Rp 850.000', 'Rp 850.000 - Rp 1.148.000', '1 Pcs',
  '2-4 Hari', 'Rangka PVC Meja Lipat Kokoh + Stiker Brand Vinyl', 'Meja display bisa dilipat masuk tas jinjing, header papan nama di bagian atas.', NULL, 'Meja jualan praktis untuk sampling produk minuman, pendaftaran member, dan bazaar kampus.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'prc-39', 'prt-039', 'percetakan', 'Percetakan & Merchandise', 'Nama Dada Akrilik & Papan Nama Meja (Name Tag)', ARRAY['organisasi', 'sekolah', 'seminar']::TEXT[],
  75000, 'Rp 75.000', 'Rp 75.000 - Rp 101.000', '1 Pcs',
  '2-3 Hari', 'Akrilik Bening 2mm Dilapisi Resin Cembung Lycal', 'Pengait magnet kuat anti merusak baju atau peniti penusuk, nama & logo timbul mengkilap.', NULL, 'Nama dada pejabat dinas, perawat, guru sekolah, dan papan nama meja pimpinan kantor.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'prc-40', 'prt-040', 'percetakan', 'Percetakan & Merchandise', 'Neon Box Akrilik LED Toko & Kantor', ARRAY['organisasi', 'komunitas']::TEXT[],
  950000, 'Rp 950.000', 'Rp 950.000 - Rp 1.283.000', '1 Pcs',
  '4-7 Hari', 'Akrilik Susu 3mm + Kerangka Plat Aluminium + Lampu LED Modul', 'Bentuk bulat atau persegi panjang, nyala lampu terang hemat daya listrik, tahan hujan.', NULL, 'Plang nama kantor/workshop menyala terang di malam hari agar mudah ditemukan konsumen.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'prc-41', 'prt-042', 'percetakan', 'Percetakan & Merchandise', 'Payung Promosi Golf / Lipat Cetak Logo', ARRAY['seminar', 'organisasi']::TEXT[],
  65000, 'Rp 65.000', 'Rp 65.000 - Rp 88.000', '30 Pcs',
  '5-8 Hari', 'Kain Parasut Silver Anti-UV + Rangka Besi Fiber', 'Ukuran payung standar atau payung golf jumbo, sablon logo perusahaan di tiap panel daun payung.', NULL, 'Souvenir bermanfaat yang melindungi nasabah bank dan mitra kerja dari hujan dan panas.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'prc-42', 'prt-041', 'percetakan', 'Percetakan & Merchandise', 'Paper Bag Kraft & Ivory Tali Kur Mewah', ARRAY['seminar', 'komunitas', 'event']::TEXT[],
  8000, 'Rp 8.000', 'Rp 8.000 - Rp 11.000', '100 Pcs',
  '5-7 Hari', 'Kertas Kraft Coklat Ecopack / Ivory 210gr Laminasi Doff', 'Alas karton tebal penguat bawah, tali kur atau pita satin manis, sablon/offset fullcolor.', NULL, 'Tas belanja belanjaan butik pakaian dan kantong hampers souvenir hajatan pernikahan.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'prc-43', 'prt-043', 'percetakan', 'Percetakan & Merchandise', 'Jam Dinding Custom Logo Perusahaan', ARRAY['seminar', 'organisasi', 'sekolah']::TEXT[],
  55000, 'Rp 55.000', 'Rp 55.000 - Rp 74.000', '20 Pcs',
  '3-5 Hari', 'Plastik Tebal Ring Chrome + Mesin Quartz Sweep Hening', 'Diameter 30 cm, kaca jernih, cetak dial latar belakang jarum jam dengan foto/logo kantor.', NULL, 'Kenang-kenangan yang pasti dipajang di dinding ruang tamu dan kelas sekolah bertahun-tahun.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'prc-44', 'prt-044', 'percetakan', 'Percetakan & Merchandise', 'Kalender Dinding Spiral / Klep Seng', ARRAY['sekolah', 'organisasi', 'seminar']::TEXT[],
  25000, 'Rp 25.000', 'Rp 25.000 - Rp 34.000', '50 Pcs',
  '7-12 Hari', 'Art Paper 150gr Kilap Tebal', 'Pilihan isi 3 lembar (caturwulan), 6 lembar (dwibulanan), atau 12 lembar lengkap pasaran Jawa & hijriyah.', NULL, 'Media promosi akhir tahun paling efektif menjangkau pelanggan sepanjang 365 hari.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'prc-45', 'prt-045', 'percetakan', 'Percetakan & Merchandise', 'Kalender Meja Duduk Hardboard Eksklusif', ARRAY['seminar', 'organisasi', 'kampus']::TEXT[],
  35000, 'Rp 35.000', 'Rp 35.000 - Rp 47.000', '30 Pcs',
  '7-12 Hari', 'Dudukan Linen Tebal Kaku + Kertas Art Carton 230gr Jilid Ring Kawat', 'Desain profesional estetik menghiasi meja kerja para pimpinan dan eksekutif kantor.', NULL, 'Kalender meja premium untuk hadiah nasabah prioritas perbankan dan relasi VIP.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'sbl-01', 'sbl-001', 'sublim', 'Sublimasi & Jersey', 'Jersey Atasan Sepak Bola & Futsal', ARRAY['komunitas', 'kampus', 'sekolah', 'event']::TEXT[],
  95000, 'Rp 95.000', 'Rp 95.000 - Rp 128.000', '12 Pcs',
  '6-9 Hari', 'Milano Dry-Fit / Brazil Anti-Bakteri', 'Full print mesin Mimaki jepang, bebas pasang nama punggung & nomor punggung, kerah V-neck/O-neck.', NULL, 'Baju jersey tim sepak bola & futsal dengan sirkulasi keringat cepat kering dan warna menyala tajam.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'sbl-02', 'sbl-002', 'sublim', 'Sublimasi & Jersey', 'Jersey Stelan Sepak Bola (Baju + Celana)', ARRAY['komunitas', 'kampus', 'sekolah']::TEXT[],
  150000, 'Rp 150.000', 'Rp 150.000 - Rp 203.000', '12 Pcs',
  '7-10 Hari', 'Dry-Fit Milano Tebal Lembut', 'Satu set baju full sublim + celana futsal nomor serasi bertali kolor elastis.', NULL, 'Stelan komplit seragam tanding turnamen liga antar kampus, instansi, dan sekolah.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'sbl-03', 'sbl-003', 'sublim', 'Sublimasi & Jersey', 'Jersey Atasan Badminton / Bulutangkis', ARRAY['komunitas', 'event', 'seminar']::TEXT[],
  95000, 'Rp 95.000', 'Rp 95.000 - Rp 128.000', '12 Pcs',
  '6-9 Hari', 'Dry-Fit Titik Jarum / Pique Sport', 'Pola raglan fleksibel saat smash kencang, jahitan overdeck lentur tidak mudah robek.', NULL, 'Baju bulutangkis ringan berstandar atlet PBSI untuk latihan harian dan kejuaraan terbuka.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'sbl-04', 'sbl-004', 'sublim', 'Sublimasi & Jersey', 'Jersey Stelan Badminton Lengkap', ARRAY['komunitas', 'seminar']::TEXT[],
  150000, 'Rp 150.000', 'Rp 150.000 - Rp 203.000', '12 Pcs',
  '7-10 Hari', 'Dry-Fit Milano + Celana Kantong Saku Kanan-Kiri', 'Satu paket baju badminton + celana pendek bersaku aman membawa kok dan ponsel.', NULL, 'Seragam komplit klub persatuan bulutangkis (PB) dan ganda putra/putri.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'sbl-05', 'sbl-005', 'sublim', 'Sublimasi & Jersey', 'Jersey Atasan Basket Tanpa Lengan (Singlet)', ARRAY['kampus', 'sekolah', 'komunitas']::TEXT[],
  90000, 'Rp 90.000', 'Rp 90.000 - Rp 122.000', '12 Pcs',
  '6-9 Hari', 'Dry-Fit Benzema / Pori Kasar Breathable', 'Kerah leher V lebar, lingkar ketiak leluasa saat shooting, rib elastis motif belang.', NULL, 'Kaos basket tanpa lengan sejuk maksimal untuk turnamen DBL dan liga kampus.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'sbl-06', 'sbl-006', 'sublim', 'Sublimasi & Jersey', 'Jersey Stelan Basket (Baju + Celana Jumbo)', ARRAY['kampus', 'sekolah', 'komunitas']::TEXT[],
  150000, 'Rp 150.000', 'Rp 150.000 - Rp 203.000', '12 Pcs',
  '7-10 Hari', 'Dry-Fit Benzema Tebal Double Mesh', 'Potongan celana basket selutut yang leluasa bergerak lompat dan berlari kencang.', NULL, 'Stelan basket komplit untuk tim sekolah, universitas, dan klub kompetisi.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'sbl-07', 'sbl-007', 'sublim', 'Sublimasi & Jersey', 'Jersey Atasan Voli Putra & Putri', ARRAY['sekolah', 'kampus', 'komunitas']::TEXT[],
  95000, 'Rp 95.000', 'Rp 95.000 - Rp 128.000', '12 Pcs',
  '6-9 Hari', 'Dry-Fit Waffle / Milano Elastis', 'Pilihan lengan buntung, pendek, atau panjang untuk pemain berhijab, nomor dada besar.', NULL, 'Kostum voli lentur tahan gesekan lantai lapangan saat diving menyelamatkan bola.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'sbl-08', 'sbl-008', 'sublim', 'Sublimasi & Jersey', 'Jersey Stelan Voli Lengkap', ARRAY['sekolah', 'kampus', 'komunitas']::TEXT[],
  150000, 'Rp 150.000', 'Rp 150.000 - Rp 203.000', '12 Pcs',
  '7-10 Hari', 'Dry-Fit Milano 100% Polyester', 'Baju + celana pendek berkolor kuat anti melorot saat melompat tinggi.', NULL, 'Seragam komplit klub bola voli turnamen antar desa dan instansi piala bupati.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'sbl-09', 'sbl-009', 'sublim', 'Sublimasi & Jersey', 'Jersey Komunitas Kicau Mania (Burung)', ARRAY['komunitas']::TEXT[],
  100000, 'Rp 100.000', 'Rp 100.000 - Rp 135.000', '12 Pcs',
  '6-9 Hari', 'Dry-Fit Serena Halus Mengkilap', 'Full print 3D motif burung murai batu, kacer, lovebird sangat realistis dan megah.', NULL, 'Kebanggaan komunitas pecinta gantangan burung berkicau seluruh tanah air.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'sbl-10', 'sbl-010', 'sublim', 'Sublimasi & Jersey', 'Jersey Mancing Mania Lengan Panjang Berkupluk (Hoodie)', ARRAY['komunitas']::TEXT[],
  110000, 'Rp 110.000', 'Rp 110.000 - Rp 149.000', '12 Pcs',
  '6-9 Hari', 'Dry-Fit Anti-UV Sun Protection UPF 50+', 'Lengan panjang pelindung sinar matahari laut, kupluk kepala serut, grafis ikan marlin/tenggiri tajam.', NULL, 'Baju mancing laut dan kolam harian yang sejuk dan melindungi kulit dari sengatan sinar UV.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'sbl-11', 'sbl-011', 'sublim', 'Sublimasi & Jersey', 'Jersey Sepeda Gowes (Bikes Road / MTB)', ARRAY['komunitas']::TEXT[],
  120000, 'Rp 120.000', 'Rp 120.000 - Rp 162.000', '12 Pcs',
  '6-9 Hari', 'Dry-Fit Brazil Aerodinamis', '3 saku kantong belakang pinggang tempat botol/HP, resleting depan setengah dada, scotlight reflektif.', NULL, 'Jersey pesepeda gunung (MTB) maupun roadbike dengan kantung belakang khas yang ergonomis.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'sbl-12', 'sbl-012', 'sublim', 'Sublimasi & Jersey', 'Jersey Moto Cross / Trail Adventure', ARRAY['komunitas']::TEXT[],
  125000, 'Rp 125.000', 'Rp 125.000 - Rp 169.000', '12 Pcs',
  '6-9 Hari', 'Dry-Fit Pique Tebal Tahan Gesekan', 'Lengan panjang dengan manset elastis kencang, potongan leher nyaman saat memakai pelindung leher.', NULL, 'Jersey trabas lumpur dan sirkuit balap motor trail dengan grafis sponsor agresif.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'sbl-13', 'sbl-013', 'sublim', 'Sublimasi & Jersey', 'Jersey Animasi Cosplay & E-Sport Gaming', ARRAY['komunitas', 'kampus']::TEXT[],
  100000, 'Rp 100.000', 'Rp 100.000 - Rp 135.000', '12 Pcs',
  '6-9 Hari', 'Milano Dry-Fit Premium', 'Warna gradasi tajam karakter anime jepang / game Mobile Legends/PUBG tanpa pecah.', NULL, 'Kostum turnamen tim esport gaming dan komunitas wibu/cosplay event festival jepang.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'sbl-14', 'sbl-014', 'sublim', 'Sublimasi & Jersey', 'Atasan Jersey Anak Sekolah Sepak Bola (SSB)', ARRAY['sekolah', 'komunitas']::TEXT[],
  75000, 'Rp 75.000', 'Rp 75.000 - Rp 101.000', '12 Pcs',
  '6-9 Hari', 'Dry-Fit Brazil Dingin & Lembut', 'Ukuran khusus anak umur 6 - 13 tahun, bahan hipoalergenik tidak bikin gatal biang keringat.', NULL, 'Jersey akademi bola anak-anak usia dini dengan desain profesional seperti bintang idola.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'sbl-15', 'sbl-015', 'sublim', 'Sublimasi & Jersey', 'Stelan Jersey Anak Lengkap (Baju + Celana)', ARRAY['sekolah', 'komunitas']::TEXT[],
  115000, 'Rp 115.000', 'Rp 115.000 - Rp 155.000', '12 Pcs',
  '7-10 Hari', 'Dry-Fit Milano Halus Anak', 'Satu set kaos bola anak + celana nomor serasi, jahitan awet tahan ditarik lawan tanding.', NULL, 'Seragam komplit bertanding untuk siswa Sekolah Sepak Bola (SSB) dan turnamen antar SD.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'sbl-16', 'sbl-016', 'sublim', 'Sublimasi & Jersey', 'Jersey Running Maraton Ringan Breathable', ARRAY['event', 'komunitas']::TEXT[],
  90000, 'Rp 90.000', 'Rp 90.000 - Rp 122.000', '12 Pcs',
  '6-8 Hari', 'Dry-Fit Feather-Light Ultra Tipis', 'Sangat ringan serasa tidak memakai baju, jahitan flatlock anti lecet gesekan puting susu saat maraton.', NULL, 'Baju lari resmi event 5K, 10K, Half Marathon, dan komunitas pelari perkotaan.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'sbl-17', 'sbl-017', 'sublim', 'Sublimasi & Jersey', 'Hijab Printing Voal Premium Sublimasi', ARRAY['seminar', 'komunitas', 'sekolah']::TEXT[],
  55000, 'Rp 55.000', 'Rp 55.000 - Rp 74.000', '10 Pcs',
  '4-7 Hari', 'Voal Ultrafine / Paris Premium 115x115 cm', 'Tepi laser cutting rapi melengkung cantik, bahan tegak di dahi, motif corak custom tidak pasaran.', NULL, 'Jilbab segi empat motif eksklusif untuk seragam majelis taklim, dharma wanita, dan brand hijab muslimah.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'sbl-18', 'sbl-018', 'sublim', 'Sublimasi & Jersey', 'Kerudung Printing Segi Empat Instan', ARRAY['sekolah', 'komunitas']::TEXT[],
  55000, 'Rp 55.000', 'Rp 55.000 - Rp 74.000', '10 Pcs',
  '4-7 Hari', 'Voal Water Repellent / Voal Trypan', 'Teknologi tahan cipratan air gerimis, motif floral monogram mewah nama brand sendiri.', NULL, 'Kerudung seragam guru sekolah islam terpadu dan souvenir pengajian akbar.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'sbl-19', 'sbl-019', 'sublim', 'Sublimasi & Jersey', 'Kemeja Full Printing Floral / Etnik Modern', ARRAY['kampus', 'komunitas', 'event']::TEXT[],
  155000, 'Rp 155.000', 'Rp 155.000 - Rp 209.000', '12 Pcs',
  '8-12 Hari', 'Kain Rayon Twill / Katun Silky Halus', 'Printing warna meresap ke serat kain tidak kaku, kerah hawaiian pantai atau kerah formal kemeja.', NULL, 'Kemeja motif pantai tropis dan batik kontemporer untuk seragam liburan rombongan kantor.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
  id, erp_id, category_id, category_name, name, tags,
  base_selling_price, price_formatted, price_range, moq,
  lead_time, material, specs, image_url, description
) VALUES (
  'sbl-20', 'sbl-020', 'sublim', 'Sublimasi & Jersey', 'Jaket Full Printing Sublimasi (Bomber / Windbreaker)', ARRAY['komunitas', 'kampus', 'event']::TEXT[],
  195000, 'Rp 195.000', 'Rp 195.000 - Rp 263.000', '12 Pcs',
  '10-14 Hari', 'Parasut Mikro / Taslan Sublim Coating', 'Seluruh badan, lengan, dan kupluk dicetak grafis artistik full color, furing dalam katun lembut.', NULL, 'Jaket berpenampilan mencolok penuh warna untuk klub motor, atlet e-sport, dan merchandise musisi.'
) ON CONFLICT (erp_id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  tags = EXCLUDED.tags,
  base_selling_price = EXCLUDED.base_selling_price,
  price_formatted = EXCLUDED.price_formatted,
  price_range = EXCLUDED.price_range,
  moq = EXCLUDED.moq,
  lead_time = EXCLUDED.lead_time,
  material = EXCLUDED.material,
  specs = EXCLUDED.specs,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

