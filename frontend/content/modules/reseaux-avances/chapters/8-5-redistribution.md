## 8.5.1 Pourquoi redistribuer ?

Un réseau d'entreprise mélange rarement un seul protocole : une fusion d'entreprises, un rachat, ou une migration progressive OSPF → EIGRP laisse coexister **plusieurs domaines de routage**. La **redistribution** injecte les routes apprises par un protocole dans un autre, à la frontière entre les deux domaines (un routeur **ASBR** côté OSPF, ou simplement un routeur frontière côté EIGRP/IS-IS).

:::attention Ce que la redistribution ne fait pas
Elle ne fusionne **pas** les deux protocoles en un seul domaine de routage cohérent : chaque domaine garde son propre calcul (SPF pour OSPF, DUAL pour EIGRP...). La redistribution ne fait que **copier des routes** d'une table vers l'autre, à un instant donné, converties avec une métrique **par défaut arbitraire** côté destination.
:::

## 8.5.2 La distance administrative tranche entre protocoles

Quand plusieurs protocoles annoncent une route vers le **même préfixe**, un routeur ne compare **jamais** leurs métriques entre eux (un coût OSPF et une métrique composite EIGRP ne sont pas comparables) : il utilise la **distance administrative (AD)**, qui exprime la fiabilité relative de la source.

| Source | AD |
|---|---|
| Connectée directement | 0 |
| Statique | 1 |
| **eBGP** | 20 |
| **EIGRP** interne | 90 |
| **IGRP** | 100 |
| **OSPF** | 110 |
| **IS-IS** | 115 |
| **RIP** | 120 |
| EIGRP externe | 170 |
| **iBGP** | 200 |
| Inconnue (route absente) | 255 (jamais utilisée) |

:::retenir Plus bas = plus fiable
Entre deux routes vers **exactement le même préfixe** apprises par deux protocoles différents, celle avec l'AD la **plus basse** est installée dans la table de routage — l'autre reste connue du protocole mais n'est **pas** utilisée tant que la première existe.
:::

## 8.5.3 Configurer la redistribution

```text
! Sur le routeur frontière OSPF ↔ EIGRP
router ospf 1
 redistribute eigrp 100 metric 20 metric-type 1 subnets

router eigrp 100
 redistribute ospf 1 metric 10000 100 255 1 1500
```

- **Vers OSPF** : il faut fournir un **coût** (`metric`), un **type** (`metric-type 1` E1, recalcule le coût interne en l'ajoutant au coût externe ; `metric-type 2` E2, garde le coût externe tel quel — c'est le défaut) et le mot **`subnets`**, sinon seules les routes classful sont redistribuées (comme pour `redistribute connected`, voir 4.2).
- **Vers EIGRP** : la métrique composite doit être fournie **manuellement**, sous la forme `bande passante délai charge fiabilité MTU` (ici : 10 000 kb/s, 100 dizaines de µs, charge 255/255, fiabilité 1/255 et MTU 1500) — EIGRP ne peut pas déduire ces valeurs d'un protocole externe.
- Une route redistribuée devient **externe** côté destination (code `O E2` dans OSPF, `D EX` dans EIGRP, AD plus haute que les routes internes natives).

## 8.5.4 Le risque de boucle de redistribution

Si la redistribution se fait **dans les deux sens** sur **deux routeurs frontières différents**, une route peut repartir d'un domaine, traverser l'autre, et **revenir** dans le premier domaine avec une métrique qui paraît meilleure que l'originale — créant une boucle ou un chemin sous-optimal.

:::exemple Scénario classique à deux ASBR
R1 et R2 redistribuent tous deux entre OSPF et EIGRP. Une route native EIGRP traverse R1 vers OSPF, puis R2 la réinjecte vers EIGRP avec une métrique par défaut qui peut sembler meilleure que la route EIGRP d'origine côté de certains routeurs internes : ceux-ci préfèrent alors le chemin détourné (via OSPF) plutôt que le chemin EIGRP natif, plus court.
:::

