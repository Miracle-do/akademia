## 9.2.1 Rappel : pourquoi STP existe

Un réseau commuté redondant (plusieurs liens entre switchs, pour la tolérance de panne) crée mécaniquement des **boucles de couche 2** : sans TTL comme en IP, une trame de diffusion y circulerait indéfiniment (*broadcast storm*), saturant le réseau en quelques secondes. **STP** (*Spanning Tree Protocol*, IEEE 802.1D) calcule une topologie **sans boucle** en bloquant logiquement certains ports, tout en gardant les liens physiques redondants prêts à prendre le relais en cas de panne.

## 9.2.2 Élection et rôles de ports (802.1D classique)

1. **Élection du pont racine** (*root bridge*) : le switch avec le plus bas **ID de pont** (priorité + adresse MAC) devient la racine de l'arbre.
2. Chaque switch non-racine détermine son **port racine** (*root port*) : celui offrant le **coût le plus bas** vers la racine.
3. Sur chaque segment, un **port désigné** (*designated port*) est élu (coût le plus bas vers la racine côté de ce segment) : il transmet.
4. Tout autre port reste **bloqué** (*blocking*) : il reçoit les BPDU mais ne transmet aucune trame de données.

| Coût STP (802.1D) | Débit |
|---|---|
| 100 | 10 Mb/s |
| 19 | 100 Mb/s |
| 4 | 1 Gb/s |
| 2 | 10 Gb/s |

:::attention Le défaut historique de 802.1D : la lenteur
802.1D passe par les états **Blocking → Listening → Learning → Forwarding**, chacun durant par défaut plusieurs secondes (jusqu'à **50 secondes** au total après un changement de topologie) : largement trop lent pour les réseaux modernes, qui attendent une reconvergence en quelques secondes au pire.
:::

## 9.2.3 RSTP (802.1w) : la même idée, en rapide

**RSTP** (*Rapid Spanning Tree Protocol*) recalcule la topologie en **quelques centaines de millisecondes** au lieu de 50 secondes, grâce à plusieurs mécanismes :

- **Nouveaux rôles de ports** : en plus de racine/désigné/bloqué, RSTP introduit le port **alternatif** (*alternate*, un chemin de secours vers la racine, déjà connu et prêt) et le port **de secours** (*backup*, redondance sur le même segment).
- **États simplifiés** : seulement *Discarding*, *Learning*, *Forwarding* (fusion des anciens états Blocking/Listening/Disabled en un seul *Discarding*).
- **Handshake explicite** (*proposal/agreement*) entre switchs voisins directement connectés, remplaçant l'attente passive des anciens timers.
- **Compatibilité descendante** avec 802.1D : un port RSTP qui détecte un voisin 802.1D classique revient au comportement lent sur ce port précis.

:::retenir RSTP n'est pas un protocole différent, c'est STP en plus rapide
Le vocabulaire (pont racine, port désigné, coûts) reste identique ; ce qui change est la **vitesse de convergence** et quelques rôles de ports supplémentaires qui permettent d'anticiper une bascule au lieu de la découvrir après coup.
:::

### PortFast, BPDU Guard, Root Guard

- **PortFast** : sur un port d'**accès** connecté à un hôte final (PC, imprimante), passe directement en *Forwarding* sans attendre les étapes STP — un hôte final ne crée jamais de boucle, inutile de le faire patienter.
- **BPDU Guard** : désactive **automatiquement** (*err-disable*) un port PortFast qui reçoit un BPDU — signe qu'un switch non autorisé a été branché là où seul un hôte final était attendu. Protection de sécurité de base sur tout port d'accès.
- **Root Guard** : empêche un port désigné de devenir **racine** si un BPDU de priorité supérieure y arrive — protège contre un switch mal configuré (ou malveillant) qui tenterait de s'auto-élire pont racine sur un port où ce n'est pas souhaité.

```text
Switch(config-if)# spanning-tree portfast
Switch(config-if)# spanning-tree bpduguard enable
Switch(config-if)# spanning-tree guard root
```

## 9.2.4 MSTP (802.1s) : plusieurs instances, une seule pour tout regrouper

Avec PVST+ (Cisco, une instance STP **par VLAN**), un réseau à 100 VLAN fait tourner 100 calculs d'arbre distincts : lourd en CPU et en BPDU échangés. **MSTP** (*Multiple Spanning Tree Protocol*) regroupe plusieurs VLAN dans une **instance** commune (un seul calcul d'arbre pour tout le groupe), tout en gardant la possibilité de répartir différents groupes de VLAN sur des chemins différents pour équilibrer la charge.

