---
title: Bitsocial Indexer
description: "ఎంచుకున్న కమ్యూనిటీల కోసం శోధించగల ఆర్కైవ్‌ను నిర్మించండి."
sidebar_position: 6
---

# Bitsocial Indexer

ఎంచుకున్న కమ్యూనిటీల కోసం శోధించగల ఆర్కైవ్‌ను నిర్మించండి. ఇండెక్సర్ ఖాళీ జాబితాతో మొదలవుతుంది. అనుసరించాల్సిన కమ్యూనిటీలను ఎంచుకుని దాన్ని [Bitsocial CLI](/developer-tools/cli/) డీమన్‌కు కనెక్ట్ చేయండి.

## శోధన ఎలా పనిచేస్తుంది

క్రాలర్ పోస్ట్‌లు, జవాబులను SQLiteలో దాస్తుంది. API ద్వారా స్థానిక కాపీలో శోధిస్తారు కాబట్టి ఫలితాలు నిర్వాహకుడు ఇండెక్స్ చేసిన అంశాలపై ఆధారపడతాయి.

![క్రాలర్ SQLite డేటాబేస్‌కు డేటా ఇస్తుంది. API ద్వారా ఫలితాలు వస్తాయి.](/img/diagrams/bitsocial-indexer.svg)

ఐచ్ఛిక వెబ్ ఇంటర్‌ఫేస్ ఫలితాలు చూపిస్తుంది. రెండు పబ్లిక్ ఇన్‌స్టాలేషన్లు వేర్వేరు జాబితాలు, ఇంటర్‌ఫేస్‌లు వాడతాయి.

- [5archive](/infrastructure/5archive/)
- [Seedit Archive](/infrastructure/seedit-archive/)

[మీ సొంత ఇండెక్సర్ నడపండి](https://github.com/bitsocialnet/bitsocial-indexer#running-your-own-instance) · [సెటప్ మార్గదర్శి](https://github.com/bitsocialnet/bitsocial-indexer#quickstart) · [సోర్స్ కోడ్](https://github.com/bitsocialnet/bitsocial-indexer)
