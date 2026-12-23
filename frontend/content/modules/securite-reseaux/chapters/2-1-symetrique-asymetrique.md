Fil rouge de ce chapitre : **Alice, étudiante, paie ses frais d'inscription en ligne sur le site de son école**. Ses données traversent Internet, où un attaquant peut écouter, modifier ou se faire passer pour quelqu'un d'autre (chapitre 1). Chaque section de ce chapitre répond à l'une des questions qu'Alice doit se poser :

| Question d'Alice | Outil | Section |
|---|---|---|
| Comment cacher mes données ? | le chiffrement | 1 et 2 |
| Comment partager une clé avec un site que je n'ai jamais rencontré ? | le chiffrement asymétrique | 1 et 2 |
| Comment savoir que rien n'a été modifié en route ? | le hachage, le MAC, la signature | 3 |
| Comment tout assembler sur Internet ? | TLS et IPSec | 4 |
| Comment être sûre de parler au vrai site ? | les certificats | 5 |

## 2.1.1 Le vocabulaire de base

| Terme | Signification |
|---|---|
| **Texte clair** | le message original, lisible par tous |
| **Texte chiffré** | le message rendu illisible |
| **Clé** | valeur secrète qui commande le chiffrement et le déchiffrement |
| **Chiffrer** | transformer le texte clair en texte chiffré à l'aide d'une clé |
| **Déchiffrer** | retrouver le texte clair à partir du texte chiffré et de la bonne clé |
| **Cryptographie** | science qui conçoit ces méthodes |
| **Cryptanalyse** | art de retrouver le texte clair ou la clé sans les connaître |

:::retenir Le principe de Kerckhoffs
On ne cherche pas à cacher la **méthode** utilisée : elle est publique (un algorithme comme AES est documenté et étudié par toute la communauté scientifique). Tout repose uniquement sur le secret de la **clé**. Un algorithme tenu secret serait moins fiable, car il n'aurait jamais été soumis à l'examen critique d'experts extérieurs.
:::

## 2.1.2 Le chiffrement symétrique : une seule clé

**Image** : un coffre fermé à clé. Alice et le site ont chacun une copie de la **même clé secrète K** : l'un ferme, l'autre ouvre.

```text
Texte clair → [Chiffrement avec K] → texte chiffré → [Déchiffrement avec K] → Texte clair
```

Pour que ce soit sûr, il faut un algorithme robuste (par exemple **AES**) et une clé que seuls l'émetteur et le destinataire connaissent.

:::attention Le problème : comment partager la clé ?
Alice n'a jamais rencontré le site de son école. Si elle lui envoie la clé sur Internet, un attaquant qui écoute le réseau la copie au passage, et pourra ensuite tout déchiffrer. Ce qu'il faudrait, c'est un moyen de chiffrer **sans avoir à partager un secret au préalable**. C'est la réponse apportée par le chiffrement **asymétrique**, proposé publiquement pour la première fois par Diffie et Hellman en 1976.
:::

## 2.1.3 Le chiffrement asymétrique : deux clés

**Image** : le site distribue à tout le monde des cadenas ouverts. N'importe qui peut fermer une boîte avec, mais seul le site possède la clé qui les ouvre.

- La **clé publique**, c'est le cadenas : on la diffuse librement.
- La **clé privée**, c'est la clé du cadenas : son propriétaire est seul à la détenir.
- Connaître la clé publique ne permet pas de retrouver la clé privée.

```text
Alice chiffre avec la clé publique du site → message chiffré → le site déchiffre avec sa clé privée
```

### Deux façons d'utiliser la paire de clés

| | Pour la confidentialité | Pour l'authentification |
|---|---|---|
| **On chiffre avec** | la clé publique du destinataire | sa propre clé privée |
| **On déchiffre avec** | la clé privée du destinataire | la clé publique de l'émetteur |
| **Qui peut lire ?** | seul le destinataire | tout le monde |
| **Ce qu'on prouve** | rien sur l'émetteur | le message vient bien de l'émetteur, seul détenteur de sa clé privée |

Le second usage est la base de la **signature numérique**, étudiée en section 3.

## 2.1.4 Comparaison symétrique / asymétrique

| Critère | Symétrique | Asymétrique |
|---|---|---|
| **Clés** | une clé secrète partagée | une paire : clé publique et clé privée |
| **Difficulté principale** | partager la clé de façon sûre | s'assurer qu'une clé publique appartient bien à son propriétaire |
| **Vitesse** | rapide | lent : calculs lourds |
| **Usages** | chiffrer les données | échanger une clé, signer |
| **Exemples** | AES | RSA, Diffie-Hellman |

:::attention Trois idées reçues
L'asymétrique n'est pas plus sûr **par nature** : tout dépend de la longueur de la clé. Il n'a pas remplacé le symétrique, car il est trop lent. Il ne rend pas le partage des clés automatique pour autant : il faut encore vérifier à qui appartient une clé publique donnée — c'est tout l'enjeu des certificats (section 5).
:::

## 2.1.5 En pratique : le chiffrement hybride

L'asymétrique, lent, ne sert qu'à faire passer une petite clé, appelée **clé de session**. Le symétrique, rapide, chiffre ensuite toutes les données avec elle. C'est ainsi que fonctionnent **TLS** et **IPSec**.

```text
Alice tire au hasard une clé de session → la chiffre avec la clé publique RSA du site (clé protégée)
Les données du paiement sont chiffrées avec cette clé de session, en AES (données protégées)
→ le site reçoit les deux, déchiffre la clé de session avec sa clé privée, puis déchiffre les données
```

:::examen Le chiffrement hybride, en une phrase
Un message long et confidentiel est toujours chiffré en symétrique (rapide) ; seule la petite clé de session qui le protège est chiffrée en asymétrique (lent, mais résout le problème du partage de clé). C'est le compromis que retiennent tous les protocoles réels.
:::
