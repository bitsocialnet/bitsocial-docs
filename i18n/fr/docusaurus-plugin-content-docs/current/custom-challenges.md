---
title: Défis anti-spam personnalisés
description: "Comment les communautés Bitsocial peuvent continuer à améliorer leurs contrôles anti-spam tout en simplifiant la publication."
---

# Défis anti-spam personnalisés

Vous appuyez sur **Publier** et votre réponse passe. Vous venez peut-être de passer un contrôle anti-spam sans même voir de CAPTCHA.

Un **défi** est le contrôle qu’une communauté effectue avant d’accepter une publication, une réponse ou un vote. **Chaque communauté peut appliquer tout contrôle qu’elle sait programmer.** Son nœud peut vérifier l’ancienneté du compte, la réputation, l’adresse IP ou la présence sur une liste d’autorisation. Il peut demander un code d’invitation, une vérification par SMS, un petit paiement ou la preuve que vous possédez un jeton. Il peut aussi combiner plusieurs contrôles.

## Comment SpamBlocker peut vous épargner une étape

Imaginons que vous vous connectiez pour publier votre première réponse dans une communauté qui utilise [SpamBlocker](./anti-spam/spamblocker.md). Quelques minutes plus tard, vous répondez à nouveau. SpamBlocker vérifie la nouvelle réponse et peut tenir compte de votre connexion précédente. Si elle suffit, vous poursuivez la conversation sans autre intervention.

![SpamBlocker vérifie les deux réponses. Vous vous connectez pour la première et la suivante passe sans autre intervention.](/img/diagrams/spamblocker-replies.svg)

La communauté décide quand demander une vérification. Une publication à faible risque peut passer automatiquement. Quelqu’un qui publie le même lien plusieurs fois de suite devra peut-être résoudre un CAPTCHA ou se connecter. La communauté peut rejeter d’emblée les messages qui ont de fortes chances d’être du spam. Ses règles de connexion peuvent aussi imposer une identification même si le score de risque est faible.

## Qui peut répondre à vos publications ?

D’après le projet de norme [BSIP-14](https://bsips.bitsocial.net/bsip-14/), votre profil est une communauté où vous seul pouvez ouvrir un fil de discussion. Par défaut, les autres ne peuvent pas y répondre. Si vous activez les réponses, **vous choisissez comment votre profil les vérifie**.

Pour le moment, Seedit crée des profils où seul le propriétaire peut publier. Imaginez deux personnes qui utilisent une application permettant de répondre sur les profils. Maya utilise SpamBlocker pour que les habitués puissent répondre sans avoir à se reconnecter. Léo n’accepte que les réponses des personnes qui figurent sur sa liste d’utilisateurs autorisés. Chacun peut changer ses règles sans que cela affecte l’autre.

Ces règles s’appliquent à la discussion sur votre profil. Si vous y partagez une copie d’un message de forum, le fil d’origine reste soumis aux règles du forum.

## Pourquoi le nœud de la communauté doit être en ligne

Les pairs peuvent partager des copies des publications acceptées. Seul le nœud de la communauté peut en accepter une nouvelle. S’il se déconnecte, **les publications sont suspendues**. Un pair qui détient une copie de la discussion n’est pas autorisé à ignorer le contrôle ni à lui substituer le sien.

Ce choix permet au responsable d’utiliser des informations privées, comme l’historique des tentatives récentes, sans les communiquer à tous les pairs. Chaque communauté choisit les services auxquels elle fait confiance et ce qu’elle demande aux auteurs.

![Même auteur — Communauté A → Résoudre un captcha, Communauté B → Saisir un code](/img/diagrams/custom-challenges.svg)

## Suivre le rythme du Web2

Quand les spammeurs changent de tactique, un site du Web2 peut adapter ses méthodes de détection. Une communauté Bitsocial a la même liberté. Elle pourrait se mettre à repérer les liens répétés et demander uniquement aux auteurs de messages suspects de résoudre un CAPTCHA. Les habitués pourraient reprendre directement la conversation.

Le [protocole](./layman-protocol-explanation.md) définit comment l’application et la communauté échangent un défi et sa réponse. L’application choisit comment le présenter. Le responsable peut continuer à améliorer le code qui détermine **quand demander une vérification**, sans attendre une mise à jour du protocole ni demander aux autres communautés d’adopter les mêmes règles.
