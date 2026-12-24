# 11.2 · MPLS L3VPN et L2VPN : VPN d'opérateur

## 1. Le problème que résout le VPN MPLS

Un opérateur télécom (type Orange, MTN, Canalbox) veut connecter les sites de **plusieurs clients différents** sur la même infrastructure physique partagée, en étant certain :

1. qu'un client ne puisse jamais voir le trafic d'un autre (isolation) ;
2. que deux clients puissent utiliser le **même plan d'adressage privé** (192.168.1.0/24 chez le client A et chez le client B) sans collision ;
3. que l'ajout d'un nouveau site chez un client ne nécessite aucune reconfiguration des routeurs du cœur.

MPLS L3VPN (RFC 4364, anciennement RFC 2547) résout ces trois points en combinant VRF, MP-BGP et un double label.

## 2. Les rôles : CE, PE, P

| Rôle | Localisation | Ce qu'il sait |
|---|---|---|
| **CE** (Customer Edge) | Chez le client | Fait du routage classique (statique, OSPF, EIGRP ou eBGP) vers son PE, ignore tout du VPN de l'opérateur |
| **PE** (Provider Edge) | Bordure du réseau opérateur, connecté aux CE | Porte une **VRF par client**, fait tourner MP-BGP vers les autres PE |
| **P** (Provider / cœur) | Cœur du réseau opérateur | Ne connaît **aucune** route client, ne fait que commuter des labels MPLS (chapitre 11.1) |

:::retenir
Seuls les PE connaissent les VPN. Les routeurs P du cœur ne voient jamais une seule route client — c'est ce qui permet au réseau opérateur de passer à l'échelle (des milliers de clients) sans exploser les tables du cœur.
:::

## 3. VRF : une table de routage par client

Une **VRF (VPN Routing and Forwarding instance)** est une table de routage et de commutation complètement indépendante de la table globale, instanciée sur le PE pour chaque client. Deux VRF différentes peuvent contenir exactement le même préfixe 192.168.1.0/24 sans conflit : elles sont étanches.

```
ip vrf CLIENT_A
 rd 65001:10
 route-target export 65001:1
 route-target import 65001:1
!
interface GigabitEthernet0/1
 ip vrf forwarding CLIENT_A
 ip address 192.168.1.1 255.255.255.0
```

## 4. Route Distinguisher (RD) : rendre les préfixes uniques

Le RD est une valeur sur 64 bits, généralement au format `ASN:nombre` (ex. `65001:10`), préfixée devant chaque route IPv4 apprise dans une VRF pour former une route **VPNv4** sur 96 bits unique dans tout le réseau opérateur.

:::exemple
Le PE1 porte la VRF CLIENT_A (RD 65001:10) et la VRF CLIENT_B (RD 65001:20). Les deux clients annoncent 192.168.1.0/24. Après ajout du RD, ce sont deux routes VPNv4 totalement distinctes : `65001:10:192.168.1.0/24` et `65001:20:192.168.1.0/24`. Aucune collision n'est possible, même si les deux clients utilisent un adressage identique.
:::

Le RD sert **uniquement** à rendre les routes uniques pour le transport en MP-BGP — il n'a aucun rôle de filtrage.

## 5. Route Target (RT) : décider qui importe quoi

Le RT est le mécanisme de **filtrage d'appartenance** à une VPN : une communauté étendue BGP attachée à chaque route VPNv4, qui dit « cette route appartient au VPN X ». Chaque VRF est configurée avec :

- un ou plusieurs RT à **exporter** (étiqueter les routes sortantes de cette VRF),
- un ou plusieurs RT à **importer** (accepter dans cette VRF les routes qui portent ce tag).

:::retenir
RD = rendre unique. RT = décider qui a le droit de voir la route. Un VPN simple site-à-site exporte et importe le même RT sur toutes les VRF du client. Un VPN plus complexe (extranet, hub-and-spoke, services partagés) joue sur des RT différents à l'import et à l'export.
:::

:::exemple
**Hub-and-spoke** (ex. un siège social qui doit voir toutes les agences, mais les agences ne doivent pas se voir entre elles) :
- Le hub exporte RT 1 et importe RT 2.
- Chaque spoke exporte RT 2 et importe RT 1.
- Résultat : le hub voit toutes les routes des spokes (import RT2), chaque spoke voit les routes du hub (import RT1), mais un spoke n'importe jamais RT2 d'un autre spoke → isolation entre agences, visibilité centralisée au siège.
:::

## 6. MP-BGP : le plan de contrôle du VPN

Les PE échangent les routes VPNv4 (RD + préfixe + next-hop + label VPN) via **MP-BGP (Multiprotocol BGP)**, en général en iBGP entre PE à travers des Route Reflectors (chapitre 8.4) pour éviter le maillage complet. C'est le même protocole BGP vu en Partie 8, étendu avec l'AFI/SAFI `VPNv4` au lieu de `IPv4 unicast`.

