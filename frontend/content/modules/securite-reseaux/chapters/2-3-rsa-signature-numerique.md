## 2.3.1 Une paire de clés, deux usages

La cryptographie **asymétrique** (ou à clé publique) résout le problème du secret partagé vu en 2.1 : chaque utilisateur possède une **paire de clés** mathématiquement liées — une **clé privée**, gardée secrète, et une **clé publique**, diffusée sans restriction.

```bash
openssl genpkey -algorithm RSA -pkeyopt rsa_keygen_bits:2048 -out cle_privee.pem
openssl pkey -in cle_privee.pem -pubout -out cle_publique.pem
```

**RSA** est l'algorithme asymétrique le plus répandu ; 2048 bits est aujourd'hui la taille de clé minimale recommandée.

## 2.3.2 Signer avec la clé privée, vérifier avec la clé publique

Pour **signer** un document, on utilise sa **clé privée** ; n'importe qui peut ensuite **vérifier** cette signature avec la **clé publique** correspondante :

```bash
openssl dgst -sha256 -sign cle_privee.pem -out paiement.sig paiement.txt
openssl dgst -sha256 -verify cle_publique.pem -signature paiement.sig paiement.txt
```

En coulisses, OpenSSL calcule d'abord l'empreinte SHA-256 du fichier (voir 2.2), puis la **chiffre avec la clé privée** : c'est la signature. La vérification consiste à déchiffrer la signature avec la clé publique et à comparer le résultat à l'empreinte recalculée du fichier.

:::retenir Pourquoi la vérification échoue après modification
Si l'on modifie le fichier **après** l'avoir signé (par exemple changer un seul chiffre du montant), son empreinte change, mais la signature, elle, reste celle de l'ancienne empreinte. La vérification compare les deux et **échoue** : c'est exactement ce qui garantit à la fois l'**intégrité** du message et l'**authenticité** de son auteur — seule la personne qui détient la clé privée aurait pu produire une signature valide pour le nouveau contenu.
:::

## 2.3.3 Chiffrer avec la clé publique, déchiffrer avec la clé privée

L'usage est **inversé** quand on veut garder un secret confidentiel plutôt que prouver son origine :

```bash
openssl pkeyutl -encrypt -pubin -inkey cle_publique.pem -in secret.txt -out secret.enc
openssl pkeyutl -decrypt -inkey cle_privee.pem -in secret.enc
```

N'importe qui peut chiffrer un message avec la clé **publique** du destinataire, mais seul celui qui possède la clé **privée** correspondante pourra le déchiffrer.

:::attention Signer et chiffrer : deux opérations symétriquement inversées
- **Signer** : clé privée (l'auteur seul peut produire la signature) → vérifier avec la clé publique (tout le monde peut vérifier).
- **Chiffrer un secret** : clé publique (tout le monde peut chiffrer pour le destinataire) → déchiffrer avec la clé privée (seul le destinataire peut lire).

Dans les deux cas, la **clé privée ne doit jamais quitter la machine de son propriétaire** : elle seule doit rester secrète pour que tout le système conserve sa valeur de preuve.
:::

## 2.3.4 Pourquoi ne pas tout faire en asymétrique

RSA est beaucoup plus lent que AES et mal adapté au chiffrement de gros volumes de données. En pratique, les protocoles réels (TLS, par exemple) combinent les deux : le volume des données est chiffré en **symétrique** (rapide), et seule une petite clé de session est échangée en **asymétrique** — c'est le **chiffrement hybride**, repris en détail au chapitre suivant à propos des certificats.
