## 2.5.1 Le vrai point faible : la distribution des clés

Deux parties doivent partager la même clé sans que personne d'autre ne la voie, et en changer souvent pour limiter les dégâts si une clé est découverte. La solidité d'un système cryptographique dépend donc autant de la façon dont on **distribue** les clés que de l'algorithme lui-même.

| Comment A et B obtiennent la clé | Commentaire |
|---|---|
| A choisit la clé et la remet en main propre à B | impossible à grande échelle, avec des milliers de machines |
| Un tiers choisit la clé et la remet en main propre à A et B | même problème |
| A envoie la nouvelle clé chiffrée avec l'ancienne | si un attaquant obtient une clé, il obtient toutes les suivantes |
| Un tiers de confiance, relié à A et à B par des liaisons chiffrées, leur envoie la clé | solution retenue pour les réseaux étendus |

### Clé de session, clé permanente, centre de distribution

- **Clé de session** : utilisée pour une seule session entre deux machines, puis détruite à la fin de la session.
- **Clé permanente** : partagée durablement entre une machine et le centre de distribution ; elle ne sert qu'à transmettre les clés de session.
- **Centre de distribution de clés (KDC)** : il décide quelles machines ont le droit de communiquer. Quand c'est permis, il fournit aux deux une clé de session à usage unique. **Kerberos** fonctionne sur ce principe.

Et avec la clé publique ? Le chiffrement asymétrique règle le partage des clés **secrètes** (chiffrement hybride, Diffie-Hellman), mais il faut alors distribuer les clés **publiques** de façon sûre : c'est le rôle des certificats et de la PKI, ci-dessous.

## 2.5.2 Le problème : à qui appartient cette clé publique ?

:::attention Une attaque bien réelle
Bob commande une pizza à Alice par Internet et signe son message. Trudy envoie une fausse commande au nom de Bob, signée avec sa **propre** clé privée, et y joint sa clé publique en la présentant comme celle de Bob. Alice vérifie la signature : elle est valide (Trudy a bien signé avec sa propre clé). Bob reçoit une pizza qu'il n'a pas commandée.
:::

Une **signature ne prouve rien si l'on n'est pas sûr que la clé publique utilisée appartient bien à la personne annoncée**. La solution : une **autorité de confiance** vérifie l'identité, puis délivre un certificat qui lie la clé publique à cette identité.

## 2.5.3 Le certificat : une carte d'identité numérique

**Image** : une carte d'identité — on fait confiance à la carte parce qu'on fait confiance à l'État qui l'a délivrée.

Champs d'un certificat (format standard **X.509**, utilisé par TLS et IPSec) : version, numéro de série, algorithme de signature, émetteur (autorité), période de validité, titulaire, clé publique du titulaire, extensions, **signature de l'autorité**.

- L'**autorité de certification (AC)** joue le rôle de l'État : elle signe le certificat avec sa clé privée.
- Un certificat volé ou compromis est **révoqué** et inscrit sur une **liste de révocation (CRL)**.

## 2.5.4 L'infrastructure à clé publique (PKI)

Ensemble du matériel, des logiciels, des personnes, des règles et des procédures qui permettent de créer, gérer, distribuer et révoquer des certificats.

- **Titulaire** : personne, serveur ou routeur qui possède le certificat.
- **Autorité de certification (AC)** : émet les certificats et les listes de révocation.
- **Autorité d'enregistrement (AE)** : vérifie les demandes et enregistre les titulaires.
- **Dépôt** : lieu où l'on publie certificats et listes de révocation.

```text
AC racine → signe → AC intermédiaire → signe → Certificat du site
```

C'est la **chaîne de certificats** : on remonte jusqu'à une AC racine à laquelle on fait confiance (celles intégrées par défaut dans les navigateurs).

:::examen Questions de synthèse
Quels sont les éléments essentiels d'un chiffrement symétrique ? Quelle est la différence entre un chiffrement par blocs et un chiffrement par flot ? Quelles propriétés une fonction de hachage doit-elle avoir pour servir à l'authentification des messages ? Citez et définissez trois usages d'un cryptosystème à clé publique. Quelle est la différence entre une clé privée et une clé secrète ? Qu'est-ce qu'une chaîne de certificats ? Comment un certificat X.509 est-il révoqué ?
:::
