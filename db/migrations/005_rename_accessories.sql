-- Migration: 005_rename_accessories.sql
-- Description: rename the site to thaotranBMT and add the "Phụ Kiện" category
-- Idempotent: safe to run more than once

UPDATE site_settings SET site_name = 'thaotranBMT' WHERE id = 1 AND site_name LIKE 'ShoesStore%';
UPDATE site_settings SET footer_text = REPLACE(footer_text, 'ShoesStore', 'thaotranBMT') WHERE id = 1 AND footer_text LIKE '%ShoesStore%';

INSERT INTO categories (name, slug) VALUES ('Phụ Kiện', 'phu-kien') ON DUPLICATE KEY UPDATE name = VALUES(name);
