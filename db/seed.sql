SET NAMES utf8mb4;

USE shoes_store;

INSERT INTO brands (id,name,slug,logo_url,description) VALUES
(1,'Adidas','adidas',NULL,'Thương hiệu Adidas'),
(2,'Anta','anta',NULL,'Thương hiệu Anta'),
(3,'Asics','asics',NULL,'Thương hiệu Asics'),
(4,'Babolat','babolat',NULL,'Thương hiệu Babolat'),
(5,'Converse','converse',NULL,'Thương hiệu Converse'),
(6,'Fila','fila',NULL,'Thương hiệu Fila'),
(7,'Jogarbola','jogarbola',NULL,'Thương hiệu Jogarbola'),
(8,'Jordan','jordan',NULL,'Thương hiệu Jordan'),
(9,'Lacoste','lacoste',NULL,'Thương hiệu Lacoste'),
(10,'Le Coq Sportif','le-coq-sportif',NULL,'Thương hiệu Le Coq Sportif'),
(11,'Lining','lining',NULL,'Thương hiệu Lining'),
(12,'Newbalance','newbalance',NULL,'Thương hiệu Newbalance'),
(13,'Nike','nike',NULL,'Thương hiệu Nike'),
(14,'Puma','puma',NULL,'Thương hiệu Puma'),
(15,'Sketchers','sketchers',NULL,'Thương hiệu Sketchers'),
(16,'Victor','victor',NULL,'Thương hiệu Victor'),
(17,'Willson','willson',NULL,'Thương hiệu Willson'),
(18,'Mizuno','mizuno',NULL,'Thương hiệu Mizuno');

INSERT INTO categories (id,name,slug) VALUES
(1,'Chạy bộ','running'),
(2,'Tennis','tennis'),
(3,'Pickleball','pickleball'),
(4,'Bóng đá','football'),
(5,'Bóng rổ','basketball'),
(6,'Bóng chuyền','volleyball'),
(7,'Golf','golf'),
(8,'Đi hằng ngày','everyday'),
(9,'Gym/training','training'),
(10,'Cầu lông','badminton');

INSERT INTO sizes (id,label,eu,us,cm,sort_order) VALUES
(1,'36',36,2.5,22.7,1),
(2,'36.5',36.5,3,23,2),
(3,'37',37,3.5,23.3,3),
(4,'37.5',37.5,4,23.7,4),
(5,'38',38,4.5,24,5),
(6,'38.5',38.5,5,24.3,6),
(7,'39',39,5.5,24.7,7),
(8,'39.5',39.5,6,25,8),
(9,'40',40,6.5,25.3,9),
(10,'40.5',40.5,7,25.7,10),
(11,'41',41,7.5,26,11),
(12,'41.5',41.5,8,26.3,12),
(13,'42',42,8.5,26.7,13),
(14,'42.5',42.5,9,27,14),
(15,'43',43,9.5,27.3,15),
(16,'43.5',43.5,10,27.7,16),
(17,'44',44,10.5,28,17),
(18,'44.5',44.5,11,28.3,18),
(19,'45',45,11.5,28.7,19),
(20,'45.5',45.5,12,29,20),
(21,'46',46,12.5,29.3,21);

