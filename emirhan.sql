-- ⚠️ DİKKAT: Önce temizlik yapıyoruz ki ID'ler karışmasın ve tam 50 tane olsun.
DELETE FROM products;
DELETE FROM categories;

-- 1. KATEGORİLERİ OLUŞTURALIM
INSERT INTO categories (id, name) VALUES 
(1, 'Ev Konsolları'),
(2, 'El Konsolları'),
(3, 'Video Oyunları'),
(4, 'Aksesuarlar'),
(5, 'Koleksiyon & Figür');

-- 2. TAM 50 ADET EFSANE ÜRÜN EKLEYELİM
INSERT INTO products (id, name, description, price, image_url, stock, category_id) VALUES

-- --- KATEGORİ 1: EV KONSOLLARI (10 Adet) ---
(1, 'Nintendo Entertainment System (NES)', '8-bit efsanesi. 1985 orijinal kasa. 2 kol dahil.', 3500.0, 'https://upload.wikimedia.org/wikipedia/commons/8/82/NES-Console-Set.jpg', 5, 1),
(2, 'Super Nintendo (SNES)', '16-bit devri. Sararma yok, tertemiz.', 4200.0, 'https://upload.wikimedia.org/wikipedia/commons/3/31/SNES-Mod1-Console-Set.jpg', 4, 1),
(3, 'Sega Genesis / Mega Drive', 'Sonic''in evi. Orijinal 1. nesil kasa.', 3800.0, 'https://upload.wikimedia.org/wikipedia/commons/8/88/Sega-Genesis-Mod1-Set.jpg', 6, 1),
(4, 'Sony PlayStation 1', 'Gri efsane. Çipli, oyun okuma sorunu yok.', 2500.0, 'https://upload.wikimedia.org/wikipedia/commons/9/95/PS1-Console-Set.jpg', 10, 1),
(5, 'Nintendo 64', '3D oyunculuğun atası. Siyah mat kasa.', 5000.0, 'https://upload.wikimedia.org/wikipedia/commons/0/02/N64-Console-Set.jpg', 3, 1),
(6, 'Sega Dreamcast', 'Sega''nın son kalesi. Beyaz renk, çok temiz.', 6000.0, 'https://upload.wikimedia.org/wikipedia/commons/8/81/Dreamcast-Console-Set.jpg', 2, 1),
(7, 'PlayStation 2 (Fat Kasa)', 'Dünyanın en çok satan konsolu. Kalın kasa.', 3000.0, 'https://upload.wikimedia.org/wikipedia/commons/3/30/PlayStation-2-Console-Set.png', 15, 1),
(8, 'Xbox Classic', 'Microsoft''un ilk konsolu. Halo oynamak için birebir.', 3200.0, 'https://upload.wikimedia.org/wikipedia/commons/c/c2/Xbox-Console-Set.png', 5, 1),
(9, 'Atari 2600', 'Ahşap kaplama ön yüz. Joystick dahil nostalji.', 4500.0, 'https://upload.wikimedia.org/wikipedia/commons/b/b9/Atari-2600-Wood-4Sw-Set.jpg', 3, 1),
(10, 'Nintendo GameCube', 'Mor renkli küp tasarım. Kolu çok rahattır.', 4800.0, 'https://upload.wikimedia.org/wikipedia/commons/2/2b/GameCube-Console-Set.png', 4, 1),

