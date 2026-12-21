---
title: Bitsocial Indexer
description: "निवडलेल्या समुदायांचा शोध घेता येईल असा संग्रह तयार करा."
sidebar_position: 6
---

# Bitsocial Indexer

निवडलेल्या समुदायांचा शोध घेता येईल असा संग्रह तयार करा. इंडेक्सर रिकाम्या सूचीने सुरू होतो. हवे ते समुदाय निवडा आणि त्याला [Bitsocial CLI](/developer-tools/cli/) डीमनशी जोडा.

## शोध कसा चालतो

क्रॉलर पोस्ट आणि उत्तरे SQLite मध्ये साठवतो. API द्वारे स्थानिक प्रतीत शोध घेतला जातो, त्यामुळे निकाल संचालकाने अनुक्रमित केलेल्या डेटावर अवलंबून असतात.

![क्रॉलर SQLite डेटाबेस भरतो आणि त्यातून API द्वारे शोध निकाल मिळतात.](/img/diagrams/bitsocial-indexer.svg)

वेब इंटरफेसचा पर्याय निकाल दाखवतो. दोन सार्वजनिक आवृत्त्या वेगवेगळ्या सूची आणि इंटरफेस वापरतात.

- [5archive](/infrastructure/5archive/)
- [Seedit Archive](/infrastructure/seedit-archive/)

[स्वतःचा इंडेक्सर चालवा](https://github.com/bitsocialnet/bitsocial-indexer#running-your-own-instance) · [सेटअप मार्गदर्शक](https://github.com/bitsocialnet/bitsocial-indexer#quickstart) · [स्रोत कोड](https://github.com/bitsocialnet/bitsocial-indexer)
