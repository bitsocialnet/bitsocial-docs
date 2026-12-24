---
title: Mengubah Alamat Komunitas
description: Apa yang terjadi pada postingan dan pembaca yang sudah ada saat komunitas mendapat nama, mengganti nama, atau melepas namanya.
---

# Mengubah Alamat Komunitas

Mengubah alamat komunitas tidak menghapus postingannya. Namun, mengganti satu nama dengan nama lain akan menyembunyikan postingan yang dibuat dengan nama lama. Karena itu, komunitas bisa terlihat kosong meskipun semua postingan masih ada di database.

Alamat komunitas adalah namanya, misalnya `cooking.bso`, atau kunci publiknya jika komunitas tidak punya nama. Apa pun namanya, kunci publiknya tetap sama. Mengubah nama dan mengubah alamat adalah tindakan yang sama.

## Apa yang terjadi pada postingan yang sudah ada

| Perubahan                                                    | Postingan yang dibuat sebelum perubahan                                                                       |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| Menambahkan nama pertama: dari kunci publik ke `cooking.bso` | Tetap terlihat                                                                                                |
| Mengganti nama: dari `cooking.bso` ke `recipes.bso`          | Postingan yang dikirim ke `cooking.bso` disembunyikan                                                         |
| Kembali ke nama lama: dari `recipes.bso` ke `cooking.bso`    | Postingan yang dikirim ke `cooking.bso` muncul kembali, postingan yang dikirim ke `recipes.bso` disembunyikan |
| Melepas nama: dari `cooking.bso` ke kunci publik             | Tetap terlihat                                                                                                |

Postingan yang disembunyikan juga tidak lagi dihitung dalam jumlah balasan dan statistik komunitas. Postingan yang dibuat sebelum komunitas punya nama apa pun tetap terlihat dalam semua kasus.

## Mengapa nama baru menyembunyikan postingan lama

Setiap postingan memiliki tanda tangan digital penulisnya, dan tanda tangan itu mencakup nama komunitas yang dituju. Jika postingan yang ditandatangani untuk satu nama muncul di komunitas dengan nama lain, aplikasi akan menolaknya. Karena itu, node komunitas tidak menyertakan postingan tersebut.

Pemilik tidak dapat memperbarui postingan lama, karena hanya penulisnya yang dapat menandatanganinya. Komunitas tanpa nama tidak punya nama untuk dicocokkan, jadi aplikasi memeriksa kunci publiknya.

## Apa yang terjadi pada pembaca

- **Orang yang membuka komunitas dengan nama lamanya** tidak ikut berpindah. Aplikasi mereka menolak pembaruan yang membawa nama baru, dan mereka tidak bisa memposting ke nama lama. Mereka perlu membuka komunitas dengan nama barunya atau kunci publiknya.
- **Orang yang membukanya dengan kunci publik** otomatis mengikuti perubahan.

## Sebelum Anda mengubahnya

1. **Pilih nama sejak awal.** Menambahkan nama pertama selalu aman, kapan pun dilakukan. Namun, mengganti nama itu akan menyembunyikan semua postingan yang dibuat dengannya.
2. **Arahkan nama baru ke komunitas Anda terlebih dahulu.** Atur catatan `bitsocial` milik nama itu ke kunci publik komunitas. Selama catatan itu belum benar, tidak ada yang bisa membuka komunitas dengan nama baru.
3. **Umumkan alamat baru** selagi orang masih bisa membaca komunitas dengan nama lama.
4. **Tetap miliki nama lama.** Anda membutuhkannya jika ingin kembali, dan ini mencegah orang lain memakainya untuk komunitas yang berbeda.

Perubahan dapat dilakukan di node yang meng-host komunitas, atau oleh akun dengan peran `owner`. Lihat [Peran dan izin komunitas](https://github.com/pkcprotocol/pkc-js#community-roles-and-permissions).

## Jika postingan Anda menghilang

Jika komunitas terlihat kosong setelah memakai nama baru, ada dua cara untuk memunculkan kembali postingannya:

- **Kembali ke nama lama.** Postingan yang dibuat dengan nama itu muncul kembali, dan postingan yang dibuat dengan nama yang lebih baru disembunyikan.
- **Lepas nama dan gunakan kunci publik.** Postingan yang dibuat dengan semua nama komunitas ditampilkan bersama. Setelah itu, orang harus membuka komunitas dengan kunci publiknya.

## Pindah dari `.eth` ke `.bso`

Ini satu-satunya perubahan alamat yang bisa menyebabkan postingan dihapus. `cooking.eth` dan `cooking.bso` dulu dianggap sebagai nama yang sama, tetapi sekarang keduanya adalah nama terpisah yang bisa dimiliki oleh pemilik yang berbeda.

Saat komunitas pertama kali dijalankan di pkc-js 0.0.169 atau yang lebih baru, peningkatan database yang hanya berjalan satu kali akan menghapus secara permanen postingan yang dibuat untuk nama `.eth` apa pun yang bukan nama komunitas saat ini, beserta semua balasan di bawahnya.

Node menghapus cadangannya sendiri begitu peningkatan berhasil. Jika Anda ingin menyimpan salinan postingan itu, hentikan node dan salin sendiri database komunitas sebelum meningkatkan versi.

Pembaruan ini juga menghapus suntingan dan tindakan moderasi yang dibuat dengan nama-nama itu, termasuk pemblokiran penulis. Setelahnya, periksa pemblokiran Anda dan terapkan lagi jika perlu.

Perubahan nama berikutnya tidak menjalankan penghapusan ini lagi.

## Referensi teknis

Aturan persisnya, termasuk kode kesalahan dan cara catatan diperiksa, ada di dokumentasi pkc-js tentang [nama dan alamat](https://github.com/pkcprotocol/pkc-js/blob/master/docs/protocol/names-and-addresses.md#a-communitys-identity-in-its-comments).
