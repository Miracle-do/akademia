## 9.1.1 Le problème : une passerelle unique, un point de panne unique

Tous les postes d'un LAN pointent vers **une seule** passerelle par défaut. Si ce routeur tombe, **tout le trafic sortant du LAN s'arrête**, même si un second routeur, parfaitement fonctionnel, existe sur le même segment. Les **protocoles de redondance de premier saut** (*FHRP*, *First Hop Redundancy Protocol*) résolvent ce problème : plusieurs routeurs partagent une **adresse IP virtuelle** (et une **adresse MAC virtuelle**), et les postes continuent de pointer vers cette IP virtuelle quoi qu'il arrive à un routeur physique.

| | **HSRP** | **VRRP** | **GLBP** |
|---|---|---|---|
| Origine | Cisco (propriétaire) | Standard IETF (RFC 5798) | Cisco (propriétaire) |
| Priorité par défaut | 100 | 100 | 100 |
| Hello / Hold par défaut | 3 s / 10 s | 1 s / 3 × interval | 3 s / 10 s |
| *Preempt* par défaut | **Désactivé** | **Activé** | Désactivé |
| Modèle | Un seul routeur **actif**, le reste en secours | Un seul routeur **maître**, le reste en secours | **Plusieurs** routeurs actifs simultanément (vrai équilibrage de charge) |
| Adresse MAC virtuelle | `0000.0c07.ac`*XX* (XX = groupe) | `0000.5e00.01`*XX* | `0007.b400.`*XXYY* |
| Multicast utilisé | `224.0.0.2` (v1) / `224.0.0.102` (v2) | `224.0.0.18` | `224.0.0.102` |

:::retenir La vraie différence entre GLBP et les deux autres
HSRP et VRRP n'ont, à tout instant, **qu'un seul routeur qui transmet réellement le trafic** (actif/maître) : le ou les autres restent en secours, sans jamais router eux-mêmes, même s'ils sont physiquement capables de le faire. GLBP fait travailler **tous** les routeurs du groupe en même temps : l'**AVG** (*Active Virtual Gateway*) répond aux requêtes ARP des postes en distribuant **différentes adresses MAC virtuelles** selon les hôtes, désignant ainsi plusieurs **AVF** (*Active Virtual Forwarders*) qui se partagent réellement la charge.
:::

## 9.1.2 HSRP en détail

```text
R1(config)# interface g0/0
R1(config-if)# ip address 10.0.0.1 255.255.255.0
R1(config-if)# standby 1 ip 10.0.0.254
R1(config-if)# standby 1 priority 110
R1(config-if)# standby 1 preempt
```

- `standby 1` : numéro de **groupe** HSRP (permet plusieurs groupes sur une même interface, pour équilibrer manuellement entre VLANs par exemple).
- `standby 1 ip` : adresse **virtuelle**, celle que les postes utilisent comme passerelle.
- **Priorité** la plus haute = routeur **actif** (109 contre 100 par défaut ici rendrait R1 actif).
- `preempt` : sans cette commande, un routeur qui redevient disponible après une panne **ne reprend pas** automatiquement le rôle actif, même avec une priorité plus haute — il reste en secours jusqu'à la prochaine bascule. Un comportement **volontairement prudent** par défaut (éviter un yo-yo de bascules), à activer explicitement si on veut qu'un routeur « maître naturel » reprenne toujours la main.

### Les états HSRP

