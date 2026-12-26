---
title: Vlastní antispamové výzvy
description: "Jak mohou komunity Bitsocial neustále zlepšovat ochranu proti spamu a zároveň usnadňovat přispívání."
---

# Vlastní antispamové výzvy

Klepnete na **Zveřejnit** a odpověď se odešle. Možná jste právě prošli kontrolou spamu, aniž se vám zobrazil test CAPTCHA.

**Výzva** je kontrola, kterou komunita provede před přijetím příspěvku, odpovědi nebo hlasu. **Každá komunita může použít jakoukoli kontrolu, kterou dokáže naprogramovat.** Její uzel může ověřit stáří účtu, reputaci, IP adresu nebo zařazení na seznam povolených uživatelů. Může si vyžádat kód pozvánky, ověření přes SMS, malou platbu nebo doklad o vlastnictví tokenu. Kontroly může také kombinovat.

## Jak vám SpamBlocker může ušetřit jeden krok

Představte si, že se při odesílání první odpovědi v komunitě, která používá [SpamBlocker](./anti-spam/spamblocker.md), přihlásíte. Za pár minut odpovíte znovu. SpamBlocker novou odpověď zkontroluje a může uznat předchozí přihlášení. Pokud to k ověření stačí, můžete pokračovat v rozhovoru bez další výzvy.

![SpamBlocker zkontroluje obě odpovědi. U první se přihlásíte a další projde bez výzvy.](/img/diagrams/spamblocker-replies.svg)

Komunita rozhoduje, kdy vyžadovat ověření. Příspěvek s nízkým rizikem může projít automaticky. Kdo během chvíle několikrát vloží stejný odkaz, může dostat za úkol vyřešit test CAPTCHA nebo se přihlásit. Pravděpodobný spam může komunita rovnou odmítnout. Pravidla připojení mohou vyžadovat přihlášení i při nízkém skóre rizika.

## Kdo může odpovídat na vaše příspěvky?

Podle návrhu [BSIP-14](https://bsips.bitsocial.net/bsip-14/) je váš profil komunitou, ve které můžete zakládat vlákna jen vy. Ve výchozím nastavení tam ostatní nemohou odpovídat. Pokud odpovědi povolíte, **sami si zvolíte, jak je váš profil bude kontrolovat**.

Seedit v současnosti vytváří profily, na kterých může publikovat pouze vlastník. Představte si dva lidi, kteří používají aplikaci podporující odpovědi na profilech. Maya používá SpamBlocker, aby pravidelní účastníci mohli odpovídat bez dalšího přihlášení. Leo přijímá odpovědi jen od lidí na svém seznamu povolených uživatelů. Každý z nich může svá pravidla změnit, aniž by tím ovlivnil druhého.

Tato pravidla se vztahují na diskusi na vašem profilu. Pokud tam sdílíte kopii příspěvku z fóra, původní vlákno se stále řídí pravidly fóra.

## Proč musí být uzel komunity online

Uzly mohou sdílet kopie přijatých příspěvků. Jen vlastní uzel komunity může přijmout nový příspěvek. Pokud se odpojí, **přidávání příspěvků se pozastaví**. Uzel s kopií diskuse nemá oprávnění kontrolu přeskočit ani ji nahradit vlastní.

Provozovatel tak může využívat neveřejné údaje, třeba historii posledních pokusů, aniž by je sdílel se všemi uzly. Každá komunita sama rozhoduje, kterým službám důvěřuje a co po autorech požaduje.

![Stejný autor — Komunita A → Vyřešit captchu, Komunita B → Zadat kód](/img/diagrams/custom-challenges.svg)

## Držet krok s Web2

Když šiřitelé spamu změní taktiku, může služba na Web2 změnit způsob, jak je odhaluje. Stejnou volnost má i komunita Bitsocial. Může začít sledovat opakující se odkazy a test CAPTCHA zadávat jen autorům podezřelých příspěvků. Pravidelní přispěvatelé se tak mohou hned vrátit k diskusi.

[Protokol](./layman-protocol-explanation.md) určuje, jak si aplikace a komunita předávají výzvu a odpověď. O podobě výzvy rozhoduje aplikace. Provozovatel může průběžně vylepšovat kód, který rozhoduje, **kdy vyžádat ověření**. Nemusí čekat na aktualizaci protokolu ani žádat další komunity, aby přijaly stejná pravidla.
