-- MySQL dump 10.13  Distrib 8.0.30, for Win64 (x86_64)
--
-- Host: localhost    Database: toko_gutama
-- ------------------------------------------------------
-- Server version	8.0.30

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `kategori`
--

DROP TABLE IF EXISTS `kategori`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `kategori` (
  `id_kategori` int NOT NULL AUTO_INCREMENT,
  `nama_kategori` varchar(25) COLLATE utf8mb4_general_ci NOT NULL,
  PRIMARY KEY (`id_kategori`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `kategori`
--

LOCK TABLES `kategori` WRITE;
/*!40000 ALTER TABLE `kategori` DISABLE KEYS */;
INSERT INTO `kategori` VALUES (1,'Kaus kaki olahraga');
INSERT INTO `kategori` VALUES (2,'kaus kaki muslimah');
INSERT INTO `kategori` VALUES (3,'kaus kaki anak');
INSERT INTO `kategori` VALUES (4,'kaus kaki sekolah');
INSERT INTO `kategori` VALUES (5,'kaus kaki santai');
INSERT INTO `kategori` VALUES (6,'tali_sepatu');
INSERT INTO `kategori` VALUES (7,'sarung tangan paskibra');
INSERT INTO `kategori` VALUES (8,'sarung tangan biasa');
/*!40000 ALTER TABLE `kategori` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `pengguna`
--

DROP TABLE IF EXISTS `pengguna`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `pengguna` (
  `id_pengguna` int NOT NULL AUTO_INCREMENT,
  `nama_pengguna` varchar(65) COLLATE utf8mb4_general_ci NOT NULL,
  `email_pengguna` varchar(50) COLLATE utf8mb4_general_ci NOT NULL,
  `password_pengguna` varchar(20) COLLATE utf8mb4_general_ci NOT NULL,
  `no_telfon` varchar(15) COLLATE utf8mb4_general_ci NOT NULL,
  `alamat_pengguna` varchar(155) COLLATE utf8mb4_general_ci NOT NULL,
  `role_pengguna` varchar(10) COLLATE utf8mb4_general_ci NOT NULL,
  PRIMARY KEY (`id_pengguna`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `pengguna`
--

LOCK TABLES `pengguna` WRITE;
/*!40000 ALTER TABLE `pengguna` DISABLE KEYS */;
/*!40000 ALTER TABLE `pengguna` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `produk`
--

DROP TABLE IF EXISTS `produk`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `produk` (
  `id_produk` int NOT NULL AUTO_INCREMENT,
  `id_kategori` int NOT NULL,
  `nama_produk` varchar(155) COLLATE utf8mb4_general_ci NOT NULL,
  `deskripsi_produk` text COLLATE utf8mb4_general_ci NOT NULL,
  `gambar_produk` varchar(155) COLLATE utf8mb4_general_ci NOT NULL,
  `stok_produk` int NOT NULL,
  `harga_produk` double NOT NULL,
  PRIMARY KEY (`id_produk`),
  KEY `fk_produk_kategori` (`id_kategori`),
  CONSTRAINT `fk_produk_kategori` FOREIGN KEY (`id_kategori`) REFERENCES `kategori` (`id_kategori`) ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=20 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `produk`
--

LOCK TABLES `produk` WRITE;
/*!40000 ALTER TABLE `produk` DISABLE KEYS */;
INSERT INTO `produk` VALUES (1,3,'Kaus kaki anak motif bunga','Kaus kaki anak dari Toko Kaus Kaki Gutama dibuat dari bahan katun lembut yang adem, menyerap keringat, dan nyaman di kulit sensitif anak. Karetnya elastis tapi tidak menekan, sehingga kaki kecil tetap nyaman seharian, baik untuk sekolah, bermain, maupun kegiatan di rumah. Jahitannya rapi dan kuat, tidak mudah melar atau berlubang walau sering dicuci. Tersedia dalam berbagai warna dan motif lucu yang disukai anak-anak.','',100,15000);
INSERT INTO `produk` VALUES (2,3,'kaus kaki anak balita','Kaus kaki balita dari Toko Kaus Kaki Gutama dibuat dari bahan katun yang sangat lembut, adem, dan aman untuk kulit sensitif si kecil. Karetnya elastis dan tidak ketat, jadi tidak meninggalkan bekas garis di kaki. Jahitan ujung kaus kaki dibuat halus dan rata sehingga tidak mengganggu kaki mungil saat belajar berjalan atau bermain. Tersedia dalam berbagai warna cerah dan motif lucu yang disukai anak.','',100,10000);
INSERT INTO `produk` VALUES (3,3,'kaus kaki anak perempuan','Kaus kaki anak perempuan dari Toko Kaus Kaki Gutama dibuat dari bahan katun lembut yang adem dan menyerap keringat, nyaman dipakai seharian untuk sekolah, bermain, maupun acara santai. Tersedia dalam pilihan warna manis dan motif lucu seperti bunga, hati, dan karakter yang disukai anak perempuan. Karetnya elastis tapi tidak menekan, jadi kaki tidak lecet dan tidak meninggalkan bekas garis. Jahitannya rapi dan kuat, tidak mudah melar atau berlubang walau sering dicuci.','',100,10000);
INSERT INTO `produk` VALUES (4,3,'kaus kaki anak laki-laki','Kaus kaki anak laki-laki dari Toko Kaus Kaki Gutama dibuat dari bahan katun yang lembut, adem, dan menyerap keringat, cocok untuk anak yang aktif bermain, berlari, dan bersekolah. Tersedia dalam warna-warna kuat seperti hitam, abu-abu, biru, dan navy, serta motif strip dan karakter yang disukai anak laki-laki. Karetnya elastis tapi tidak menekan, jadi kaki tetap nyaman seharian. Jahitannya rapi dan kuat, tidak mudah melar atau berlubang walau sering dicuci dan dipakai beraktivitas.','',100,10000);
INSERT INTO `produk` VALUES (5,4,'kaus kaki sekolah','Kaus kaki sekolah dari Toko Kaus Kaki Gutama dibuat dari bahan katun yang lembut, adem, dan menyerap keringat, nyaman dipakai seharian dari pagi sampai pulang sekolah. Tersedia dalam warna standar seragam seperti putih, hitam, dan abu-abu. Karetnya elastis dan kuat sehingga tidak mudah melorot saat anak berjalan, berlari, atau berolahraga. Jahitannya rapi dan awet, tidak mudah melar atau berlubang walau sering dicuci. Cocok untuk siswa SD, SMP, dan SMA.','',100,15000);
INSERT INTO `produk` VALUES (6,1,'kaus kaki olahraga','Kaus kaki olahraga dari Toko Kaus Kaki Gutama dibuat dari bahan campuran katun dan spandex yang elastis, adem, dan cepat menyerap keringat, sehingga kaki tetap kering dan nyaman saat berolahraga. Bagian telapak dibuat lebih tebal sebagai bantalan untuk meredam benturan, sementara karetnya kuat dan tidak mudah melorot saat berlari, bermain futsal, bulutangkis, atau senam. Jahitannya rapi dan tidak membuat kaki lecet, serta tahan dicuci berulang kali. Tersedia dalam pilihan warna polos dan strip yang sporty.','',100,20000);
INSERT INTO `produk` VALUES (7,2,'kaus kaki muslimah jempol','Kaus kaki jempol dari Toko Kaus Kaki Gutama dirancang khusus untuk muslimah yang ingin tetap nyaman memakai alas kaki berjenis sandal jepit maupun sandal dengan pijakan jari. Modelnya memiliki pemisah di bagian ibu jari sehingga kaki tetap tertutup sempurna tanpa mengganggu saat memakai sandal. Bahan katun yang lembut, adem, dan menyerap keringat membuat kaki tidak gerah, sementara panjangnya sampai betis menutup mata kaki dengan baik. Bahannya tidak menerawang, karetnya elastis dan tidak mudah melorot, serta jahitannya rapi dan awet. Tersedia dalam warna netral seperti hitam, coklat, krem, abu-abu, dan putih.','',100,15000);
INSERT INTO `produk` VALUES (8,5,'kaus kaki mata kaki','Kaus kaki santai dari Toko Kaus Kaki Gutama dibuat dari bahan katun yang lembut, adem, dan menyerap keringat, nyaman dipakai seharian untuk aktivitas harian, jalan-jalan, kuliah, maupun nongkrong. Modelnya setinggi mata kaki sehingga terlihat simpel dan pas dipadukan dengan sepatu kets, sneakers, maupun sepatu kasual. Karetnya elastis dan tidak menekan, jadi tidak mudah melorot dan tidak meninggalkan bekas garis di kaki. Jahitannya rapi dan awet, tidak mudah melar atau berlubang walau sering dicuci. Tersedia dalam pilihan warna polos dan motif yang kekinian.','',100,15000);
INSERT INTO `produk` VALUES (9,5,'kaus kaki santai warna warni','Kaus kaki santai warna-warni dari Toko Kaus Kaki Gutama dibuat dari bahan katun yang lembut, adem, dan menyerap keringat, nyaman dipakai seharian untuk kuliah, jalan-jalan, maupun nongkrong. Modelnya sedikit lebih panjang dari mata kaki (setinggi pergelangan, model quarter), jadi tidak mudah turun di dalam sepatu dan kaki tetap terlindungi dari gesekan. Tampil ceria dengan pilihan warna-warni dan motif yang kekinian, cocok dipadukan dengan sneakers, sepatu kets, maupun sandal. Karetnya elastis dan tidak menekan, jahitannya rapi dan awet, tidak mudah melar walau sering dicuci.','',100,15000);
INSERT INTO `produk` VALUES (10,4,'kaus kaki polos hitam','Kaus kaki sekolah polos hitam dari Toko Kaus Kaki Gutama dibuat dari bahan katun lembut yang adem dan menyerap keringat, nyaman dipakai seharian untuk belajar di kelas, upacara, maupun aktivitas ekstrakurikuler. Hadir dalam warna hitam pekat yang rapi dan sesuai standar aturan seragam untuk jenjang SD, SMP, hingga SMA. Karetnya elastis tapi tidak menekan, jadi kaki tidak lecet, tidak melorot saat dipakai berlari, dan tidak meninggalkan bekas garis. Jahitannya rapi dan kuat, tidak mudah melar atau berlubang walau sering dicuci.','',100,15000);
INSERT INTO `produk` VALUES (11,1,'kaus kaki olahraga mizuno','Kaus kaki olahraga Mizuno dari Toko Kaus Kaki Gutama dibuat dari bahan katun spandeks tebal yang adem dan menyerap keringat dengan baik, nyaman dipakai untuk lari, futsal, gym, maupun aktivitas harian. Tersedia dalam pilihan warna netral seperti hitam, putih, dan abu-abu dengan desain sporty yang cocok untuk pria maupun wanita. Karetnya elastis dan pas mencengkeram kaki tanpa menekan, sehingga tidak mudah melorot saat bergerak aktif dan mencegah kaki lecet. Jahitannya rapi dan kuat dengan bagian telapak yang empuk, jadi tetap awet dan tidak mudah melar walau sering dicuci.','',100,18000);
INSERT INTO `produk` VALUES (12,5,'kaus kaki santai laki2','Kaus kaki santai pria dari Toko Kaus Kaki Gutama dibuat dari bahan katun lembut yang adem dan menyerap keringat, nyaman dipakai seharian untuk jalan santai, kuliah, nongkrong, maupun acara kasual. Hadir dengan potongan tinggi yang pas dan pilihan motif kekinian serta kombinasi warna menarik yang keren dipadukan dengan sepatu sneakers. Karetnya elastis tapi tidak menekan, jadi kaki tidak lecet, tidak mudah melorot saat beraktivitas, dan tidak meninggalkan bekas garis. Jahitannya rapi dan kuat, tidak mudah melar atau berbulu walau sering dicuci.','',100,15000);
INSERT INTO `produk` VALUES (13,5,'kaus kaki santai perempuan ','aus kaki perempuan pendek dari Toko Kaus Kaki Gutama dibuat dari bahan katun lembut yang adem dan menyerap keringat, nyaman dipakai seharian untuk kuliah, kerja, olahraga ringan, maupun jalan santai. Hadir dengan potongan pas di mata kaki serta pilihan warna cantik dan motif manis yang cocok dipadukan dengan sepatu sneakers maupun flat shoes. Karetnya elastis tapi tidak menekan, jadi kaki tidak lecet, tidak mudah melorot di dalam sepatu, dan tidak meninggalkan bekas garis. Jahitannya rapi dan kuat, tidak mudah melar atau berlubang walau sering dicuci.','',100,15000);
INSERT INTO `produk` VALUES (15,6,'tali sepatu formal','Tali sepatu formal dari Toko Kaus Kaki Gutama menggunakan bahan pilihan yang kuat dengan tekstur halus dan rapi, dirancang untuk melengkapi penampilan sepatu kerja maupun sepatu resmi sehari-hari. Tali sepatu ini memiliki ikatan yang kokoh dan tidak mudah kendur atau berbulu meskipun sering digunakan dan dicuci, sehingga tetap terlihat bersih serta terstruktur dalam berbagai kesempatan formal maupun aktivitas harian. Tersedia dalam pilihan warna netral seperti hitam dan cokelat yang mudah dipadukan dengan berbagai model sepatu.','',50,5000);
INSERT INTO `produk` VALUES (16,6,'tali sepatu non formal (warna selain hitam putih)','Tali sepatu non formal dari Toko Kaus Kaki Gutama menggunakan bahan pilihan yang kuat dengan tekstur halus dan rapi, dirancang untuk melengkapi penampilan sepatu kasual maupun sepatu santai sehari-hari. Tali sepatu ini memiliki ikatan yang kokoh dan tidak mudah kendur atau berbulu meskipun sering digunakan dan dicuci, sehingga tetap awet serta nyaman dipakai untuk berbagai aktivitas santai. Tersedia dalam beragam pilihan warna menarik selain hitam dan putih yang mudah dipadukan dengan gaya berpakaian sehari-hari.','',50,5000);
INSERT INTO `produk` VALUES (18,8,'sarung tangan biasa','Sarung tangan di toko kaus kaki Gutama dibuat dari bahan premium yang lembut, hangat, dan tahan lama, sehingga nyaman dipakai seharian tanpa membuat tangan terasa gerah atau kaku. Jahitannya rapi dan kuat, sehingga tidak mudah terlepas meskipun sering dipakai dan dicuci. Tersedia dalam berbagai pilihan warna, motif, dan ukuran untuk dewasa maupun anak-anak, sehingga mudah dipadukan dengan pakaian apa pun. Cocok dipakai untuk berkendara, bekerja, berolahraga, maupun melindungi tangan saat cuaca dingin. Dengan bahan yang menyerap keringat dan tetap elastis, sarung tangan ini memberikan kenyamanan sekaligus perlindungan setiap hari.','',50,15000);
INSERT INTO `produk` VALUES (19,7,'sarung tangan paskibra','Sarung tangan paskibra di toko kaus kaki Gutama dibuat dari bahan katun putih yang lembut, tebal, dan menyerap keringat, sehingga nyaman dipakai saat upacara maupun latihan baris-berbaris yang lama. Warnanya putih bersih dan tidak mudah kusam, sehingga tampak rapi dan sesuai dengan seragam paskibra. Jahitannya kuat dan rapi, serta bahannya elastis sehingga pas di tangan dan tidak mudah melorot saat bergerak. Tersedia dalam berbagai ukuran untuk putra maupun putri, dengan pilihan panjang pergelangan standar. Cocok dipakai untuk upacara bendera, pengibaran bendera, lomba baris-berbaris, dan kegiatan kepaduan lainnya.','',50,10000);
/*!40000 ALTER TABLE `produk` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `toko`
--

DROP TABLE IF EXISTS `toko`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `toko` (
  `id_toko` int NOT NULL AUTO_INCREMENT,
  `nama_toko` varchar(50) COLLATE utf8mb4_general_ci NOT NULL,
  `deskripsi_toko` text COLLATE utf8mb4_general_ci NOT NULL,
  `alamat_toko` varchar(100) COLLATE utf8mb4_general_ci NOT NULL,
  `no_telfon` varchar(15) COLLATE utf8mb4_general_ci NOT NULL,
  PRIMARY KEY (`id_toko`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `toko`
--

LOCK TABLES `toko` WRITE;
/*!40000 ALTER TABLE `toko` DISABLE KEYS */;
INSERT INTO `toko` VALUES (1,'toko kaus kaki gutama','Toko Kaus Kaki Gutama adalah toko yang menjual berbagai macam kaus kaki berkualitas untuk kebutuhan sehari-hari, mulai dari kaus kaki sekolah, kerja, olahraga, hingga kaus kaki motif untuk gaya santai. Dengan bahan yang lembut, menyerap keringat, dan awet dipakai, Toko Kaus Kaki Gutama berkomitmen memberikan kenyamanan di setiap langkah pelanggannya dengan harga yang terjangkau, baik untuk pembelian eceran maupun grosir.','Jl. Nasional III No.23, Geblagan, Tamantirto, Kec. Kasihan, Kabupaten Bantul, Daerah Istimewa Yogyak','082134948242');
/*!40000 ALTER TABLE `toko` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed
