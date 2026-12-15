-- Migration: 004_orders_zalo.sql
-- Description: internal admin note on orders, Zalo number in site settings
-- Idempotent: duplicate column errors are ignored by scripts/migrate.mjs

ALTER TABLE orders ADD COLUMN admin_note TEXT NULL;
ALTER TABLE site_settings ADD COLUMN zalo_phone VARCHAR(30) NULL;
