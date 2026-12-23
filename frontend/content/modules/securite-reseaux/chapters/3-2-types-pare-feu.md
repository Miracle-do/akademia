## 3.2.1 Pare-feu matériels et logiciels

| Forme | Description | Usage typique |
|---|---|---|
| **Boîtier dédié (matériel)** | machine autonome dont c'est la seule fonction | entrée du réseau d'une organisation |
| **Module de routeur ou de commutateur** | fonction de filtrage ajoutée à un équipement réseau | petits sites, séparation de sous-réseaux |
| **Pare-feu d'hôte (logiciel)** | module logiciel qui protège une seule machine, un serveur | règles adaptées à chaque serveur |
| **Pare-feu personnel (logiciel)** | logiciel sur un ordinateur personnel ; fourni avec de nombreux systèmes d'exploitation | refuser les accès distants non autorisés |

Le **pare-feu d'hôte** protège la machine quelle que soit la topologie, y compris contre une attaque venue de l'intérieur. Associé à un pare-feu réseau, il ajoute une couche de défense.

## 3.2.2 Les pare-feu de nouvelle génération (NGFW)

**Origine** : catégorie définie par le cabinet Gartner en 2009. Constat : un pare-feu qui ne raisonne qu'en adresses, ports et protocoles ne distingue pas les applications qui utilisent les mêmes ports — par exemple les ports web 80 et 443.

**Ce qu'un NGFW ajoute au pare-feu à état** :

- la reconnaissance et le contrôle des **applications**, quel que soit le port utilisé ;
- un **système de prévention d'intrusion intégré** (IPS, voir chapitre 4) ;
- la prise en compte de l'**identité de l'utilisateur**, et non plus seulement de son adresse IP.