## 7. Le plan de données : double label

Chaque paquet client traversant le cœur MPLS porte **deux labels empilés** :

1. **Label de transport** (label externe) : indique le chemin LDP/RSVP-TE vers le PE de sortie. Retiré par PHP un saut avant d'arriver (chapitre 11.1).
2. **Label VPN** (label interne, bit S=1) : indique, une fois arrivé sur le PE de sortie, **dans quelle VRF** router le paquet et vers quel CE.

```
PE1 (reçoit IP client) → push label VPN, push label transport → P (swap label transport) → P (swap, ou PHP = pop) → PE2 (pop label VPN, lookup dans la VRF, envoie au CE)
```

:::attention
Le label de transport n'a de sens que localement dans le cœur MPLS — c'est le label VPN qui porte l'information « à qui appartient ce paquet », retrouvée uniquement par le PE de sortie.
:::

## 8. MPLS L2VPN : transporter la couche 2

À côté du L3VPN (le client délègue son routage IP à l'opérateur), il existe le **L2VPN**, où l'opérateur transporte des trames **de couche 2** brutes entre sites, sans jamais regarder l'IP du client :

| Type | Description |
|---|---|
| **VPWS** (Virtual Private Wire Service) | Pseudo-wire point-à-point : simule un câble direct entre deux sites (ex. deux interfaces Ethernet reliées comme si un câble les connectait) |
| **VPLS** (Virtual Private LAN Service) | Simule un commutateur Ethernet multipoint : tous les sites du client semblent être sur le même LAN (même domaine de broadcast), avec apprentissage MAC distribué entre PE |

Le client garde l'entier contrôle de son routage (il peut même faire tourner son propre IGP de bout en bout à travers le VPLS, comme si tous les sites étaient câblés sur le même switch) — contrairement au L3VPN où l'opérateur participe activement au routage du client (CE-PE).

:::exemple
Une banque avec plusieurs agences veut que son contrôleur de domaine Windows et son VLAN de vidéosurveillance se comportent **exactement comme s'ils étaient sur un seul grand LAN**, malgré la distance. VPLS est adapté. Si elle veut juste que l'opérateur route son trafic IP entre sites sans se soucier des détails de couche 2, L3VPN est plus simple et plus scalable.
:::

## 9. VPN MPLS vs IPsec (comparaison avec la Partie 10)

| | MPLS VPN (L3VPN) | IPsec VPN (chapitre 10.1) |
|---|---|---|
| Qui le fournit | L'opérateur télécom, sur son propre réseau | Les deux extrémités, sur n'importe quel transport IP public |
| Chiffrement | Aucun par défaut (isolation par VRF/label, pas chiffrement) | Chiffrement fort (AES via ESP) |
| Coût / complexité client | Faible (le client délègue à l'opérateur) | Plus élevé (gestion des tunnels, clés, SA) |
| Usage typique | Interconnexion de sites d'une même entreprise via un opérateur unique | Connexion sur Internet public, multi-opérateurs, télétravail |

:::retenir
MPLS VPN isole le trafic par séparation logique (VRF + label), pas par chiffrement : un opérateur de confiance garantit la confidentialité par la structure de son réseau. Pour un chiffrement cryptographique garanti indépendamment de l'opérateur, on combine souvent MPLS VPN **et** IPsec par-dessus (« VPN dans le VPN ») sur les liaisons les plus sensibles.
:::

## Exercices corrigés

**Exercice 1.** Deux clients d'un même opérateur utilisent tous deux le préfixe 10.0.0.0/24 dans leurs VRF respectives. Comment MPLS L3VPN évite-t-il la collision dans le plan de contrôle MP-BGP ?

<details><summary>Solution</summary>
Le Route Distinguisher (RD), différent pour chaque VRF, est préfixé devant chaque route pour former une route VPNv4 unique à 96 bits. Les deux routes `RD_A:10.0.0.0/24` et `RD_B:10.0.0.0/24` sont distinctes malgré l'IPv4 identique.
</details>

**Exercice 2.** Un siège social doit voir les routes de toutes ses agences, mais les agences ne doivent jamais se voir entre elles. Quel mécanisme et quelle configuration de Route Target permettent cela ?

<details><summary>Solution</summary>
Architecture hub-and-spoke via les Route Targets : le hub exporte RT_H et importe RT_S ; chaque spoke exporte RT_S et importe RT_H uniquement (jamais RT_S des autres spokes). Résultat : visibilité centralisée au hub, isolation entre spokes.
</details>

**Exercice 3.** Un client veut que tous ses sites se comportent comme un seul LAN Ethernet avec un unique domaine de broadcast. L3VPN ou L2VPN (VPLS) ?

<details><summary>Solution</summary>
VPLS (L2VPN multipoint), car il simule un commutateur Ethernet partagé entre sites et préserve le comportement de couche 2 (broadcast, apprentissage MAC), ce que L3VPN ne fait pas puisqu'il route au niveau IP.
</details>
