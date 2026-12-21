---
title: Moderasi Lokal, Bukan Larangan Global
description: Apa yang dimaksud Bitsocial ketika dikatakan moderasi tetap bersifat lokal.
---

# Moderasi Lokal, Bukan Larangan Global

Bitsocial tidak bebas moderasi. Ini adalah moderasi tanpa admin super tingkat protokol.

Pemilik komunitas masih menetapkan aturan untuk ruang mereka sendiri. Aplikasi tetap memutuskan apa yang diindeks, diberi peringkat, atau disorot. Yang tidak termasuk dalam Bitsocial adalah otoritas global yang dapat menyita komunitas atau menghapus identitas dari jaringan itu sendiri.

Untuk panduan lebih luas dalam bahasa Inggris tentang kepemilikan komunitas, penerbitan, tantangan, dan tanda tangan moderator, baca [Penjelasan awam lengkap tentang protokol Bitsocial](./layman-protocol-explanation.md).

## Cara kerja moderasi

- Pemilik komunitas dapat memoderasi komunitas tersebut
- Suatu aplikasi dapat memilih apa yang diindeks atau ditampilkan
- Pengguna dapat berpindah ke komunitas lain atau aplikasi lain

Jika satu aplikasi memfilter Anda, aplikasi lain masih dapat memilih untuk menampilkannya kepada Anda. Jika satu komunitas menolak Anda, komunitas lain dapat menerima Anda, atau Anda dapat membuat komunitas Anda sendiri.

![Satu kiriman terbit — Aplikasi A → Kiriman tersaring, Aplikasi B → Kiriman terlihat](/img/diagrams/local-moderation.svg)

## Peran dan izin komunitas

Nilai `owner`, `admin` dan `moderator` dalam `community.roles` memberikan izin nyata dalam satu komunitas. Pada pkc-js 0.0.101, node komunitas memeriksa publikasi bertanda tangan yang diterima lewat pubsub sebagai berikut.

| Tindakan                                                                                     | Moderator | Admin | Pemilik |
| -------------------------------------------------------------------------------------------- | --------- | ----- | ------- |
| Memoderasi konten, termasuk menghapus kiriman, mengunci utas dan menyetujui kiriman tertunda | Ya        | Ya    | Ya      |
| Mengedit properti publik seperti judul, deskripsi, aturan dan fitur                          | Tidak     | Ya    | Ya      |
| Mengubah `community.roles`                                                                   | Tidak     | Tidak | Ya      |
| Mengedit bidang lama `address`                                                               | Tidak     | Tidak | Ya      |
| Mengedit `community.settings` privat termasuk konfigurasi tantangan                          | Tidak     | Tidak | Tidak   |

Moderasi memakai `createCommentModeration()`. Penyuntingan informasi publik komunitas memakai `createCommunityEdit()`. Keduanya berupa publikasi bertanda tangan yang tetap melewati pertukaran tantangan komunitas. Peran tidak otomatis membebaskan pengguna dari tantangan. Operator node bisa mengatur pengecualian untuk peran tertentu.

Pemeriksaan peran mengautentikasi penanda tangan publikasi. Entri peran bisa memakai alamat penulis yang diturunkan dari kunci atau domain. Domain harus cocok dengan nama yang diklaim penulis dan mengarah ke kunci penandatanganan. Sekadar mengaku memiliki alamat tidak memberi izin alamat tersebut.

### Peran publik dan kendali hosting

Pengaturan privat `community.settings` diedit melalui `community.edit()` pada node hosting, secara lokal atau melalui akses RPC istimewa ke node itu. Ini termasuk konfigurasi tantangan yang sebenarnya. Catatan publik `community.challenges` hanya menjelaskan tantangan yang dikonfigurasi. Bahkan akun dengan peran `owner` tidak dapat menerbitkan perubahan pengaturan privat lewat pubsub.

Entri `owner` sendiri tidak memberikan kunci privat komunitas atau akses ke node hosting. Memulai, menghentikan atau menghapus komunitas yang dihosting juga merupakan operasi pengelolaan node. Wewenang pengeditan lokal operator node terpisah dari entri akun yang dipilih di `community.roles`. Lihat [Identitas dan kepemilikan komunitas](./identity-and-ownership.md) untuk model kendali kunci.

Aturan khusus pemilik berlaku per bidang. Tidak semua perubahan yang berpotensi merusak dikhususkan bagi pemilik. Pada 0.0.101, pemeriksaan eksplisit mencakup `roles` dan `address` lama, tetapi tidak mencakup bidang publik yang lebih baru, `name`. Tidak ada jaminan bahwa semua properti terkait identitas khusus pemilik.

### Implementasi dan riwayat

[Pemeriksaan izin pkc-js](https://github.com/pkcprotocol/pkc-js/blob/d7bf2e0a8fd5f26e1d4ead27bbccea0085ea5873/src/runtime/node/community/local-community/publication-validation.ts#L490-L542) dan [pengujian pengeditan komunitas](https://github.com/pkcprotocol/pkc-js/blob/d7bf2e0a8fd5f26e1d4ead27bbccea0085ea5873/test/node-and-browser/publications/community-edit/community.edit.publication.test.ts#L105-L265) menetapkan batas ini. Rinse12 sudah membedakan ketiga peran dalam [pengujian Desember 2024](https://github.com/pkcprotocol/pkc-js/commit/4cb3008ee8215e37bafec9717bf616b08d085d8f) dan mengonfirmasi di [isu #39](https://github.com/pkcprotocol/pkc-js/issues/39#issuecomment-2681874445) bahwa pengeditan komunitas jarak jauh telah diterapkan.

## Apa yang dihindari Bitsocial

Bitsocial menghindari titik hambatan platform yang lazim di mana satu perusahaan mengontrol:

- grafik sosial
- database moderasi
- permukaan penemuan
- ruang nama akun

Poin sentral itulah yang mengubah keputusan kebijakan produk menjadi larangan di seluruh jaringan.

## Pengorbanan praktis

Moderasi lokal tidak berarti setiap aplikasi akan terlihat sama. Artinya, konsekuensi dari moderasi tetap terbatas:

- aturan komunitas berlaku di dalam komunitas itu
- aturan aplikasi berlaku di dalam aplikasi itu
- tidak ada yang secara otomatis menjadi hukum protokol

Hal inilah yang coba dipertahankan oleh “tidak ada larangan global”.