`Initial` → `Learn` → `Listen` → `Speak` → `Standby` → **`Active`** (un seul routeur par groupe) ou **`Standby`** (le suivant dans l'ordre de priorité).

### HSRPv1 vs HSRPv2

| | HSRPv1 | HSRPv2 |
|---|---|---|
| Groupes | 0 à 255 | 0 à 4095 |
| IPv6 | Non | Oui |
| Multicast | 224.0.0.2 | 224.0.0.102 |
| TTL | 1 | 255 |

## 9.1.3 VRRP : l'équivalent standard

VRRP (RFC 5798) joue le même rôle que HSRP mais en standard **multi-constructeur**, avec deux différences notables :

- **Preempt activé par défaut** (contrairement à HSRP) : le routeur à la priorité la plus haute redevient maître dès qu'il revient, sans configuration supplémentaire.
- **Possibilité d'utiliser l'adresse IP réelle** d'une interface physique comme adresse virtuelle (« *IP owner* », priorité fixée à 255) : ce routeur redevient toujours maître dès qu'il est disponible, par construction.

```text
R1(config-if)# vrrp 1 ip 10.0.0.254
R1(config-if)# vrrp 1 priority 110
```

## 9.1.4 GLBP : la redondance qui fait aussi de l'équilibrage

```text
R1(config-if)# glbp 1 ip 10.0.0.254
R1(config-if)# glbp 1 priority 110
R1(config-if)# glbp 1 load-balancing round-robin
```

- Un seul routeur devient **AVG** (élu comme pour HSRP/VRRP, priorité la plus haute) : il répond aux requêtes **ARP** des postes pour l'IP virtuelle.
- L'AVG attribue, à tour de rôle ou selon un poids, **une des adresses MAC virtuelles** des AVF disponibles (chaque routeur du groupe, actif ou non pour l'AVG, peut être AVF) : des postes différents reçoivent des réponses ARP différentes, et donc **transmettent réellement via des routeurs différents**.
- Modes de répartition : `round-robin` (par défaut, en alternance), `weighted` (proportionnel à un poids configuré, utile si les routeurs n'ont pas la même capacité), `host-dependent` (un hôte donné reste toujours sur le même AVF, utile pour la cohérence de sessions).

:::exemple Pourquoi GLBP peut remplacer un load-balancer dédié pour la sortie LAN
Sans GLBP, deux routeurs identiques redondants avec HSRP n'utilisent, à eux deux, que **la moitié** de leur capacité combinée (un seul actif à la fois). Avec GLBP, les deux routent réellement du trafic en permanence : on obtient à la fois la redondance et l'utilisation complète de la capacité installée, sans matériel de répartition de charge supplémentaire.
:::

:::attention Les FHRP ne remplacent pas un protocole de routage
HSRP/VRRP/GLBP résolvent uniquement le problème de la **passerelle du LAN** (couche accès/distribution). Ils ne remplacent ni OSPF/EIGRP pour router entre réseaux, ni STP pour éviter les boucles de commutation (9.2) : ce sont des briques complémentaires d'une architecture redondante, chacune à son niveau.
:::

:::examen Ce qui tombe à l'examen
Comparer HSRP/VRRP/GLBP (modèle actif/secours vs vrai équilibrage, preempt par défaut) ; expliquer le rôle de `preempt` et pourquoi HSRP le désactive par défaut ; décrire les rôles AVG/AVF de GLBP ; citer les adresses MAC virtuelles de chaque protocole.
:::

## 9.1.5 Exercices corrigés

**Exercice 1.** R1 (priorité 150) et R2 (priorité 100) utilisent HSRP sans `preempt`. R1 tombe, R2 devient actif. R1 revient. Qui est actif maintenant ?

<details>
<summary>Voir le corrigé</summary>

**R2 reste actif.** Sans `preempt`, R1 ne reprend pas automatiquement le rôle actif malgré sa priorité plus haute : il faudrait soit activer `preempt`, soit que R2 tombe à son tour.

</details>

**Exercice 2.** Même scénario, mais en VRRP cette fois, sans configuration supplémentaire sur le preempt. Qui est maître au retour de R1 ?

<details>
<summary>Voir le corrigé</summary>

**R1 redevient maître** : VRRP a le preempt **activé par défaut**, contrairement à HSRP.

</details>

**Exercice 3.** Deux routeurs identiques servent une passerelle redondante à un gros LAN. Le client veut que les deux routeurs transmettent réellement du trafic en permanence, pas seulement un seul avec l'autre en secours passif. Quel protocole choisir ?

<details>
<summary>Voir le corrigé</summary>

**GLBP** : seul protocole des trois à permettre un vrai équilibrage de charge entre plusieurs AVF actifs simultanément, via des adresses MAC virtuelles différentes distribuées par l'AVG.

</details>

**Exercice 4.** Pourquoi une adresse IP physique utilisée comme adresse virtuelle VRRP (« IP owner ») a-t-elle toujours la priorité 255 ?

<details>
<summary>Voir le corrigé</summary>

Parce que ce routeur est le propriétaire légitime de cette adresse : il doit systématiquement redevenir maître dès qu'il est disponible, d'où la priorité maximale réservée à ce cas précis.

</details>