INSERT INTO products (id,slug,name,brand_id,category_id,product_code,auth_id,short_description,description,gender,price,original_price,condition_code,inventory_type,is_authenticated,total_auth_score,verified_date,thumbnail_url,is_featured,is_new_arrival,is_best_seller,view_count,sold_count,created_at) VALUES
(1,'anta-c202-gt-001','Anta C202 GT',2,6,'FZ8770','Luf-271300','Giày bóng chuyền','### Anta C202 GT – FZ8770

Đôi giày dùng cho bóng chuyền, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','women',1730000,2570000,'S','used',1,82,'2026-12-12','/api/placeholder?text=Anta%20C202%20GT&n=1',0,1,0,478,1,'2026-12-12 14:23:23'),
(2,'jordan-air-jordan-1-low-002','Jordan Air Jordan 1 Low',8,8,'DD7239','Luf-271301','Giày đi hằng ngày','### Jordan Air Jordan 1 Low – DD7239

Đôi giày dùng cho đi hằng ngày, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','women',1230000,2580000,'A','used',1,88,'2026-12-12','/api/placeholder?text=Jordan%20Air%20Jordan%201%20Low&n=1',0,1,0,473,10,'2026-12-12 00:23:23'),
(3,'lacoste-contest-120-003','Lacoste Contest 120',9,10,'IG4015','Luf-271302','Giày cầu lông','### Lacoste Contest 120 – IG4015

Đôi giày dùng cho cầu lông, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','unisex',1260000,3090000,'NEW','new100',1,0,'2026-12-11','/api/placeholder?text=Lacoste%20Contest%20120&n=1',0,1,0,463,19,'2026-12-11 10:23:23'),
(4,'jordan-air-jordan-1-low-004','Jordan Air Jordan 1 Low',8,9,'DD7758','Luf-271303','Giày gym/training','### Jordan Air Jordan 1 Low – DD7758

Đôi giày dùng cho gym/training, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','kids',630000,830000,'NEW','new100',1,0,'2026-12-10','/api/placeholder?text=Jordan%20Air%20Jordan%201%20Low&n=1',0,1,0,380,7,'2026-12-10 20:23:23'),
(5,'lacoste-court-slam-005','Lacoste Court Slam',9,9,'HQ7540','Luf-271304','Giày gym/training','### Lacoste Court Slam – HQ7540

Đôi giày dùng cho gym/training, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','unisex',2880000,5170000,'NEW','new100',1,0,'2026-12-10','/api/placeholder?text=Lacoste%20Court%20Slam&n=1',0,1,0,123,10,'2026-12-10 06:23:23'),
(6,'victor-a970-ace-006','Victor A970 Ace',16,10,'IG7052','Luf-271305','Giày cầu lông','### Victor A970 Ace – IG7052

Đôi giày dùng cho cầu lông, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','women',640000,900000,'A','used',1,73,'2026-12-09','/api/placeholder?text=Victor%20A970%20Ace&n=1',0,1,0,54,3,'2026-12-09 16:23:23'),
(7,'jogarbola-classic-runner-007','Jogarbola Classic Runner',7,8,'JH3357','Luf-271306','Giày đi hằng ngày','### Jogarbola Classic Runner – JH3357

Đôi giày dùng cho đi hằng ngày, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','women',1370000,2930000,'B','used',1,79,'2026-12-09','/api/placeholder?text=Jogarbola%20Classic%20Runner&n=1',0,1,1,89,6,'2026-12-09 02:23:23'),
(8,'babolat-propulse-fury-008','Babolat Propulse Fury',4,4,'DD1646','Luf-271307','Giày bóng đá','### Babolat Propulse Fury – DD1646

Đôi giày dùng cho bóng đá, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','women',3870000,7820000,'NEW','new100',1,0,'2026-12-08','/api/placeholder?text=Babolat%20Propulse%20Fury&n=1',0,1,0,255,15,'2026-12-08 12:23:23'),
(9,'le-coq-sportif-street-low-009','Le Coq Sportif Street Low',10,3,'DD1084','Luf-271308','Giày pickleball','### Le Coq Sportif Street Low – DD1084

Đôi giày dùng cho pickleball, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','unisex',1790000,3310000,'NEW','new100',1,0,'2026-12-07','/api/placeholder?text=Le%20Coq%20Sportif%20Street%20Low&n=1',1,1,0,223,15,'2026-12-07 22:23:23'),
(10,'babolat-jet-mach-3-00a','Babolat Jet Mach 3',4,10,'DD3000','Luf-271309','Giày cầu lông','### Babolat Jet Mach 3 – DD3000

Đôi giày dùng cho cầu lông, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','women',1990000,4360000,'S','used',1,92,'2026-12-07','/api/placeholder?text=Babolat%20Jet%20Mach%203&n=1',0,1,0,253,6,'2026-12-07 08:23:23'),
(11,'anta-kt9-00b','Anta KT9',2,5,'JH7511','Luf-271310','Giày bóng rổ','### Anta KT9 – JH7511

Đôi giày dùng cho bóng rổ, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','unisex',3300000,7500000,'NEW','new100',1,0,'2026-12-06','/api/placeholder?text=Anta%20KT9&n=1',0,1,0,130,16,'2026-12-06 18:23:23'),
(12,'asics-gel-kayano-30-00c','Asics Gel-Kayano 30',3,10,'HQ7761','Luf-271311','Giày cầu lông','### Asics Gel-Kayano 30 – HQ7761

Đôi giày dùng cho cầu lông, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','kids',1310000,2320000,'NEW','new100',1,0,'2026-12-06','/api/placeholder?text=Asics%20Gel-Kayano%2030&n=1',0,1,0,156,14,'2026-12-06 04:23:23'),
(13,'sketchers-go-walk-6-00d','Sketchers Go Walk 6',15,9,'JH5532','Luf-271312','Giày gym/training','### Sketchers Go Walk 6 – JH5532

Đôi giày dùng cho gym/training, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','kids',870000,2160000,'A','used',1,70,'2026-12-05','/api/placeholder?text=Sketchers%20Go%20Walk%206&n=1',0,0,0,257,10,'2026-12-05 14:23:23'),
(14,'lacoste-contest-120-00e','Lacoste Contest 120',9,8,'DD2113','Luf-271313','Giày đi hằng ngày','### Lacoste Contest 120 – DD2113

Đôi giày dùng cho đi hằng ngày, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','women',2160000,4300000,'NEW','new100',1,0,'2026-12-05','/api/placeholder?text=Lacoste%20Contest%20120&n=1',0,0,1,408,19,'2026-12-05 00:23:23'),
(15,'babolat-jet-mach-3-00f','Babolat Jet Mach 3',4,10,'IG9389','Luf-271314','Giày cầu lông','### Babolat Jet Mach 3 – IG9389

Đôi giày dùng cho cầu lông, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','kids',2220000,5160000,'NEW','new100',1,0,'2026-12-04','/api/placeholder?text=Babolat%20Jet%20Mach%203&n=1',0,0,0,440,18,'2026-12-04 10:23:23'),
(16,'jordan-air-jordan-1-low-010','Jordan Air Jordan 1 Low',8,7,'JH1729','Luf-271315','Giày golf','### Jordan Air Jordan 1 Low – JH1729

Đôi giày dùng cho golf, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','women',1260000,2650000,'NEW','new100',1,0,'2026-12-03','/api/placeholder?text=Jordan%20Air%20Jordan%201%20Low&n=1',0,0,0,172,0,'2026-12-03 20:23:23'),
(17,'sketchers-go-walk-6-011','Sketchers Go Walk 6',15,5,'IG6978','Luf-271316','Giày bóng rổ','### Sketchers Go Walk 6 – IG6978

Đôi giày dùng cho bóng rổ, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','unisex',810000,1260000,'A','used',1,72,'2026-12-03','/api/placeholder?text=Sketchers%20Go%20Walk%206&n=1',0,0,0,487,15,'2026-12-03 06:23:23'),
(18,'fila-ray-tracer-012','Fila Ray Tracer',6,4,'DD7987','Luf-271317','Giày bóng đá','### Fila Ray Tracer – DD7987

Đôi giày dùng cho bóng đá, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','unisex',500000,670000,'A','used',1,93,'2026-12-02','/api/placeholder?text=Fila%20Ray%20Tracer&n=1',1,0,0,348,8,'2026-12-02 16:23:23'),
(19,'babolat-propulse-fury-013','Babolat Propulse Fury',4,4,'JH1680','Luf-271318','Giày bóng đá','### Babolat Propulse Fury – JH1680

Đôi giày dùng cho bóng đá, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','unisex',3100000,4600000,'S','used',1,71,'2026-12-02','/api/placeholder?text=Babolat%20Propulse%20Fury&n=1',0,0,0,14,16,'2026-12-02 02:23:23'),
(20,'adidas-adizero-aruku-014','Adidas Adizero Aruku',1,1,'HQ4603','Luf-271319','Giày chạy bộ','### Adidas Adizero Aruku – HQ4603

Đôi giày dùng cho chạy bộ, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','women',2180000,4090000,'NEW','new100',1,0,'2026-12-01','/api/placeholder?text=Adidas%20Adizero%20Aruku&n=1',0,0,0,140,13,'2026-12-01 12:23:23'),
(21,'jordan-jordan-max-aura-015','Jordan Jordan Max Aura',8,5,'FZ3130','Luf-271320','Giày bóng rổ','### Jordan Jordan Max Aura – FZ3130

Đôi giày dùng cho bóng rổ, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','men',2890000,4940000,'A','used',1,91,'2026-11-30','/api/placeholder?text=Jordan%20Jordan%20Max%20Aura&n=1',0,0,1,173,4,'2026-11-30 22:23:23'),
(22,'jordan-luka-3-016','Jordan Luka 3',8,4,'HQ4739','Luf-271321','Giày bóng đá','### Jordan Luka 3 – HQ4739

Đôi giày dùng cho bóng đá, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','kids',4350000,5840000,'B','used',1,72,'2026-11-30','/api/placeholder?text=Jordan%20Luka%203&n=1',0,0,0,382,2,'2026-11-30 08:23:23'),
(23,'willson-street-low-017','Willson Street Low',17,9,'DD6363','Luf-271322','Giày gym/training','### Willson Street Low – DD6363

Đôi giày dùng cho gym/training, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','kids',2160000,4050000,'NEW','new100',1,0,'2026-11-29','/api/placeholder?text=Willson%20Street%20Low&n=1',0,0,0,363,6,'2026-11-29 18:23:23'),
(24,'converse-chuck-70-high-018','Converse Chuck 70 High',5,4,'JH9372','Luf-271323','Giày bóng đá','### Converse Chuck 70 High – JH9372

Đôi giày dùng cho bóng đá, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','unisex',3540000,6310000,'C','used',1,82,'2026-11-29','/api/placeholder?text=Converse%20Chuck%2070%20High&n=1',0,0,0,189,14,'2026-11-29 04:23:23'),
(25,'lacoste-court-slam-019','Lacoste Court Slam',9,6,'HQ3044','Luf-271324','Giày bóng chuyền','### Lacoste Court Slam – HQ3044

Đôi giày dùng cho bóng chuyền, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','unisex',3580000,8840000,'B','used',1,86,'2026-11-28','/api/placeholder?text=Lacoste%20Court%20Slam&n=1',0,0,0,94,1,'2026-11-28 14:23:23'),
(26,'victor-a970-ace-01a','Victor A970 Ace',16,7,'HQ3043','Luf-271325','Giày golf','### Victor A970 Ace – HQ3043

Đôi giày dùng cho golf, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','unisex',760000,1460000,'A','used',1,89,'2026-11-28','/api/placeholder?text=Victor%20A970%20Ace&n=1',0,0,0,159,0,'2026-11-28 00:23:23'),
(27,'converse-run-star-hike-01b','Converse Run Star Hike',5,2,'JH1909','Luf-271326','Giày tennis','### Converse Run Star Hike – JH1909

Đôi giày dùng cho tennis, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','men',1370000,2220000,'NEW','new100',1,0,'2026-11-27','/api/placeholder?text=Converse%20Run%20Star%20Hike&n=1',1,0,0,301,7,'2026-11-27 10:23:23'),
(28,'lacoste-court-slam-01c','Lacoste Court Slam',9,8,'JH6059','Luf-271327','Giày đi hằng ngày','### Lacoste Court Slam – JH6059

Đôi giày dùng cho đi hằng ngày, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','women',3890000,7100000,'NEW','new100',1,0,'2026-11-26','/api/placeholder?text=Lacoste%20Court%20Slam&n=1',0,0,1,161,6,'2026-11-26 20:23:23'),
(29,'sketchers-go-walk-6-01d','Sketchers Go Walk 6',15,6,'JH3231','Luf-271328','Giày bóng chuyền','### Sketchers Go Walk 6 – JH3231

Đôi giày dùng cho bóng chuyền, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','women',2820000,4310000,'A','used',1,70,'2026-11-26','/api/placeholder?text=Sketchers%20Go%20Walk%206&n=1',0,0,0,191,17,'2026-11-26 06:23:23'),
(30,'converse-run-star-hike-01e','Converse Run Star Hike',5,3,'DD5338','Luf-271329','Giày pickleball','### Converse Run Star Hike – DD5338

Đôi giày dùng cho pickleball, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','men',3220000,5620000,'NEW','new100',1,0,'2026-11-25','/api/placeholder?text=Converse%20Run%20Star%20Hike&n=1',0,0,0,320,18,'2026-11-25 16:23:23'),
(31,'jogarbola-classic-runner-01f','Jogarbola Classic Runner',7,5,'JH2260','Luf-271330','Giày bóng rổ','### Jogarbola Classic Runner – JH2260

Đôi giày dùng cho bóng rổ, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','unisex',1420000,2610000,'S','used',1,76,'2026-11-25','/api/placeholder?text=Jogarbola%20Classic%20Runner&n=1',0,0,0,131,14,'2026-11-25 02:23:23'),
(32,'anta-c202-gt-020','Anta C202 GT',2,8,'JH7391','Luf-271331','Giày đi hằng ngày','### Anta C202 GT – JH7391

Đôi giày dùng cho đi hằng ngày, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','unisex',3550000,5300000,'B','used',1,70,'2026-11-24','/api/placeholder?text=Anta%20C202%20GT&n=1',0,0,0,387,2,'2026-11-24 12:23:23'),
(33,'asics-court-ff-3-021','Asics Court FF 3',3,2,'JH9995','Luf-271332','Giày tennis','### Asics Court FF 3 – JH9995

Đôi giày dùng cho tennis, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','unisex',1570000,3080000,'B','used',1,78,'2026-11-23','/api/placeholder?text=Asics%20Court%20FF%203&n=1',0,0,0,346,9,'2026-11-23 22:23:23'),
(34,'converse-run-star-hike-022','Converse Run Star Hike',5,1,'JH1343','Luf-271333','Giày chạy bộ','### Converse Run Star Hike – JH1343

Đôi giày dùng cho chạy bộ, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','women',1030000,1840000,'NEW','new100',1,0,'2026-11-23','/api/placeholder?text=Converse%20Run%20Star%20Hike&n=1',0,0,0,44,2,'2026-11-23 08:23:23'),
(35,'babolat-propulse-fury-023','Babolat Propulse Fury',4,5,'JH7285','Luf-271334','Giày bóng rổ','### Babolat Propulse Fury – JH7285

Đôi giày dùng cho bóng rổ, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','women',3580000,8220000,'NEW','new100',1,0,'2026-11-22','/api/placeholder?text=Babolat%20Propulse%20Fury&n=1',0,0,1,302,2,'2026-11-22 18:23:23'),
(36,'newbalance-480-low-024','Newbalance 480 Low',12,5,'HQ8672','Luf-271335','Giày bóng rổ','### Newbalance 480 Low – HQ8672

Đôi giày dùng cho bóng rổ, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','unisex',1470000,2020000,'C','used',1,79,'2026-11-22','/api/placeholder?text=Newbalance%20480%20Low&n=1',1,0,0,316,4,'2026-11-22 04:23:23'),
(37,'victor-a970-ace-025','Victor A970 Ace',16,8,'IG9725','Luf-271336','Giày đi hằng ngày','### Victor A970 Ace – IG9725

Đôi giày dùng cho đi hằng ngày, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','unisex',3410000,5400000,'A','used',1,90,'2026-11-21','/api/placeholder?text=Victor%20A970%20Ace&n=1',0,0,0,36,15,'2026-11-21 14:23:23'),
(38,'converse-chuck-70-high-026','Converse Chuck 70 High',5,1,'FZ6697','Luf-271337','Giày chạy bộ','### Converse Chuck 70 High – FZ6697

Đôi giày dùng cho chạy bộ, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','women',3610000,7250000,'S','used',1,88,'2026-11-21','/api/placeholder?text=Converse%20Chuck%2070%20High&n=1',0,0,0,80,2,'2026-11-21 00:23:23'),
(39,'babolat-jet-mach-3-027','Babolat Jet Mach 3',4,6,'IG4621','Luf-271338','Giày bóng chuyền','### Babolat Jet Mach 3 – IG4621

Đôi giày dùng cho bóng chuyền, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','women',3170000,7300000,'NEW','new100',1,0,'2026-11-20','/api/placeholder?text=Babolat%20Jet%20Mach%203&n=1',0,0,0,105,1,'2026-11-20 10:23:23'),
(40,'adidas-adizero-aruku-028','Adidas Adizero Aruku',1,6,'IG1059','Luf-271339','Giày bóng chuyền','### Adidas Adizero Aruku – IG1059

Đôi giày dùng cho bóng chuyền, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','unisex',1230000,1680000,'NEW','new100',1,0,'2026-11-19','/api/placeholder?text=Adidas%20Adizero%20Aruku&n=1',0,0,0,358,3,'2026-11-19 20:23:23'),
(41,'puma-flyer-lite-3-029','Puma Flyer Lite 3',14,1,'FZ4166','Luf-271340','Giày chạy bộ','### Puma Flyer Lite 3 – FZ4166

Đôi giày dùng cho chạy bộ, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','unisex',4040000,5320000,'B','used',1,71,'2026-11-19','/api/placeholder?text=Puma%20Flyer%20Lite%203&n=1',0,0,0,86,16,'2026-11-19 06:23:23'),
(42,'asics-gel-1130-02a','Asics Gel-1130',3,6,'FZ5335','Luf-271341','Giày bóng chuyền','### Asics Gel-1130 – FZ5335

Đôi giày dùng cho bóng chuyền, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','women',3500000,6690000,'NEW','new100',1,0,'2026-11-18','/api/placeholder?text=Asics%20Gel-1130&n=1',0,0,1,382,1,'2026-11-18 16:23:23'),
(43,'jordan-jordan-max-aura-02b','Jordan Jordan Max Aura',8,9,'JH4841','Luf-271342','Giày gym/training','### Jordan Jordan Max Aura – JH4841

Đôi giày dùng cho gym/training, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','women',1460000,3270000,'NEW','new100',1,0,'2026-11-18','/api/placeholder?text=Jordan%20Jordan%20Max%20Aura&n=1',0,0,0,129,8,'2026-11-18 02:23:23'),
(44,'sketchers-go-walk-6-02c','Sketchers Go Walk 6',15,9,'DD4064','Luf-271343','Giày gym/training','### Sketchers Go Walk 6 – DD4064

Đôi giày dùng cho gym/training, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','unisex',3410000,7930000,'NEW','new100',1,0,'2026-11-17','/api/placeholder?text=Sketchers%20Go%20Walk%206&n=1',0,0,0,210,6,'2026-11-17 12:23:23'),
(45,'lacoste-contest-120-02d','Lacoste Contest 120',9,3,'JH8709','Luf-271344','Giày pickleball','### Lacoste Contest 120 – JH8709

Đôi giày dùng cho pickleball, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','unisex',2680000,4650000,'NEW','new100',1,0,'2026-11-16','/api/placeholder?text=Lacoste%20Contest%20120&n=1',1,0,0,478,19,'2026-11-16 22:23:23'),
(46,'jordan-jordan-max-aura-02e','Jordan Jordan Max Aura',8,8,'DD3573','Luf-271345','Giày đi hằng ngày','### Jordan Jordan Max Aura – DD3573

Đôi giày dùng cho đi hằng ngày, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','unisex',3130000,7460000,'S','used',1,93,'2026-11-16','/api/placeholder?text=Jordan%20Jordan%20Max%20Aura&n=1',0,0,0,79,15,'2026-11-16 08:23:23'),
(47,'babolat-jet-mach-3-02f','Babolat Jet Mach 3',4,5,'FZ4478','Luf-271346','Giày bóng rổ','### Babolat Jet Mach 3 – FZ4478

Đôi giày dùng cho bóng rổ, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','unisex',3780000,5250000,'NEW','new100',1,0,'2026-11-15','/api/placeholder?text=Babolat%20Jet%20Mach%203&n=1',0,0,0,258,17,'2026-11-15 18:23:23'),
(48,'babolat-jet-mach-3-030','Babolat Jet Mach 3',4,9,'FZ9962','Luf-271347','Giày gym/training','### Babolat Jet Mach 3 – FZ9962

Đôi giày dùng cho gym/training, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','unisex',2540000,5240000,'NEW','new100',1,0,'2026-11-15','/api/placeholder?text=Babolat%20Jet%20Mach%203&n=1',0,0,0,301,14,'2026-11-15 04:23:23'),
(49,'anta-kt9-031','Anta KT9',2,4,'DD3398','Luf-271348','Giày bóng đá','### Anta KT9 – DD3398

Đôi giày dùng cho bóng đá, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','kids',1930000,3070000,'NEW','new100',1,0,'2026-11-14','/api/placeholder?text=Anta%20KT9&n=1',0,0,1,190,13,'2026-11-14 14:23:23'),
(50,'fila-ray-tracer-032','Fila Ray Tracer',6,4,'JH1056','Luf-271349','Giày bóng đá','### Fila Ray Tracer – JH1056

Đôi giày dùng cho bóng đá, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','kids',1190000,2200000,'NEW','new100',1,0,'2026-11-14','/api/placeholder?text=Fila%20Ray%20Tracer&n=1',0,0,0,300,2,'2026-11-14 00:23:23'),
(51,'lacoste-contest-120-033','Lacoste Contest 120',9,9,'HQ5657','Luf-271350','Giày gym/training','### Lacoste Contest 120 – HQ5657

Đôi giày dùng cho gym/training, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','kids',3890000,5330000,'S','used',1,76,'2026-11-13','/api/placeholder?text=Lacoste%20Contest%20120&n=1',0,0,0,227,8,'2026-11-13 10:23:23'),
(52,'nike-metcon-9-034','Nike Metcon 9',13,2,'HQ5486','Luf-271351','Giày tennis','### Nike Metcon 9 – HQ5486

Đôi giày dùng cho tennis, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','unisex',3440000,6480000,'B','used',1,80,'2026-11-12','/api/placeholder?text=Nike%20Metcon%209&n=1',0,0,0,464,3,'2026-11-12 20:23:23'),
(53,'converse-run-star-hike-035','Converse Run Star Hike',5,7,'HQ3695','Luf-271352','Giày golf','### Converse Run Star Hike – HQ3695

Đôi giày dùng cho golf, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','men',4280000,9540000,'NEW','new100',1,0,'2026-11-12','/api/placeholder?text=Converse%20Run%20Star%20Hike&n=1',0,0,0,117,13,'2026-11-12 06:23:23'),
(54,'mizuno-wave-rider-27-036','Mizuno Wave Rider 27',18,3,'FZ3513','Luf-271353','Giày pickleball','### Mizuno Wave Rider 27 – FZ3513

Đôi giày dùng cho pickleball, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','kids',3930000,6540000,'NEW','new100',1,0,'2026-11-11','/api/placeholder?text=Mizuno%20Wave%20Rider%2027&n=1',1,0,0,177,14,'2026-11-11 16:23:23'),
(55,'lacoste-contest-120-037','Lacoste Contest 120',9,3,'IG5133','Luf-271354','Giày pickleball','### Lacoste Contest 120 – IG5133

Đôi giày dùng cho pickleball, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','unisex',1260000,2640000,'A','used',1,92,'2026-11-11','/api/placeholder?text=Lacoste%20Contest%20120&n=1',0,0,0,32,11,'2026-11-11 02:23:23'),
(56,'lining-ultra-light-038','Lining Ultra Light',11,4,'IG2526','Luf-271355','Giày bóng đá','### Lining Ultra Light – IG2526

Đôi giày dùng cho bóng đá, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','women',4280000,9790000,'A','used',1,70,'2026-11-10','/api/placeholder?text=Lining%20Ultra%20Light&n=1',0,0,1,187,8,'2026-11-10 12:23:23'),
(57,'converse-chuck-70-high-039','Converse Chuck 70 High',5,6,'HQ5032','Luf-271356','Giày bóng chuyền','### Converse Chuck 70 High – HQ5032

Đôi giày dùng cho bóng chuyền, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','men',3070000,5890000,'NEW','new100',1,0,'2026-11-09','/api/placeholder?text=Converse%20Chuck%2070%20High&n=1',0,0,0,134,20,'2026-11-09 22:23:23'),
(58,'sketchers-go-walk-6-03a','Sketchers Go Walk 6',15,5,'HQ2218','Luf-271357','Giày bóng rổ','### Sketchers Go Walk 6 – HQ2218

Đôi giày dùng cho bóng rổ, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','unisex',3140000,4770000,'NEW','new100',1,0,'2026-11-09','/api/placeholder?text=Sketchers%20Go%20Walk%206&n=1',0,0,0,70,12,'2026-11-09 08:23:23'),
(59,'lining-ultra-light-03b','Lining Ultra Light',11,7,'HQ5241','Luf-271358','Giày golf','### Lining Ultra Light – HQ5241

Đôi giày dùng cho golf, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','unisex',800000,1670000,'NEW','new100',1,0,'2026-11-08','/api/placeholder?text=Lining%20Ultra%20Light&n=1',0,0,0,404,8,'2026-11-08 18:23:23'),
(60,'lacoste-contest-120-03c','Lacoste Contest 120',9,10,'JH5432','Luf-271359','Giày cầu lông','### Lacoste Contest 120 – JH5432

Đôi giày dùng cho cầu lông, đã được kiểm tra kỹ trước khi đăng bán.

**Ưu điểm**
- Upper thoáng khí, nhẹ, giữ form tốt.
- Đế êm, bám tốt trên nhiều bề mặt.

**Nhược điểm**
- Form hơi ôm với người bàn chân bè.

**Lưu ý**
- Nên chọn đúng size thường mang. Hàng chỉ là dữ liệu mẫu để thử nghiệm.','women',3180000,5600000,'NEW','new100',1,0,'2026-11-08','/api/placeholder?text=Lacoste%20Contest%20120&n=1',0,0,0,14,15,'2026-11-08 04:23:23');

INSERT INTO product_categories (product_id,category_id) VALUES
(1,6),
(2,8),
(3,10),
(4,9),
(5,9),
(5,8),
(6,10),
(7,8),
(8,4),
(9,3),
(9,8),
(10,10),
(10,8),
(11,5),
(12,10),
(13,9),
(14,8),
(15,10),
(15,8),
(16,7),
(17,5),
(18,4),
(19,4),
(19,8),
(20,1),
(20,8),
(21,5),
(22,4),
(23,9),
(24,4),
(25,6),
(26,7),
(27,2),
(28,8),
(29,6),
(29,8),
(30,3),
(31,5),
(32,8),
(33,2),
(34,1),
(35,5),
(36,5),
(36,8),
(37,8),
(38,1),
(38,8),
(39,6),
(39,8),
(40,6),
(40,8),
(41,1),
(41,8),
(42,6),
(43,9),
(43,8),
(44,9),
(44,8),
(45,3),
(46,8),
(47,5),
(48,9),
(48,8),
(49,4),
(50,4),
(50,8),
(51,9),
(51,8),
(52,2),
(53,7),
(54,3),
(54,8),
(55,3),
(55,8),
(56,4),
(57,6),
(58,5),
(58,8),
(59,7),
(60,10),
(60,8);

INSERT INTO product_variants (id,product_id,size_id,color,sku,price,stock,image_url) VALUES
(1,1,10,'Xanh rêu',NULL,NULL,2,'/api/placeholder?text=Anta%20C202%20GT&n=1'),
(2,1,12,'Xanh rêu',NULL,NULL,3,'/api/placeholder?text=Anta%20C202%20GT&n=1'),
(3,1,14,'Xanh rêu',NULL,NULL,2,'/api/placeholder?text=Anta%20C202%20GT&n=1'),
(4,1,16,'Xanh rêu',NULL,NULL,2,'/api/placeholder?text=Anta%20C202%20GT&n=1'),
(5,2,15,'Trắng',NULL,NULL,0,'/api/placeholder?text=Jordan%20Air%20Jordan%201%20Low&n=1'),
(6,2,15,'Bạc',NULL,NULL,2,'/api/placeholder?text=Jordan%20Air%20Jordan%201%20Low&n=1'),
(7,3,18,'Xanh rêu',NULL,NULL,3,'/api/placeholder?text=Lacoste%20Contest%20120&n=1'),
(8,3,20,'Xanh rêu',NULL,NULL,3,'/api/placeholder?text=Lacoste%20Contest%20120&n=1'),
(10,4,10,'Đỏ',NULL,NULL,2,'/api/placeholder?text=Jordan%20Air%20Jordan%201%20Low&n=1'),
(11,4,12,'Đỏ',NULL,NULL,2,'/api/placeholder?text=Jordan%20Air%20Jordan%201%20Low&n=1'),
(12,4,14,'Đỏ',NULL,NULL,3,'/api/placeholder?text=Jordan%20Air%20Jordan%201%20Low&n=1'),
(13,5,6,'Be',NULL,NULL,0,'/api/placeholder?text=Lacoste%20Court%20Slam&n=1'),
(14,5,8,'Be',NULL,NULL,2,'/api/placeholder?text=Lacoste%20Court%20Slam&n=1'),
(15,5,10,'Be',NULL,NULL,0,'/api/placeholder?text=Lacoste%20Court%20Slam&n=1'),
(16,6,2,'Trắng',NULL,NULL,0,'/api/placeholder?text=Victor%20A970%20Ace&n=1'),
(17,6,4,'Trắng',NULL,NULL,2,'/api/placeholder?text=Victor%20A970%20Ace&n=1'),
(18,7,6,'Đỏ',NULL,NULL,0,'/api/placeholder?text=Jogarbola%20Classic%20Runner&n=1'),
(19,8,9,'Đỏ',NULL,NULL,0,'/api/placeholder?text=Babolat%20Propulse%20Fury&n=1'),
(20,8,11,'Đỏ',NULL,NULL,0,'/api/placeholder?text=Babolat%20Propulse%20Fury&n=1'),
(21,8,13,'Đỏ',NULL,NULL,0,'/api/placeholder?text=Babolat%20Propulse%20Fury&n=1'),
(22,8,15,'Đỏ',NULL,NULL,0,'/api/placeholder?text=Babolat%20Propulse%20Fury&n=1'),
(23,9,14,'Be',NULL,NULL,0,'/api/placeholder?text=Le%20Coq%20Sportif%20Street%20Low&n=1'),
(24,9,16,'Be',NULL,NULL,3,'/api/placeholder?text=Le%20Coq%20Sportif%20Street%20Low&n=1'),
(25,9,18,'Be',NULL,NULL,0,'/api/placeholder?text=Le%20Coq%20Sportif%20Street%20Low&n=1'),
(26,9,14,'Nâu',NULL,NULL,2,'/api/placeholder?text=Le%20Coq%20Sportif%20Street%20Low&n=1'),
(27,9,16,'Nâu',NULL,NULL,1,'/api/placeholder?text=Le%20Coq%20Sportif%20Street%20Low&n=1'),
(28,9,18,'Nâu',NULL,NULL,0,'/api/placeholder?text=Le%20Coq%20Sportif%20Street%20Low&n=1'),
(29,10,6,'Tím',NULL,NULL,2,'/api/placeholder?text=Babolat%20Jet%20Mach%203&n=1'),
(30,11,3,'Đỏ',NULL,NULL,3,'/api/placeholder?text=Anta%20KT9&n=1'),
(31,11,5,'Đỏ',NULL,NULL,2,'/api/placeholder?text=Anta%20KT9&n=1'),
(32,11,7,'Đỏ',NULL,NULL,3,'/api/placeholder?text=Anta%20KT9&n=1'),
(33,12,16,'Xanh rêu',NULL,NULL,0,'/api/placeholder?text=Asics%20Gel-Kayano%2030&n=1'),
(34,12,18,'Xanh rêu',NULL,NULL,2,'/api/placeholder?text=Asics%20Gel-Kayano%2030&n=1'),
(35,12,20,'Xanh rêu',NULL,NULL,1,'/api/placeholder?text=Asics%20Gel-Kayano%2030&n=1'),
(37,12,16,'Đen',NULL,NULL,0,'/api/placeholder?text=Asics%20Gel-Kayano%2030&n=1'),
(38,12,18,'Đen',NULL,NULL,3,'/api/placeholder?text=Asics%20Gel-Kayano%2030&n=1'),
(39,12,20,'Đen',NULL,NULL,3,'/api/placeholder?text=Asics%20Gel-Kayano%2030&n=1'),
(41,13,3,'Be',NULL,NULL,1,'/api/placeholder?text=Sketchers%20Go%20Walk%206&n=1'),
(42,14,10,'Tím',NULL,NULL,2,'/api/placeholder?text=Lacoste%20Contest%20120&n=1'),
(43,14,10,'Xanh',NULL,NULL,3,'/api/placeholder?text=Lacoste%20Contest%20120&n=1'),
(44,15,13,'Xanh rêu',NULL,NULL,2,'/api/placeholder?text=Babolat%20Jet%20Mach%203&n=1'),
(45,15,15,'Xanh rêu',NULL,NULL,1,'/api/placeholder?text=Babolat%20Jet%20Mach%203&n=1'),
(46,15,17,'Xanh rêu',NULL,NULL,2,'/api/placeholder?text=Babolat%20Jet%20Mach%203&n=1'),
(47,15,13,'Đen',NULL,NULL,0,'/api/placeholder?text=Babolat%20Jet%20Mach%203&n=1'),
(48,15,15,'Đen',NULL,NULL,1,'/api/placeholder?text=Babolat%20Jet%20Mach%203&n=1'),
(49,15,17,'Đen',NULL,NULL,1,'/api/placeholder?text=Babolat%20Jet%20Mach%203&n=1'),
(50,16,1,'Trắng',NULL,NULL,0,'/api/placeholder?text=Jordan%20Air%20Jordan%201%20Low&n=1'),
(51,16,3,'Trắng',NULL,NULL,0,'/api/placeholder?text=Jordan%20Air%20Jordan%201%20Low&n=1'),
(52,16,5,'Trắng',NULL,NULL,0,'/api/placeholder?text=Jordan%20Air%20Jordan%201%20Low&n=1'),
(53,16,7,'Trắng',NULL,NULL,0,'/api/placeholder?text=Jordan%20Air%20Jordan%201%20Low&n=1'),
(54,16,1,'Bạc',NULL,NULL,0,'/api/placeholder?text=Jordan%20Air%20Jordan%201%20Low&n=1'),
(55,16,3,'Bạc',NULL,NULL,0,'/api/placeholder?text=Jordan%20Air%20Jordan%201%20Low&n=1'),
(56,16,5,'Bạc',NULL,NULL,0,'/api/placeholder?text=Jordan%20Air%20Jordan%201%20Low&n=1'),
(57,16,7,'Bạc',NULL,NULL,0,'/api/placeholder?text=Jordan%20Air%20Jordan%201%20Low&n=1'),
(58,17,17,'Trắng',NULL,NULL,0,'/api/placeholder?text=Sketchers%20Go%20Walk%206&n=1'),
(59,17,19,'Trắng',NULL,NULL,2,'/api/placeholder?text=Sketchers%20Go%20Walk%206&n=1'),
(60,18,4,'Be',NULL,NULL,3,'/api/placeholder?text=Fila%20Ray%20Tracer&n=1'),
(61,18,6,'Be',NULL,NULL,0,'/api/placeholder?text=Fila%20Ray%20Tracer&n=1'),
(62,18,8,'Be',NULL,NULL,1,'/api/placeholder?text=Fila%20Ray%20Tracer&n=1'),
(63,18,4,'Nâu',NULL,NULL,1,'/api/placeholder?text=Fila%20Ray%20Tracer&n=1'),
(64,18,6,'Nâu',NULL,NULL,1,'/api/placeholder?text=Fila%20Ray%20Tracer&n=1'),
(65,18,8,'Nâu',NULL,NULL,0,'/api/placeholder?text=Fila%20Ray%20Tracer&n=1'),
(66,19,5,'Trắng',NULL,NULL,2,'/api/placeholder?text=Babolat%20Propulse%20Fury&n=1'),
(67,19,7,'Trắng',NULL,NULL,1,'/api/placeholder?text=Babolat%20Propulse%20Fury&n=1'),
(68,19,9,'Trắng',NULL,NULL,0,'/api/placeholder?text=Babolat%20Propulse%20Fury&n=1'),
(69,20,8,'Xanh rêu',NULL,NULL,1,'/api/placeholder?text=Adidas%20Adizero%20Aruku&n=1'),
(70,20,10,'Xanh rêu',NULL,NULL,3,'/api/placeholder?text=Adidas%20Adizero%20Aruku&n=1'),
(71,21,3,'Tím',NULL,NULL,1,'/api/placeholder?text=Jordan%20Jordan%20Max%20Aura&n=1'),
(72,21,5,'Tím',NULL,NULL,1,'/api/placeholder?text=Jordan%20Jordan%20Max%20Aura&n=1'),
(73,21,7,'Tím',NULL,NULL,3,'/api/placeholder?text=Jordan%20Jordan%20Max%20Aura&n=1'),
(74,21,3,'Xanh',NULL,NULL,0,'/api/placeholder?text=Jordan%20Jordan%20Max%20Aura&n=1'),
(75,21,5,'Xanh',NULL,NULL,0,'/api/placeholder?text=Jordan%20Jordan%20Max%20Aura&n=1'),
(76,21,7,'Xanh',NULL,NULL,0,'/api/placeholder?text=Jordan%20Jordan%20Max%20Aura&n=1'),
(77,22,3,'Đỏ',NULL,NULL,3,'/api/placeholder?text=Jordan%20Luka%203&n=1'),
(78,22,5,'Đỏ',NULL,NULL,3,'/api/placeholder?text=Jordan%20Luka%203&n=1'),
(79,22,7,'Đỏ',NULL,NULL,0,'/api/placeholder?text=Jordan%20Luka%203&n=1'),
(80,22,9,'Đỏ',NULL,NULL,3,'/api/placeholder?text=Jordan%20Luka%203&n=1'),
(81,22,3,'Đen',NULL,NULL,3,'/api/placeholder?text=Jordan%20Luka%203&n=1'),
(82,22,5,'Đen',NULL,NULL,1,'/api/placeholder?text=Jordan%20Luka%203&n=1'),
(83,22,7,'Đen',NULL,NULL,0,'/api/placeholder?text=Jordan%20Luka%203&n=1'),
(84,22,9,'Đen',NULL,NULL,0,'/api/placeholder?text=Jordan%20Luka%203&n=1'),
(85,23,6,'Trắng',NULL,NULL,0,'/api/placeholder?text=Willson%20Street%20Low&n=1'),
(86,23,8,'Trắng',NULL,NULL,3,'/api/placeholder?text=Willson%20Street%20Low&n=1'),
(87,23,6,'Bạc',NULL,NULL,1,'/api/placeholder?text=Willson%20Street%20Low&n=1'),
(88,23,8,'Bạc',NULL,NULL,1,'/api/placeholder?text=Willson%20Street%20Low&n=1'),
(89,24,17,'Đỏ',NULL,NULL,0,'/api/placeholder?text=Converse%20Chuck%2070%20High&n=1'),
(90,24,19,'Đỏ',NULL,NULL,0,'/api/placeholder?text=Converse%20Chuck%2070%20High&n=1'),
(91,24,21,'Đỏ',NULL,NULL,0,'/api/placeholder?text=Converse%20Chuck%2070%20High&n=1'),
(93,25,1,'Đỏ',NULL,NULL,0,'/api/placeholder?text=Lacoste%20Court%20Slam&n=1'),
(94,25,3,'Đỏ',NULL,NULL,0,'/api/placeholder?text=Lacoste%20Court%20Slam&n=1'),
(95,25,1,'Đen',NULL,NULL,1,'/api/placeholder?text=Lacoste%20Court%20Slam&n=1'),
(96,25,3,'Đen',NULL,NULL,3,'/api/placeholder?text=Lacoste%20Court%20Slam&n=1'),
(97,26,13,'Trắng',NULL,NULL,0,'/api/placeholder?text=Victor%20A970%20Ace&n=1'),
(98,26,13,'Bạc',NULL,NULL,1,'/api/placeholder?text=Victor%20A970%20Ace&n=1'),
(99,27,10,'Đỏ',NULL,NULL,2,'/api/placeholder?text=Converse%20Run%20Star%20Hike&n=1'),
(100,27,12,'Đỏ',NULL,NULL,1,'/api/placeholder?text=Converse%20Run%20Star%20Hike&n=1'),
(101,27,14,'Đỏ',NULL,NULL,0,'/api/placeholder?text=Converse%20Run%20Star%20Hike&n=1'),
(102,28,8,'Trắng',NULL,NULL,1,'/api/placeholder?text=Lacoste%20Court%20Slam&n=1'),
(103,28,10,'Trắng',NULL,NULL,3,'/api/placeholder?text=Lacoste%20Court%20Slam&n=1'),
(104,28,12,'Trắng',NULL,NULL,0,'/api/placeholder?text=Lacoste%20Court%20Slam&n=1'),
(105,28,8,'Bạc',NULL,NULL,0,'/api/placeholder?text=Lacoste%20Court%20Slam&n=1'),
(106,28,10,'Bạc',NULL,NULL,0,'/api/placeholder?text=Lacoste%20Court%20Slam&n=1'),
(107,28,12,'Bạc',NULL,NULL,2,'/api/placeholder?text=Lacoste%20Court%20Slam&n=1'),
(108,29,15,'Đỏ',NULL,NULL,1,'/api/placeholder?text=Sketchers%20Go%20Walk%206&n=1'),
(109,30,17,'Đỏ',NULL,NULL,2,'/api/placeholder?text=Converse%20Run%20Star%20Hike&n=1'),
(110,30,19,'Đỏ',NULL,NULL,1,'/api/placeholder?text=Converse%20Run%20Star%20Hike&n=1'),
(111,30,21,'Đỏ',NULL,NULL,1,'/api/placeholder?text=Converse%20Run%20Star%20Hike&n=1'),
(112,30,17,'Đen',NULL,NULL,0,'/api/placeholder?text=Converse%20Run%20Star%20Hike&n=1'),
(113,30,19,'Đen',NULL,NULL,2,'/api/placeholder?text=Converse%20Run%20Star%20Hike&n=1'),
(114,30,21,'Đen',NULL,NULL,2,'/api/placeholder?text=Converse%20Run%20Star%20Hike&n=1'),
(115,31,15,'Đỏ',NULL,NULL,2,'/api/placeholder?text=Jogarbola%20Classic%20Runner&n=1'),
(116,31,17,'Đỏ',NULL,NULL,2,'/api/placeholder?text=Jogarbola%20Classic%20Runner&n=1'),
(117,31,19,'Đỏ',NULL,NULL,3,'/api/placeholder?text=Jogarbola%20Classic%20Runner&n=1'),
(118,31,15,'Đen',NULL,NULL,0,'/api/placeholder?text=Jogarbola%20Classic%20Runner&n=1'),
(119,31,17,'Đen',NULL,NULL,1,'/api/placeholder?text=Jogarbola%20Classic%20Runner&n=1'),
(120,31,19,'Đen',NULL,NULL,0,'/api/placeholder?text=Jogarbola%20Classic%20Runner&n=1'),
(121,32,14,'Be',NULL,NULL,0,'/api/placeholder?text=Anta%20C202%20GT&n=1'),
(122,33,14,'Xanh rêu',NULL,NULL,3,'/api/placeholder?text=Asics%20Court%20FF%203&n=1'),
(123,33,16,'Xanh rêu',NULL,NULL,1,'/api/placeholder?text=Asics%20Court%20FF%203&n=1'),
(124,34,1,'Xanh rêu',NULL,NULL,3,'/api/placeholder?text=Converse%20Run%20Star%20Hike&n=1'),
(125,34,3,'Xanh rêu',NULL,NULL,1,'/api/placeholder?text=Converse%20Run%20Star%20Hike&n=1'),
(126,34,1,'Đen',NULL,NULL,1,'/api/placeholder?text=Converse%20Run%20Star%20Hike&n=1'),
(127,34,3,'Đen',NULL,NULL,2,'/api/placeholder?text=Converse%20Run%20Star%20Hike&n=1'),
(128,35,18,'Đỏ',NULL,NULL,1,'/api/placeholder?text=Babolat%20Propulse%20Fury&n=1'),
(129,35,20,'Đỏ',NULL,NULL,3,'/api/placeholder?text=Babolat%20Propulse%20Fury&n=1'),
(132,35,18,'Đen',NULL,NULL,0,'/api/placeholder?text=Babolat%20Propulse%20Fury&n=1'),
(133,35,20,'Đen',NULL,NULL,3,'/api/placeholder?text=Babolat%20Propulse%20Fury&n=1'),
(136,36,18,'Tím',NULL,NULL,3,'/api/placeholder?text=Newbalance%20480%20Low&n=1'),
(137,37,8,'Xanh rêu',NULL,NULL,1,'/api/placeholder?text=Victor%20A970%20Ace&n=1'),
(138,37,10,'Xanh rêu',NULL,NULL,0,'/api/placeholder?text=Victor%20A970%20Ace&n=1'),
(139,37,12,'Xanh rêu',NULL,NULL,3,'/api/placeholder?text=Victor%20A970%20Ace&n=1'),
(140,37,14,'Xanh rêu',NULL,NULL,0,'/api/placeholder?text=Victor%20A970%20Ace&n=1'),
(141,37,8,'Đen',NULL,NULL,0,'/api/placeholder?text=Victor%20A970%20Ace&n=1'),
(142,37,10,'Đen',NULL,NULL,3,'/api/placeholder?text=Victor%20A970%20Ace&n=1'),
(143,37,12,'Đen',NULL,NULL,3,'/api/placeholder?text=Victor%20A970%20Ace&n=1'),
(144,37,14,'Đen',NULL,NULL,1,'/api/placeholder?text=Victor%20A970%20Ace&n=1'),
(145,38,8,'Xanh rêu',NULL,NULL,1,'/api/placeholder?text=Converse%20Chuck%2070%20High&n=1'),
(146,38,8,'Đen',NULL,NULL,2,'/api/placeholder?text=Converse%20Chuck%2070%20High&n=1'),
(147,39,7,'Tím',NULL,NULL,3,'/api/placeholder?text=Babolat%20Jet%20Mach%203&n=1'),
(148,39,9,'Tím',NULL,NULL,2,'/api/placeholder?text=Babolat%20Jet%20Mach%203&n=1'),
(149,39,11,'Tím',NULL,NULL,2,'/api/placeholder?text=Babolat%20Jet%20Mach%203&n=1'),
(150,40,17,'Trắng',NULL,NULL,0,'/api/placeholder?text=Adidas%20Adizero%20Aruku&n=1'),
(151,40,19,'Trắng',NULL,NULL,0,'/api/placeholder?text=Adidas%20Adizero%20Aruku&n=1'),
(152,41,14,'Tím',NULL,NULL,3,'/api/placeholder?text=Puma%20Flyer%20Lite%203&n=1'),
(153,41,16,'Tím',NULL,NULL,1,'/api/placeholder?text=Puma%20Flyer%20Lite%203&n=1'),
(154,41,14,'Xanh',NULL,NULL,3,'/api/placeholder?text=Puma%20Flyer%20Lite%203&n=1'),
(155,41,16,'Xanh',NULL,NULL,1,'/api/placeholder?text=Puma%20Flyer%20Lite%203&n=1'),
(156,42,18,'Trắng',NULL,NULL,0,'/api/placeholder?text=Asics%20Gel-1130&n=1'),
(157,42,20,'Trắng',NULL,NULL,0,'/api/placeholder?text=Asics%20Gel-1130&n=1'),
(158,42,18,'Bạc',NULL,NULL,0,'/api/placeholder?text=Asics%20Gel-1130&n=1'),
(159,42,20,'Bạc',NULL,NULL,2,'/api/placeholder?text=Asics%20Gel-1130&n=1'),
(160,43,16,'Be',NULL,NULL,1,'/api/placeholder?text=Jordan%20Jordan%20Max%20Aura&n=1'),
(161,43,18,'Be',NULL,NULL,2,'/api/placeholder?text=Jordan%20Jordan%20Max%20Aura&n=1'),
(162,44,18,'Trắng',NULL,NULL,3,'/api/placeholder?text=Sketchers%20Go%20Walk%206&n=1'),
(163,44,18,'Bạc',NULL,NULL,1,'/api/placeholder?text=Sketchers%20Go%20Walk%206&n=1'),
(164,45,1,'Trắng',NULL,NULL,0,'/api/placeholder?text=Lacoste%20Contest%20120&n=1'),
(165,45,3,'Trắng',NULL,NULL,3,'/api/placeholder?text=Lacoste%20Contest%20120&n=1'),
(166,45,5,'Trắng',NULL,NULL,1,'/api/placeholder?text=Lacoste%20Contest%20120&n=1'),
(167,45,1,'Bạc',NULL,NULL,0,'/api/placeholder?text=Lacoste%20Contest%20120&n=1'),
(168,45,3,'Bạc',NULL,NULL,0,'/api/placeholder?text=Lacoste%20Contest%20120&n=1'),
(169,45,5,'Bạc',NULL,NULL,3,'/api/placeholder?text=Lacoste%20Contest%20120&n=1'),
(170,46,11,'Xanh rêu',NULL,NULL,1,'/api/placeholder?text=Jordan%20Jordan%20Max%20Aura&n=1'),
(171,46,13,'Xanh rêu',NULL,NULL,1,'/api/placeholder?text=Jordan%20Jordan%20Max%20Aura&n=1'),
(172,46,15,'Xanh rêu',NULL,NULL,1,'/api/placeholder?text=Jordan%20Jordan%20Max%20Aura&n=1'),
(173,46,17,'Xanh rêu',NULL,NULL,3,'/api/placeholder?text=Jordan%20Jordan%20Max%20Aura&n=1'),
(174,46,11,'Đen',NULL,NULL,2,'/api/placeholder?text=Jordan%20Jordan%20Max%20Aura&n=1'),
(175,46,13,'Đen',NULL,NULL,2,'/api/placeholder?text=Jordan%20Jordan%20Max%20Aura&n=1'),
(176,46,15,'Đen',NULL,NULL,1,'/api/placeholder?text=Jordan%20Jordan%20Max%20Aura&n=1'),
(177,46,17,'Đen',NULL,NULL,1,'/api/placeholder?text=Jordan%20Jordan%20Max%20Aura&n=1'),
(178,47,3,'Trắng',NULL,NULL,3,'/api/placeholder?text=Babolat%20Jet%20Mach%203&n=1'),
(179,47,5,'Trắng',NULL,NULL,0,'/api/placeholder?text=Babolat%20Jet%20Mach%203&n=1'),
(180,47,7,'Trắng',NULL,NULL,3,'/api/placeholder?text=Babolat%20Jet%20Mach%203&n=1'),
(181,48,6,'Trắng',NULL,NULL,0,'/api/placeholder?text=Babolat%20Jet%20Mach%203&n=1'),
(182,48,8,'Trắng',NULL,NULL,0,'/api/placeholder?text=Babolat%20Jet%20Mach%203&n=1'),
(183,48,6,'Bạc',NULL,NULL,0,'/api/placeholder?text=Babolat%20Jet%20Mach%203&n=1'),
(184,48,8,'Bạc',NULL,NULL,0,'/api/placeholder?text=Babolat%20Jet%20Mach%203&n=1'),
(185,49,7,'Trắng',NULL,NULL,0,'/api/placeholder?text=Anta%20KT9&n=1'),
(186,49,9,'Trắng',NULL,NULL,1,'/api/placeholder?text=Anta%20KT9&n=1'),
(187,49,11,'Trắng',NULL,NULL,3,'/api/placeholder?text=Anta%20KT9&n=1'),
(188,49,13,'Trắng',NULL,NULL,3,'/api/placeholder?text=Anta%20KT9&n=1'),
(189,50,2,'Đỏ',NULL,NULL,2,'/api/placeholder?text=Fila%20Ray%20Tracer&n=1'),
(190,50,4,'Đỏ',NULL,NULL,2,'/api/placeholder?text=Fila%20Ray%20Tracer&n=1'),
(191,50,6,'Đỏ',NULL,NULL,3,'/api/placeholder?text=Fila%20Ray%20Tracer&n=1'),
(192,51,7,'Trắng',NULL,NULL,0,'/api/placeholder?text=Lacoste%20Contest%20120&n=1'),
(193,51,9,'Trắng',NULL,NULL,2,'/api/placeholder?text=Lacoste%20Contest%20120&n=1'),
(194,51,11,'Trắng',NULL,NULL,3,'/api/placeholder?text=Lacoste%20Contest%20120&n=1'),
(195,51,13,'Trắng',NULL,NULL,3,'/api/placeholder?text=Lacoste%20Contest%20120&n=1'),
(196,51,7,'Bạc',NULL,NULL,3,'/api/placeholder?text=Lacoste%20Contest%20120&n=1'),
(197,51,9,'Bạc',NULL,NULL,0,'/api/placeholder?text=Lacoste%20Contest%20120&n=1'),
(198,51,11,'Bạc',NULL,NULL,0,'/api/placeholder?text=Lacoste%20Contest%20120&n=1'),
(199,51,13,'Bạc',NULL,NULL,3,'/api/placeholder?text=Lacoste%20Contest%20120&n=1'),
(200,52,1,'Be',NULL,NULL,3,'/api/placeholder?text=Nike%20Metcon%209&n=1'),
(201,52,3,'Be',NULL,NULL,3,'/api/placeholder?text=Nike%20Metcon%209&n=1'),
(202,52,5,'Be',NULL,NULL,1,'/api/placeholder?text=Nike%20Metcon%209&n=1'),
(203,53,4,'Trắng',NULL,NULL,1,'/api/placeholder?text=Converse%20Run%20Star%20Hike&n=1'),
(204,53,4,'Bạc',NULL,NULL,3,'/api/placeholder?text=Converse%20Run%20Star%20Hike&n=1'),
(205,54,7,'Đỏ',NULL,NULL,0,'/api/placeholder?text=Mizuno%20Wave%20Rider%2027&n=1'),
(206,54,9,'Đỏ',NULL,NULL,3,'/api/placeholder?text=Mizuno%20Wave%20Rider%2027&n=1'),
(207,54,11,'Đỏ',NULL,NULL,3,'/api/placeholder?text=Mizuno%20Wave%20Rider%2027&n=1'),
(208,55,8,'Trắng',NULL,NULL,3,'/api/placeholder?text=Lacoste%20Contest%20120&n=1'),
(209,55,8,'Bạc',NULL,NULL,1,'/api/placeholder?text=Lacoste%20Contest%20120&n=1'),
(210,56,11,'Trắng',NULL,NULL,0,'/api/placeholder?text=Lining%20Ultra%20Light&n=1'),
(211,56,13,'Trắng',NULL,NULL,0,'/api/placeholder?text=Lining%20Ultra%20Light&n=1'),
(212,56,11,'Bạc',NULL,NULL,0,'/api/placeholder?text=Lining%20Ultra%20Light&n=1'),
(213,56,13,'Bạc',NULL,NULL,0,'/api/placeholder?text=Lining%20Ultra%20Light&n=1'),
(214,57,2,'Tím',NULL,NULL,0,'/api/placeholder?text=Converse%20Chuck%2070%20High&n=1'),
(215,57,4,'Tím',NULL,NULL,0,'/api/placeholder?text=Converse%20Chuck%2070%20High&n=1'),
(216,57,6,'Tím',NULL,NULL,0,'/api/placeholder?text=Converse%20Chuck%2070%20High&n=1'),
(217,57,8,'Tím',NULL,NULL,2,'/api/placeholder?text=Converse%20Chuck%2070%20High&n=1'),
(218,57,2,'Xanh',NULL,NULL,3,'/api/placeholder?text=Converse%20Chuck%2070%20High&n=1'),
(219,57,4,'Xanh',NULL,NULL,0,'/api/placeholder?text=Converse%20Chuck%2070%20High&n=1'),
(220,57,6,'Xanh',NULL,NULL,3,'/api/placeholder?text=Converse%20Chuck%2070%20High&n=1'),
(221,57,8,'Xanh',NULL,NULL,0,'/api/placeholder?text=Converse%20Chuck%2070%20High&n=1'),
(222,58,13,'Trắng',NULL,NULL,2,'/api/placeholder?text=Sketchers%20Go%20Walk%206&n=1'),
(223,58,15,'Trắng',NULL,NULL,1,'/api/placeholder?text=Sketchers%20Go%20Walk%206&n=1'),
(224,58,17,'Trắng',NULL,NULL,0,'/api/placeholder?text=Sketchers%20Go%20Walk%206&n=1'),
(225,59,18,'Xanh rêu',NULL,NULL,0,'/api/placeholder?text=Lining%20Ultra%20Light&n=1'),
(226,59,20,'Xanh rêu',NULL,NULL,2,'/api/placeholder?text=Lining%20Ultra%20Light&n=1'),
(227,59,18,'Đen',NULL,NULL,2,'/api/placeholder?text=Lining%20Ultra%20Light&n=1'),
(228,59,20,'Đen',NULL,NULL,3,'/api/placeholder?text=Lining%20Ultra%20Light&n=1'),
(229,60,2,'Tím',NULL,NULL,3,'/api/placeholder?text=Lacoste%20Contest%20120&n=1');

INSERT INTO product_images (id,product_id,color,url,label,sort_order) VALUES
(1,1,'Xanh rêu','/api/placeholder?text=Anta%20C202%20GT%20Xanh%20r%C3%AAu&n=1',NULL,1),
(2,1,'Xanh rêu','/api/placeholder?text=Anta%20C202%20GT%20Xanh%20r%C3%AAu&n=2',NULL,2),
(3,1,'Xanh rêu','/api/placeholder?text=Anta%20C202%20GT%20Xanh%20r%C3%AAu&n=3',NULL,3),
(4,1,NULL,'/api/placeholder?text=Anta%20C202%20GT&n=1',NULL,1),
(5,1,NULL,'/api/placeholder?text=Anta%20C202%20GT&n=2',NULL,2),
(6,1,NULL,'/api/placeholder?text=Anta%20C202%20GT&n=3',NULL,3),
(7,2,'Trắng','/api/placeholder?text=Jordan%20Air%20Jordan%201%20Low%20Tr%E1%BA%AFng&n=1',NULL,1),
(8,2,'Trắng','/api/placeholder?text=Jordan%20Air%20Jordan%201%20Low%20Tr%E1%BA%AFng&n=2',NULL,2),
(9,2,'Trắng','/api/placeholder?text=Jordan%20Air%20Jordan%201%20Low%20Tr%E1%BA%AFng&n=3',NULL,3),
(10,2,'Bạc','/api/placeholder?text=Jordan%20Air%20Jordan%201%20Low%20B%E1%BA%A1c&n=1',NULL,1),
(11,2,'Bạc','/api/placeholder?text=Jordan%20Air%20Jordan%201%20Low%20B%E1%BA%A1c&n=2',NULL,2),
(12,2,'Bạc','/api/placeholder?text=Jordan%20Air%20Jordan%201%20Low%20B%E1%BA%A1c&n=3',NULL,3),
(13,2,NULL,'/api/placeholder?text=Jordan%20Air%20Jordan%201%20Low&n=1',NULL,1),
(14,2,NULL,'/api/placeholder?text=Jordan%20Air%20Jordan%201%20Low&n=2',NULL,2),
(15,2,NULL,'/api/placeholder?text=Jordan%20Air%20Jordan%201%20Low&n=3',NULL,3),
(16,3,'Xanh rêu','/api/placeholder?text=Lacoste%20Contest%20120%20Xanh%20r%C3%AAu&n=1',NULL,1),
(17,3,'Xanh rêu','/api/placeholder?text=Lacoste%20Contest%20120%20Xanh%20r%C3%AAu&n=2',NULL,2),
(18,3,'Xanh rêu','/api/placeholder?text=Lacoste%20Contest%20120%20Xanh%20r%C3%AAu&n=3',NULL,3),
(19,3,NULL,'/api/placeholder?text=Lacoste%20Contest%20120&n=1',NULL,1),
(20,3,NULL,'/api/placeholder?text=Lacoste%20Contest%20120&n=2',NULL,2),
(21,3,NULL,'/api/placeholder?text=Lacoste%20Contest%20120&n=3',NULL,3),
(22,4,'Đỏ','/api/placeholder?text=Jordan%20Air%20Jordan%201%20Low%20%C4%90%E1%BB%8F&n=1',NULL,1),
(23,4,'Đỏ','/api/placeholder?text=Jordan%20Air%20Jordan%201%20Low%20%C4%90%E1%BB%8F&n=2',NULL,2),
(24,4,'Đỏ','/api/placeholder?text=Jordan%20Air%20Jordan%201%20Low%20%C4%90%E1%BB%8F&n=3',NULL,3),
(25,4,NULL,'/api/placeholder?text=Jordan%20Air%20Jordan%201%20Low&n=1',NULL,1),
(26,4,NULL,'/api/placeholder?text=Jordan%20Air%20Jordan%201%20Low&n=2',NULL,2),
(27,4,NULL,'/api/placeholder?text=Jordan%20Air%20Jordan%201%20Low&n=3',NULL,3),
(28,5,'Be','/api/placeholder?text=Lacoste%20Court%20Slam%20Be&n=1',NULL,1),
(29,5,'Be','/api/placeholder?text=Lacoste%20Court%20Slam%20Be&n=2',NULL,2),
(30,5,'Be','/api/placeholder?text=Lacoste%20Court%20Slam%20Be&n=3',NULL,3),
(31,5,NULL,'/api/placeholder?text=Lacoste%20Court%20Slam&n=1',NULL,1),
(32,5,NULL,'/api/placeholder?text=Lacoste%20Court%20Slam&n=2',NULL,2),
(33,5,NULL,'/api/placeholder?text=Lacoste%20Court%20Slam&n=3',NULL,3),
(34,6,'Trắng','/api/placeholder?text=Victor%20A970%20Ace%20Tr%E1%BA%AFng&n=1',NULL,1),
(35,6,'Trắng','/api/placeholder?text=Victor%20A970%20Ace%20Tr%E1%BA%AFng&n=2',NULL,2),
(36,6,'Trắng','/api/placeholder?text=Victor%20A970%20Ace%20Tr%E1%BA%AFng&n=3',NULL,3),
(37,6,NULL,'/api/placeholder?text=Victor%20A970%20Ace&n=1',NULL,1),
(38,6,NULL,'/api/placeholder?text=Victor%20A970%20Ace&n=2',NULL,2),
(39,6,NULL,'/api/placeholder?text=Victor%20A970%20Ace&n=3',NULL,3),
(40,7,'Đỏ','/api/placeholder?text=Jogarbola%20Classic%20Runner%20%C4%90%E1%BB%8F&n=1',NULL,1),
(41,7,'Đỏ','/api/placeholder?text=Jogarbola%20Classic%20Runner%20%C4%90%E1%BB%8F&n=2',NULL,2),
(42,7,'Đỏ','/api/placeholder?text=Jogarbola%20Classic%20Runner%20%C4%90%E1%BB%8F&n=3',NULL,3),
(43,7,NULL,'/api/placeholder?text=Jogarbola%20Classic%20Runner&n=1',NULL,1),
(44,7,NULL,'/api/placeholder?text=Jogarbola%20Classic%20Runner&n=2',NULL,2),
(45,7,NULL,'/api/placeholder?text=Jogarbola%20Classic%20Runner&n=3',NULL,3),
(46,8,'Đỏ','/api/placeholder?text=Babolat%20Propulse%20Fury%20%C4%90%E1%BB%8F&n=1',NULL,1),
(47,8,'Đỏ','/api/placeholder?text=Babolat%20Propulse%20Fury%20%C4%90%E1%BB%8F&n=2',NULL,2),
(48,8,'Đỏ','/api/placeholder?text=Babolat%20Propulse%20Fury%20%C4%90%E1%BB%8F&n=3',NULL,3),
(49,8,NULL,'/api/placeholder?text=Babolat%20Propulse%20Fury&n=1',NULL,1),
(50,8,NULL,'/api/placeholder?text=Babolat%20Propulse%20Fury&n=2',NULL,2),
(51,8,NULL,'/api/placeholder?text=Babolat%20Propulse%20Fury&n=3',NULL,3),
(52,9,'Be','/api/placeholder?text=Le%20Coq%20Sportif%20Street%20Low%20Be&n=1',NULL,1),
(53,9,'Be','/api/placeholder?text=Le%20Coq%20Sportif%20Street%20Low%20Be&n=2',NULL,2),
(54,9,'Be','/api/placeholder?text=Le%20Coq%20Sportif%20Street%20Low%20Be&n=3',NULL,3),
(55,9,'Nâu','/api/placeholder?text=Le%20Coq%20Sportif%20Street%20Low%20N%C3%A2u&n=1',NULL,1),
(56,9,'Nâu','/api/placeholder?text=Le%20Coq%20Sportif%20Street%20Low%20N%C3%A2u&n=2',NULL,2),
(57,9,'Nâu','/api/placeholder?text=Le%20Coq%20Sportif%20Street%20Low%20N%C3%A2u&n=3',NULL,3),
(58,9,NULL,'/api/placeholder?text=Le%20Coq%20Sportif%20Street%20Low&n=1',NULL,1),
(59,9,NULL,'/api/placeholder?text=Le%20Coq%20Sportif%20Street%20Low&n=2',NULL,2),
(60,9,NULL,'/api/placeholder?text=Le%20Coq%20Sportif%20Street%20Low&n=3',NULL,3),
(61,10,'Tím','/api/placeholder?text=Babolat%20Jet%20Mach%203%20T%C3%ADm&n=1',NULL,1),
(62,10,'Tím','/api/placeholder?text=Babolat%20Jet%20Mach%203%20T%C3%ADm&n=2',NULL,2),
(63,10,'Tím','/api/placeholder?text=Babolat%20Jet%20Mach%203%20T%C3%ADm&n=3',NULL,3),
(64,10,NULL,'/api/placeholder?text=Babolat%20Jet%20Mach%203&n=1',NULL,1),
(65,10,NULL,'/api/placeholder?text=Babolat%20Jet%20Mach%203&n=2',NULL,2),
(66,10,NULL,'/api/placeholder?text=Babolat%20Jet%20Mach%203&n=3',NULL,3),
(67,11,'Đỏ','/api/placeholder?text=Anta%20KT9%20%C4%90%E1%BB%8F&n=1',NULL,1),
(68,11,'Đỏ','/api/placeholder?text=Anta%20KT9%20%C4%90%E1%BB%8F&n=2',NULL,2),
(69,11,'Đỏ','/api/placeholder?text=Anta%20KT9%20%C4%90%E1%BB%8F&n=3',NULL,3),
(70,11,NULL,'/api/placeholder?text=Anta%20KT9&n=1',NULL,1),
(71,11,NULL,'/api/placeholder?text=Anta%20KT9&n=2',NULL,2),
(72,11,NULL,'/api/placeholder?text=Anta%20KT9&n=3',NULL,3),
(73,12,'Xanh rêu','/api/placeholder?text=Asics%20Gel-Kayano%2030%20Xanh%20r%C3%AAu&n=1',NULL,1),
(74,12,'Xanh rêu','/api/placeholder?text=Asics%20Gel-Kayano%2030%20Xanh%20r%C3%AAu&n=2',NULL,2),
(75,12,'Xanh rêu','/api/placeholder?text=Asics%20Gel-Kayano%2030%20Xanh%20r%C3%AAu&n=3',NULL,3),
(76,12,'Đen','/api/placeholder?text=Asics%20Gel-Kayano%2030%20%C4%90en&n=1',NULL,1),
(77,12,'Đen','/api/placeholder?text=Asics%20Gel-Kayano%2030%20%C4%90en&n=2',NULL,2),
(78,12,'Đen','/api/placeholder?text=Asics%20Gel-Kayano%2030%20%C4%90en&n=3',NULL,3),
(79,12,NULL,'/api/placeholder?text=Asics%20Gel-Kayano%2030&n=1',NULL,1),
(80,12,NULL,'/api/placeholder?text=Asics%20Gel-Kayano%2030&n=2',NULL,2),
(81,12,NULL,'/api/placeholder?text=Asics%20Gel-Kayano%2030&n=3',NULL,3),
(82,13,'Be','/api/placeholder?text=Sketchers%20Go%20Walk%206%20Be&n=1',NULL,1),
(83,13,'Be','/api/placeholder?text=Sketchers%20Go%20Walk%206%20Be&n=2',NULL,2),
(84,13,'Be','/api/placeholder?text=Sketchers%20Go%20Walk%206%20Be&n=3',NULL,3),
(85,13,NULL,'/api/placeholder?text=Sketchers%20Go%20Walk%206&n=1',NULL,1),
(86,13,NULL,'/api/placeholder?text=Sketchers%20Go%20Walk%206&n=2',NULL,2),
(87,13,NULL,'/api/placeholder?text=Sketchers%20Go%20Walk%206&n=3',NULL,3),
(88,14,'Tím','/api/placeholder?text=Lacoste%20Contest%20120%20T%C3%ADm&n=1',NULL,1),
(89,14,'Tím','/api/placeholder?text=Lacoste%20Contest%20120%20T%C3%ADm&n=2',NULL,2),
(90,14,'Tím','/api/placeholder?text=Lacoste%20Contest%20120%20T%C3%ADm&n=3',NULL,3),
(91,14,'Xanh','/api/placeholder?text=Lacoste%20Contest%20120%20Xanh&n=1',NULL,1),
(92,14,'Xanh','/api/placeholder?text=Lacoste%20Contest%20120%20Xanh&n=2',NULL,2),
(93,14,'Xanh','/api/placeholder?text=Lacoste%20Contest%20120%20Xanh&n=3',NULL,3),
(94,14,NULL,'/api/placeholder?text=Lacoste%20Contest%20120&n=1',NULL,1),
(95,14,NULL,'/api/placeholder?text=Lacoste%20Contest%20120&n=2',NULL,2),
(96,14,NULL,'/api/placeholder?text=Lacoste%20Contest%20120&n=3',NULL,3),
(97,15,'Xanh rêu','/api/placeholder?text=Babolat%20Jet%20Mach%203%20Xanh%20r%C3%AAu&n=1',NULL,1),
(98,15,'Xanh rêu','/api/placeholder?text=Babolat%20Jet%20Mach%203%20Xanh%20r%C3%AAu&n=2',NULL,2),
(99,15,'Xanh rêu','/api/placeholder?text=Babolat%20Jet%20Mach%203%20Xanh%20r%C3%AAu&n=3',NULL,3),
(100,15,'Đen','/api/placeholder?text=Babolat%20Jet%20Mach%203%20%C4%90en&n=1',NULL,1),
(101,15,'Đen','/api/placeholder?text=Babolat%20Jet%20Mach%203%20%C4%90en&n=2',NULL,2),
(102,15,'Đen','/api/placeholder?text=Babolat%20Jet%20Mach%203%20%C4%90en&n=3',NULL,3),
(103,15,NULL,'/api/placeholder?text=Babolat%20Jet%20Mach%203&n=1',NULL,1),
(104,15,NULL,'/api/placeholder?text=Babolat%20Jet%20Mach%203&n=2',NULL,2),
(105,15,NULL,'/api/placeholder?text=Babolat%20Jet%20Mach%203&n=3',NULL,3),
(106,16,'Trắng','/api/placeholder?text=Jordan%20Air%20Jordan%201%20Low%20Tr%E1%BA%AFng&n=1',NULL,1),
(107,16,'Trắng','/api/placeholder?text=Jordan%20Air%20Jordan%201%20Low%20Tr%E1%BA%AFng&n=2',NULL,2),
(108,16,'Trắng','/api/placeholder?text=Jordan%20Air%20Jordan%201%20Low%20Tr%E1%BA%AFng&n=3',NULL,3),
(109,16,'Bạc','/api/placeholder?text=Jordan%20Air%20Jordan%201%20Low%20B%E1%BA%A1c&n=1',NULL,1),
(110,16,'Bạc','/api/placeholder?text=Jordan%20Air%20Jordan%201%20Low%20B%E1%BA%A1c&n=2',NULL,2),
(111,16,'Bạc','/api/placeholder?text=Jordan%20Air%20Jordan%201%20Low%20B%E1%BA%A1c&n=3',NULL,3),
(112,16,NULL,'/api/placeholder?text=Jordan%20Air%20Jordan%201%20Low&n=1',NULL,1),
(113,16,NULL,'/api/placeholder?text=Jordan%20Air%20Jordan%201%20Low&n=2',NULL,2),
(114,16,NULL,'/api/placeholder?text=Jordan%20Air%20Jordan%201%20Low&n=3',NULL,3),
(115,17,'Trắng','/api/placeholder?text=Sketchers%20Go%20Walk%206%20Tr%E1%BA%AFng&n=1',NULL,1),
(116,17,'Trắng','/api/placeholder?text=Sketchers%20Go%20Walk%206%20Tr%E1%BA%AFng&n=2',NULL,2),
(117,17,'Trắng','/api/placeholder?text=Sketchers%20Go%20Walk%206%20Tr%E1%BA%AFng&n=3',NULL,3),
(118,17,NULL,'/api/placeholder?text=Sketchers%20Go%20Walk%206&n=1',NULL,1),
(119,17,NULL,'/api/placeholder?text=Sketchers%20Go%20Walk%206&n=2',NULL,2),
(120,17,NULL,'/api/placeholder?text=Sketchers%20Go%20Walk%206&n=3',NULL,3),
(121,18,'Be','/api/placeholder?text=Fila%20Ray%20Tracer%20Be&n=1',NULL,1),
(122,18,'Be','/api/placeholder?text=Fila%20Ray%20Tracer%20Be&n=2',NULL,2),
(123,18,'Be','/api/placeholder?text=Fila%20Ray%20Tracer%20Be&n=3',NULL,3),
(124,18,'Nâu','/api/placeholder?text=Fila%20Ray%20Tracer%20N%C3%A2u&n=1',NULL,1),
(125,18,'Nâu','/api/placeholder?text=Fila%20Ray%20Tracer%20N%C3%A2u&n=2',NULL,2),
(126,18,'Nâu','/api/placeholder?text=Fila%20Ray%20Tracer%20N%C3%A2u&n=3',NULL,3),
(127,18,NULL,'/api/placeholder?text=Fila%20Ray%20Tracer&n=1',NULL,1),
(128,18,NULL,'/api/placeholder?text=Fila%20Ray%20Tracer&n=2',NULL,2),
(129,18,NULL,'/api/placeholder?text=Fila%20Ray%20Tracer&n=3',NULL,3),
(130,19,'Trắng','/api/placeholder?text=Babolat%20Propulse%20Fury%20Tr%E1%BA%AFng&n=1',NULL,1),
(131,19,'Trắng','/api/placeholder?text=Babolat%20Propulse%20Fury%20Tr%E1%BA%AFng&n=2',NULL,2),
(132,19,'Trắng','/api/placeholder?text=Babolat%20Propulse%20Fury%20Tr%E1%BA%AFng&n=3',NULL,3),
(133,19,NULL,'/api/placeholder?text=Babolat%20Propulse%20Fury&n=1',NULL,1),
(134,19,NULL,'/api/placeholder?text=Babolat%20Propulse%20Fury&n=2',NULL,2),
(135,19,NULL,'/api/placeholder?text=Babolat%20Propulse%20Fury&n=3',NULL,3),
(136,20,'Xanh rêu','/api/placeholder?text=Adidas%20Adizero%20Aruku%20Xanh%20r%C3%AAu&n=1',NULL,1),
(137,20,'Xanh rêu','/api/placeholder?text=Adidas%20Adizero%20Aruku%20Xanh%20r%C3%AAu&n=2',NULL,2),
(138,20,'Xanh rêu','/api/placeholder?text=Adidas%20Adizero%20Aruku%20Xanh%20r%C3%AAu&n=3',NULL,3),
(139,20,NULL,'/api/placeholder?text=Adidas%20Adizero%20Aruku&n=1',NULL,1),
(140,20,NULL,'/api/placeholder?text=Adidas%20Adizero%20Aruku&n=2',NULL,2),
(141,20,NULL,'/api/placeholder?text=Adidas%20Adizero%20Aruku&n=3',NULL,3),
(142,21,'Tím','/api/placeholder?text=Jordan%20Jordan%20Max%20Aura%20T%C3%ADm&n=1',NULL,1),
(143,21,'Tím','/api/placeholder?text=Jordan%20Jordan%20Max%20Aura%20T%C3%ADm&n=2',NULL,2),
(144,21,'Tím','/api/placeholder?text=Jordan%20Jordan%20Max%20Aura%20T%C3%ADm&n=3',NULL,3),
(145,21,'Xanh','/api/placeholder?text=Jordan%20Jordan%20Max%20Aura%20Xanh&n=1',NULL,1),
(146,21,'Xanh','/api/placeholder?text=Jordan%20Jordan%20Max%20Aura%20Xanh&n=2',NULL,2),
(147,21,'Xanh','/api/placeholder?text=Jordan%20Jordan%20Max%20Aura%20Xanh&n=3',NULL,3),
(148,21,NULL,'/api/placeholder?text=Jordan%20Jordan%20Max%20Aura&n=1',NULL,1),
(149,21,NULL,'/api/placeholder?text=Jordan%20Jordan%20Max%20Aura&n=2',NULL,2),
(150,21,NULL,'/api/placeholder?text=Jordan%20Jordan%20Max%20Aura&n=3',NULL,3),
(151,22,'Đỏ','/api/placeholder?text=Jordan%20Luka%203%20%C4%90%E1%BB%8F&n=1',NULL,1),
(152,22,'Đỏ','/api/placeholder?text=Jordan%20Luka%203%20%C4%90%E1%BB%8F&n=2',NULL,2),
(153,22,'Đỏ','/api/placeholder?text=Jordan%20Luka%203%20%C4%90%E1%BB%8F&n=3',NULL,3),
(154,22,'Đen','/api/placeholder?text=Jordan%20Luka%203%20%C4%90en&n=1',NULL,1),
(155,22,'Đen','/api/placeholder?text=Jordan%20Luka%203%20%C4%90en&n=2',NULL,2),
(156,22,'Đen','/api/placeholder?text=Jordan%20Luka%203%20%C4%90en&n=3',NULL,3),
(157,22,NULL,'/api/placeholder?text=Jordan%20Luka%203&n=1',NULL,1),
(158,22,NULL,'/api/placeholder?text=Jordan%20Luka%203&n=2',NULL,2),
(159,22,NULL,'/api/placeholder?text=Jordan%20Luka%203&n=3',NULL,3),
(160,23,'Trắng','/api/placeholder?text=Willson%20Street%20Low%20Tr%E1%BA%AFng&n=1',NULL,1),
(161,23,'Trắng','/api/placeholder?text=Willson%20Street%20Low%20Tr%E1%BA%AFng&n=2',NULL,2),
(162,23,'Trắng','/api/placeholder?text=Willson%20Street%20Low%20Tr%E1%BA%AFng&n=3',NULL,3),
(163,23,'Bạc','/api/placeholder?text=Willson%20Street%20Low%20B%E1%BA%A1c&n=1',NULL,1),
(164,23,'Bạc','/api/placeholder?text=Willson%20Street%20Low%20B%E1%BA%A1c&n=2',NULL,2),
(165,23,'Bạc','/api/placeholder?text=Willson%20Street%20Low%20B%E1%BA%A1c&n=3',NULL,3),
(166,23,NULL,'/api/placeholder?text=Willson%20Street%20Low&n=1',NULL,1),
(167,23,NULL,'/api/placeholder?text=Willson%20Street%20Low&n=2',NULL,2),
(168,23,NULL,'/api/placeholder?text=Willson%20Street%20Low&n=3',NULL,3),
(169,24,'Đỏ','/api/placeholder?text=Converse%20Chuck%2070%20High%20%C4%90%E1%BB%8F&n=1',NULL,1),
(170,24,'Đỏ','/api/placeholder?text=Converse%20Chuck%2070%20High%20%C4%90%E1%BB%8F&n=2',NULL,2),
(171,24,'Đỏ','/api/placeholder?text=Converse%20Chuck%2070%20High%20%C4%90%E1%BB%8F&n=3',NULL,3),
(172,24,NULL,'/api/placeholder?text=Converse%20Chuck%2070%20High&n=1',NULL,1),
(173,24,NULL,'/api/placeholder?text=Converse%20Chuck%2070%20High&n=2',NULL,2),
(174,24,NULL,'/api/placeholder?text=Converse%20Chuck%2070%20High&n=3',NULL,3),
(175,25,'Đỏ','/api/placeholder?text=Lacoste%20Court%20Slam%20%C4%90%E1%BB%8F&n=1',NULL,1),
(176,25,'Đỏ','/api/placeholder?text=Lacoste%20Court%20Slam%20%C4%90%E1%BB%8F&n=2',NULL,2),
(177,25,'Đỏ','/api/placeholder?text=Lacoste%20Court%20Slam%20%C4%90%E1%BB%8F&n=3',NULL,3),
(178,25,'Đen','/api/placeholder?text=Lacoste%20Court%20Slam%20%C4%90en&n=1',NULL,1),
(179,25,'Đen','/api/placeholder?text=Lacoste%20Court%20Slam%20%C4%90en&n=2',NULL,2),
(180,25,'Đen','/api/placeholder?text=Lacoste%20Court%20Slam%20%C4%90en&n=3',NULL,3),
(181,25,NULL,'/api/placeholder?text=Lacoste%20Court%20Slam&n=1',NULL,1),
(182,25,NULL,'/api/placeholder?text=Lacoste%20Court%20Slam&n=2',NULL,2),
(183,25,NULL,'/api/placeholder?text=Lacoste%20Court%20Slam&n=3',NULL,3),
(184,26,'Trắng','/api/placeholder?text=Victor%20A970%20Ace%20Tr%E1%BA%AFng&n=1',NULL,1),
(185,26,'Trắng','/api/placeholder?text=Victor%20A970%20Ace%20Tr%E1%BA%AFng&n=2',NULL,2),
(186,26,'Trắng','/api/placeholder?text=Victor%20A970%20Ace%20Tr%E1%BA%AFng&n=3',NULL,3),
(187,26,'Bạc','/api/placeholder?text=Victor%20A970%20Ace%20B%E1%BA%A1c&n=1',NULL,1),
(188,26,'Bạc','/api/placeholder?text=Victor%20A970%20Ace%20B%E1%BA%A1c&n=2',NULL,2),
(189,26,'Bạc','/api/placeholder?text=Victor%20A970%20Ace%20B%E1%BA%A1c&n=3',NULL,3),
(190,26,NULL,'/api/placeholder?text=Victor%20A970%20Ace&n=1',NULL,1),
(191,26,NULL,'/api/placeholder?text=Victor%20A970%20Ace&n=2',NULL,2),
(192,26,NULL,'/api/placeholder?text=Victor%20A970%20Ace&n=3',NULL,3),
(193,27,'Đỏ','/api/placeholder?text=Converse%20Run%20Star%20Hike%20%C4%90%E1%BB%8F&n=1',NULL,1),
(194,27,'Đỏ','/api/placeholder?text=Converse%20Run%20Star%20Hike%20%C4%90%E1%BB%8F&n=2',NULL,2),
(195,27,'Đỏ','/api/placeholder?text=Converse%20Run%20Star%20Hike%20%C4%90%E1%BB%8F&n=3',NULL,3),
(196,27,NULL,'/api/placeholder?text=Converse%20Run%20Star%20Hike&n=1',NULL,1),
(197,27,NULL,'/api/placeholder?text=Converse%20Run%20Star%20Hike&n=2',NULL,2),
(198,27,NULL,'/api/placeholder?text=Converse%20Run%20Star%20Hike&n=3',NULL,3),
(199,28,'Trắng','/api/placeholder?text=Lacoste%20Court%20Slam%20Tr%E1%BA%AFng&n=1',NULL,1),
(200,28,'Trắng','/api/placeholder?text=Lacoste%20Court%20Slam%20Tr%E1%BA%AFng&n=2',NULL,2),
(201,28,'Trắng','/api/placeholder?text=Lacoste%20Court%20Slam%20Tr%E1%BA%AFng&n=3',NULL,3),
(202,28,'Bạc','/api/placeholder?text=Lacoste%20Court%20Slam%20B%E1%BA%A1c&n=1',NULL,1),
(203,28,'Bạc','/api/placeholder?text=Lacoste%20Court%20Slam%20B%E1%BA%A1c&n=2',NULL,2),
(204,28,'Bạc','/api/placeholder?text=Lacoste%20Court%20Slam%20B%E1%BA%A1c&n=3',NULL,3),
(205,28,NULL,'/api/placeholder?text=Lacoste%20Court%20Slam&n=1',NULL,1),
(206,28,NULL,'/api/placeholder?text=Lacoste%20Court%20Slam&n=2',NULL,2),
(207,28,NULL,'/api/placeholder?text=Lacoste%20Court%20Slam&n=3',NULL,3),
(208,29,'Đỏ','/api/placeholder?text=Sketchers%20Go%20Walk%206%20%C4%90%E1%BB%8F&n=1',NULL,1),
(209,29,'Đỏ','/api/placeholder?text=Sketchers%20Go%20Walk%206%20%C4%90%E1%BB%8F&n=2',NULL,2),
(210,29,'Đỏ','/api/placeholder?text=Sketchers%20Go%20Walk%206%20%C4%90%E1%BB%8F&n=3',NULL,3),
(211,29,NULL,'/api/placeholder?text=Sketchers%20Go%20Walk%206&n=1',NULL,1),
(212,29,NULL,'/api/placeholder?text=Sketchers%20Go%20Walk%206&n=2',NULL,2),
(213,29,NULL,'/api/placeholder?text=Sketchers%20Go%20Walk%206&n=3',NULL,3),
(214,30,'Đỏ','/api/placeholder?text=Converse%20Run%20Star%20Hike%20%C4%90%E1%BB%8F&n=1',NULL,1),
(215,30,'Đỏ','/api/placeholder?text=Converse%20Run%20Star%20Hike%20%C4%90%E1%BB%8F&n=2',NULL,2),
(216,30,'Đỏ','/api/placeholder?text=Converse%20Run%20Star%20Hike%20%C4%90%E1%BB%8F&n=3',NULL,3),
(217,30,'Đen','/api/placeholder?text=Converse%20Run%20Star%20Hike%20%C4%90en&n=1',NULL,1),
(218,30,'Đen','/api/placeholder?text=Converse%20Run%20Star%20Hike%20%C4%90en&n=2',NULL,2),
(219,30,'Đen','/api/placeholder?text=Converse%20Run%20Star%20Hike%20%C4%90en&n=3',NULL,3),
(220,30,NULL,'/api/placeholder?text=Converse%20Run%20Star%20Hike&n=1',NULL,1),
(221,30,NULL,'/api/placeholder?text=Converse%20Run%20Star%20Hike&n=2',NULL,2),
(222,30,NULL,'/api/placeholder?text=Converse%20Run%20Star%20Hike&n=3',NULL,3),
(223,31,'Đỏ','/api/placeholder?text=Jogarbola%20Classic%20Runner%20%C4%90%E1%BB%8F&n=1',NULL,1),
(224,31,'Đỏ','/api/placeholder?text=Jogarbola%20Classic%20Runner%20%C4%90%E1%BB%8F&n=2',NULL,2),
(225,31,'Đỏ','/api/placeholder?text=Jogarbola%20Classic%20Runner%20%C4%90%E1%BB%8F&n=3',NULL,3),
(226,31,'Đen','/api/placeholder?text=Jogarbola%20Classic%20Runner%20%C4%90en&n=1',NULL,1),
(227,31,'Đen','/api/placeholder?text=Jogarbola%20Classic%20Runner%20%C4%90en&n=2',NULL,2),
(228,31,'Đen','/api/placeholder?text=Jogarbola%20Classic%20Runner%20%C4%90en&n=3',NULL,3),
(229,31,NULL,'/api/placeholder?text=Jogarbola%20Classic%20Runner&n=1',NULL,1),
(230,31,NULL,'/api/placeholder?text=Jogarbola%20Classic%20Runner&n=2',NULL,2),
(231,31,NULL,'/api/placeholder?text=Jogarbola%20Classic%20Runner&n=3',NULL,3),
(232,32,'Be','/api/placeholder?text=Anta%20C202%20GT%20Be&n=1',NULL,1),
(233,32,'Be','/api/placeholder?text=Anta%20C202%20GT%20Be&n=2',NULL,2),
(234,32,'Be','/api/placeholder?text=Anta%20C202%20GT%20Be&n=3',NULL,3),
(235,32,NULL,'/api/placeholder?text=Anta%20C202%20GT&n=1',NULL,1),
(236,32,NULL,'/api/placeholder?text=Anta%20C202%20GT&n=2',NULL,2),
(237,32,NULL,'/api/placeholder?text=Anta%20C202%20GT&n=3',NULL,3),
(238,33,'Xanh rêu','/api/placeholder?text=Asics%20Court%20FF%203%20Xanh%20r%C3%AAu&n=1',NULL,1),
(239,33,'Xanh rêu','/api/placeholder?text=Asics%20Court%20FF%203%20Xanh%20r%C3%AAu&n=2',NULL,2),
(240,33,'Xanh rêu','/api/placeholder?text=Asics%20Court%20FF%203%20Xanh%20r%C3%AAu&n=3',NULL,3),
(241,33,NULL,'/api/placeholder?text=Asics%20Court%20FF%203&n=1',NULL,1),
(242,33,NULL,'/api/placeholder?text=Asics%20Court%20FF%203&n=2',NULL,2),
(243,33,NULL,'/api/placeholder?text=Asics%20Court%20FF%203&n=3',NULL,3),
(244,34,'Xanh rêu','/api/placeholder?text=Converse%20Run%20Star%20Hike%20Xanh%20r%C3%AAu&n=1',NULL,1),
(245,34,'Xanh rêu','/api/placeholder?text=Converse%20Run%20Star%20Hike%20Xanh%20r%C3%AAu&n=2',NULL,2),
(246,34,'Xanh rêu','/api/placeholder?text=Converse%20Run%20Star%20Hike%20Xanh%20r%C3%AAu&n=3',NULL,3),
(247,34,'Đen','/api/placeholder?text=Converse%20Run%20Star%20Hike%20%C4%90en&n=1',NULL,1),
(248,34,'Đen','/api/placeholder?text=Converse%20Run%20Star%20Hike%20%C4%90en&n=2',NULL,2),
(249,34,'Đen','/api/placeholder?text=Converse%20Run%20Star%20Hike%20%C4%90en&n=3',NULL,3),
(250,34,NULL,'/api/placeholder?text=Converse%20Run%20Star%20Hike&n=1',NULL,1),
(251,34,NULL,'/api/placeholder?text=Converse%20Run%20Star%20Hike&n=2',NULL,2),
(252,34,NULL,'/api/placeholder?text=Converse%20Run%20Star%20Hike&n=3',NULL,3),
(253,35,'Đỏ','/api/placeholder?text=Babolat%20Propulse%20Fury%20%C4%90%E1%BB%8F&n=1',NULL,1),
(254,35,'Đỏ','/api/placeholder?text=Babolat%20Propulse%20Fury%20%C4%90%E1%BB%8F&n=2',NULL,2),
(255,35,'Đỏ','/api/placeholder?text=Babolat%20Propulse%20Fury%20%C4%90%E1%BB%8F&n=3',NULL,3),
(256,35,'Đen','/api/placeholder?text=Babolat%20Propulse%20Fury%20%C4%90en&n=1',NULL,1),
(257,35,'Đen','/api/placeholder?text=Babolat%20Propulse%20Fury%20%C4%90en&n=2',NULL,2),
(258,35,'Đen','/api/placeholder?text=Babolat%20Propulse%20Fury%20%C4%90en&n=3',NULL,3),
(259,35,NULL,'/api/placeholder?text=Babolat%20Propulse%20Fury&n=1',NULL,1),
(260,35,NULL,'/api/placeholder?text=Babolat%20Propulse%20Fury&n=2',NULL,2),
(261,35,NULL,'/api/placeholder?text=Babolat%20Propulse%20Fury&n=3',NULL,3),
(262,36,'Tím','/api/placeholder?text=Newbalance%20480%20Low%20T%C3%ADm&n=1',NULL,1),
(263,36,'Tím','/api/placeholder?text=Newbalance%20480%20Low%20T%C3%ADm&n=2',NULL,2),
(264,36,'Tím','/api/placeholder?text=Newbalance%20480%20Low%20T%C3%ADm&n=3',NULL,3),
(265,36,NULL,'/api/placeholder?text=Newbalance%20480%20Low&n=1',NULL,1),
(266,36,NULL,'/api/placeholder?text=Newbalance%20480%20Low&n=2',NULL,2),
(267,36,NULL,'/api/placeholder?text=Newbalance%20480%20Low&n=3',NULL,3),
(268,37,'Xanh rêu','/api/placeholder?text=Victor%20A970%20Ace%20Xanh%20r%C3%AAu&n=1',NULL,1),
(269,37,'Xanh rêu','/api/placeholder?text=Victor%20A970%20Ace%20Xanh%20r%C3%AAu&n=2',NULL,2),
(270,37,'Xanh rêu','/api/placeholder?text=Victor%20A970%20Ace%20Xanh%20r%C3%AAu&n=3',NULL,3),
(271,37,'Đen','/api/placeholder?text=Victor%20A970%20Ace%20%C4%90en&n=1',NULL,1),
(272,37,'Đen','/api/placeholder?text=Victor%20A970%20Ace%20%C4%90en&n=2',NULL,2),
(273,37,'Đen','/api/placeholder?text=Victor%20A970%20Ace%20%C4%90en&n=3',NULL,3),
(274,37,NULL,'/api/placeholder?text=Victor%20A970%20Ace&n=1',NULL,1),
(275,37,NULL,'/api/placeholder?text=Victor%20A970%20Ace&n=2',NULL,2),
(276,37,NULL,'/api/placeholder?text=Victor%20A970%20Ace&n=3',NULL,3),
(277,38,'Xanh rêu','/api/placeholder?text=Converse%20Chuck%2070%20High%20Xanh%20r%C3%AAu&n=1',NULL,1),
(278,38,'Xanh rêu','/api/placeholder?text=Converse%20Chuck%2070%20High%20Xanh%20r%C3%AAu&n=2',NULL,2),
(279,38,'Xanh rêu','/api/placeholder?text=Converse%20Chuck%2070%20High%20Xanh%20r%C3%AAu&n=3',NULL,3),
(280,38,'Đen','/api/placeholder?text=Converse%20Chuck%2070%20High%20%C4%90en&n=1',NULL,1),
(281,38,'Đen','/api/placeholder?text=Converse%20Chuck%2070%20High%20%C4%90en&n=2',NULL,2),
(282,38,'Đen','/api/placeholder?text=Converse%20Chuck%2070%20High%20%C4%90en&n=3',NULL,3),
(283,38,NULL,'/api/placeholder?text=Converse%20Chuck%2070%20High&n=1',NULL,1),
(284,38,NULL,'/api/placeholder?text=Converse%20Chuck%2070%20High&n=2',NULL,2),
(285,38,NULL,'/api/placeholder?text=Converse%20Chuck%2070%20High&n=3',NULL,3),
(286,39,'Tím','/api/placeholder?text=Babolat%20Jet%20Mach%203%20T%C3%ADm&n=1',NULL,1),
(287,39,'Tím','/api/placeholder?text=Babolat%20Jet%20Mach%203%20T%C3%ADm&n=2',NULL,2),
(288,39,'Tím','/api/placeholder?text=Babolat%20Jet%20Mach%203%20T%C3%ADm&n=3',NULL,3),
(289,39,NULL,'/api/placeholder?text=Babolat%20Jet%20Mach%203&n=1',NULL,1),
(290,39,NULL,'/api/placeholder?text=Babolat%20Jet%20Mach%203&n=2',NULL,2),
(291,39,NULL,'/api/placeholder?text=Babolat%20Jet%20Mach%203&n=3',NULL,3),
(292,40,'Trắng','/api/placeholder?text=Adidas%20Adizero%20Aruku%20Tr%E1%BA%AFng&n=1',NULL,1),
(293,40,'Trắng','/api/placeholder?text=Adidas%20Adizero%20Aruku%20Tr%E1%BA%AFng&n=2',NULL,2),
(294,40,'Trắng','/api/placeholder?text=Adidas%20Adizero%20Aruku%20Tr%E1%BA%AFng&n=3',NULL,3),
(295,40,NULL,'/api/placeholder?text=Adidas%20Adizero%20Aruku&n=1',NULL,1),
(296,40,NULL,'/api/placeholder?text=Adidas%20Adizero%20Aruku&n=2',NULL,2),
(297,40,NULL,'/api/placeholder?text=Adidas%20Adizero%20Aruku&n=3',NULL,3),
(298,41,'Tím','/api/placeholder?text=Puma%20Flyer%20Lite%203%20T%C3%ADm&n=1',NULL,1),
(299,41,'Tím','/api/placeholder?text=Puma%20Flyer%20Lite%203%20T%C3%ADm&n=2',NULL,2),
(300,41,'Tím','/api/placeholder?text=Puma%20Flyer%20Lite%203%20T%C3%ADm&n=3',NULL,3),
(301,41,'Xanh','/api/placeholder?text=Puma%20Flyer%20Lite%203%20Xanh&n=1',NULL,1),
(302,41,'Xanh','/api/placeholder?text=Puma%20Flyer%20Lite%203%20Xanh&n=2',NULL,2),
(303,41,'Xanh','/api/placeholder?text=Puma%20Flyer%20Lite%203%20Xanh&n=3',NULL,3),
(304,41,NULL,'/api/placeholder?text=Puma%20Flyer%20Lite%203&n=1',NULL,1),
(305,41,NULL,'/api/placeholder?text=Puma%20Flyer%20Lite%203&n=2',NULL,2),
(306,41,NULL,'/api/placeholder?text=Puma%20Flyer%20Lite%203&n=3',NULL,3),
(307,42,'Trắng','/api/placeholder?text=Asics%20Gel-1130%20Tr%E1%BA%AFng&n=1',NULL,1),
(308,42,'Trắng','/api/placeholder?text=Asics%20Gel-1130%20Tr%E1%BA%AFng&n=2',NULL,2),
(309,42,'Trắng','/api/placeholder?text=Asics%20Gel-1130%20Tr%E1%BA%AFng&n=3',NULL,3),
(310,42,'Bạc','/api/placeholder?text=Asics%20Gel-1130%20B%E1%BA%A1c&n=1',NULL,1),
(311,42,'Bạc','/api/placeholder?text=Asics%20Gel-1130%20B%E1%BA%A1c&n=2',NULL,2),
(312,42,'Bạc','/api/placeholder?text=Asics%20Gel-1130%20B%E1%BA%A1c&n=3',NULL,3),
(313,42,NULL,'/api/placeholder?text=Asics%20Gel-1130&n=1',NULL,1),
(314,42,NULL,'/api/placeholder?text=Asics%20Gel-1130&n=2',NULL,2),
(315,42,NULL,'/api/placeholder?text=Asics%20Gel-1130&n=3',NULL,3),
(316,43,'Be','/api/placeholder?text=Jordan%20Jordan%20Max%20Aura%20Be&n=1',NULL,1),
(317,43,'Be','/api/placeholder?text=Jordan%20Jordan%20Max%20Aura%20Be&n=2',NULL,2),
(318,43,'Be','/api/placeholder?text=Jordan%20Jordan%20Max%20Aura%20Be&n=3',NULL,3),
(319,43,NULL,'/api/placeholder?text=Jordan%20Jordan%20Max%20Aura&n=1',NULL,1),
(320,43,NULL,'/api/placeholder?text=Jordan%20Jordan%20Max%20Aura&n=2',NULL,2),
(321,43,NULL,'/api/placeholder?text=Jordan%20Jordan%20Max%20Aura&n=3',NULL,3),
(322,44,'Trắng','/api/placeholder?text=Sketchers%20Go%20Walk%206%20Tr%E1%BA%AFng&n=1',NULL,1),
(323,44,'Trắng','/api/placeholder?text=Sketchers%20Go%20Walk%206%20Tr%E1%BA%AFng&n=2',NULL,2),
(324,44,'Trắng','/api/placeholder?text=Sketchers%20Go%20Walk%206%20Tr%E1%BA%AFng&n=3',NULL,3),
(325,44,'Bạc','/api/placeholder?text=Sketchers%20Go%20Walk%206%20B%E1%BA%A1c&n=1',NULL,1),
(326,44,'Bạc','/api/placeholder?text=Sketchers%20Go%20Walk%206%20B%E1%BA%A1c&n=2',NULL,2),
(327,44,'Bạc','/api/placeholder?text=Sketchers%20Go%20Walk%206%20B%E1%BA%A1c&n=3',NULL,3),
(328,44,NULL,'/api/placeholder?text=Sketchers%20Go%20Walk%206&n=1',NULL,1),
(329,44,NULL,'/api/placeholder?text=Sketchers%20Go%20Walk%206&n=2',NULL,2),
(330,44,NULL,'/api/placeholder?text=Sketchers%20Go%20Walk%206&n=3',NULL,3),
(331,45,'Trắng','/api/placeholder?text=Lacoste%20Contest%20120%20Tr%E1%BA%AFng&n=1',NULL,1),
(332,45,'Trắng','/api/placeholder?text=Lacoste%20Contest%20120%20Tr%E1%BA%AFng&n=2',NULL,2),
(333,45,'Trắng','/api/placeholder?text=Lacoste%20Contest%20120%20Tr%E1%BA%AFng&n=3',NULL,3),
(334,45,'Bạc','/api/placeholder?text=Lacoste%20Contest%20120%20B%E1%BA%A1c&n=1',NULL,1),
(335,45,'Bạc','/api/placeholder?text=Lacoste%20Contest%20120%20B%E1%BA%A1c&n=2',NULL,2),
(336,45,'Bạc','/api/placeholder?text=Lacoste%20Contest%20120%20B%E1%BA%A1c&n=3',NULL,3),
(337,45,NULL,'/api/placeholder?text=Lacoste%20Contest%20120&n=1',NULL,1),
(338,45,NULL,'/api/placeholder?text=Lacoste%20Contest%20120&n=2',NULL,2),
(339,45,NULL,'/api/placeholder?text=Lacoste%20Contest%20120&n=3',NULL,3),
(340,46,'Xanh rêu','/api/placeholder?text=Jordan%20Jordan%20Max%20Aura%20Xanh%20r%C3%AAu&n=1',NULL,1),
(341,46,'Xanh rêu','/api/placeholder?text=Jordan%20Jordan%20Max%20Aura%20Xanh%20r%C3%AAu&n=2',NULL,2),
(342,46,'Xanh rêu','/api/placeholder?text=Jordan%20Jordan%20Max%20Aura%20Xanh%20r%C3%AAu&n=3',NULL,3),
(343,46,'Đen','/api/placeholder?text=Jordan%20Jordan%20Max%20Aura%20%C4%90en&n=1',NULL,1),
(344,46,'Đen','/api/placeholder?text=Jordan%20Jordan%20Max%20Aura%20%C4%90en&n=2',NULL,2),
(345,46,'Đen','/api/placeholder?text=Jordan%20Jordan%20Max%20Aura%20%C4%90en&n=3',NULL,3),
(346,46,NULL,'/api/placeholder?text=Jordan%20Jordan%20Max%20Aura&n=1',NULL,1),
(347,46,NULL,'/api/placeholder?text=Jordan%20Jordan%20Max%20Aura&n=2',NULL,2),
(348,46,NULL,'/api/placeholder?text=Jordan%20Jordan%20Max%20Aura&n=3',NULL,3),
(349,47,'Trắng','/api/placeholder?text=Babolat%20Jet%20Mach%203%20Tr%E1%BA%AFng&n=1',NULL,1),
(350,47,'Trắng','/api/placeholder?text=Babolat%20Jet%20Mach%203%20Tr%E1%BA%AFng&n=2',NULL,2),
(351,47,'Trắng','/api/placeholder?text=Babolat%20Jet%20Mach%203%20Tr%E1%BA%AFng&n=3',NULL,3),
(352,47,NULL,'/api/placeholder?text=Babolat%20Jet%20Mach%203&n=1',NULL,1),
(353,47,NULL,'/api/placeholder?text=Babolat%20Jet%20Mach%203&n=2',NULL,2),
(354,47,NULL,'/api/placeholder?text=Babolat%20Jet%20Mach%203&n=3',NULL,3),
(355,48,'Trắng','/api/placeholder?text=Babolat%20Jet%20Mach%203%20Tr%E1%BA%AFng&n=1',NULL,1),
(356,48,'Trắng','/api/placeholder?text=Babolat%20Jet%20Mach%203%20Tr%E1%BA%AFng&n=2',NULL,2),
(357,48,'Trắng','/api/placeholder?text=Babolat%20Jet%20Mach%203%20Tr%E1%BA%AFng&n=3',NULL,3),
(358,48,'Bạc','/api/placeholder?text=Babolat%20Jet%20Mach%203%20B%E1%BA%A1c&n=1',NULL,1),
(359,48,'Bạc','/api/placeholder?text=Babolat%20Jet%20Mach%203%20B%E1%BA%A1c&n=2',NULL,2),
(360,48,'Bạc','/api/placeholder?text=Babolat%20Jet%20Mach%203%20B%E1%BA%A1c&n=3',NULL,3),
(361,48,NULL,'/api/placeholder?text=Babolat%20Jet%20Mach%203&n=1',NULL,1),
(362,48,NULL,'/api/placeholder?text=Babolat%20Jet%20Mach%203&n=2',NULL,2),
(363,48,NULL,'/api/placeholder?text=Babolat%20Jet%20Mach%203&n=3',NULL,3),
(364,49,'Trắng','/api/placeholder?text=Anta%20KT9%20Tr%E1%BA%AFng&n=1',NULL,1),
(365,49,'Trắng','/api/placeholder?text=Anta%20KT9%20Tr%E1%BA%AFng&n=2',NULL,2),
(366,49,'Trắng','/api/placeholder?text=Anta%20KT9%20Tr%E1%BA%AFng&n=3',NULL,3),
(367,49,NULL,'/api/placeholder?text=Anta%20KT9&n=1',NULL,1),
(368,49,NULL,'/api/placeholder?text=Anta%20KT9&n=2',NULL,2),
(369,49,NULL,'/api/placeholder?text=Anta%20KT9&n=3',NULL,3),
(370,50,'Đỏ','/api/placeholder?text=Fila%20Ray%20Tracer%20%C4%90%E1%BB%8F&n=1',NULL,1),
(371,50,'Đỏ','/api/placeholder?text=Fila%20Ray%20Tracer%20%C4%90%E1%BB%8F&n=2',NULL,2),
(372,50,'Đỏ','/api/placeholder?text=Fila%20Ray%20Tracer%20%C4%90%E1%BB%8F&n=3',NULL,3),
(373,50,NULL,'/api/placeholder?text=Fila%20Ray%20Tracer&n=1',NULL,1),
(374,50,NULL,'/api/placeholder?text=Fila%20Ray%20Tracer&n=2',NULL,2),
(375,50,NULL,'/api/placeholder?text=Fila%20Ray%20Tracer&n=3',NULL,3),
(376,51,'Trắng','/api/placeholder?text=Lacoste%20Contest%20120%20Tr%E1%BA%AFng&n=1',NULL,1),
(377,51,'Trắng','/api/placeholder?text=Lacoste%20Contest%20120%20Tr%E1%BA%AFng&n=2',NULL,2),
(378,51,'Trắng','/api/placeholder?text=Lacoste%20Contest%20120%20Tr%E1%BA%AFng&n=3',NULL,3),
(379,51,'Bạc','/api/placeholder?text=Lacoste%20Contest%20120%20B%E1%BA%A1c&n=1',NULL,1),
(380,51,'Bạc','/api/placeholder?text=Lacoste%20Contest%20120%20B%E1%BA%A1c&n=2',NULL,2),
(381,51,'Bạc','/api/placeholder?text=Lacoste%20Contest%20120%20B%E1%BA%A1c&n=3',NULL,3),
(382,51,NULL,'/api/placeholder?text=Lacoste%20Contest%20120&n=1',NULL,1),
(383,51,NULL,'/api/placeholder?text=Lacoste%20Contest%20120&n=2',NULL,2),
(384,51,NULL,'/api/placeholder?text=Lacoste%20Contest%20120&n=3',NULL,3),
(385,52,'Be','/api/placeholder?text=Nike%20Metcon%209%20Be&n=1',NULL,1),
(386,52,'Be','/api/placeholder?text=Nike%20Metcon%209%20Be&n=2',NULL,2),
(387,52,'Be','/api/placeholder?text=Nike%20Metcon%209%20Be&n=3',NULL,3),
(388,52,NULL,'/api/placeholder?text=Nike%20Metcon%209&n=1',NULL,1),
(389,52,NULL,'/api/placeholder?text=Nike%20Metcon%209&n=2',NULL,2),
(390,52,NULL,'/api/placeholder?text=Nike%20Metcon%209&n=3',NULL,3),
(391,53,'Trắng','/api/placeholder?text=Converse%20Run%20Star%20Hike%20Tr%E1%BA%AFng&n=1',NULL,1),
(392,53,'Trắng','/api/placeholder?text=Converse%20Run%20Star%20Hike%20Tr%E1%BA%AFng&n=2',NULL,2),
(393,53,'Trắng','/api/placeholder?text=Converse%20Run%20Star%20Hike%20Tr%E1%BA%AFng&n=3',NULL,3),
(394,53,'Bạc','/api/placeholder?text=Converse%20Run%20Star%20Hike%20B%E1%BA%A1c&n=1',NULL,1),
(395,53,'Bạc','/api/placeholder?text=Converse%20Run%20Star%20Hike%20B%E1%BA%A1c&n=2',NULL,2),
(396,53,'Bạc','/api/placeholder?text=Converse%20Run%20Star%20Hike%20B%E1%BA%A1c&n=3',NULL,3),
(397,53,NULL,'/api/placeholder?text=Converse%20Run%20Star%20Hike&n=1',NULL,1),
(398,53,NULL,'/api/placeholder?text=Converse%20Run%20Star%20Hike&n=2',NULL,2),
(399,53,NULL,'/api/placeholder?text=Converse%20Run%20Star%20Hike&n=3',NULL,3),
(400,54,'Đỏ','/api/placeholder?text=Mizuno%20Wave%20Rider%2027%20%C4%90%E1%BB%8F&n=1',NULL,1),
(401,54,'Đỏ','/api/placeholder?text=Mizuno%20Wave%20Rider%2027%20%C4%90%E1%BB%8F&n=2',NULL,2),
(402,54,'Đỏ','/api/placeholder?text=Mizuno%20Wave%20Rider%2027%20%C4%90%E1%BB%8F&n=3',NULL,3),
(403,54,NULL,'/api/placeholder?text=Mizuno%20Wave%20Rider%2027&n=1',NULL,1),
(404,54,NULL,'/api/placeholder?text=Mizuno%20Wave%20Rider%2027&n=2',NULL,2),
(405,54,NULL,'/api/placeholder?text=Mizuno%20Wave%20Rider%2027&n=3',NULL,3),
(406,55,'Trắng','/api/placeholder?text=Lacoste%20Contest%20120%20Tr%E1%BA%AFng&n=1',NULL,1),
(407,55,'Trắng','/api/placeholder?text=Lacoste%20Contest%20120%20Tr%E1%BA%AFng&n=2',NULL,2),
(408,55,'Trắng','/api/placeholder?text=Lacoste%20Contest%20120%20Tr%E1%BA%AFng&n=3',NULL,3),
(409,55,'Bạc','/api/placeholder?text=Lacoste%20Contest%20120%20B%E1%BA%A1c&n=1',NULL,1),
(410,55,'Bạc','/api/placeholder?text=Lacoste%20Contest%20120%20B%E1%BA%A1c&n=2',NULL,2),
(411,55,'Bạc','/api/placeholder?text=Lacoste%20Contest%20120%20B%E1%BA%A1c&n=3',NULL,3),
(412,55,NULL,'/api/placeholder?text=Lacoste%20Contest%20120&n=1',NULL,1),
(413,55,NULL,'/api/placeholder?text=Lacoste%20Contest%20120&n=2',NULL,2),
(414,55,NULL,'/api/placeholder?text=Lacoste%20Contest%20120&n=3',NULL,3),
(415,56,'Trắng','/api/placeholder?text=Lining%20Ultra%20Light%20Tr%E1%BA%AFng&n=1',NULL,1),
(416,56,'Trắng','/api/placeholder?text=Lining%20Ultra%20Light%20Tr%E1%BA%AFng&n=2',NULL,2),
(417,56,'Trắng','/api/placeholder?text=Lining%20Ultra%20Light%20Tr%E1%BA%AFng&n=3',NULL,3),
(418,56,'Bạc','/api/placeholder?text=Lining%20Ultra%20Light%20B%E1%BA%A1c&n=1',NULL,1),
(419,56,'Bạc','/api/placeholder?text=Lining%20Ultra%20Light%20B%E1%BA%A1c&n=2',NULL,2),
(420,56,'Bạc','/api/placeholder?text=Lining%20Ultra%20Light%20B%E1%BA%A1c&n=3',NULL,3),
(421,56,NULL,'/api/placeholder?text=Lining%20Ultra%20Light&n=1',NULL,1),
(422,56,NULL,'/api/placeholder?text=Lining%20Ultra%20Light&n=2',NULL,2),
(423,56,NULL,'/api/placeholder?text=Lining%20Ultra%20Light&n=3',NULL,3),
(424,57,'Tím','/api/placeholder?text=Converse%20Chuck%2070%20High%20T%C3%ADm&n=1',NULL,1),
(425,57,'Tím','/api/placeholder?text=Converse%20Chuck%2070%20High%20T%C3%ADm&n=2',NULL,2),
(426,57,'Tím','/api/placeholder?text=Converse%20Chuck%2070%20High%20T%C3%ADm&n=3',NULL,3),
(427,57,'Xanh','/api/placeholder?text=Converse%20Chuck%2070%20High%20Xanh&n=1',NULL,1),
(428,57,'Xanh','/api/placeholder?text=Converse%20Chuck%2070%20High%20Xanh&n=2',NULL,2),
(429,57,'Xanh','/api/placeholder?text=Converse%20Chuck%2070%20High%20Xanh&n=3',NULL,3),
(430,57,NULL,'/api/placeholder?text=Converse%20Chuck%2070%20High&n=1',NULL,1),
(431,57,NULL,'/api/placeholder?text=Converse%20Chuck%2070%20High&n=2',NULL,2),
(432,57,NULL,'/api/placeholder?text=Converse%20Chuck%2070%20High&n=3',NULL,3),
(433,58,'Trắng','/api/placeholder?text=Sketchers%20Go%20Walk%206%20Tr%E1%BA%AFng&n=1',NULL,1),
(434,58,'Trắng','/api/placeholder?text=Sketchers%20Go%20Walk%206%20Tr%E1%BA%AFng&n=2',NULL,2),
(435,58,'Trắng','/api/placeholder?text=Sketchers%20Go%20Walk%206%20Tr%E1%BA%AFng&n=3',NULL,3),
(436,58,NULL,'/api/placeholder?text=Sketchers%20Go%20Walk%206&n=1',NULL,1),
(437,58,NULL,'/api/placeholder?text=Sketchers%20Go%20Walk%206&n=2',NULL,2),
(438,58,NULL,'/api/placeholder?text=Sketchers%20Go%20Walk%206&n=3',NULL,3),
(439,59,'Xanh rêu','/api/placeholder?text=Lining%20Ultra%20Light%20Xanh%20r%C3%AAu&n=1',NULL,1),
(440,59,'Xanh rêu','/api/placeholder?text=Lining%20Ultra%20Light%20Xanh%20r%C3%AAu&n=2',NULL,2),
(441,59,'Xanh rêu','/api/placeholder?text=Lining%20Ultra%20Light%20Xanh%20r%C3%AAu&n=3',NULL,3),
(442,59,'Đen','/api/placeholder?text=Lining%20Ultra%20Light%20%C4%90en&n=1',NULL,1),
(443,59,'Đen','/api/placeholder?text=Lining%20Ultra%20Light%20%C4%90en&n=2',NULL,2),
(444,59,'Đen','/api/placeholder?text=Lining%20Ultra%20Light%20%C4%90en&n=3',NULL,3),
(445,59,NULL,'/api/placeholder?text=Lining%20Ultra%20Light&n=1',NULL,1),
(446,59,NULL,'/api/placeholder?text=Lining%20Ultra%20Light&n=2',NULL,2),
(447,59,NULL,'/api/placeholder?text=Lining%20Ultra%20Light&n=3',NULL,3),
(448,60,'Tím','/api/placeholder?text=Lacoste%20Contest%20120%20T%C3%ADm&n=1',NULL,1),
(449,60,'Tím','/api/placeholder?text=Lacoste%20Contest%20120%20T%C3%ADm&n=2',NULL,2),
(450,60,'Tím','/api/placeholder?text=Lacoste%20Contest%20120%20T%C3%ADm&n=3',NULL,3),
(451,60,NULL,'/api/placeholder?text=Lacoste%20Contest%20120&n=1',NULL,1),
(452,60,NULL,'/api/placeholder?text=Lacoste%20Contest%20120&n=2',NULL,2),
(453,60,NULL,'/api/placeholder?text=Lacoste%20Contest%20120&n=3',NULL,3);

INSERT INTO banners (title,image_url,link_url,position,sort_order) VALUES
('Giày mới','/api/placeholder?text=Gi%C3%A0y%20m%E1%BB%9Bi&n=1','/products?condition=NEW','home_hero',1),
('Giày pass','/api/placeholder?text=Gi%C3%A0y%20pass&n=2','/products?condition=used','home_hero',2);

INSERT INTO site_settings (id,site_name,hotline,email,address,open_hours,map_url,facebook_url,instagram_url,tiktok_url,footer_text,shipping_policy,return_policy) VALUES
(1,'ShoesStore - Sneaker Authentic (demo)','0900000000','contact@shoesstore.example','123 Đường Mẫu, Quận 1, TP. Hồ Chí Minh','08h00 - 21h00','https://maps.google.com','https://facebook.com','https://instagram.com','https://tiktok.com','© 2026 ShoesStore (demo). Dữ liệu chỉ để thử nghiệm.','Giao hàng nội thành 2h. Toàn quốc 2-4 ngày, đồng kiểm khi nhận.','Đổi trả miễn phí 3 ngày nếu phát hiện lỗi hoặc không đúng cam kết.');

INSERT INTO contact_messages (name,phone,email,product_id,message) VALUES
('Nguyễn Văn A','0911111111','a@example.com',1,'Cho mình hỏi còn size 42 không?'),
('Trần Thị B','0922222222',NULL,NULL,'Shop có nhận ký gửi giày không?'),
('Lê C',NULL,'c@example.com',5,'Mình muốn xem thêm ảnh thực tế.');
