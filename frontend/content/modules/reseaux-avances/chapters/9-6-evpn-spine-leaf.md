## 9.6.1 EVPN : donner un plan de contrôle à VXLAN

VXLAN seul (9.5) n'est qu'un **plan de données** : il sait encapsuler et transporter des trames, mais la découverte des adresses MAC/IP distantes repose, sans aide supplémentaire, sur l'inondation (multicast ou ingress replication) — exactement comme l'apprentissage MAC d'un switch classique, à l'échelle d'un data center entier.

**EVPN** (*Ethernet VPN*, RFC 7432, étendu pour VXLAN par RFC 8365) ajoute un **plan de contrôle** : les VTEP s'échangent, via **BGP** (avec une famille d'adresses dédiée, *EVPN AFI/SAFI*), les correspondances **adresse MAC ↔ VTEP** et **adresse IP ↔ MAC** directement, **sans attendre une trame de données** pour les apprendre.

:::retenir BGP comme protocole d'apprentissage MAC, pas seulement de routage IP
C'est le changement conceptuel clé d'EVPN : BGP, habituellement associé au routage de préfixes IP entre AS (8.3-8.4), sert ici à annoncer **des adresses MAC individuelles** comme s'il s'agissait de préfixes à router. Chaque VTEP connaît ainsi, par avance, la localisation de chaque MAC du réseau, sans inondation nécessaire pour l'apprentissage initial (le BUM traffic résiduel, pour l'ARP par exemple, est fortement réduit par la suppression ARP locale au VTEP, *ARP suppression*).
:::

### Les routes EVPN essentielles

| Type de route EVPN | Contenu annoncé |
|---|---|
| **Type 2** | Correspondance adresse MAC (et IP associée) ↔ VTEP d'origine |
| **Type 3** | Appartenance d'un VTEP à un VNI donné (pour construire la liste de réplication du BUM traffic) |
| **Type 5** | Préfixe IP pur, pour router entre VNI/sous-réseaux différents (routage inter-VXLAN) |

## 9.6.2 Architecture spine-leaf : le câblage moderne des data centers

Les architectures classiques à **trois couches** (cœur/distribution/accès, vues en 4.x) supposent un trafic majoritairement **Nord-Sud** (entre le LAN et l'extérieur). Dans un data center moderne, le trafic dominant est **Est-Ouest** (entre serveurs, pour les bases de données distribuées, la réplication, les microservices) : une architecture différente s'impose.

```
        [Spine 1]      [Spine 2]
         /  |  \         /  |  \
        /   |   \       /   |   \
   [Leaf1][Leaf2][Leaf3][Leaf4] ...
     |||    |||    |||    |||
   serveurs serveurs serveurs serveurs
```

- **Leaf** (feuille) : switch d'accès, connecté directement aux serveurs. Chaque leaf est relié à **tous** les spines.
- **Spine** (colonne vertébrale) : switch d'interconnexion, relié à **tous** les leafs, jamais directement à un serveur ni à un autre spine.
- **Chaque chemin serveur → serveur traverse exactement 2 sauts** (leaf source → spine → leaf destination), quelle que soit la taille du data center : une latence **prévisible et constante**, contrairement à une architecture à trois couches où la distance entre deux points varie selon leur position.

:::exemple Pourquoi on ajoute de la capacité en ajoutant des spines, pas en remplaçant les switchs existants
Pour augmenter la bande passante disponible entre leafs, il suffit d'ajouter un **spine supplémentaire** et d'y relier chaque leaf : la capacité croît **linéairement** sans toucher au câblage existant ni interrompre le service — une propriété recherchée dans un data center qui doit grandir sans interruption de production.
:::

### Le rôle du routage pur (sans STP) dans un spine-leaf

Un spine-leaf moderne utilise presque toujours du **routage IP pur** entre leaf et spine (souvent eBGP avec un AS différent par switch, ou un IGP comme OSPF) plutôt que de la commutation L2 avec STP : tous les liens sont **actifs simultanément** (équilibrage **ECMP**, *Equal-Cost Multi-Path*, entre les deux spines ou plus), contrairement à STP qui bloquerait systématiquement les liens redondants. VXLAN/EVPN (9.5-9.6.1) tourne **par-dessus** cet underlay purement routé, pour offrir malgré tout l'illusion d'un réseau de couche 2 là où les applications en ont besoin.

:::attention Pourquoi pas simplement du L2 partout avec RSTP/MSTP ?
RSTP et MSTP (9.2), même rapides, **bloquent toujours des liens redondants** par construction (un seul chemin actif à la fois entre deux points) : inadapté à un data center qui veut utiliser 100 % de sa capacité câblée en permanence. Le routage IP avec ECMP entre spine et leaf, combiné à VXLAN/EVPN pour l'overlay L2, est la réponse moderne à ce compromis.
:::

:::examen Ce qui tombe à l'examen
Expliquer ce qu'EVPN ajoute à VXLAN (plan de contrôle BGP, apprentissage MAC sans inondation) ; citer les routes Type 2/3/5 et leur rôle ; décrire l'architecture spine-leaf (chaque leaf relié à tous les spines, 2 sauts constants) ; justifier pourquoi un spine-leaf utilise du routage IP + ECMP plutôt que STP entre leaf et spine.
:::

## 9.6.3 Exercices corrigés

**Exercice 1.** Pourquoi dit-on qu'EVPN utilise BGP « comme protocole d'apprentissage MAC » ?

<details>
<summary>Voir le corrigé</summary>

Parce que les VTEP s'échangent, via une famille d'adresses EVPN dédiée en BGP, les correspondances adresse MAC ↔ VTEP directement par annonce, sans attendre qu'une trame de données circule pour les apprendre par inondation — un rôle habituellement tenu par l'apprentissage MAC passif d'un switch.

</details>

**Exercice 2.** Quelle route EVPN annonce qu'un VTEP participe à un VNI donné, utile pour construire la liste de réplication du BUM traffic ?

<details>
<summary>Voir le corrigé</summary>

La route **Type 3**.

</details>

**Exercice 3.** Dans une architecture spine-leaf à 4 leafs et 2 spines, combien de sauts sépare le serveur d'un leaf 1 du serveur d'un leaf 3 ?

<details>
<summary>Voir le corrigé</summary>

**2 sauts** : leaf 1 → un spine → leaf 3, quel que soit le nombre total de leafs dans le data center — c'est la propriété centrale du spine-leaf (latence constante et prévisible).

</details>

**Exercice 4.** Pourquoi une architecture spine-leaf évite-t-elle en général STP/RSTP entre leaf et spine ?

<details>
<summary>Voir le corrigé</summary>

STP/RSTP bloqueraient systématiquement les liens redondants vers les différents spines (un seul chemin actif à la fois) ; un routage IP pur avec ECMP permet au contraire d'utiliser **tous** les liens vers tous les spines simultanément, exploitant toute la capacité câblée.

</details>