-- --- KATEGORİ 2: EL KONSOLLARI (10 Adet) ---
(11, 'Game Boy Classic (DMG-01)', '1989 gri tuğla. Ekranı sağlam.', 3000.0, 'https://upload.wikimedia.org/wikipedia/commons/f/f4/Game-Boy-FL.jpg', 8, 2),
(12, 'Game Boy Color (Sarı)', 'Renkli ekranlı efsane. Pokemon için ideal.', 3500.0, 'https://upload.wikimedia.org/wikipedia/commons/f/f4/Game-Boy-Color-Yellow.jpg', 12, 2),
(13, 'Game Boy Advance (Mor)', 'Yatay kasa, ergonomik tasarım.', 2800.0, 'https://upload.wikimedia.org/wikipedia/commons/7/7d/Nintendo-Game-Boy-Advance-Purple-FL.jpg', 10, 2),
(14, 'Game Boy Advance SP', 'Katlanabilir, ışıklı ekran. Gümüş renk.', 3800.0, 'https://upload.wikimedia.org/wikipedia/commons/a/ae/Game-Boy-Advance-SP-Mk2.jpg', 6, 2),
(15, 'Sega Game Gear', 'Renkli ekranlı pil canavarı. Kondansatör değişimi yapıldı.', 4000.0, 'https://upload.wikimedia.org/wikipedia/commons/c/cf/Sega-Game-Gear-WB.png', 3, 2),
(16, 'Nintendo DS Lite', 'Çift ekranlı, beyaz renk.', 2200.0, 'https://upload.wikimedia.org/wikipedia/commons/e/e8/Nintendo-DS-Lite-White-Open.jpg', 15, 2),
(17, 'PSP 1000 (PlayStation Portable)', 'İlk çıkan kalın kasa. Kırılabilir versiyon.', 2500.0, 'https://upload.wikimedia.org/wikipedia/commons/4/46/Psp-1000.jpg', 9, 2),
(18, 'Nintendo 3DS', 'Gözlüksüz 3D deneyimi. Mavi renk.', 4500.0, 'https://upload.wikimedia.org/wikipedia/commons/0/0a/Nintendo-3DS-AquaOpen.jpg', 5, 2),
(19, 'PlayStation Vita', 'OLED ekranlı model. Görüntü kalitesi muazzam.', 5500.0, 'https://upload.wikimedia.org/wikipedia/commons/3/3d/PlayStation_Vita_1101_Front.jpg', 4, 2),
(20, 'Neo Geo Pocket Color', 'Nadir bulunan el konsolu. Koleksiyonluk.', 7000.0, 'https://upload.wikimedia.org/wikipedia/commons/5/5c/Neo-Geo-Pocket-Color-Blue-Lean.jpg', 1, 2),

-- --- KATEGORİ 3: VİDEO OYUNLARI (15 Adet) ---
(21, 'Super Mario Bros 3 (NES)', 'Kutulu orijinal kaset.', 1200.0, 'https://upload.wikimedia.org/wikipedia/en/a/a5/Super_Mario_Bros._3_coverart.png', 5, 3),
(22, 'The Legend of Zelda: Ocarina of Time', 'N64 efsanesi. Altın kartuş.', 1500.0, 'https://upload.wikimedia.org/wikipedia/en/5/57/The_Legend_of_Zelda_Ocarina_of_Time.jpg', 3, 3),
(23, 'Pokemon Red Version', 'Gameboy. Charizard kapaklı, pili yeni.', 1800.0, 'https://upload.wikimedia.org/wikipedia/en/a/a9/Pok%C3%A9mon_Box_Art_-_Red_Version.png', 7, 3),
(24, 'Sonic the Hedgehog 2', 'Genesis için hız efsanesi.', 800.0, 'https://upload.wikimedia.org/wikipedia/en/0/0c/Sonic_2_US_Cover.jpg', 10, 3),
(25, 'Final Fantasy VII (PS1)', '3 disk tam takım. Kitapçığı duruyor.', 2000.0, 'https://upload.wikimedia.org/wikipedia/en/c/c2/Final_Fantasy_VII_Box_Art.jpg', 4, 3),
(26, 'Metal Gear Solid (PS1)', 'Taktiksel casusluk aksiyonu.', 1600.0, 'https://upload.wikimedia.org/wikipedia/en/3/33/Metal_Gear_Solid_cover_art_North_America.jpg', 6, 3),
(27, 'Gran Turismo 2', 'Araba simülasyonunun kralı.', 900.0, 'https://upload.wikimedia.org/wikipedia/en/e/ea/Gran_Turismo_2_cover.jpg', 12, 3),
(28, 'Halo: Combat Evolved', 'Xbox efsanesi.', 750.0, 'https://upload.wikimedia.org/wikipedia/en/8/80/Halo_-_Combat_Evolved_Ybox_cover.jpg', 8, 3),
(29, 'Grand Theft Auto: San Andreas (PS2)', 'Haritası ve posteri içinde.', 1100.0, 'https://upload.wikimedia.org/wikipedia/en/c/c4/GTASanAndreas.jpg', 15, 3),
(30, 'Tetris (Game Boy)', 'Dünyanın en bağımlılık yapan oyunu.', 600.0, 'https://upload.wikimedia.org/wikipedia/en/8/8d/NES_Tetris_Box_Front.jpg', 20, 3),
(31, 'Street Fighter II', 'SNES dövüş klasiği.', 950.0, 'https://upload.wikimedia.org/wikipedia/en/1/1d/SF2_JPN_flyer.jpg', 9, 3),
(32, 'Crash Bandicoot', 'PlayStation maskotu.', 1300.0, 'https://upload.wikimedia.org/wikipedia/en/4/44/Crash_Bandicoot_Cover.png', 5, 3),
(33, 'Resident Evil 2', 'Korku klasiği. PS1 versiyonu.', 1400.0, 'https://upload.wikimedia.org/wikipedia/en/9/95/Resident_Evil_2.jpg', 4, 3),
(34, 'Half-Life (PC Big Box)', 'Kutulu PC versiyonu. Nadir.', 2500.0, 'https://upload.wikimedia.org/wikipedia/en/f/fc/Half-Life_Cover_Art.jpg', 2, 3),
(35, 'Doom (SNES)', 'Kırmızı kartuş. Cehennem sizi bekliyor.', 1600.0, 'https://upload.wikimedia.org/wikipedia/en/5/57/Doom_cover_art.jpg', 3, 3),

