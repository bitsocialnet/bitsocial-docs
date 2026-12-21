---
title: Bitsocial Indexer
description: "أنشئ أرشيفًا قابلًا للبحث للمجتمعات التي تختارها."
sidebar_position: 6
---

# Bitsocial Indexer

أنشئ أرشيفًا قابلًا للبحث للمجتمعات التي تختارها. يبدأ المفهرس بقائمة فارغة. اختر المجتمعات المراد متابعتها وصِله بخدمة [Bitsocial CLI](/developer-tools/cli/).

## كيف يعمل البحث؟

يحفظ الزاحف المنشورات والردود في SQLite. يستعلم البحث عن هذه النسخة المحلية عبر الواجهة البرمجية، لذا تعتمد النتائج على ما فهرسه المشغّل.

![يغذّي الزاحف قاعدة SQLite التي تقدّم نتائج البحث عبر واجهة برمجية.](/img/diagrams/bitsocial-indexer.svg)

تعرض واجهة ويب اختيارية النتائج. تستخدم نسختان عامتان قوائم وواجهات مختلفة.

- [5archive](/infrastructure/5archive/)
- [Seedit Archive](/infrastructure/seedit-archive/)

[شغّل مفهرسك الخاص](https://github.com/bitsocialnet/bitsocial-indexer#running-your-own-instance) · [دليل الإعداد](https://github.com/bitsocialnet/bitsocial-indexer#quickstart) · [الشيفرة المصدرية](https://github.com/bitsocialnet/bitsocial-indexer)
