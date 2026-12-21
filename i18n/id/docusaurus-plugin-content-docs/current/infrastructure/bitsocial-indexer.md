---
title: Bitsocial Indexer
description: "Buat arsip yang bisa ditelusuri dari komunitas pilihan Anda."
sidebar_position: 6
---

# Bitsocial Indexer

Buat arsip yang bisa ditelusuri dari komunitas pilihan Anda. Pengindeks dimulai dengan daftar kosong. Pilih komunitas untuk diikuti dan hubungkan pengindeks ke daemon [Bitsocial CLI](/developer-tools/cli/).

## Cara kerja pencarian

Perayap menyimpan kiriman dan balasan di SQLite. Pencarian mengakses salinan lokal itu melalui API, jadi hasilnya bergantung pada apa yang telah diindeks operator.

![Perayap mengisi basis data SQLite yang menyajikan hasil pencarian melalui API.](/img/diagrams/bitsocial-indexer.svg)

Antarmuka web opsional menampilkan hasilnya. Dua instalasi publik menggunakan daftar dan antarmuka berbeda.

- [5archive](/infrastructure/5archive/)
- [Seedit Archive](/infrastructure/seedit-archive/)

[Jalankan pengindeks sendiri](https://github.com/bitsocialnet/bitsocial-indexer#running-your-own-instance) · [Panduan penyiapan](https://github.com/bitsocialnet/bitsocial-indexer#quickstart) · [Kode sumber](https://github.com/bitsocialnet/bitsocial-indexer)
