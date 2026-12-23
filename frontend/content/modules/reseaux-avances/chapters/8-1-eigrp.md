## 8.1.1 EIGRP : un vecteur de distance « amélioré »

**EIGRP** (*Enhanced Interior Gateway Routing Protocol*) est un protocole Cisco (ouvert à l'IETF depuis 2013, RFC 7868). Il se classe comme **vecteur de distance avancé** (*advanced distance-vector*) : chaque routeur n'a pas la carte complète du réseau comme avec OSPF, mais il connaît, pour chaque route, **toutes les routes de secours possibles** annoncées par ses voisins — pas seulement la meilleure. Cela lui donne une convergence proche de l'état de lien, pour un coût de calcul plus faible.

| | EIGRP |
|---|---|
| Distance administrative | **90** (interne), 170 (externe), 5 (sommaire) |
| Protocole de transport | IP protocole **88**, pas TCP/UDP |
| Multicast | `224.0.0.10` |
| Algorithme | **DUAL** (*Diffusing Update Algorithm*) |
| Mises à jour | **Partielles et déclenchées** (pas périodiques comme RIP) |
| Masques | VLSM/CIDR complet dès l'origine |

:::retenir Vecteur de distance *avancé*, pas état de lien
EIGRP n'envoie jamais de carte du réseau : chaque routeur annonce toujours « voici mes distances », comme RIP. La différence est qu'il garde **toutes** les annonces de ses voisins dans une **table de topologie**, ce qui lui permet de basculer instantanément sur une route de secours sans attendre une nouvelle annonce.
:::

## 8.1.2 La métrique composite

EIGRP calcule un coût combinant plusieurs facteurs, pondérés par des constantes **K1 à K5** :

```
Métrique = 256 × [ (10⁷ / bande passante minimale du chemin, en kb/s) + (Σ délais du chemin, en dizaines de µs) / 10 ]
```

Par défaut, Cisco n'active que **K1 = K3 = 1** (bande passante et délai) ; K2, K4, K5 valent 0 (charge et fiabilité, trop instables pour servir de métrique). Deux règles à retenir :

- La **bande passante** retenue est la **plus faible du chemin** (le maillon le plus lent), pas une somme.
- Le **délai** est **cumulé** sur tous les liens du chemin.

:::exemple Calcul pas à pas
Chemin de 2 liens : lien 1 à 100 000 kb/s / délai 100 µs, lien 2 à 10 000 kb/s / délai 1 000 µs.
Bande passante minimale = 10 000 kb/s → terme bande passante = 10⁷ / 10 000 = 1 000.
Délai cumulé = 100 + 1 000 = 1 100 µs = 110 dizaines de µs → terme délai = 110 / 10 = 11 (le /10 final vient de l'unité « dizaines de µs » déjà appliquée au cumul).
Métrique = 256 × (1 000 + 11) = **258 816**.
:::

:::attention K-values identiques entre voisins
Deux routeurs EIGRP ne forment **pas** de voisinage si leurs valeurs K diffèrent (message `K-value mismatch`). C'est une cause fréquente de panne après une configuration manuelle des K-values.
:::

## 8.1.3 DUAL : successeur et successeur potentiel

Pour chaque route, EIGRP distingue :

- **Distance annoncée (DA)** ou *reported distance* : la métrique du **voisin** vers la destination.
- **Distance faisable (DF)** ou *feasible distance* : la métrique **totale** du routeur local vers la destination via ce voisin (DA du voisin + coût du lien vers lui).

Le **successeur** est le voisin offrant la **plus petite DF** : c'est la route installée dans la table de routage. Un **successeur potentiel** (*feasible successor*, FS) est un autre voisin qui peut servir de secours **instantané**, à condition de respecter la **condition de faisabilité** :

> **DA du voisin candidat < DF du successeur actuel**

Cette règle garantit qu'emprunter ce voisin ne crée jamais de boucle : s'il annonce une distance plus petite que notre meilleure métrique actuelle, c'est qu'il ne peut pas passer par nous pour atteindre la destination.

:::retenir Pourquoi la convergence est si rapide
Si le successeur tombe et qu'il existe un successeur potentiel, EIGRP **bascule immédiatement** dessus (il est déjà dans la table de topologie, validé par la condition de faisabilité) : convergence en quelques millisecondes, sans recalcul ni échange de messages.
:::

### Et s'il n'y a aucun successeur potentiel ?

DUAL passe en **état actif (*active*)** pour la route : il envoie des **requêtes** à tous ses voisins pour chercher un nouveau chemin, et attend leurs **réponses** avant de recalculer. Une route restée trop longtemps en état actif (par défaut 3 minutes) devient une route **SIA** (*Stuck-In-Active*) : signe qu'un voisin en aval ne répond pas, souvent à cause d'un lien asymétrique ou d'une surcharge CPU.

## 8.1.4 Configurer EIGRP (Cisco IOS)

```text
R1(config)# router eigrp 100
R1(config-router)# eigrp router-id 1.1.1.1
R1(config-router)# network 10.10.10.0 0.0.0.255
R1(config-router)# network 10.10.11.0 0.0.0.255
R1(config-router)# passive-interface g0/1
R1(config-router)# no auto-summary
```

- Le **100** après `router eigrp` est l'**Autonomous System number** : contrairement au numéro de processus OSPF, il doit être **identique** sur tous les routeurs du même domaine EIGRP pour former un voisinage.
- `no auto-summary` désactive le résumé automatique aux frontières de classes (A/B/C), indispensable avec des réseaux discontinus en VLSM.
- Comme OSPF, `network` accepte un masque générique ; l'interface correspondante participe au protocole.

### Vérifier EIGRP

```text
show ip eigrp neighbors        ! voisins, temps de disponibilité, file d'attente
show ip route eigrp            ! routes apprises (code D)
show ip eigrp topology         ! table de topologie : successeur et FS
show ip eigrp topology all-links  ! toutes les routes reçues, même rejetées
```

:::examen Ce qui tombe à l'examen
Calculer une métrique composite à partir de bandes passantes et délais donnés ; expliquer DA/DF et la condition de faisabilité sur un schéma à 3 routeurs ; citer l'AD (90), le protocole IP (88) et pourquoi `no auto-summary` est systématique en VLSM.
:::

## 8.1.5 Exercices corrigés

**Exercice 1.** Un chemin EIGRP traverse un lien à 1 000 000 kb/s (délai 10 µs) puis un lien à 1 544 kb/s (délai 20 000 µs). Calculez la métrique composite (K1=K3=1).

<details>
<summary>Voir le corrigé</summary>

Bande passante minimale = 1 544 kb/s → 10⁷ / 1 544 ≈ 6 477.
Délai cumulé = 10 + 20 000 = 20 010 µs = 2 001 dizaines de µs → 2 001 / 10 ≈ 200.
Métrique ≈ 256 × (6 477 + 200) = 256 × 6 677 ≈ **1 709 312**.

</details>

**Exercice 2.** Le routeur R2 a une DF de 300 vers 10.0.5.0/24 via R3 (successeur). R4 annonce une DA de 250 pour la même route. R4 peut-il devenir successeur potentiel ?

<details>
<summary>Voir le corrigé</summary>

Oui : 250 (DA de R4) < 300 (DF actuelle) → condition de faisabilité respectée, R4 devient successeur potentiel et servira de secours instantané si R3 tombe.

</details>

**Exercice 3.** Pourquoi deux routeurs EIGRP ne forment-ils pas de voisinage malgré un lien physique qui fonctionne (ping OK) ?

<details>
<summary>Voir le corrigé</summary>

Causes typiques : AS number différent, valeurs K différentes (`K-value mismatch`), sous-réseau/masque différent sur le lien, authentification incompatible, interface passive sur le lien entre les deux routeurs.

</details>

**Exercice 4.** Que signifie une route marquée SIA (*Stuck-In-Active*) ?

<details>
<summary>Voir le corrigé</summary>

La route est restée en état actif plus longtemps que le délai limite (3 min par défaut) : un voisin interrogé n'a pas répondu à une requête DUAL, souvent à cause d'un lien asymétrique, d'une surcharge ou d'un voisin injoignable.

</details>

**Exercice 5.** Comparez en une phrase OSPF et EIGRP sur la nature des informations échangées.

<details>
<summary>Voir le corrigé</summary>

OSPF échange l'état de chaque lien et construit une carte complète de la zone (SPF/Dijkstra) ; EIGRP échange des distances comme un vecteur de distance classique, mais garde toutes les annonces des voisins pour basculer instantanément sur un successeur potentiel validé par DUAL.

</details>
