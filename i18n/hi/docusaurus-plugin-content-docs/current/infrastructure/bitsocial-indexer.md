---
title: Bitsocial Indexer
description: "चुने हुए समुदायों का ऐसा संग्रह बनाएँ जिसमें खोज सकें।"
sidebar_position: 6
---

# Bitsocial Indexer

चुने हुए समुदायों का ऐसा संग्रह बनाएँ जिसमें खोज सकें। इंडेक्सर खाली सूची से शुरू होता है। जिन समुदायों को फ़ॉलो करना है उन्हें चुनकर इंडेक्सर को [Bitsocial CLI](/developer-tools/cli/) डेमन से जोड़ें।

## खोज कैसे चलती है

क्रॉलर पोस्ट और जवाब SQLite में सहेजता है। खोज API से इसी स्थानीय प्रति में होती है, इसलिए नतीजे संचालक द्वारा इंडेक्स किए गए डेटा पर निर्भर हैं।

![क्रॉलर SQLite डेटाबेस भरता है जो API से खोज नतीजे देता है।](/img/diagrams/bitsocial-indexer.svg)

वैकल्पिक वेब इंटरफ़ेस नतीजे दिखाता है। दो सार्वजनिक इंस्टॉलेशन अलग सूचियाँ और इंटरफ़ेस इस्तेमाल करते हैं।

- [5archive](/infrastructure/5archive/)
- [Seedit Archive](/infrastructure/seedit-archive/)

[अपना इंडेक्सर चलाएँ](https://github.com/bitsocialnet/bitsocial-indexer#running-your-own-instance) · [सेटअप गाइड](https://github.com/bitsocialnet/bitsocial-indexer#quickstart) · [स्रोत कोड](https://github.com/bitsocialnet/bitsocial-indexer)