-- --- KATEGORİ 4: AKSESUARLAR (10 Adet) ---
(36, 'DualShock 2 Kol', 'PS2 için orijinal siyah kol.', 600.0, 'https://upload.wikimedia.org/wikipedia/commons/c/c8/Sony-DualShock-2.jpg', 25, 4),
(37, 'GameCube Kolu (Mor)', 'Smash Bros oynamak için en iyisi.', 800.0, 'https://upload.wikimedia.org/wikipedia/commons/a/a2/GameCube-Controller-Indigo.jpg', 10, 4),
(38, 'PS1 Memory Card', '1MB gri hafıza kartı.', 250.0, 'https://upload.wikimedia.org/wikipedia/commons/7/7b/PS1-Memory-Card-Gray.jpg', 50, 4),
(39, 'N64 Kolu (Gri)', 'Analog çubuğu sağlam.', 900.0, 'https://upload.wikimedia.org/wikipedia/commons/0/06/N64-Controller-Gray.jpg', 8, 4),
(40, 'Game Boy Link Kablosu', 'Arkadaşınla Pokemon takası yap.', 400.0, 'https://upload.wikimedia.org/wikipedia/commons/e/e0/Game_Boy_Link_Cable.jpg', 12, 4),
(41, 'Atari Joystick', 'Klasik tek tuşlu kol.', 500.0, 'https://upload.wikimedia.org/wikipedia/commons/4/42/Atari-2600-Joystick.jpg', 15, 4),
(42, 'Sega Genesis 6-Buton Kol', 'Dövüş oyunları için ideal.', 700.0, 'https://upload.wikimedia.org/wikipedia/commons/9/97/Genesis-6button-Controller.jpg', 7, 4),
(43, 'NES Zapper (Tabanca)', 'Duck Hunt oynamak için turuncu tabanca.', 650.0, 'https://upload.wikimedia.org/wikipedia/commons/e/e2/NES-Zapper-Orange.jpg', 6, 4),
(44, 'Game Boy Taşıma Çantası', 'Siyah orijinal çanta.', 450.0, 'https://i.ebayimg.com/images/g/J~kAAOSw~G1j~l~r/s-l1200.jpg', 10, 4),
(45, 'AV Kablosu (RCA)', 'Eski TV bağlantı kablosu (PS1/PS2/PS3 uyumlu).', 150.0, 'https://upload.wikimedia.org/wikipedia/commons/8/88/RCA_Connector_%28photo%29.jpg', 100, 4),

-- --- KATEGORİ 5: KOLEKSİYON & FİGÜR (5 Adet) ---
(46, 'Mario Amiibo', 'Super Smash Bros serisi.', 800.0, 'https://upload.wikimedia.org/wikipedia/commons/8/82/Amiibo_Mario.jpg', 10, 5),
(47, 'Sonic Figürü', '1992 yılı üretimi vintage figür.', 1200.0, 'https://m.media-amazon.com/images/I/61s+lq+LwmL._AC_SL1500_.jpg', 2, 5),
(48, 'Pac-Man Lamba', 'Hayalet şeklinde masa lambası.', 600.0, 'https://m.media-amazon.com/images/I/61v-L2yL+gL._AC_SX679_.jpg', 15, 5),
(49, 'PlayStation Kupa', 'PS1 logolu seramik kupa.', 300.0, 'https://m.media-amazon.com/images/I/61Kz3-q7gUL._AC_SX679_.jpg', 20, 5),
(50, 'Zelda Anahtarlık', 'Hylian Shield metal anahtarlık.', 200.0, 'https://m.media-amazon.com/images/I/71u+M+M+gL._AC_SL1500_.jpg', 50, 5);