- Les switchs partageant la **même configuration de région** (nom de région, révision, table VLAN→instance) forment une **région MST** : ils se voient mutuellement comme un pont unique du point de vue des régions voisines.
- **IST** (*Internal Spanning Tree*, instance 0) : calcule la topologie **par défaut**, obligatoire, à laquelle tout VLAN non explicitement assigné appartient.
- **MSTI** (*Multiple Spanning Tree Instances*, numérotées 1, 2...) : instances supplémentaires, chacune avec son propre pont racine possible, pour répartir des groupes de VLAN sur des chemins différents.

```text
Switch(config)# spanning-tree mst configuration
Switch(config-mst)# name REGION-SIEGE
Switch(config-mst)# revision 1
Switch(config-mst)# instance 1 vlan 10,20,30
Switch(config-mst)# instance 2 vlan 40,50,60
```

:::attention Cohérence de région obligatoire
Deux switchs avec un nom de région, un numéro de révision ou une table VLAN→instance **différents** appartiennent à des régions MST **différentes**, même reliés physiquement : chaque région calcule sa propre IST, et les régions se traitent mutuellement comme des ponts uniques. Une faute de frappe sur le nom de région suffit à casser l'équilibrage de charge prévu.
:::

## 9.2.5 Vérifier STP/RSTP/MST

```text
show spanning-tree                  ! topologie, pont racine, rôles de ports (PVST+/RSTP)
show spanning-tree mst              ! vue MST : régions, instances, ponts racines par instance
show spanning-tree interface g0/1 detail   ! rôle et état précis d'un port
```

:::examen Ce qui tombe à l'examen
Dérouler l'élection du pont racine et des ports racine/désignés/bloqués ; expliquer pourquoi RSTP converge en centaines de ms contre 50 s pour 802.1D (rôles alternate/backup, handshake proposal/agreement) ; justifier PortFast + BPDU Guard sur un port d'accès ; expliquer ce qui définit une région MST et pourquoi l'IST (instance 0) est obligatoire.
:::

## 9.2.6 Exercices corrigés

**Exercice 1.** Un port d'accès avec PortFast reçoit soudainement un BPDU. Que se passe-t-il si BPDU Guard est actif, et pourquoi est-ce la bonne réaction ?

<details>
<summary>Voir le corrigé</summary>

Le port passe en **err-disable** (désactivé automatiquement) : recevoir un BPDU sur un port censé ne connecter qu'un hôte final signale qu'un switch (autorisé ou non) y a été branché, ce qui pourrait créer une boucle imprévue ou modifier la topologie STP sans contrôle.

</details>

**Exercice 2.** Pourquoi RSTP peut-il basculer vers un port alternatif en quelques centaines de millisecondes, alors que 802.1D classique reconstruit toute sa topologie en 50 secondes ?

<details>
<summary>Voir le corrigé</summary>

RSTP connaît déjà, via le rôle de port **alternatif**, un chemin de secours valide vers la racine avant même la panne : il n'a pas besoin de redécouvrir la topologie depuis zéro ni de retraverser les anciens états Listening/Learning avec leurs timers.

</details>

**Exercice 3.** Deux switchs reliés physiquement ont des noms de région MST différents. Font-ils partie de la même région MST ?

<details>
<summary>Voir le corrigé</summary>

**Non** : l'appartenance à une région MST exige une correspondance exacte du nom de région, du numéro de révision et de la table VLAN→instance. Un nom différent suffit à les séparer en deux régions distinctes, chacune calculant sa propre IST.

</details>

**Exercice 4.** À quoi sert Root Guard, et en quoi diffère-t-il de BPDU Guard ?

<details>
<summary>Voir le corrigé</summary>

Root Guard empêche un port **désigné** de devenir racine s'il reçoit un BPDU de priorité supérieure (protège la position du vrai pont racine) ; BPDU Guard, lui, désactive un port **PortFast** qui reçoit n'importe quel BPDU (protège un port censé ne connecter qu'un hôte final). Les deux protègent la topologie STP, mais contre des scénarios différents.

</details>
