---
title: "Bitsocial dan Usenet"
description: "Perbandingan grup diskusi Usenet dan komunitas Bitsocial dalam hal pembuatan grup, moderasi balasan dan kelangsungan diskusi saat server tidak dapat diakses."
---

# Bitsocial dan Usenet

[Usenet](https://www.rfc-editor.org/rfc/rfc5537.html#section-1.1) adalah jaringan diskusi publik yang terbagi dalam grup berdasarkan topik, yang disebut newsgroup. Dua orang dapat membaca utas yang sama dan saling membalas melalui server berita yang berbeda. Dalam aplikasi Bitsocial seperti [Seedit](/apps/seedit/), pembaca juga bisa mendapatkan salinan utas dari peer yang berbeda.

Perbedaannya terlihat saat seseorang membalas. Dalam newsgroup tanpa moderasi, beberapa server dapat menerima kiriman baru secara mandiri. Di Bitsocial, setiap balasan dikirim ke node milik komunitas untuk mendapatkan persetujuan.

## Cara kerja Usenet

- **Newsgroup.** Pembaca terhubung ke server berita dan melihat grup yang disediakan server itu. Aplikasi pembaca berita dan server menggunakan [Network News Transfer Protocol](https://www.rfc-editor.org/rfc/rfc3977.html) (NNTP) untuk bertukar kiriman yang disebut artikel.
- **Utas.** Setiap artikel memiliki `Message-ID` yang unik. Balasan mencantumkan ID artikel sebelumnya dalam [header `References`](https://www.rfc-editor.org/rfc/rfc5536.html#section-3.2.10) sehingga aplikasi pembaca berita dapat menyusun kembali percakapan.
- **Distribusi.** Server [meneruskan artikel](https://www.rfc-editor.org/rfc/rfc5537.html#section-3.6) ke server lain yang berlangganan grup tersebut. Sebuah server bisa menerima artikel yang sama melalui beberapa jalur dan menggunakan ID artikel untuk membuang duplikatnya.
- **Moderasi.** Dalam grup yang dimoderasi, kiriman harus mendapat persetujuan [moderator](https://www.rfc-editor.org/rfc/rfc5537.html#section-3.9) sebelum disebarkan. Server juga dapat menyaring artikel secara lokal, bahkan dalam grup tanpa moderasi.

## Perbedaan utama

### Membuat grup

Misalkan Anda ingin membuat grup tentang perbaikan radio lawas. Anda dapat menambahkannya ke server berita sendiri. [Pesan kontrol `newgroup`](https://www.rfc-editor.org/rfc/rfc5537.html#section-5.2.1) meminta server lain untuk membuat grup itu juga. Setiap pengelola [memutuskan apakah akan memenuhi permintaan tersebut](https://www.rfc-editor.org/rfc/rfc5537.html#section-5.1). Jika server yang digunakan pembaca tidak menyediakan grup itu, mereka perlu mencari cara lain untuk mengaksesnya.

Di Bitsocial, Anda membuat [pasangan kunci komunitas](/identity-and-ownership/), menjalankan node komunitas dan membagikan alamatnya. Pembaca dapat langsung membuka komunitas itu meskipun belum ada aplikasi yang mencantumkannya dalam [direktori](/directories/).

### Siapa yang bisa menghentikan spam

![Grup tanpa moderasi — A tampilkan iklan, B sembunyikan iklan. Bitsocial — Node menolak iklan, A tanpa iklan, B tanpa iklan.](/img/diagrams/usenet.svg)

Jika satu server Usenet menyaring iklan toko radio, pembaca di server lain mungkin masih melihatnya. Dalam grup yang dimoderasi, moderator dapat menolak iklan itu sebelum beredar.

Komunitas Bitsocial dapat menerapkan [tantangan](/custom-challenges/) pada setiap balasan, misalnya meminta orang yang baru pertama kali memposting untuk mengisi captcha. Jika node menolak balasan itu, balasan tersebut tidak akan masuk ke utas komunitas. [Moderator](/local-moderation/) juga dapat menghapus kiriman di kemudian hari.

### Saat server tidak dapat diakses

Jika penyedia Usenet Anda berhenti beroperasi, Anda bisa terus memposting melalui server lain yang menyediakan grup tersebut dan mengizinkan posting. Beberapa bagian utas lama mungkin hilang. Setiap server dapat menetapkan [masa penyimpanan](https://manpages.debian.org/bookworm/inn2/expire.ctl.5.en.html) yang berbeda untuk grup yang sama.

Jika node komunitas Bitsocial offline, seluruh komunitas hanya bisa dibaca. Peer dapat [terus menyediakan versi terbaru](/content-persistence/) selama catatan bertanda tangannya masih berlaku. Pemilik dapat menjalankan kembali node di komputer lain dengan kunci dan data yang sama.

## Perbandingan

| Pertanyaan                  | Usenet                                                                                 | Bitsocial                                                                   |
| --------------------------- | -------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| Kategori                    | Newsgroup publik di server berita yang saling terhubung                                | Jaringan komunitas peer-to-peer                                             |
| Identitas grup              | Nama yang sama di seluruh server                                                       | Pasangan kunci komunitas                                                    |
| Cara menemukan grup         | Grup yang disediakan server pembaca                                                    | Alamat langsung dan direktori aplikasi                                      |
| Tempat penyimpanan kiriman  | Salinan di server yang berpartisipasi                                                  | Node komunitas dan peer yang ikut menyebarkan kontennya                     |
| Siapa yang menerima balasan | Server penerima kiriman, dengan persetujuan moderator untuk grup yang dimoderasi       | Node komunitas                                                              |
| Pengendalian spam           | Filter server dan moderasi grup opsional                                               | Setiap komunitas memilih tantangannya sendiri                               |
| Gangguan layanan            | Pembaca dapat beralih ke server lain yang menyediakan grup itu                         | Kiriman baru harus menunggu node komunitas kembali online                   |
| Kompromi utama              | Banyak cara untuk memposting, tetapi riwayat yang ditampilkan tiap server bisa berbeda | Satu aturan bersama untuk memposting, tetapi satu node harus bisa dihubungi |
