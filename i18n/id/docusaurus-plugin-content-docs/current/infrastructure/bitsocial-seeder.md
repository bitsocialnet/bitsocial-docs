---
title: Bitsocial Seeder
description: "Jaga agar halaman komunitas tetap dapat diakses saat hanya sedikit pembaca desktop yang daring."
sidebar_position: 5
---

# Bitsocial Seeder

Aplikasi desktop sudah membagikan komunitas yang dimuat. Seeder khusus di server publik dapat terus menyajikan salinan sepanjang waktu.

## Di balik router rumah

Peramban mungkin tidak bisa terhubung langsung ke node pemilik. Keduanya dapat terhubung ke seeder publik yang menyajikan halaman dan meneruskan tantangan penerbitan.

![Node komunitas dan peramban terhubung ke seeder publik.](/img/diagrams/bitsocial-seeder.svg)

Node pemilik tetap menentukan kiriman yang diterima. Jika node luring, pembaca bisa mengambil salinan yang dibagikan, tetapi kiriman baru harus menunggu.

## Jalankan seeder

Seeder memakai daemon Bitsocial lokal yang ada atau memulai daemon bawaan. Docker Compose disarankan untuk server khusus.

[Panduan penyiapan](https://github.com/bitsocialnet/bitsocial-seeder#setup) · [Kode sumber](https://github.com/bitsocialnet/bitsocial-seeder)
