-- Schema: shoes_store (MySQL 8). [inferred] from public API shapes of the target site.
CREATE DATABASE IF NOT EXISTS shoes_store CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE shoes_store;

CREATE TABLE brands (
  id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(100) NOT NULL,
  slug        VARCHAR(120) NOT NULL UNIQUE,
  logo_url    VARCHAR(500) NULL,
  description VARCHAR(255) NULL,
  is_active   TINYINT(1) NOT NULL DEFAULT 1,
  created_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Shoe type: running, tennis, pickleball, football, basketball, volleyball, golf, everyday, training, badminton
CREATE TABLE categories (
  id   INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  slug VARCHAR(120) NOT NULL UNIQUE
) ENGINE=InnoDB;

CREATE TABLE sizes (
  id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  label      VARCHAR(10) NOT NULL UNIQUE,
  eu         DECIMAL(4,1) NOT NULL,
  us         DECIMAL(4,1) NOT NULL,
  cm         DECIMAL(4,1) NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  kind       ENUM('shoe','accessory') NOT NULL DEFAULT 'shoe',
  is_active  TINYINT(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB;

CREATE TABLE products (
  id                INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  slug              VARCHAR(200) NOT NULL UNIQUE,
  name              VARCHAR(200) NOT NULL,
  brand_id          INT UNSIGNED NOT NULL,
  category_id       INT UNSIGNED NOT NULL,
  product_code      VARCHAR(50) NULL,
  auth_id           VARCHAR(30) NULL UNIQUE,
  short_description VARCHAR(255) NULL,
  description       MEDIUMTEXT NULL,
  gender            ENUM('men','women','unisex','kids') NOT NULL DEFAULT 'unisex',
  price             INT UNSIGNED NOT NULL,
  original_price    INT UNSIGNED NULL,
  condition_code    ENUM('NEW','S','A','B','C') NOT NULL DEFAULT 'NEW',
  inventory_type    ENUM('new100','used') NOT NULL DEFAULT 'new100',
  is_authenticated  TINYINT(1) NOT NULL DEFAULT 1,
  total_auth_score  TINYINT UNSIGNED NOT NULL DEFAULT 0,
  verified_date     DATE NULL,
  thumbnail_url     VARCHAR(500) NULL,
  is_featured       TINYINT(1) NOT NULL DEFAULT 0,
  is_new_arrival    TINYINT(1) NOT NULL DEFAULT 0,
  is_best_seller    TINYINT(1) NOT NULL DEFAULT 0,
  view_count        INT UNSIGNED NOT NULL DEFAULT 0,
  sold_count        INT UNSIGNED NOT NULL DEFAULT 0,
  rating_average    DECIMAL(2,1) NOT NULL DEFAULT 5.0,
  rating_count      INT UNSIGNED NOT NULL DEFAULT 0,
  is_active         TINYINT(1) NOT NULL DEFAULT 1,
  sale_price        INT UNSIGNED NULL,
  sale_start        DATETIME NULL,
  sale_end          DATETIME NULL,
  deleted_at        DATETIME NULL,
  created_at        DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at        DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_products_brand    FOREIGN KEY (brand_id)    REFERENCES brands(id),
  CONSTRAINT fk_products_category FOREIGN KEY (category_id) REFERENCES categories(id),
  INDEX idx_products_list (is_active, inventory_type, created_at),
  INDEX idx_products_brand (brand_id),
  INDEX idx_products_price (price),
  FULLTEXT INDEX ft_products_search (name, product_code)
) ENGINE=InnoDB;

CREATE TABLE product_categories (
  product_id  INT UNSIGNED NOT NULL,
  category_id INT UNSIGNED NOT NULL,
  PRIMARY KEY (product_id, category_id),
  FOREIGN KEY (product_id)  REFERENCES products(id) ON DELETE CASCADE,
  FOREIGN KEY (category_id) REFERENCES categories(id)
) ENGINE=InnoDB;

-- One row per (size, color); stock lives here so inventory is derived by SUM(stock).
CREATE TABLE product_variants (
  id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  product_id INT UNSIGNED NOT NULL,
  size_id    INT UNSIGNED NOT NULL,
  color      VARCHAR(50) NOT NULL,
  sku        VARCHAR(60) NULL,
  price      INT UNSIGNED NULL,
  stock      INT UNSIGNED NOT NULL DEFAULT 0,
  image_url  VARCHAR(500) NULL,
  UNIQUE KEY uq_variant (product_id, size_id, color),
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
  FOREIGN KEY (size_id)    REFERENCES sizes(id),
  INDEX idx_variant_stock (size_id, stock)
) ENGINE=InnoDB;

CREATE TABLE product_images (
  id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  product_id INT UNSIGNED NOT NULL,
  color      VARCHAR(50) NULL,
  url        VARCHAR(500) NOT NULL,
  label      VARCHAR(100) NULL,
  sort_order INT NOT NULL DEFAULT 0,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
  INDEX idx_images_product (product_id, sort_order)
) ENGINE=InnoDB;

CREATE TABLE banners (
  id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  title      VARCHAR(200) NOT NULL,
  image_url  VARCHAR(500) NOT NULL,
  link_url   VARCHAR(500) NULL,
  position   VARCHAR(50) NOT NULL DEFAULT 'home_hero',
  sort_order INT NOT NULL DEFAULT 0,
  is_active  TINYINT(1) NOT NULL DEFAULT 1,
  start_at   DATETIME NULL,
  end_at     DATETIME NULL
) ENGINE=InnoDB;

-- Single-row store configuration used by header/footer/contact page.
CREATE TABLE site_settings (
  id              TINYINT UNSIGNED PRIMARY KEY DEFAULT 1,
  site_name       VARCHAR(200) NOT NULL,
  logo_url        VARCHAR(500) NULL,
  hotline         VARCHAR(30) NULL,
  email           VARCHAR(150) NULL,
  address         VARCHAR(300) NULL,
  open_hours      VARCHAR(100) NULL,
  map_url         VARCHAR(500) NULL,
  facebook_url    VARCHAR(500) NULL,
  instagram_url   VARCHAR(500) NULL,
  tiktok_url      VARCHAR(500) NULL,
  zalo_phone      VARCHAR(30) NULL,
  footer_text     VARCHAR(300) NULL,
  shipping_policy TEXT NULL,
  return_policy   TEXT NULL,
  CHECK (id = 1)
) ENGINE=InnoDB;

CREATE TABLE contact_messages (
  id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name       VARCHAR(100) NOT NULL,
  phone      VARCHAR(30)  NULL,
  email      VARCHAR(150) NULL,
  product_id INT UNSIGNED NULL,
  message    TEXT NOT NULL,
  status     ENUM('new','read','handled') NOT NULL DEFAULT 'new',
  read_at    DATETIME NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE SET NULL,
  INDEX idx_contact_status (status, created_at)
) ENGINE=InnoDB;

-- ============================================================================
-- Phase 2: Admin, Auth, Carts, Orders, Sale Campaigns
-- ============================================================================

CREATE TABLE admin_users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(100) NOT NULL,
  role ENUM('admin') NOT NULL DEFAULT 'admin',
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  last_login_at DATETIME NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_admin_email (email),
  INDEX idx_admin_active (is_active)
) ENGINE=InnoDB CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE admin_sessions (
  id CHAR(64) PRIMARY KEY,
  admin_user_id INT UNSIGNED NOT NULL,
  expires_at DATETIME NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (admin_user_id) REFERENCES admin_users(id) ON DELETE CASCADE,
  INDEX idx_session_expires (expires_at),
  INDEX idx_session_user (admin_user_id)
) ENGINE=InnoDB CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE sale_campaigns (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  discount_type ENUM('percent','amount') NOT NULL,
  discount_value DECIMAL(10, 2) NOT NULL,
  start_at DATETIME NOT NULL,
  end_at DATETIME NOT NULL,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_campaign_active (is_active, start_at, end_at),
  INDEX idx_campaign_dates (start_at, end_at)
) ENGINE=InnoDB CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE sale_campaign_targets (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  campaign_id INT UNSIGNED NOT NULL,
  target_type ENUM('product','brand','category') NOT NULL,
  target_id INT UNSIGNED NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (campaign_id) REFERENCES sale_campaigns(id) ON DELETE CASCADE,
  UNIQUE KEY uq_campaign_target (campaign_id, target_type, target_id),
  INDEX idx_target (target_type, target_id)
) ENGINE=InnoDB CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE carts (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  token VARCHAR(36) NOT NULL UNIQUE,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_cart_token (token)
) ENGINE=InnoDB CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE cart_items (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  cart_id INT UNSIGNED NOT NULL,
  variant_id INT UNSIGNED NOT NULL,
  quantity INT UNSIGNED NOT NULL,
  unit_price_snapshot INT UNSIGNED NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (cart_id) REFERENCES carts(id) ON DELETE CASCADE,
  FOREIGN KEY (variant_id) REFERENCES product_variants(id),
  INDEX idx_cart_items_cart (cart_id),
  INDEX idx_cart_items_variant (variant_id)
) ENGINE=InnoDB CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE orders (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  code VARCHAR(50) NOT NULL UNIQUE,
  customer_name VARCHAR(255) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  email VARCHAR(255) NULL,
  address VARCHAR(500) NOT NULL,
  admin_note TEXT NULL,
  note TEXT NULL,
  delivery_method ENUM('delivery','pickup') NOT NULL DEFAULT 'delivery',
  status ENUM('new','confirmed','shipping','completed','cancelled') NOT NULL DEFAULT 'new',
  subtotal INT UNSIGNED NOT NULL,
  total INT UNSIGNED NOT NULL,
  viewed_at DATETIME NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_order_code (code),
  INDEX idx_order_phone (phone),
  INDEX idx_order_status (status, created_at),
  INDEX idx_order_viewed (viewed_at)
) ENGINE=InnoDB CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE order_items (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  order_id INT UNSIGNED NOT NULL,
  product_id INT UNSIGNED NOT NULL,
  variant_id INT UNSIGNED NOT NULL,
  product_name VARCHAR(255) NOT NULL,
  size VARCHAR(50) NOT NULL,
  color VARCHAR(100) NOT NULL,
  unit_price INT UNSIGNED NOT NULL,
  quantity INT UNSIGNED NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id),
  FOREIGN KEY (variant_id) REFERENCES product_variants(id),
  INDEX idx_order_items_order (order_id),
  INDEX idx_order_items_product (product_id)
) ENGINE=InnoDB CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE order_status_history (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  order_id INT UNSIGNED NOT NULL,
  from_status ENUM('new','confirmed','shipping','completed','cancelled') NULL,
  to_status ENUM('new','confirmed','shipping','completed','cancelled') NOT NULL,
  admin_user_id INT UNSIGNED NULL,
  note TEXT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (admin_user_id) REFERENCES admin_users(id) ON DELETE SET NULL,
  INDEX idx_history_order (order_id, created_at)
) ENGINE=InnoDB CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE notifications (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  type VARCHAR(50) NOT NULL,
  order_id INT UNSIGNED NULL,
  channel ENUM('email','telegram','zalo') NOT NULL DEFAULT 'email',
  status ENUM('pending','sent','failed') NOT NULL DEFAULT 'pending',
  error TEXT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE SET NULL,
  INDEX idx_notification_status (status, created_at),
  INDEX idx_notification_order (order_id)
) ENGINE=InnoDB CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE audit_logs (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  admin_user_id INT UNSIGNED NULL,
  action VARCHAR(50) NOT NULL,
  entity VARCHAR(50) NOT NULL,
  entity_id INT UNSIGNED NULL,
  details JSON NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (admin_user_id) REFERENCES admin_users(id) ON DELETE SET NULL,
  INDEX idx_audit_entity (entity, entity_id, created_at),
  INDEX idx_audit_user (admin_user_id, created_at)
) ENGINE=InnoDB CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
