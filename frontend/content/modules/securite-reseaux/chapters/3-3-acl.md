## 3.3.1 Définition

**Image** : la liste des personnes autorisées que le vigile a sous les yeux, lue de haut en bas.

Sur un routeur, les règles du pare-feu sont rangées dans des **listes de contrôle d'accès (ACL)**. Chaque interface a sa propre liste. Chaque paquet qui traverse l'interface est comparé aux règles dans l'ordre, et la **première qui correspond** s'applique.

**Deux conséquences pratiques** :

- **L'ordre des règles compte** : une règle générale placée trop haut masque les suivantes.
- **La dernière règle rejette tout** ce qui n'a pas été autorisé.

## 3.3.2 Exemple : n'autoriser que le web et le DNS

ACL sur l'interface qui relie le réseau 222.22.0.0/16 à son fournisseur d'accès.

| Action | Source | Destination | Protocole | Port src | Port dest | Bit ACK |
|---|---|---|---|---|---|---|
| autoriser | 222.22/16 | extérieur | TCP | > 1023 | 80 | tous |
| autoriser | extérieur | 222.22/16 | TCP | 80 | > 1023 | ACK |
| autoriser | 222.22/16 | extérieur | UDP | > 1023 | 53 | – |
| autoriser | extérieur | 222.22/16 | UDP | 53 | > 1023 | – |
| rejeter | tout | tout | tout | tout | tout | tout |

- **Règles 1 et 2** : les internes peuvent naviguer sur le web. Une connexion ouverte depuis l'extérieur est bloquée, car son premier segment n'a pas le bit **ACK**.
- **Règles 3 et 4** : le DNS fonctionne dans les deux sens.
- **Limite** : un attaquant peut fabriquer un paquet avec ACK positionné et port source 80. Seul un pare-feu **à état**, qui vérifie la table des connexions, l'arrête (voir 3.1.6).
