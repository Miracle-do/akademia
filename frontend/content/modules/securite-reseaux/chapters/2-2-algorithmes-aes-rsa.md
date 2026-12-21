## 2.2.1 AES, le standard symétrique

**Pourquoi pas DES ?** DES, publié en 1977, utilise une clé de **56 bits**. Un ordinateur moderne peut aujourd'hui essayer toutes les clés possibles — c'est la **recherche exhaustive** (*brute force*). DES n'est plus sûr.

**AES** (Advanced Encryption Standard) l'a remplacé :

- Adopté par le NIST en 2001 (concours public FIPS 197), conçu par les Belges **Joan Daemen et Vincent Rijmen**.
- Clés de **128, 192 ou 256 bits** : la recherche exhaustive est hors de portée.
- **Chiffrement par blocs** de 128 bits : le message est découpé en morceaux de taille fixe. (D'autres algorithmes chiffrent **en flot** : ils traitent les données en continu, un élément à la fois, au lieu de les découper en blocs.)

### Enchaîner les blocs : les modes de chiffrement

- **ECB** (*Electronic Codebook*) : chaque bloc est chiffré seul. Deux blocs clairs identiques donnent le même résultat chiffré : on devine la structure du message.
- **CBC** (*Cipher Block Chaining*) : chaque bloc est mélangé au bloc chiffré précédent avant d'être chiffré. Le premier bloc est mélangé à une valeur aléatoire, le **vecteur d'initialisation (IV)**. Deux blocs clairs identiques donnent alors des résultats différents.

:::attention ECB révèle la structure du message
Vous le verrez en TP sur une image : en ECB, ses contours restent visibles dans l'image chiffrée, parce que de larges zones de couleur uniforme (donc des blocs identiques) produisent des blocs chiffrés identiques. **CBC** est le choix à privilégier.
:::

## 2.2.2 RSA, la recette

Proposé en 1977 par **Rivest, Shamir et Adleman**. Sa sécurité repose sur une difficulté mathématique : il est facile de multiplier deux grands nombres premiers, mais très difficile de retrouver ces deux nombres à partir de leur seul produit.

| Étape | Calcul |
|---|---|
| 1 | choisir deux nombres premiers **p** et **q** |
| 2 | calculer **n = p × q** |
| 3 | calculer **φ(n) = (p − 1)(q − 1)** |
| 4 | choisir **e**, sans diviseur commun avec φ(n) |
| 5 | trouver **d** tel que (d × e) mod φ(n) = 1 |

Clé publique : **(e, n)**. Clé privée : **(d, n)**.

- Chiffrer : **C = Mᵉ mod n**
- Déchiffrer : **M = Cᵈ mod n**

« a mod n » désigne le reste de la division de a par n. En pratique, **n fait au moins 2048 bits**.

:::exemple RSA, un exemple pas à pas
Création des clés : p = 17, q = 11 → n = 17 × 11 = 187 ; φ(n) = 16 × 10 = 160 ; e = 7 ; d = 23 (car 23 × 7 = 161 = 1 × 160 + 1). Clé publique (7, 187), clé privée (23, 187).

Utilisation : Alice veut envoyer M = 88. Elle chiffre avec la clé publique : C = 88⁷ mod 187 = 11. Le site déchiffre avec sa clé privée : M = 11²³ mod 187 = 88. ✔

**À retenir** : avec de vrais nombres de 2048 bits, retrouver p et q à partir de n est hors de portée.
:::

## 2.2.3 Diffie-Hellman : se mettre d'accord sur une clé

Deux parties calculent la **même clé secrète** sans jamais la transmettre. Elles partagent deux nombres publics : un nombre premier **q** et un nombre **α**.

:::exemple Échange Diffie-Hellman
q = 353, α = 3. A choisit en secret 97 et publie 3⁹⁷ mod 353 = 40. B choisit en secret 233 et publie 3²³³ mod 353 = 248. A calcule 248⁹⁷ mod 353 = 160. B calcule 40²³³ mod 353 = 160. Les deux obtiennent **160**, sans jamais l'avoir transmis : l'attaquant voit passer 40 et 248, mais ne peut pas en déduire 160 si les nombres sont assez grands.
:::

:::attention L'attaque de l'homme du milieu
Diffie-Hellman seul ne vérifie l'identité d'aucun participant : un attaquant peut s'intercaler entre A et B, établir une clé différente avec chacun d'eux, et relayer les messages. A et B croient alors parler directement l'un à l'autre. C'est pourquoi, en pratique, Diffie-Hellman doit toujours être associé à des **signatures et des certificats** (sections 3 et 5), qui authentifient les participants.
:::
