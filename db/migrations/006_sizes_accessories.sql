-- Migration: 006_sizes_accessories.sql
-- Description: shoe sizes 35-45 (whole sizes only), separate accessory sizes, brand "Khác"
-- Idempotent: duplicate column errors are ignored by scripts/migrate.mjs, inserts use ON DUPLICATE KEY

ALTER TABLE sizes ADD COLUMN kind ENUM('shoe','accessory') NOT NULL DEFAULT 'shoe';
ALTER TABLE sizes ADD COLUMN is_active TINYINT(1) NOT NULL DEFAULT 1;

-- Size 35 did not exist in the seed data (it started at 36).
INSERT INTO sizes (label, eu, us, cm, sort_order, kind) VALUES ('35', 35, 1.5, 22.0, 0, 'shoe')
  ON DUPLICATE KEY UPDATE kind = 'shoe';

-- Accessory sizes (bags, clothes, insoles). eu/us/cm are not meaningful for them.
INSERT INTO sizes (label, eu, us, cm, sort_order, kind) VALUES
  ('Free', 0, 0, 0, 100, 'accessory'),
  ('S',    0, 0, 0, 101, 'accessory'),
  ('M',    0, 0, 0, 102, 'accessory'),
  ('L',    0, 0, 0, 103, 'accessory'),
  ('XL',   0, 0, 0, 104, 'accessory'),
  ('XXL',  0, 0, 0, 105, 'accessory')
  ON DUPLICATE KEY UPDATE kind = 'accessory', sort_order = VALUES(sort_order);

-- Only 35-45 stay selectable for shoes. Other sizes (36.5, 46 ...) are hidden, not deleted,
-- because existing variants still reference them.
UPDATE sizes SET is_active = CASE
  WHEN kind = 'accessory' THEN 1
  WHEN label IN ('35','36','37','38','39','40','41','42','43','44','45') THEN 1
  ELSE 0 END;

-- Accessories often have no brand.
INSERT INTO brands (name, slug, description) VALUES ('Khác', 'khac', 'Không có thương hiệu / phụ kiện')
  ON DUPLICATE KEY UPDATE name = VALUES(name);
