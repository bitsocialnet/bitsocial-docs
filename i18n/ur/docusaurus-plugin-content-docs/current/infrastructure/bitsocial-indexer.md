---
title: Bitsocial Indexer
description: "منتخب کمیونٹیز کا قابل تلاش آرکائیو بنائیں۔"
sidebar_position: 6
---

# Bitsocial Indexer

منتخب کمیونٹیز کا قابل تلاش آرکائیو بنائیں۔ انڈیکسر خالی فہرست سے شروع ہوتا ہے۔ کمیونٹیز منتخب کر کے اسے [Bitsocial CLI](/developer-tools/cli/) ڈیمن سے جوڑیں۔

## تلاش کیسے ہوتی ہے؟

کرالر پوسٹس اور جوابات SQLite میں محفوظ کرتا ہے۔ API سے اسی مقامی نقل میں تلاش ہوتی ہے، اس لیے نتائج منتظم کی انڈیکس کردہ معلومات پر منحصر ہیں۔

![کرالر SQLite ڈیٹابیس میں ڈیٹا ڈالتا ہے جہاں سے API کے ذریعے نتائج ملتے ہیں۔](/img/diagrams/bitsocial-indexer.svg)

اختیاری ویب انٹرفیس نتائج دکھاتا ہے۔ دو عوامی تنصیبات مختلف فہرستیں اور انٹرفیس استعمال کرتی ہیں۔

- [5archive](/infrastructure/5archive/)
- [Seedit Archive](/infrastructure/seedit-archive/)

[اپنا انڈیکسر چلائیں](https://github.com/bitsocialnet/bitsocial-indexer#running-your-own-instance) · [سیٹ اپ رہنما](https://github.com/bitsocialnet/bitsocial-indexer#quickstart) · [سورس کوڈ](https://github.com/bitsocialnet/bitsocial-indexer)
