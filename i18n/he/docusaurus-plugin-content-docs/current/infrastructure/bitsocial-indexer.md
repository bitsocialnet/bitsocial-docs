---
title: Bitsocial Indexer
description: "בנו ארכיון שניתן לחפש בו עבור קהילות לבחירתכם."
sidebar_position: 6
---

# Bitsocial Indexer

בנו ארכיון שניתן לחפש בו עבור קהילות לבחירתכם. כלי האינדוקס מתחיל ברשימה ריקה. בחרו קהילות למעקב וחברו אותו לשירות הרקע של [Bitsocial CLI](/developer-tools/cli/).

## איך החיפוש עובד?

הסורק שומר פוסטים ותגובות ב־SQLite. החיפוש מתשאל את העותק המקומי דרך API, ולכן התוצאות תלויות במה שהמפעיל הוסיף לאינדקס.

![סורק מזין מסד נתונים של SQLite שמספק תוצאות חיפוש דרך API.](/img/diagrams/bitsocial-indexer.svg)

ממשק אינטרנט אופציונלי מציג את התוצאות. שתי התקנות ציבוריות משתמשות ברשימות ובממשקים שונים.

- [5archive](/infrastructure/5archive/)
- [Seedit Archive](/infrastructure/seedit-archive/)

[הפעלת כלי אינדוקס משלכם](https://github.com/bitsocialnet/bitsocial-indexer#running-your-own-instance) · [מדריך התקנה](https://github.com/bitsocialnet/bitsocial-indexer#quickstart) · [קוד מקור](https://github.com/bitsocialnet/bitsocial-indexer)
