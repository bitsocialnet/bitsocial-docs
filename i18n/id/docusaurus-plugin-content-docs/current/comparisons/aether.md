---
title: "Bitsocial dan Aether"
description: "Perbandingan papan diskusi peer-to-peer Aether dengan Bitsocial dalam hal pemilihan moderator, penyaringan lokal, bukti kerja dan masa penyimpanan kiriman."
---

# Bitsocial dan Aether

[Aether](https://getaether.net/) adalah aplikasi diskusi peer-to-peer dengan papan topik, percakapan berutas dan pemungutan suara. Seperti [Seedit](/apps/seedit/), aplikasi ini memungkinkan orang membuat komunitas tanpa meminta tempat untuk menampungnya dari pengelola platform.

Keputusan moderator berdampak berbeda di kedua sistem. Di Aether, dua orang bisa memiliki salinan utas yang sama dan memilih menyembunyikan balasan yang berbeda. Di Bitsocial, simpul komunitas menentukan sejak awal balasan mana yang masuk ke utas.

## Cara kerja Aether

- **Replikasi.** Simpul Aether berusaha menyimpan salinan teks terbaru dari seluruh jaringan, termasuk kiriman di papan yang belum pernah dibuka pembaca. Simpul bertukar perubahan saat terhubung. Tiap klien menyusun tampilan papan dan utas sendiri dari data bersama itu. Lihat [Ikhtisar teknis Aether](https://getaether.net/docs/tech/).
- **Identitas dan spam.** Pengguna menandatangani kontribusinya dengan pasangan kunci. Tiap perubahan, termasuk suara, juga membawa bukti kerja berbasis Hashcash. Pengirim meluangkan waktu komputasi untuk membuatnya dan simpul memeriksanya sebelum menerima perubahan.
- **Penyimpanan.** Untuk riwayat jaringan dan lokal, klien [secara bawaan menyimpan 180 hari](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/services/configstore/defaults.go#L85-L88). Saat mencapai batas waktu atau ruang, simpul mulai membuang konten dengan aktivitas terakhir yang paling lama berlalu.
- **Moderasi.** Pembuat papan bisa menunjuk moderator. Tindakannya tercatat di log publik dan pembaca bisa menonaktifkan moderator secara lokal. Dalam [model moderasi](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/frontend/festructs/festructs.go#L1326-L1337) Aether, pilihan pembaca diutamakan di atas pengaturan bawaan papan.

## Perbedaan utama

### Ketika moderator menghapus balasan

![Aether — Pembaca memilih (A lihat balasan, B sembunyikan balasan). Bitsocial — Penghapusan disetujui (A lihat penghapusan, B lihat penghapusan).](/img/diagrams/aether.svg)

Misalkan moderator menghapus balasan karena melenceng dari topik. Aether menyebarkan tindakan moderasi itu bersama diskusinya. Balasan tersembunyi bagi pembaca yang memercayai moderator tersebut. Pembaca yang menonaktifkannya tetap bisa melihat balasan dalam salinannya. Keduanya tetap bisa di papan yang sama.

Di Bitsocial, simpul komunitas mencocokkan permintaan bertanda tangan moderator dengan peran yang diberikan pemilik. Jika penghapusan diterima, komunitas menyebarkan perubahan itu kepada semua orang. Orang yang sudah menyimpan balasan asli mungkin masih memiliki salinannya. Tiap aplikasi juga bisa menyaring tampilannya. Lihat [Moderasi lokal](/local-moderation/).

### Siapa yang memilih moderator

[Aturan pemilihan](https://getaether.net/docs/faq/voting_and_elections/) Aether menjelaskan pemungutan suara berkelanjutan. Kontributor dapat memilih untuk mengangkat atau memberhentikan moderator. Suara publik berlaku enam bulan. Hasilnya menentukan pilihan bawaan bagi pembaca yang belum menentukan pilihan sendiri. [Tab pemilihan dalam kode sumber klien yang dipublikasikan](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/client/src/app/components/locations/boardscope/elections.vue#L1-L10) masih berupa tampilan sementara. Tanya jawab menjelaskan proses yang direncanakan, dan versi tab tersebut belum menyediakan cara memberikan suara.

Di Bitsocial, pemilik memilih moderator komunitasnya. Dua komunitas dengan tim moderator berbeda bisa bersaing untuk topik yang sama di [direktori](/directories/) aplikasi. Jika komunitas lain memenangkan rute `/s/funny` di Seedit, pengunjung baru akan masuk ke sana. Komunitas lama tetap memiliki moderator, kiriman dan alamatnya.

### Di mana spam dihentikan

Aether menaikkan biaya pengiriman massal dengan mewajibkan kerja komputasi pada tiap perubahan. Setelah kiriman lolos pemeriksaan jaringan, simpul dapat menyalinnya meski pembaca menyembunyikannya. Di Bitsocial, tiap komunitas dapat menjalankan [tantangan](/custom-challenges/) berbeda sebelum kiriman masuk ke umpannya. Satu komunitas bisa meminta captcha, yang lain memeriksa daftar izin. Kiriman yang ditolak tidak masuk ke data yang diterbitkan komunitas tersebut.

### Data yang perlu disimpan pembaca

Replikasi luas Aether memungkinkan pembaca membuka papan lain dari data yang sudah ada di perangkat. Instalasi baru juga harus menyinkronkan banyak aktivitas di luar langganan pembaca.

Klien Bitsocial mengambil komunitas dan utas yang dibuka pembaca. Simpul komunitas dan simpul yang ikut membagikan konten menyediakannya. Komunitas menetapkan kebijakan penyimpanan sendiri sehingga papan gambar dengan kiriman berumur pendek dan forum dengan riwayat bertahun-tahun bisa memakai protokol yang sama. Untuk menerbitkan kiriman baru, simpul komunitas harus dapat dijangkau. Lihat [Lokasi dan masa penyimpanan kiriman](/content-persistence/).

## Status proyek

Entri terakhir [catatan perubahan versi desktop](https://getaether.net/docs/changelog/) Aether adalah `2.0.0.dev.15` dari November 2020. Cabang bawaan klien asli menerima [commit terakhir](https://github.com/aethereans/aether-app/commit/d054809743b03e0167299abb680a622888763a71) pada Juli 2021. Belum diketahui berapa simpul yang masih bertukar kiriman.

## Perbandingan

| Pertanyaan                | Aether                                                                           | Bitsocial                                                                                      |
| ------------------------- | -------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Kategori                  | Aplikasi diskusi peer-to-peer                                                    | Jaringan komunitas peer-to-peer                                                                |
| Identitas                 | Pasangan kunci pengguna                                                          | Pasangan kunci Ed25519 untuk pengguna dan komunitas                                            |
| Data yang disimpan simpul | Teks terbaru dari berbagai papan                                                 | Konten komunitas yang dibaca atau dibagikan                                                    |
| Publikasi                 | Simpul bertukar perubahan bertanda tangan secara langsung                        | Simpul komunitas menerima atau menolak tiap kiriman                                            |
| Pencegahan spam           | Bukti kerja pada tiap perubahan                                                  | Tantangan pilihan masing-masing komunitas                                                      |
| Moderasi                  | Tindakan publik yang bisa diabaikan pembaca secara lokal                         | Pemilik memberi peran dan simpul komunitas menjalankan keputusan                               |
| Penyimpanan               | Bawaan 180 hari, mengikuti batas lokal                                           | Kebijakan masing-masing komunitas                                                              |
| Peramban                  | Klien desktop dengan simpul bawaan                                               | Simpul di tab peramban                                                                         |
| Kompromi utama            | Pembaca dapat memilih moderator, tetapi simpul menyalin diskusi yang tak terkait | Pembaca mengambil konten secara selektif, tetapi kiriman baru bergantung pada simpul komunitas |
