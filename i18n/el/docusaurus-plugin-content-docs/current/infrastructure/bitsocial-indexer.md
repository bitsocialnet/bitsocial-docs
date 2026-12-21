---
title: Bitsocial Indexer
description: "Δημιούργησε αρχείο με δυνατότητα αναζήτησης για τις κοινότητες που θα επιλέξεις."
sidebar_position: 6
---

# Bitsocial Indexer

Δημιούργησε αρχείο με δυνατότητα αναζήτησης για τις κοινότητες που θα επιλέξεις. Το εργαλείο ευρετηρίασης ξεκινά με κενή λίστα. Διάλεξε κοινότητες για παρακολούθηση και σύνδεσέ το με την υπηρεσία [Bitsocial CLI](/developer-tools/cli/).

## Πώς λειτουργεί η αναζήτηση

Το ρομπότ συλλογής αποθηκεύει αναρτήσεις και απαντήσεις σε SQLite. Η αναζήτηση ελέγχει αυτό το τοπικό αντίγραφο μέσω API, οπότε τα αποτελέσματα εξαρτώνται από το τι ευρετηρίασε ο διαχειριστής.

![Ένα ρομπότ τροφοδοτεί μια βάση SQLite που παρέχει αποτελέσματα αναζήτησης μέσω API.](/img/diagrams/bitsocial-indexer.svg)

Μια προαιρετική διεπαφή ιστού εμφανίζει τα αποτελέσματα. Δύο δημόσιες εγκαταστάσεις χρησιμοποιούν διαφορετικές λίστες και διεπαφές.

- [5archive](/infrastructure/5archive/)
- [Seedit Archive](/infrastructure/seedit-archive/)

[Εκτέλεση δικού σου εργαλείου ευρετηρίασης](https://github.com/bitsocialnet/bitsocial-indexer#running-your-own-instance) · [Οδηγός ρύθμισης](https://github.com/bitsocialnet/bitsocial-indexer#quickstart) · [Πηγαίος κώδικας](https://github.com/bitsocialnet/bitsocial-indexer)