**Parades courantes :**

- **Filtrer avec un `route-map` et `distribute-list`** à la redistribution, pour exclure les routes qui ne doivent repasser que dans un sens.
- **Marquer les routes** (`set tag` dans une route-map) au moment de la première redistribution, puis **refuser** toute route portant ce tag lors d'une redistribution ultérieure dans le même protocole — technique standard pour éviter qu'une route ne « fasse le tour ».
- **Centraliser la redistribution sur un seul routeur** chaque fois que c'est possible : élimine le problème à la source.

```text
route-map VERS-OSPF permit 10
 match tag 100
 set metric-type type-1
route-map DEPUIS-OSPF deny 10
 match tag 100
route-map DEPUIS-OSPF permit 20
!
router eigrp 100
 redistribute ospf 1 metric 10000 100 255 1 1500 route-map DEPUIS-OSPF
```

## 8.5.5 Résumé de routes au-delà d'un protocole unique

Le résumé (8.2.3 du module de base, VLSM) s'applique aussi **à la frontière de redistribution** : résumer les routes OSPF avant de les injecter dans EIGRP réduit le nombre d'entrées et masque l'instabilité d'un sous-réseau derrière un résumé qui reste stable.

```text
router ospf 1
 area 1 range 10.1.0.0 255.255.0.0      ! résumé entre zones OSPF (ABR)
router eigrp 100
 summary-address 10.1.0.0 255.255.0.0 g0/1   ! résumé sur une interface EIGRP
```

:::examen Ce qui tombe à l'examen
Écrire une redistribution OSPF ↔ EIGRP complète avec les bons paramètres (`subnets`, métrique à 5 valeurs) ; expliquer pourquoi l'AD tranche entre protocoles plutôt que leurs métriques ; décrire le mécanisme de marquage par tag pour éviter une boucle de redistribution à deux ASBR.
:::

## 8.5.6 Exercices corrigés

**Exercice 1.** Un routeur reçoit la même route `10.5.0.0/16` par OSPF (coût 20) et par EIGRP (métrique composite 2 816 000). Laquelle installe-t-il dans sa table de routage, et sur quel critère ?

<details>
<summary>Voir le corrigé</summary>

La route **EIGRP** : les métriques ne sont **pas comparables** entre protocoles différents, seule l'**AD** compte ici (EIGRP interne = 90 < OSPF = 110).

</details>

**Exercice 2.** Pourquoi une redistribution `redistribute ospf 1` dans EIGRP, sans préciser de métrique, échoue-t-elle à démarrer correctement ?

<details>
<summary>Voir le corrigé</summary>

EIGRP a besoin d'une métrique composite complète (bande passante, délai, charge, fiabilité, MTU) qu'il ne peut pas déduire d'OSPF : il faut la fournir explicitement après `metric`, sinon la redistribution reste inactive ou utilise une valeur par défaut non documentée selon la plateforme.

</details>

**Exercice 3.** Deux routeurs frontières redistribuent OSPF ↔ EIGRP dans les deux sens. Quelle technique évite qu'une route EIGRP native ne revienne via OSPF avec une métrique qui semble meilleure ?

<details>
<summary>Voir le corrigé</summary>

Marquer la route avec un **tag** lors de sa première redistribution (`set tag`), puis **refuser** par `route-map`/`distribute-list` toute route portant ce tag lors d'une redistribution ultérieure dans le même protocole d'origine.

</details>

**Exercice 4.** Quel est l'intérêt de résumer les routes à la frontière de redistribution plutôt que de les redistribuer une par une ?

<details>
<summary>Voir le corrigé</summary>

Réduit le nombre d'entrées injectées dans l'autre domaine et **stabilise** la vue : l'instabilité (flapping) d'un sous-réseau précis derrière le résumé n'est plus visible de l'autre côté tant que le résumé lui-même reste valide.

</details>
