---
title: "Bitsocial și Freenet"
description: "Cum se compară Freenet și aplicația sa de chat River cu Bitsocial în privința găzduirii, a moderării, a confidențialității și a celor care pot accepta mesaje când creatorul unei camere este deconectat."
---

# Bitsocial și Freenet

[Freenet](https://freenet.org/) este o rețea peer-to-peer pentru rularea aplicațiilor. În aplicația sa de chat de grup, [River](https://github.com/freenet/river), fiecare cameră are un proprietar, membri și reguli. Nodurile Freenet stochează camera și verifică mesajele noi, astfel încât membrii pot continua conversația când creatorul este deconectat. Și în Bitsocial, multe noduri pot distribui postările unei comunități, dar numai nodul propriu al comunității poate accepta o postare nouă. **Bitsocial a ales acest model pentru ca fiecare comunitate să poată folosi orice verificare antispam pe care o poate programa.**

![Nodurile River verifică mesajele și când proprietarul e deconectat. Nodul Bitsocial face verificările alese de comunitate. Dacă se oprește, publicarea se suspendă, dar celelalte noduri pot distribui în continuare copii.](/img/diagrams/freenet.svg)

Două proiecte au folosit numele Freenet. Această pagină se referă la rețeaua numită inițial Locutus, care a preluat numele Freenet în 2023. Rețeaua mai veche de publicare anonimă continuă sub numele de [Hyphanet](https://www.hyphanet.org/freenet-renamed-to-hyphanet.html).

## Cum funcționează Freenet

- **Contracte.** Aplicația își definește datele și regulile de modificare a acestora într-un mic program WebAssembly numit contract. Nodurile care păstrează copii rulează același cod pentru a verifica și a combina actualizările. Freenet nu are un blockchain, iar o modificare într-o cameră nu necesită acordul restului rețelei. Vezi [cum funcționează River](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#how-it-works).
- **Camere.** Fiecare cameră River are propriul contract. Acesta conține setările semnate de proprietar, lista membrilor, interdicțiile și un număr limitat dintre cele mai recente mesaje. [Verificările mesajelor](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/common/src/room_state/message.rs#L134-L166) folosesc cheia autorului pentru a valida fiecare mesaj. Un utilizator are o identitate separată în fiecare cameră.
- **Aderare.** Membrii pot invita alte persoane. Proprietarii camerelor publice pot activa și [admiterea liberă](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/common/src/room_state/admission.rs#L57-L91). Un nou-venit poate atunci să prezinte o dovadă de lucru pentru a deveni membru provizoriu. Camera limitează numărul autorilor provizorii și al mesajelor pe care le păstrează.
- **Moderare.** Invitațiile formează un arbore cu proprietarul în vârf. Dacă un membru invită un prieten care apoi invită încă două persoane, primul membru poate interzice accesul oricăreia dintre cele trei persoane. River numește acest sistem [moderare pe baza arborelui de invitații](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#access-control).

## Prin ce se deosebesc

### Ce se întâmplă când gazda se deconectează

Imaginează-ți o cameră al cărei creator își închide laptopul peste weekend. Un membru existent al camerei River poate trimite în continuare un mesaj. Cât timp nodurile păstrează camera, pot verifica singure semnătura membrului și aplica regulile camerei. Schimbarea unei setări rezervate proprietarului necesită în continuare semnătura acestuia.

Și în Bitsocial, proprietarul își poate lăsa laptopul închis dacă rulează nodul comunității în altă parte. Dacă se oprește chiar nodul, comunitatea trece în modul doar pentru citire. Alte noduri pot continua să distribuie ultima versiune publicată cât timp înregistrarea ei semnată este valabilă. Nu pot reînnoi înregistrarea sau accepta răspunsuri. Vezi [unde și cât timp se păstrează postările](/content-persistence/).

### Cine poate schimba regulile de publicare

Proprietarul unei camere River poate modifica setările prevăzute de contract, de exemplu câte dintre mesajele recente se păstrează. Adăugarea unei noi metode de admitere a membrilor este o schimbare mai amplă. Fiecare nod care validează camera trebuie să poată verifica aceleași dovezi, așa că procedura de verificare trebuie definită în contract.

În Bitsocial, administratorul poate schimba [testul](/custom-challenges/) pe nodul comunității. De exemplu, [SpamBlocker](../anti-spam/spamblocker.md) poate accepta un răspuns fără să întrerupă conversația și îi poate cere cuiva care postează repetat același link să rezolve un CAPTCHA. Serviciul își poate schimba metoda de detectare a spamului fără ca fiecare nod să fie nevoit să învețe cum se calculează scorul.

**De ce se suspendă publicarea când nodul se deconectează?** Un alt nod poate verifica semnătura postării de ieri. Nu poate stabili dacă răspunsul de azi trece de un filtru antispam privat. O aplicație Freenet ar putea cere o aprobare semnată de un serviciu, dar și acel serviciu ar trebui să fie online pentru fiecare aprobare nouă.

Așa pot comunitățile Bitsocial să țină pasul cu Web2 pe măsură ce se schimbă tacticile de spam. Fiecare administrator poate îmbunătăți verificările și le poate cere mai puțin autorilor de bună-credință fără să actualizeze protocolul.

### Cine decide ce răspunsuri apar pe profilul tău?

În River, nodurile pot verifica dacă mesajul unui membru respectă regulile camerei. În Bitsocial, chiar și profilul unei singure persoane poate fi o comunitate. Conform propunerii [BSIP-14](https://bsips.bitsocial.net/bsip-14/), dacă activezi răspunsurile pe profilul tău, tu alegi verificările. Nodul profilului poate accepta răspunsuri chiar și când ai telefonul închis. Dacă nodul se deconectează, nimeni nu mai poate adăuga un răspuns.

### Calitatea de membru și confidențialitatea

Oricine are adresa unei camere publice River îi poate citi mesajele. Pentru a scrie, trebuie să fii admis. Într-o cameră privată, River criptează mesajele, numele camerei și pseudonimele membrilor. Nodurile care păstrează camera pot vedea totuși numărul membrilor, cine pe cine a invitat și aproximativ când au fost trimise mesajele. Vezi [modelul de confidențialitate River](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#privacy-model).

Comunitățile Bitsocial sunt publice. Un cititor se poate abona într-o aplicație fără să se înscrie pe o listă de membri, iar un autor poate încerca să posteze imediat. Chiar dacă o comunitate permite doar autorilor de pe o listă să posteze, oricine poate citi postările acceptate. Proprietarul atribuie [rolurile de moderator](/local-moderation/) indiferent de cine a adus pe cine în comunitate.

### Browser

Interfața web River se poate conecta la un [nod Freenet local](https://freenet.org/quickstart/). [Demonstrația online](https://freenet.org/try/) nu necesită instalare, deoarece folosește un nod administrat de echipa Freenet. În acest caz, operatorul găzduiește și sesiunea utilizatorului.

O aplicație Bitsocial poate rula nodul într-o filă obișnuită a browserului. Poate prelua postări de la alte noduri și publica direct în comunitate prin pubsub. Vezi [comunicarea peer-to-peer în browser](/browser-p2p/).

## Comparație

| Aspect                      | Freenet și River                                                                                 | Bitsocial                                                                                       |
| --------------------------- | ------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------- |
| Categorie                   | Platformă de aplicații peer-to-peer cu o aplicație de chat de grup                               | Rețea peer-to-peer de comunități                                                                |
| Identitate                  | O cheie de membru separată pentru fiecare cameră River                                           | Perechi de chei ale utilizatorilor care pot fi folosite în mai multe comunități                 |
| Unde se păstrează postările | Mesajele recente fac parte din datele camerei replicate de nodurile Freenet                      | Pe nodul comunității și pe nodurile care îi distribuie conținutul                               |
| Cine acceptă actualizările  | Nodurile care rulează contractul camerei                                                         | Nodul comunității                                                                               |
| Creator deconectat          | Membrii pot continua să discute cât timp nodurile găzduiesc camera                               | Publicarea continuă dacă nodul comunității rămâne online                                        |
| Combaterea spamului         | Invitații sau dovadă de lucru și limite pentru membrii provizorii                                | Fiecare comunitate își alege testele                                                            |
| Moderare                    | Membrii pot bloca pe oricine din ramura lor a arborelui de invitații                             | Proprietarii atribuie roluri de moderator                                                       |
| Confidențialitate           | Camere publice și camere private criptate                                                        | Comunități publice                                                                              |
| Browser                     | Interfață web conectată la un nod local sau găzduit de un furnizor                               | Nod peer-to-peer într-o filă a browserului                                                      |
| Principalul compromis       | Camera nu are nevoie de o gazdă dedicată, dar nodurile trebuie să poată verifica aceleași reguli | Verificări personalizate pentru fiecare postare, dar comunitatea are nevoie de un nod accesibil |
