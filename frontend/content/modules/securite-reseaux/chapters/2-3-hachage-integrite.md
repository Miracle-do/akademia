## 2.3.1 L'empreinte digitale d'un message

Une **fonction de hachage** calcule l'**empreinte digitale** d'un message : une petite valeur de **taille fixe** qui l'identifie. On ne peut pas reconstruire le message à partir de son empreinte.

:::exemple Un seul chiffre change, tout change
```text
Montant : 150000 FCFA
4843d2b0fe74d844d5ae8c519e2992d5dbc9c12e57541946085dc1b752177059

Montant : 150001 FCFA
7216fbe0567b96f1f7fc81f6c16fe2b582b2e4f12bd4e58fc87c1eaaed68ba29
```
Un seul chiffre change, et l'empreinte change complètement. Si l'empreinte reçue ne correspond pas à celle calculée, le message a été modifié.
:::

## 2.3.2 Les qualités d'une bonne fonction de hachage

| Propriété | En clair |
|---|---|
| **Taille fixe** | un message de 10 lettres ou un film de 2 Go donnent une empreinte de même longueur |
| **Rapide à calculer** | on obtient l'empreinte en un instant |
| **Sens unique** | à partir de l'empreinte, on ne retrouve pas le message |
| **Résistance à la seconde préimage** | on vous donne un message : vous ne pouvez pas en fabriquer un autre qui a la même empreinte |
| **Résistance aux collisions** | même en choisissant librement les deux messages, vous ne pouvez pas en trouver deux de même empreinte |

### MD5, SHA-1, SHA-2 : lesquels utiliser ?

| Algorithme | Empreinte | Statut |
|---|---|---|
| **MD5** | 128 bits | à proscrire dès que la résistance aux collisions est nécessaire, notamment pour les signatures |
| **SHA-1** | 160 bits | collisions connues ; retrait programmé par le NIST au plus tard le 31 décembre 2030 |
| **SHA-2** (SHA-256, SHA-384, SHA-512) | 224 à 512 bits | **recommandé** |
| **SHA-3** | 224 à 512 bits | recommandé, conception différente de SHA-2 |

:::attention Attention aux ouvrages anciens
Certains manuels présentent encore MD5 et SHA-1 comme sûrs. Ce n'est plus le cas : utilisez SHA-256 ou une famille plus récente.
:::

## 2.3.3 Le MAC : une empreinte que l'attaquant ne peut pas refaire

Une empreinte seule ne suffit pas : un attaquant qui modifie un message peut tout aussi bien **recalculer l'empreinte** et remplacer les deux à la fois.

**Principe du MAC** (*Message Authentication Code*) : Alice et le site partagent un **secret s**. Alice calcule l'empreinte du **message suivi du secret**, notée H(m‖s) : c'est le MAC. Elle envoie le message et le MAC. Le site refait le même calcul : même résultat, le message est intact et vient bien d'Alice. **Sans le secret**, l'attaquant ne peut pas fabriquer un MAC valide. La version normalisée du MAC par hachage s'appelle **HMAC**.

## 2.3.4 La signature numérique

**Image** : le cachet et la signature au bas d'un document officiel — ils prouvent qui l'a émis, et qu'il n'a pas été falsifié.

```text
Reçu de paiement → empreinte SHA-256 → chiffrée avec la clé privée du site → Signature
```

**Vérification par Alice** : elle déchiffre la signature avec la **clé publique** du site, calcule elle-même l'empreinte du reçu, et compare. Égalité : le reçu est authentique et intact. Le site ne peut pas nier l'avoir émis, puisqu'il est seul à détenir sa clé privée : c'est la **non-répudiation**.

:::examen Trois usages d'un cryptosystème à clé publique
(1) **Confidentialité** : chiffrer avec la clé publique du destinataire, pour que lui seul puisse lire. (2) **Signature/authentification** : chiffrer (signer) avec sa propre clé privée, pour que tous puissent vérifier que le message vient bien de vous. (3) **Échange de clé** : utiliser Diffie-Hellman ou RSA pour transmettre en sécurité une clé de session symétrique, qui chiffrera ensuite le gros du trafic — c'est le chiffrement hybride (section 1).
:::
