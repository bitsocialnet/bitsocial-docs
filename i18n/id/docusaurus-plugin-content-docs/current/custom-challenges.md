---
title: Tantangan Anti-Spam Khusus
description: "Cara komunitas Bitsocial terus menyempurnakan pemeriksaan spam sambil mengurangi beban orang yang mengirim tulisan."
---

# Tantangan Anti-Spam Khusus

Anda mengetuk **Kirim** dan balasan pun muncul. Bisa jadi Anda baru saja lolos pemeriksaan spam tanpa melihat CAPTCHA.

**Tantangan** adalah pemeriksaan yang dilakukan komunitas sebelum menerima kiriman, balasan, atau suara. **Setiap komunitas dapat menjalankan pemeriksaan apa pun yang bisa ditulis dalam kode.** Simpulnya dapat memeriksa usia akun, reputasi, alamat IP, atau daftar izin. Simpul juga dapat meminta kode undangan, verifikasi SMS, pembayaran kecil, atau bukti kepemilikan token, serta menggabungkan beberapa pemeriksaan.

## Cara SpamBlocker menghemat satu langkah

Misalnya, Anda masuk untuk mengirim balasan pertama di komunitas yang memakai [SpamBlocker](./anti-spam/spamblocker.md). Beberapa menit kemudian, Anda membalas lagi. SpamBlocker memeriksa balasan baru dan bisa menggunakan kembali hasil verifikasi saat Anda masuk tadi. Jika itu sudah cukup, Anda dapat melanjutkan percakapan tanpa diminta melakukan apa pun lagi.

![SpamBlocker memeriksa kedua balasan. Anda masuk untuk balasan pertama dan balasan berikutnya lolos tanpa permintaan tambahan.](/img/diagrams/spamblocker-replies.svg)

Komunitas menentukan kapan verifikasi diperlukan. Kiriman berisiko rendah bisa lolos otomatis. Orang yang mengirim tautan yang sama berkali-kali dalam waktu singkat mungkin perlu menyelesaikan CAPTCHA atau masuk. Komunitas dapat langsung menolak kiriman yang kemungkinan besar spam. Aturan koneksi juga bisa mewajibkan Anda masuk meski skor risikonya rendah.

## Mengapa simpul komunitas harus daring

Simpul dapat membagikan salinan kiriman yang sudah diterima. Hanya simpul komunitas yang bisa menerima kiriman baru. Saat simpul luring, **pengiriman berhenti sementara**. Simpul yang menyimpan salinan diskusi tidak berwenang melewati pemeriksaan atau menggantinya dengan pemeriksaan sendiri.

Dengan cara ini, pengelola bisa memakai informasi privat seperti riwayat percobaan terakhir tanpa membagikannya kepada semua simpul. Setiap komunitas memilih layanan yang dipercaya dan menentukan persyaratan bagi penulis.

![Penulis sama — Komunitas A → Isi captcha, Komunitas B → Masukkan kode](/img/diagrams/custom-challenges.svg)

## Mengimbangi Web2

Saat penyebar spam berganti taktik, situs Web2 bisa mengubah cara mendeteksi mereka. Komunitas Bitsocial punya kebebasan yang sama. Misalnya, komunitas bisa mulai mendeteksi tautan yang berulang dan meminta hanya penulis kiriman yang mencurigakan untuk menyelesaikan CAPTCHA. Pengguna tetap bisa langsung melanjutkan percakapan.

[Protokol](./layman-protocol-explanation.md) menentukan cara aplikasi dan komunitas bertukar tantangan dan jawaban. Aplikasi menentukan cara menampilkannya. Pengelola bisa terus menyempurnakan kode yang menentukan **kapan perlu meminta verifikasi** tanpa menunggu pembaruan protokol atau meminta komunitas lain menerapkan aturan yang sama.
