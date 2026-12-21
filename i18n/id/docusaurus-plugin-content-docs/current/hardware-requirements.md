---
title: "Kebutuhan perangkat keras"
description: "Perangkat untuk node penuh Bitsocial, dari profil atau beberapa papan di Raspberry Pi hingga komunitas dengan sejuta komentar."
---

# Kebutuhan perangkat keras

Node penuh Bitsocial terdiri dari dua proses, yaitu daemon [Kubo](https://github.com/ipfs/kubo) (IPFS) dan proses Node.js yang menjalankan protokol. [`bitsocial-cli`](/developer-tools/cli/) serta aplikasi desktop [5chan](/apps/5chan/) dan [Seedit](/apps/seedit/) menjalankan keduanya untuk satu profil, beberapa papan, maupun komunitas besar.

Kebutuhannya jauh lebih kecil daripada node IPFS biasa. Konten Bitsocial hanya teks, tiap node hanya menyimpan komunitasnya sendiri dan node saling menemukan lewat pelacak HTTP alih-alih DHT IPFS.

## Panduan singkat

| Yang dihosting                                                     | RAM   | CPU            | Penyimpanan                                 | Contoh perangkat                                   |
| ------------------------------------------------------------------ | ----- | -------------- | ------------------------------------------- | -------------------------------------------------- |
| [Profil](#profiles-and-desktop-apps) atau beberapa komunitas kecil | 2 GB  | 2 inti 64 bit  | 16 GB, sebaiknya SSD                        | Raspberry Pi 4 atau 5 (minimal 2 GB), VPS terkecil |
| Puluhan papan atau komunitas dengan puluhan ribu komentar          | 4 GB  | 4 inti         | SSD 64 GB                                   | Raspberry Pi 5 (4 atau 8 GB) dengan SSD, VPS kecil |
| Komunitas dengan ratusan ribu hingga sejuta komentar               | 16 GB | Minimal 4 inti | SSD NVMe, sekitar 20 GB per sejuta komentar | Desktop, PC mini atau VPS menengah                 |

[Aplikasi desktop](#profiles-and-desktop-apps) menjalankan node yang sama sehingga tabel ini berlaku juga bagi komunitas yang dihostingnya. Angka ini rekomendasi berdasarkan pengukuran di bawah, bukan batas mutlak. Ada ruang cadangan untuk sistem operasi dan penerbitan pertama setelah mulai ulang, saat beban node paling berat.

## Mengapa lebih ringan daripada node IPFS biasa

README Kubo menyarankan minimal RAM 6 GB dan 2 inti CPU. Sebagian besar dipakai DHT Amino untuk memelihara tabel perutean dan mengumumkan kembali setiap blok tersimpan. Kubo memperkirakan sekitar 1 GiB RAM per 20 juta item. Node Bitsocial sama sekali tidak memakai DHT.

- **Pelacak menggantikan DHT.** Bitsocial mengatur perutean khusus Kubo agar pencarian dan pengumuman konten hanya dikirim ke pelacak HTTP (enam secara bawaan dalam `bitsocial-cli`). Catatan komunitas dikirim lewat pubsub. Tidak ada tabel perutean atau pemindaian untuk pengumuman ulang DHT. Pelacak menyimpan pengumuman selama 24 jam sehingga node mengumumkan kembali kontennya. Lihat [Protokol Peer-to-Peer](/peer-to-peer-protocol/).
- **Teks saja.** Kiriman berupa teks bertanda tangan maksimal 40 KB. Gambar dan video berupa tautan eksternal sehingga node tidak menyimpan atau menyajikan media.
- **Hanya komunitas sendiri.** Node hanya menyimpan komunitas yang dihostingnya. Lama penyimpanan kiriman lama mengikuti [kebijakan retensi](/content-persistence/) komunitas.
- **Pembersihan halaman lama.** Setiap pembaruan menulis ulang halaman komunitas. Setiap jam `bitsocial-cli` menjalankan pengumpulan sampah Kubo untuk menghapus halaman lama.

## Hasil pengukuran

Rekomendasi bersumber dari node utama tim Bitsocial dan uji papan besar di [pkc-js](https://github.com/pkcprotocol/pkc-js), pustaka protokol setiap node. Raspberry Pi belum diuji langsung. Rekomendasi Pi berasal dari angka memori dan disk ini.

| Node                                                       | Memori Node.js                              | Memori Kubo    | Disk                                                              |
| ---------------------------------------------------------- | ------------------------------------------- | -------------- | ----------------------------------------------------------------- |
| Node utama, 75 komunitas, tiga hari setelah mulai ulang    | Sekitar 630 MB ditambah sekitar 115 MB swap | Sekitar 205 MB | Tidak diukur                                                      |
| Uji 2.000 utas dan 62.298 komentar, penerbitan pertama     | Puncak 1,66 GB                              | Puncak 210 MB  | Tidak diukur                                                      |
| Uji 33.000 utas dan 1.020.719 komentar, penerbitan pertama | Puncak 6,4 GB                               | Puncak 914 MB  | SQLite 1,9 GB, repositori Kubo hingga 15,5 GB sebelum pembersihan |

![Memori puncak saat publikasi awal — 62.298 komentar (Node.js 1.66 GB, Kubo 210 MB), 1.020.719 komentar (Node.js 6.4 GB, Kubo 914 MB)](/img/diagrams/hardware-requirements.svg)

Pengujian Oktober 2026 memakai Kubo 0.43.1 dan Node.js 22. Pada 62.298 komentar, siklus penerbitan pertama memakan 19,7 detik dan berikutnya 3,7 detik. Pada sejuta komentar, waktunya 18,9 menit dan sekitar 5 menit. Penerbitan pertama setelah mulai memakai memori terbanyak karena node menambahkan ulang semua komentar ke Kubo dan membangun ulang semua halaman. Setelahnya pemakaian turun dan stabil.

## CPU

Dua inti 64 bit cukup untuk node kecil karena Kubo dan Node.js berjalan paralel. CPU lebih cepat terutama mempersingkat siklus penerbitan, yaitu waktu sampai pembaca melihat kiriman baru. Ini penting bagi komunitas besar. Sejuta komentar memerlukan beberapa menit per siklus dalam pengujian, jadi pilih desktop, PC mini atau VPS ketimbang Raspberry Pi.

## Penyimpanan

Pemakaian disk meningkat seiring jumlah komentar tersimpan.

- **SQLite.** Setiap komunitas memiliki basis data sendiri, sekitar 2 KB per komentar.
- **Repositori Kubo.** Menyimpan komentar, halaman terkini dan halaman lama sampai pembersihan tiap jam berikutnya.

Sediakan sekitar 20 GB per sejuta komentar termasuk saat puncak. Papan yang menghapus utas lama seperti 5chan dengan masa bawaan 48 jam tetap kecil meski ramai. Gunakan SSD. SQLite dan Kubo terus menulis, sedangkan kartu microSD lambat dan cepat aus untuk penulisan acak kecil. Pada Raspberry Pi, sambungkan SSD USB 3 atau gunakan sebagai disk boot. Pi 5 juga bisa memakai NVMe HAT.

## Jaringan dan waktu aktif

- **Lebar pita.** Koneksi pita lebar yang selalu aktif sudah cukup. Lalu lintas berupa teks, yaitu kiriman bertanda tangan, suara dan halaman kiriman. Unggah lebih penting karena pembaca mengambil halaman dari node Anda. Saat komunitas tumbuh, pembaca dan [seeder](/content-persistence/#who-keeps-posts-online) berbagi beban.
- **Waktu aktif.** Komunitas hanya menerima kiriman saat node daring karena node menjawab tantangan dan menerima kiriman. Gunakan mesin yang selalu menyala.
- **Keterjangkauan.** Jalankan `bitsocial reachability status` (`bitsocial-cli` 0.19.123 atau lebih baru) untuk memeriksa akses node desktop dan peramban. Perbaiki dengan `bitsocial reachability setup` yang meneruskan port lewat UPnP di balik router dan memperoleh sertifikat tepercaya bagi peramban. Seeder juga memungkinkan peramban memuat komunitas di balik router rumah.

## Sistem operasi

- Linux, macOS atau Windows 64 bit. Gunakan Raspberry Pi OS 64 bit pada Raspberry Pi.
- Untuk memasang `bitsocial-cli` lewat npm gunakan [versi Node.js yang didukung](https://github.com/bitsocialnet/bitsocial-cli#readme) (22.x ≥ 22.23.5, 24.x ≥ 24.22.3, ≥ 26.15.1). Citra Docker mendukung `linux/amd64`, `linux/arm64`. Lihat [Bitsocial CLI](/developer-tools/cli/).

## Profil dan aplikasi desktop {#profiles-and-desktop-apps}

- **Profil.** Menurut draf [BSIP-14](https://bsips.bitsocial.net/bsip-14/), komunitas penulis atau profil adalah komunitas biasa tempat hanya penulisnya yang dapat mengirim. Ini unit terkecil yang bisa dihosting node, sesuai baris pertama. Beralih dari RPC terkelola ke node profil sendiri di Raspberry Pi adalah [jalan keluar](/flagship-bitsocial-app/#non-custodial-rpc) yang dirancang Bitsocial.
- **Aplikasi desktop.** Aplikasi 5chan dan Seedit menyertakan Kubo dan menjalankan node yang sama dengan perutean pelacak yang sama di dalam aplikasi. Saat berjalan, aplikasi membagikan komunitas yang Anda buka dan memakai sedikit lebih banyak memori daripada `bitsocial-cli` untuk jendelanya. Komunitas hanya daring saat aplikasi terbuka. Jika orang lain mengandalkannya, pakai `bitsocial-cli` pada mesin yang selalu menyala.
