---
title: Bitsocial Indexer
description: "از انجمن‌های دلخواهتان بایگانی قابل جستجو بسازید."
sidebar_position: 6
---

# Bitsocial Indexer

از انجمن‌های دلخواهتان بایگانی قابل جستجو بسازید. نمایه‌ساز با فهرست خالی شروع می‌کند. انجمن‌ها را برای دنبال کردن انتخاب و آن را به سرویس پس‌زمینهٔ [Bitsocial CLI](/developer-tools/cli/) وصل کنید.

## جستجو چگونه کار می‌کند؟

خزنده پست‌ها و پاسخ‌ها را در SQLite ذخیره می‌کند. جستجو از طریق API همین نسخهٔ محلی را می‌گردد، پس نتایج به آنچه گرداننده نمایه کرده بستگی دارد.

![خزنده به پایگاه SQLite داده می‌دهد و نتایج جستجو از طریق API ارائه می‌شود.](/img/diagrams/bitsocial-indexer.svg)

یک رابط وب اختیاری نتایج را نمایش می‌دهد. دو نمونهٔ عمومی از فهرست‌ها و رابط‌های متفاوت استفاده می‌کنند.

- [5archive](/infrastructure/5archive/)
- [Seedit Archive](/infrastructure/seedit-archive/)

[نمایه‌ساز خود را اجرا کنید](https://github.com/bitsocialnet/bitsocial-indexer#running-your-own-instance) · [راهنمای راه‌اندازی](https://github.com/bitsocialnet/bitsocial-indexer#quickstart) · [کد منبع](https://github.com/bitsocialnet/bitsocial-indexer)
