## 8.2.1 IS-IS : l'état de lien des opérateurs

**IS-IS** (*Intermediate System to Intermediate System*, ISO/IEC 10589) est, comme OSPF, un protocole à **état de lien** utilisant **Dijkstra (SPF)**. Il est né dans le monde **OSI/CLNS** avant d'être adapté à IP (« Integrated IS-IS », RFC 1195), et reste aujourd'hui le protocole IGP dominant chez les **opérateurs télécoms et fournisseurs d'accès** (dorsales Internet, cœurs MPLS), là où OSPF domine plutôt en entreprise.

| | OSPF | IS-IS |
|---|---|---|
| Origine | IETF, pensé pour IP | ISO, adapté à IP ensuite |
| Transport | Protocole IP 89 | **Directement sur la couche liaison** (pas d'en-tête IP) |
| Terminologie | Routeur, zone, LSA, LSDB | **Système intermédiaire (IS)**, **niveau**, **LSP**, **LSDB** |
| Découpage | Zones (*area* 0 = backbone) | **Niveaux** L1 (intra-zone) / L2 (inter-zones, backbone) |
| Identifiant | Router ID (IPv4) | **NET** (*Network Entity Title*, adresse OSI) |
| IPv6 | OSPFv3 (protocole séparé) | **Nativement multi-protocole** (même IS-IS pour IPv4 et IPv6) |

:::retenir Pourquoi IS-IS fonctionne « sans IP »
IS-IS transporte ses propres messages directement encapsulés dans des trames de couche liaison (comme CLNP), pas dans des paquets IP. Conséquence pratique : une **mauvaise adresse IP** sur une interface peut empêcher OSPF de voir un voisin, alors qu'IS-IS continue de fonctionner tant que la couche liaison est opérationnelle — un avantage recherché sur les grandes dorsales.
:::

## 8.2.2 Niveaux et topologie

IS-IS découpe le réseau en **niveaux** plutôt qu'en zones concentriques autour d'un backbone unique :

- **Niveau 1 (L1)** : routeurs d'une même zone, équivalent d'une zone OSPF non-backbone — connaissent tous les détails de **leur** zone, mais voient les autres zones comme une simple route par défaut.
- **Niveau 2 (L2)** : forme le **backbone** — relie les zones entre elles, équivalent de la zone 0 OSPF.
- **Routeur L1/L2** : participe aux deux niveaux à la fois (rôle de frontière de zone), maintient deux bases de données distinctes (une LSDB L1, une LSDB L2).

Contrairement à OSPF, **aucune zone centrale unique** n'est imposée : le backbone L2 est simplement l'ensemble **contigu** des routeurs L2/L1-L2, ce qui autorise des topologies plus souples.

## 8.2.3 L'adresse NET

Chaque routeur IS-IS porte une adresse **NET**, de la forme :

```
49.0001.0000.0000.0001.00
 │    │        │         │
 AFI  Zone ID  System ID  SEL (toujours 00)
```

- **AFI** (*Authority and Format Identifier*) : `49` signifie « adresse privée » (comme les adresses IP privées RFC 1918), suffisant en pratique pour IS-IS sur IP.
- **ID de zone** : identifie la zone du routeur (équivalent de l'*area* OSPF).
- **System ID** : identifiant unique du routeur sur 6 octets (souvent dérivé d'une adresse loopback, par exemple `1.1.1.1` → `0001.0001.0001`).
- **SEL** (*NSAP selector*) : toujours `00` pour un routeur.

## 8.2.4 LSP, inondation et Hello

- Les routeurs échangent des **LSP** (*Link State Packets*, équivalent des LSA OSPF), regroupés dans une **LSDB** par niveau.
- Les paquets **Hello** (*IIH*, *IS-IS Hello*) établissent et maintiennent le voisinage ; il existe des Hello **L1**, **L2** et **L1/L2** distincts.
- Sur un réseau multi-accès, IS-IS élit un **routeur désigné (DIS, *Designated IS*)** — rôle proche du DR OSPF, mais **sans BDR** : en cas de panne du DIS, une nouvelle élection a lieu directement (pas de bascule immédiate vers un backup).
- La **métrique** par défaut est fixe (10 par lien, indépendante du débit) sur les anciens équipements ; les implémentations modernes supportent les **métriques larges** (*wide metrics*, jusqu'à 24 bits) proportionnelles à la bande passante, comme OSPF.

## 8.2.5 Configurer IS-IS (Cisco IOS)

```text
R1(config)# router isis
R1(config-router)# net 49.0001.0000.0000.0001.00
R1(config-router)# is-type level-2-only
R1(config-router)# metric-style wide
R1(config)# interface g0/0
R1(config-if)# ip router isis
```

- `is-type` fixe le rôle du routeur : `level-1`, `level-2-only` ou `level-1-2` (par défaut).
- `metric-style wide` active les métriques larges, recommandé sur tout réseau moderne (sinon la métrique plafonne vite sur les gros réseaux).
- Contrairement à OSPF/EIGRP, l'activation se fait **directement sur l'interface** (`ip router isis`), pas via une commande `network` avec masque générique.

### Vérifier IS-IS

```text
show clns neighbors         ! voisins IS-IS et leur niveau (L1, L2, L1L2)
show isis topology          ! topologie calculée par SPF
show ip route isis          ! routes apprises (code i L1 / i L2)
```

:::attention AD et distinction L1/L2 dans la table de routage
L'AD d'IS-IS est **115**. Une route apprise en L2 (`i L2`) est préférée à une route équivalente en L1 (`i L1`) lors du choix du meilleur chemin inter-zones, car L2 représente le backbone.
:::

:::examen Ce qui tombe à l'examen
Décoder une adresse NET (AFI/zone/system ID/SEL) ; expliquer la différence L1/L2 face aux zones OSPF ; justifier pourquoi `metric-style wide` est recommandé ; citer l'AD (115) et le fait qu'IS-IS ne s'appuie pas sur IP pour fonctionner.
:::

## 8.2.6 Exercices corrigés

**Exercice 1.** Décomposez l'adresse NET `49.0012.0000.0000.0005.00` en ses quatre champs.

<details>
<summary>Voir le corrigé</summary>

AFI = `49` (privé) ; ID de zone = `0012` ; System ID = `0000.0000.0005` ; SEL = `00`.

</details>

**Exercice 2.** Un routeur IS-IS doit voir **tous les détails** de sa zone mais seulement une route par défaut vers les autres zones. Quel type de routeur est-ce ?

<details>
<summary>Voir le corrigé</summary>

Un routeur **Level 1 (L1)** pur : vision complète de sa zone (sa LSDB L1), et une route par défaut vers le backbone L2 pour tout le reste.

</details>

**Exercice 3.** Pourquoi l'absence de BDR en IS-IS (contrairement au DR/BDR d'OSPF) a-t-elle moins d'impact en pratique ?

<details>
<summary>Voir le corrigé</summary>

La ré-élection d'un nouveau DIS après une panne est rapide (basée sur la priorité configurée puis l'adresse), et les implémentations modernes limitent la durée de la convergence liée à cette étape ; l'absence de backup pré-élu est compensée par une inondation LSP rapide.

</details>

**Exercice 4.** Comparez en une phrase la façon dont OSPF et IS-IS transportent leurs propres messages.

<details>
<summary>Voir le corrigé</summary>

OSPF encapsule ses messages dans des paquets IP (protocole 89) ; IS-IS encapsule les siens directement dans des trames de couche liaison, sans dépendre d'une adresse IP correctement configurée.

</details>
