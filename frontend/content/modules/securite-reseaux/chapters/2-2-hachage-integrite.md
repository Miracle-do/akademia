## 2.2.1 Une empreinte, pas un chiffrement

Une **fonction de hachage** ne chiffre rien et ne se déchiffre pas : elle prend une donnée de taille quelconque et produit une **empreinte** (ou *haché*, *condensat*) de taille **fixe**. La même entrée donne toujours la même empreinte ; la moindre modification de l'entrée, même d'un seul caractère, change complètement l'empreinte produite.

```bash
md5sum paiement.txt
sha256sum paiement.txt
```

**MD5** produit une empreinte de **128 bits** (32 caractères hexadécimaux) ; **SHA-256** produit une empreinte de **256 bits** (64 caractères hexadécimaux).

:::attention MD5 est obsolète pour la sécurité
MD5 reste rapide et répandu, mais des **collisions** (deux messages différents produisant la même empreinte) sont connues depuis 2004 et faciles à construire aujourd'hui. Il ne doit plus être utilisé pour des usages de sécurité (intégrité d'un fichier sensible, mot de passe, signature) — seulement pour des usages non sensibles comme une simple somme de contrôle contre la corruption accidentelle. **SHA-256** est aujourd'hui le standard recommandé.
:::

## 2.2.2 Vérifier l'intégrité d'un fichier

```bash
sha256sum paiement.txt > empreintes.txt
sha256sum -c empreintes.txt   # Vérifie que le fichier n'a pas changé
```

Si l'on modifie ne serait-ce qu'un seul chiffre du fichier (par exemple le montant d'un paiement), puis que l'on recalcule son empreinte, le résultat est **totalement différent** de l'empreinte enregistrée : la vérification échoue immédiatement, et signale que le fichier a été altéré.

:::retenir La propriété d'avalanche
Un seul bit modifié dans le fichier d'entrée suffit à changer radicalement l'empreinte de sortie : c'est l'**effet d'avalanche**, une propriété exigée de toute fonction de hachage cryptographique. C'est elle qui rend le hachage utile pour détecter la moindre altération d'un fichier, aussi minime soit-elle.
:::

## 2.2.3 À quoi sert le hachage en pratique

- **Contrôler l'intégrité** d'un fichier téléchargé : les éditeurs de logiciels publient souvent l'empreinte SHA-256 de leurs fichiers à côté du lien de téléchargement, pour que chacun puisse vérifier que le fichier reçu n'a pas été corrompu ou altéré en chemin.
- **Signer un message** : on signe l'empreinte du message plutôt que le message entier (voir 2.3), ce qui est beaucoup plus rapide.
- **Stocker des mots de passe** : le serveur ne conserve jamais le mot de passe en clair, seulement son empreinte (accompagnée d'un sel).

:::examen Un attaquant peut-il simplement recalculer l'empreinte ?
Un attaquant qui modifie un fichier **peut** recalculer lui-même son empreinte SHA-256 et la republier — le hachage seul ne garantit donc l'intégrité que si l'empreinte de référence est elle-même protégée (transmise par un canal de confiance, ou mieux, signée numériquement). C'est précisément le rôle de la **signature numérique**, étudiée dans la section suivante : elle empêche un attaquant de forger une nouvelle empreinte valide sans posséder la clé privée du signataire.
:::
