Fil rouge de ce chapitre : **Alice paie ses frais d'inscription en ligne**, et l'on cherche à protéger les données de ce paiement à chaque étape — confidentialité, intégrité, authenticité. Les commandes de cette section s'exécutent avec **OpenSSL**, la boîte à outils cryptographique libre présente sur la quasi-totalité des serveurs.

## 2.1.1 Chiffrer et déchiffrer avec une clé partagée

Le **chiffrement symétrique** utilise la **même clé** pour chiffrer et pour déchiffrer. C'est la famille d'algorithmes la plus rapide, utilisée pour protéger le **volume** des données échangées (par opposition à l'asymétrique, plus coûteux, réservé à de petites quantités de données — voir 2.3).

```bash
# Chiffrer un fichier en AES-256, mode CBC, avec une clé dérivée d'un mot de passe
openssl enc -aes-256-cbc -pbkdf2 -in paiement.txt -out paiement.enc

# Déchiffrer avec le même mot de passe
openssl enc -d -aes-256-cbc -pbkdf2 -in paiement.enc -out paiement_clair.txt
```

`-pbkdf2` indique à OpenSSL de dériver la clé AES à partir du mot de passe saisi via une fonction de dérivation de clé robuste (PBKDF2), plutôt qu'une simple conversion directe. Si l'on déchiffre avec un **mauvais mot de passe**, OpenSSL échoue : la clé dérivée est différente, et le résultat n'a aucun sens.

:::attention Le problème du secret partagé
Pour que ce schéma fonctionne, **Alice et le site de l'école doivent connaître le même mot de passe** (ou la même clé) **avant** d'échanger quoi que ce soit. C'est le problème central du chiffrement symétrique : comment transmettre la clé elle-même de façon sûre, sur un réseau qu'on suppose justement non sûr ? C'est ce problème que résout la cryptographie asymétrique, étudiée en 2.3.
:::

## 2.1.2 AES : un standard, plusieurs modes

**AES** (Advanced Encryption Standard) chiffre les données par **blocs** de taille fixe. Comment enchaîner le chiffrement de plusieurs blocs fait l'objet de différents **modes opératoires** : ECB et CBC sont les deux modes les plus simples à comprendre.

- **ECB** (*Electronic Codebook*) : chaque bloc est chiffré **indépendamment**, avec la même clé. Deux blocs clairs identiques produisent donc **deux blocs chiffrés identiques**.
- **CBC** (*Cipher Block Chaining*) : chaque bloc clair est combiné (XOR) avec le bloc **chiffré précédent** avant d'être chiffré, et un **vecteur d'initialisation** (IV) joue ce rôle pour le tout premier bloc. Deux blocs clairs identiques produisent alors des blocs chiffrés **différents**.

```bash
openssl enc -aes-128-ecb -K <clé hexadécimale> -in corps.bin -out corps_ecb.bin
openssl enc -aes-128-cbc -K <clé hexadécimale> -iv <IV hexadécimal> -in corps.bin -out corps_cbc.bin
```

:::retenir Pourquoi on évite ECB
Chiffrer une **image non compressée** (BMP) révèle parfaitement la différence entre les deux modes : en ECB, les zones de couleur uniforme restent **reconnaissables** dans l'image chiffrée (les blocs identiques donnent des blocs identiques), alors qu'en CBC l'image chiffrée ressemble à du bruit uniforme. ECB **fuit la structure** du message clair ; c'est pourquoi ce mode est à proscrire pour des données réelles. On lui préfère CBC avec un IV aléatoire, ou mieux, un mode **authentifié** comme GCM, qui apporte en plus l'intégrité.
:::
