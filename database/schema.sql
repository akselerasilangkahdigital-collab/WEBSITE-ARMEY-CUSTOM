-- ========================================================
-- PT ARMEY DIGITAMA NUSANTARA
-- PostgreSQL Official Database Schema (Katalog Produk ERP ARMEY)
-- ========================================================

-- 1. TABEL KATEGORI
CREATE TABLE IF NOT EXISTS categories (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) NOT NULL,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. TABEL PRODUK KATALOG
CREATE TABLE IF NOT EXISTS products (
    id VARCHAR(50) PRIMARY KEY,
    erp_id VARCHAR(50) UNIQUE NOT NULL,
    category_id VARCHAR(50) NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
    category_name VARCHAR(100) NOT NULL,
    name VARCHAR(255) NOT NULL,
    tags TEXT[] NOT NULL DEFAULT '{}',
    base_selling_price NUMERIC(15, 2) NOT NULL,
    price_formatted VARCHAR(50) NOT NULL,
    price_range VARCHAR(100) NOT NULL,
    moq VARCHAR(50) NOT NULL,
    lead_time VARCHAR(50),
    material TEXT,
    specs TEXT,
    image_url TEXT,
    description TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. INDEX UNTUK PERFORMA QUERY
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_erp_id ON products(erp_id);
CREATE INDEX IF NOT EXISTS idx_products_is_active ON products(is_active);
CREATE INDEX IF NOT EXISTS idx_products_tags ON products USING GIN(tags);
