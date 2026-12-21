---
title: Bitsocial Indexer
description: "পছন্দের কমিউনিটির জন্য অনুসন্ধানযোগ্য আর্কাইভ তৈরি করুন।"
sidebar_position: 6
---

# Bitsocial Indexer

পছন্দের কমিউনিটির জন্য অনুসন্ধানযোগ্য আর্কাইভ তৈরি করুন। ইনডেক্সার খালি তালিকা নিয়ে শুরু করে। কমিউনিটি বেছে এটিকে [Bitsocial CLI](/developer-tools/cli/) ডেমনে যুক্ত করুন।

## অনুসন্ধান যেভাবে চলে

ক্রলার SQLite-এ পোস্ট ও উত্তর রাখে। API দিয়ে ওই স্থানীয় কপিতে খোঁজা হয়, তাই ফলাফল নির্ভর করে পরিচালকের ইনডেক্স করা তথ্যের ওপর।

![ক্রলার SQLite ডেটাবেসে তথ্য দেয়। সেখান থেকে API দিয়ে ফলাফল আসে।](/img/diagrams/bitsocial-indexer.svg)

ঐচ্ছিক ওয়েব ইন্টারফেস ফলাফল দেখায়। দুটি পাবলিক সংস্করণে আলাদা তালিকা ও ইন্টারফেস আছে।

- [5archive](/infrastructure/5archive/)
- [Seedit Archive](/infrastructure/seedit-archive/)

[নিজের ইনডেক্সার চালান](https://github.com/bitsocialnet/bitsocial-indexer#running-your-own-instance) · [সেটআপ নির্দেশিকা](https://github.com/bitsocialnet/bitsocial-indexer#quickstart) · [সোর্স কোড](https://github.com/bitsocialnet/bitsocial-indexer)
