---
title: "Bitsocial dan ZeroNet"
description: "Perbandingan ZeroNet beserta forum ZeroTalk dengan Bitsocial dalam hal penyajian konten oleh sesama pengguna, izin mengirim tulisan, pencegahan spam dan dampak saat pemilik luring."
---

# Bitsocial dan ZeroNet

[ZeroNet](https://github.com/HelloZeroNet/ZeroNet) memungkinkan pengunjung situs mengunduh berkas dari sesama pengunjung dan menyediakannya bagi pengunjung berikutnya. Forum [ZeroTalk](https://github.com/HelloZeroNet/ZeroTalk) yang dibangun di atasnya menyediakan utas, balasan dan suara dukungan seperti [Seedit](/apps/seedit/).

Di ZeroTalk dan Bitsocial, pembaca bisa membantu menjaga agar diskusi tetap bisa diakses. Bagaimana jika simpul pemilik luring? Di ZeroTalk, penulis yang sudah berizin masih bisa menerbitkan tulisan melalui simpul lain. Di Bitsocial, pembaca tetap bisa membagikan salinan, tetapi balasan baru harus menunggu simpul komunitas kembali aktif.

## Cara kerja ZeroNet

- **Situs.** Alamat situs berasal dari kunci publik. Pemilik menandatangani berkas `content.json` yang memuat daftar berkas situs beserta nilai hash masing-masing. Simpul memeriksa tanda tangan dan hash sebelum menerima pembaruan. ZeroNet memakai format alamat dan tanda tangan Bitcoin tanpa mencatat situs atau pembaruannya di blockchain Bitcoin. Lihat [Tanya jawab ZeroNet](https://github.com/HelloZeroNet/Documentation/blob/master/docs/en/faq.md#does-zeronet-use-bitcoins-blockchain).
- **Menemukan simpul.** Klien ZeroNet lokal meminta daftar simpul yang menyediakan situs kepada pelacak BitTorrent. Klien mengunduh berkas dari simpul itu, menyediakannya bagi pengunjung lain dan mengambil perubahan saat situs diperbarui. Peramban membuka antarmuka web klien lokal.
- **Banyak penulis.** Pemilik situs bisa memberi kunci lain izin untuk menandatangani berkas di direktori tertentu. [Aturan konten pengguna](https://github.com/HelloZeroNet/Documentation/blob/1cfdea9ecb2d20c1114ca54d7e5eddab79178606/docs/en/site_development/content_json.md#user_contents) dapat membatasi nama dan ukuran berkas, menentukan penerbit sertifikat yang diakui dan memblokir penulis tertentu.
- **Kiriman forum.** Di [ZeroTalk](https://github.com/HelloZeroNet/Documentation/blob/master/docs/en/using_zeronet/sample_sites.md#zerotalk), tiap penulis memiliki direktori berisi berkas `data.json`. Saat seseorang membalas, kliennya [menulis dan menerbitkan pembaruan](https://github.com/HelloZeroNet/ZeroTalk/blob/b18ac333ac5dbce6dacd551bda1a50530481b060/js/ZeroTalk.coffee#L153-L165). Simpul lain dapat memeriksa sendiri tanda tangan dan sertifikat penulis sesuai aturan forum.

## Perbedaan utama

### Siapa yang menerima balasan

![ZeroTalk — Penulis → Berkas ber-TTD → Peer memeriksa. Bitsocial — Penulis → Balasan ber-TTD → Node memeriksa.](/img/diagrams/zeronet.svg)

Pemilik ZeroTalk menetapkan aturan sejak awal. Begitu penulis memiliki sertifikat dari penerbit yang diakui, penerbit dan pemilik situs tak perlu menandatangani setiap balasan. Simpul yang memiliki aturan situs dapat langsung menerima berkas baru penulis. Pemilik tetap mengendalikan perubahan situs, termasuk daftar penerbit tepercaya.

Penulis di Bitsocial menandatangani balasan dan mengirimkannya ke simpul komunitas. Simpul itu memeriksa kiriman, menjalankan tantangan komunitas dan menentukan apakah balasan diterima. Simpul lain dapat menyebarkan hasilnya, tetapi membantu membagikan konten komunitas tidak memberi mereka wewenang menerima kiriman atas nama komunitas. Lihat [Protokol antarsimpul](/peer-to-peer-protocol/).

### Pencegahan spam

[Contoh konfigurasi ZeroTalk](https://github.com/HelloZeroNet/ZeroTalk/blob/b18ac333ac5dbce6dacd551bda1a50530481b060/data/users/content.json#L8-L24) menerima sertifikat dari `zeroid.bit` dan `kxoid.bit` serta memberi tiap penulis kuota bawaan 20.000 bita. Aturan bisa memberi ruang tambahan kepada penulis tertentu atau memblokirnya sama sekali. Pengguna baru memerlukan penerbit yang dipercaya situs, sekalipun banyak simpul menyediakan forum itu. Situs ZeroNet lain boleh menetapkan aturan berbeda.

Pengguna Bitsocial dapat membuat pasangan kunci secara lokal. Setiap pengelola komunitas dapat menjalankan kode sendiri sebelum menerima kiriman. Misalnya, komunitas dapat meminta penulis baru menyelesaikan captcha dan membebaskan penulis yang pernah berkontribusi. Lihat [Tantangan antispam khusus](/custom-challenges/).

### Konten yang tetap tersedia

Simpul ZeroNet menyimpan salinan lokal situs, termasuk kode untuk menampilkannya. Pengunjung dapat membuka kembali halaman yang sudah diunduh saat luring. Pengunjung baru tetap membutuhkan simpul yang bisa dijangkau dan memiliki berkasnya.

Di Bitsocial, komunitas terpisah dari aplikasi. [5chan](/apps/5chan/) dan Seedit bisa menampilkan komunitas yang sama dengan tata letak berbeda. Jika simpul komunitas berhenti, simpul lain dapat menyediakan versi terakhir selama catatan bertanda tangannya masih berlaku. Setelah kedaluwarsa, pembaca yang tahu pengenal konten suatu kiriman masih bisa mengambilnya jika ada simpul yang menyimpannya. Lihat [Lokasi dan masa penyimpanan kiriman](/content-persistence/).

### Peramban

Pada umumnya ZeroNet menjalankan klien terpisah di perangkat pengunjung. Aplikasi Bitsocial dapat menjalankan simpul langsung di tab peramban. Pengguna desktop juga bisa ikut menyediakan konten komunitas yang mereka baca. Lihat [Jaringan antarsimpul di peramban](/browser-p2p/).

## Status proyek

[Commit terakhir](https://github.com/HelloZeroNet/ZeroNet/commit/454c0b2e7e000fda7000cba49027541fbf327b96) pada cabang bawaan repositori asli ZeroNet bertanggal 25 Januari 2021. Perbandingan ini membahas klien itu dan contoh ZeroTalk asli. Proyek turunan seperti [ZeroNetX](https://github.com/ZeroNetX/ZeroNet) punya riwayat pengembangan sendiri.

## Perbandingan

| Pertanyaan            | ZeroNet dan ZeroTalk                                                                             | Bitsocial                                                          |
| --------------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------ |
| Kategori              | Situs peer-to-peer, termasuk forum                                                               | Jaringan komunitas peer-to-peer                                    |
| Identitas             | Kunci situs dan, di ZeroTalk, kunci penulis bersertifikat                                        | Pasangan kunci Ed25519 untuk pengguna dan komunitas                |
| Lokasi kiriman        | Berkas penulis disalin oleh simpul penyedia situs                                                | Simpul komunitas dan simpul yang ikut membagikan konten            |
| Penerima kiriman      | Tiap simpul memeriksa aturan bertanda tangan situs                                               | Simpul komunitas                                                   |
| Pencegahan spam       | Penerbit tepercaya, batas berkas dan pemblokiran di ZeroTalk                                     | Tantangan pilihan masing-masing komunitas                          |
| Simpul pemilik luring | Penulis bersertifikat tetap bisa menerbitkan tulisan melalui simpul lain                         | Salinan tetap tersedia jika dibagikan, kiriman baru menunggu       |
| Peramban              | Antarmuka web dari klien lokal                                                                   | Simpul di dalam tab peramban                                       |
| Kompromi utama        | Publikasi tetap berjalan tanpa pemilik, tetapi pendatang baru bergantung pada penerbit tepercaya | Pemeriksaan kiriman fleksibel, tetapi simpul komunitas harus aktif |
