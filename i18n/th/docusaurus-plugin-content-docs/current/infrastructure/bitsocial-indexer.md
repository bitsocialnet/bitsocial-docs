---
title: Bitsocial Indexer
description: "สร้างคลังข้อมูลที่ค้นหาได้สำหรับชุมชนที่เลือก"
sidebar_position: 6
---

# Bitsocial Indexer

สร้างคลังข้อมูลที่ค้นหาได้สำหรับชุมชนที่เลือก ตัวทำดัชนีเริ่มจากรายการว่าง เลือกชุมชนที่จะติดตามแล้วเชื่อมต่อกับดีมอน [Bitsocial CLI](/developer-tools/cli/)

## วิธีทำงานของการค้นหา

ตัวเก็บข้อมูลบันทึกโพสต์และคำตอบใน SQLite การค้นหาจะสอบถามสำเนาในเครื่องผ่าน API ผลจึงขึ้นอยู่กับข้อมูลที่ผู้ดูแลทำดัชนีไว้

![ตัวเก็บข้อมูลป้อนข้อมูลลงฐานข้อมูล SQLite ซึ่งส่งผลค้นหาผ่าน API](/img/diagrams/bitsocial-indexer.svg)

เลือกแสดงผลผ่านเว็บได้ มีบริการสาธารณะสองแห่งที่ใช้รายการและหน้าจอต่างกัน

- [5archive](/infrastructure/5archive/)
- [Seedit Archive](/infrastructure/seedit-archive/)

[รันตัวทำดัชนีของคุณเอง](https://github.com/bitsocialnet/bitsocial-indexer#running-your-own-instance) · [คู่มือติดตั้ง](https://github.com/bitsocialnet/bitsocial-indexer#quickstart) · [ซอร์สโค้ด](https://github.com/bitsocialnet/bitsocial-indexer)
