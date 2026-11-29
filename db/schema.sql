-- Lavin Gallery — MySQL schema
-- Run this in HeidiSQL: open your connection, then File > Run SQL file, or paste it into the Query tab.
-- Safe to re-run: it drops and recreates the tables, so your test data is wiped each time.

CREATE DATABASE IF NOT EXISTS lavin
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE lavin;

DROP TABLE IF EXISTS product_images;
DROP TABLE IF EXISTS variants;
DROP TABLE IF EXISTS products;

CREATE TABLE products (
  id            INT UNSIGNED NOT NULL AUTO_INCREMENT,
  slug          VARCHAR(120)  NOT NULL,
  -- Short code the customer sends in the DM (e.g. LV-13), so the shop knows the product at a glance.
  code          VARCHAR(12)   NOT NULL,
  brand         VARCHAR(100)  NOT NULL,
  name          VARCHAR(160)  NOT NULL,
  category      ENUM('perfume','makeup','accessory') NOT NULL,
  subcategory   VARCHAR(40)   NULL,
  mood          ENUM('fresh','floral','sweet','warm','woody') NULL,
  notes_top     VARCHAR(255)  NULL,
  notes_mid     VARCHAR(255)  NULL,
  notes_base    VARCHAR(255)  NULL,
  description   TEXT          NULL,
  featured      TINYINT(1)    NOT NULL DEFAULT 0,
  in_stock      TINYINT(1)    NOT NULL DEFAULT 1,
  sort_order    INT           NOT NULL DEFAULT 0,
  created_at    TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_products_slug (slug),
  UNIQUE KEY uq_products_code (code),
  KEY idx_products_category (category, subcategory),
  KEY idx_products_mood (mood),
  KEY idx_products_featured (featured)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- One row per size (perfume) or per shade (makeup).
-- price_toman is NULL while the shop confirms prices in the DM (the owner's decision in docs/CONTENT.md).
CREATE TABLE variants (
  id            INT UNSIGNED NOT NULL AUTO_INCREMENT,
  product_id    INT UNSIGNED NOT NULL,
  label         VARCHAR(80)   NOT NULL,
  shade_hex     CHAR(7)       NULL,
  price_toman   INT UNSIGNED  NULL,
  in_stock      TINYINT(1)    NOT NULL DEFAULT 1,
  sort_order    INT           NOT NULL DEFAULT 0,
  PRIMARY KEY (id),
  KEY idx_variants_product (product_id, sort_order),
  CONSTRAINT fk_variants_product
    FOREIGN KEY (product_id) REFERENCES products (id)
    ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Only the file name is stored. The API turns it into a URL (/uploads/<filename>),
-- so moving the images later doesn't mean editing the database.
CREATE TABLE product_images (
  id            INT UNSIGNED NOT NULL AUTO_INCREMENT,
  product_id    INT UNSIGNED NOT NULL,
  filename      VARCHAR(200)  NOT NULL,
  alt           VARCHAR(160)  NULL,
  sort_order    INT           NOT NULL DEFAULT 0,
  PRIMARY KEY (id),
  KEY idx_images_product (product_id, sort_order),
  CONSTRAINT fk_images_product
    FOREIGN KEY (product_id) REFERENCES products (id)
    ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
