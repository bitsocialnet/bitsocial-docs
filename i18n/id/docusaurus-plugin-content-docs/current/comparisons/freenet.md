---
title: "Bitsocial dan Freenet"
description: "Perbandingan Freenet dan aplikasi obrolannya, River, dengan Bitsocial dalam hal hosting, moderasi, privasi dan siapa yang bisa menerima pesan saat pembuat ruang luring."
---

# Bitsocial dan Freenet

[Freenet](https://freenet.org/) adalah jaringan peer-to-peer untuk menjalankan aplikasi. Aplikasi obrolan grupnya, [River](https://github.com/freenet/river), memberi setiap ruang pemilik, anggota dan aturan. Simpul Freenet menyimpan data ruang dan memeriksa pesan baru sehingga anggota bisa terus berbincang saat pembuatnya luring. Banyak simpul juga dapat menyediakan kiriman komunitas Bitsocial, tetapi hanya simpul komunitas itu sendiri yang bisa menerima kiriman baru. **Bitsocial memilih cara ini agar setiap komunitas bisa menjalankan pemeriksaan spam apa pun yang dapat ditulis dalam kode.**

![Simpul River memeriksa pesan saat pemilik luring. Simpul Bitsocial menjalankan pemeriksaan pilihan komunitas. Jika simpul berhenti, pengiriman berhenti sementara, tetapi simpul lain masih bisa membagikan salinan.](/img/diagrams/freenet.svg)

Dua proyek pernah memakai nama Freenet. Halaman ini membahas jaringan yang semula bernama Locutus dan memakai nama Freenet sejak 2023. Jaringan penerbitan anonim yang lebih lama berlanjut dengan nama [Hyphanet](https://www.hyphanet.org/freenet-renamed-to-hyphanet.html).

## Cara kerja Freenet

- **Kontrak.** Aplikasi mendefinisikan data dan aturan perubahannya dalam program kecil WebAssembly bernama kontrak. Simpul yang menyimpan salinan menjalankan kode yang sama untuk memeriksa dan menggabungkan pembaruan. Freenet tidak menggunakan blockchain. Perubahan satu ruang tidak memerlukan persetujuan seluruh jaringan. Lihat [Cara kerja River](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#how-it-works).
- **Ruang.** Tiap ruang River memiliki kontrak sendiri yang memuat pengaturan bertanda tangan pemilik, daftar anggota, pemblokiran dan sejumlah terbatas pesan terbaru. [Pemeriksaan pesan](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/common/src/room_state/message.rs#L134-L166) memverifikasi tiap pesan dengan kunci penulis. Identitas pengguna berbeda di tiap ruang.
- **Bergabung.** Anggota bisa mengundang orang lain. Pemilik ruang publik juga bisa mengaktifkan [penerimaan terbuka](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/common/src/room_state/admission.rs#L57-L91). Pendatang baru kemudian bisa menyerahkan bukti kerja untuk bergabung sementara. Ruang membatasi jumlah penulis sementara dan pesan mereka yang disimpan.
- **Moderasi.** Undangan membentuk pohon dengan pemilik di puncaknya. Bila anggota mengundang teman yang kemudian mengundang dua orang lagi, anggota pertama bisa memblokir siapa pun dari ketiganya. River menyebutnya [moderasi berdasarkan pohon undangan](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#access-control).

## Perbedaan utama

### Saat komputer pengelola luring

Bayangkan pembuat ruang mematikan laptop selama akhir pekan. Anggota River yang sudah bergabung masih bisa mengirim pesan. Selama ada simpul yang menyimpan data ruang, mereka bisa memeriksa sendiri tanda tangan anggota dan menerapkan aturan ruang. Perubahan pengaturan khusus pemilik tetap memerlukan tanda tangan pemilik.

Di Bitsocial, pemilik juga bisa mematikan laptop jika simpul komunitas berjalan di tempat lain. Jika simpul itu berhenti, komunitas hanya bisa dibaca. Simpul lain tetap bisa menyediakan versi terbitan terakhir selama catatan bertanda tangannya masih berlaku. Mereka tidak bisa memperpanjang catatan itu atau menerima balasan. Lihat [Lokasi dan masa penyimpanan kiriman](/content-persistence/).

### Siapa yang bisa mengubah aturan pengiriman

Pemilik ruang River bisa mengubah pengaturan yang disediakan kontrak, misalnya jumlah pesan terbaru yang disimpan. Menambahkan cara baru untuk menerima anggota membutuhkan perubahan lebih besar. Tiap simpul yang memvalidasi ruang harus dapat memeriksa bukti yang sama sehingga kontrak perlu menentukan cara memverifikasinya.

Pengelola Bitsocial dapat mengubah [tantangan](/custom-challenges/) di simpul komunitas. Misalnya, [SpamBlocker](../anti-spam/spamblocker.md) dapat meloloskan sebuah balasan tanpa menyela percakapan dan meminta orang yang berulang kali mengirim tautan yang sama untuk menyelesaikan CAPTCHA. Layanan ini bisa mengubah cara mendeteksi spam tanpa mengharuskan setiap simpul mempelajari cara menghitung skor.

**Mengapa pengiriman berhenti saat simpul luring?** Simpul lain dapat memeriksa tanda tangan pada kiriman kemarin. Namun, simpul tersebut tidak tahu apakah balasan hari ini lolos pemeriksaan spam yang bersifat privat. Aplikasi Freenet bisa mewajibkan persetujuan bertanda tangan dari suatu layanan, tetapi layanan itu juga harus daring setiap kali perlu memberi persetujuan baru.

Begitulah cara komunitas Bitsocial mengimbangi Web2 seiring perubahan taktik spam. Setiap pengelola dapat memperbaiki pemeriksaan dan mengurangi beban penulis yang beritikad baik tanpa memperbarui protokol.

### Siapa yang menentukan balasan mana yang muncul di profil Anda?

Di River, simpul dapat memeriksa apakah pesan anggota sesuai dengan aturan ruang. Di Bitsocial, profil satu orang pun bisa menjadi komunitas. Menurut draf [BSIP-14](https://bsips.bitsocial.net/bsip-14/), jika Anda mengaktifkan balasan di profil, Anda sendiri yang memilih pemeriksaannya. Saat ponsel Anda mati, simpul profil tetap bisa menerima balasan. Jika simpul itu luring, tak seorang pun dapat menambahkan balasan.

### Keanggotaan dan privasi

Siapa saja yang mengetahui alamat ruang publik River dapat membacanya. Untuk menulis, pengguna perlu diterima. Di ruang privat, River mengenkripsi pesan, nama ruang dan nama panggilan anggota. Simpul penyimpan data ruang masih bisa melihat jumlah anggota, siapa mengundang siapa dan perkiraan waktu pengiriman pesan. Lihat [Model privasi River](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#privacy-model).

Komunitas Bitsocial bersifat publik. Pembaca dapat berlangganan melalui aplikasi tanpa masuk daftar anggota dan penulis bisa langsung mencoba mengirim tulisan. Komunitas yang membatasi penulis dengan daftar izin tetap menerbitkan kiriman yang diterima untuk dibaca semua orang. Pemilik memberikan [peran moderator](/local-moderation/) terlepas dari siapa yang mengajak seseorang bergabung.

### Peramban

Antarmuka web River dapat terhubung ke [simpul Freenet lokal](https://freenet.org/quickstart/). [Demo terkelola](https://freenet.org/try/) memakai simpul yang dijalankan tim Freenet sehingga tidak perlu instalasi. Dalam hal ini pengelola juga menampung sesi pengguna.

Aplikasi Bitsocial dapat menjalankan simpul di tab peramban biasa, mengambil kiriman dari simpul lain dan menerbitkan langsung ke komunitas melalui pubsub. Lihat [Jaringan antarsimpul di peramban](/browser-p2p/).

## Perbandingan

| Pertanyaan         | Freenet dan River                                                                      | Bitsocial                                                                 |
| ------------------ | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| Kategori           | Platform aplikasi peer-to-peer dengan aplikasi obrolan grup                            | Jaringan komunitas peer-to-peer                                           |
| Identitas          | Kunci anggota tersendiri untuk tiap ruang River                                        | Pasangan kunci pengguna yang bisa dipakai lintas komunitas                |
| Lokasi kiriman     | Pesan terbaru dalam data ruang yang direplikasi simpul Freenet                         | Simpul komunitas dan simpul yang membagikan konten                        |
| Penerima pembaruan | Simpul yang menjalankan kontrak ruang                                                  | Simpul komunitas                                                          |
| Pembuat luring     | Anggota tetap bisa mengobrol selama simpul menyediakan ruang                           | Publikasi berlanjut jika simpul komunitas tetap aktif                     |
| Pencegahan spam    | Undangan atau bukti kerja dan batasan anggota sementara                                | Tantangan pilihan masing-masing komunitas                                 |
| Moderasi           | Anggota bisa memblokir siapa pun di cabang undangannya                                 | Pemilik memberikan peran moderator                                        |
| Privasi            | Ruang publik dan ruang privat terenkripsi                                              | Komunitas publik                                                          |
| Peramban           | Antarmuka web terhubung ke simpul lokal atau terkelola                                 | Simpul di tab peramban                                                    |
| Kompromi utama     | Tanpa komputer khusus untuk ruang, tetapi simpul harus bisa memeriksa aturan yang sama | Pemeriksaan khusus tiap kiriman, tetapi simpul komunitas harus terjangkau |
