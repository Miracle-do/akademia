# 11.1 · MPLS : commutation par labels

## 1. Pourquoi MPLS ?

Le routage IP classique analyse le plus long préfixe correspondant (*longest prefix match*) sur chaque routeur traversé, ce qui coûte du temps de calcul à chaque saut. **MPLS (Multiprotocol Label Switching)** insère une courte étiquette (*label*) de 32 bits entre l'en-tête de couche 2 et l'en-tête IP : les routeurs du cœur ne regardent plus l'adresse IP, ils commutent uniquement sur ce label, de façon aussi rapide qu'un commutateur Ethernet.

MPLS répond à trois besoins des opérateurs (ISP, FAI, opérateurs télécoms) :

- **Vitesse de commutation** (historiquement l'argument n°1, moins pertinent aujourd'hui avec le CEF/ASIC, mais toujours vrai en charge).
- **Ingénierie de trafic (Traffic Engineering, TE)** : forcer un chemin différent du meilleur chemin IGP pour équilibrer la charge.
- **VPN multi-clients sur une infrastructure partagée** (objet du chapitre 11.2) : plusieurs clients peuvent utiliser les mêmes préfixes privés (192.168.1.0/24) sans collision, car chaque client a sa propre table de routage virtuelle.

:::retenir
MPLS n'est ni un protocole de routage ni un protocole de transport : c'est une technique de **commutation** qui s'intercale entre la couche 2 et la couche 3. On dit que MPLS est une technologie de « couche 2,5 ».
:::

## 2. Le label MPLS

Format du label (champ ajouté entre l'en-tête Ethernet et l'en-tête IP, ou entre Ethernet et PPP) :

| Champ | Taille | Rôle |
|---|---|---|
| Label | 20 bits | Valeur locale au lien, signification seulement entre deux routeurs adjacents |
| EXP (Traffic Class) | 3 bits | QoS — équivalent du DSCP pour MPLS |
| S (Bottom of Stack) | 1 bit | Indique si c'est le dernier label de la pile (empilement possible) |
| TTL | 8 bits | Identique en fonction au TTL IP, décrémenté à chaque saut |

Total : 32 bits = 4 octets.

:::exemple
Un paquet peut porter **plusieurs labels empilés** (label stacking) : un label de transport (pour traverser le cœur) et, en dessous, un label de VPN (pour identifier le client de destination — voir 11.2). Le bit S vaut 1 uniquement sur le label le plus interne (le plus proche de l'en-tête IP).
:::

## 3. Les rôles des routeurs MPLS

| Rôle | Sigle | Fonction |
|---|---|---|
| Label Edge Router | LER (= PE chez les opérateurs) | Routeur de bordure : ajoute (impose) le premier label à l'entrée du domaine MPLS, ou retire (dispose) le dernier label à la sortie |
| Label Switch Router | LSR (= P chez les opérateurs) | Routeur du cœur : commute uniquement sur le label, sans jamais regarder l'en-tête IP |

Les opérations possibles sur un label à chaque saut :

- **Push** : ajouter un label (à l'entrée du domaine MPLS, sur le LER).
- **Swap** : remplacer le label entrant par un nouveau label sortant (sur chaque LSR du cœur) — strictement analogue à la commutation ATM/Frame Relay par DLCI/VPI-VCI.
- **Pop** : retirer le label (à la sortie du domaine, sur le LER de sortie, ou un saut avant grâce au PHP ci-dessous).

:::retenir
MPLS = **Push → Swap → Swap → … → Pop**. Chaque LSR du cœur ne fait qu'un lookup dans une table de commutation de labels (LFIB), pas un lookup IP.
:::

## 4. LDP : distribuer les labels

Les labels doivent être attribués et distribués automatiquement entre voisins MPLS : c'est le rôle de **LDP (Label Distribution Protocol)**, qui fonctionne par-dessus l'IGP (OSPF ou IS-IS) déjà en place dans le cœur.

Principe :

1. Chaque routeur MPLS découvre ses voisins par des paquets **Hello** LDP en UDP/646 (multicast 224.0.0.2).
2. Une session TCP/646 s'établit ensuite entre voisins pour échanger les labels.
3. Chaque routeur annonce à ses voisins le label qu'il a localement associé à chaque préfixe de l'IGP (« pour atteindre 10.0.0.0/8, utilise le label 17 »).
4. Chaque routeur construit ainsi sa **LFIB (Label Forwarding Information Base)** : table qui associe (label entrant, interface entrante) → (label sortant, interface sortante).

Les labels suivent donc **exactement la topologie de l'IGP** : un chemin LDP existe pour chaque préfixe IGP, sans configuration supplémentaire au-delà de l'activation de `mpls ip` sur les interfaces et de LDP globalement.

## 5. Penultimate Hop Popping (PHP)

Optimisation standard : l'avant-dernier routeur du chemin (le voisin direct du LER de sortie) retire lui-même le label (au lieu de le laisser au LER de sortie), avec un label réservé spécial **label 3 (Implicit Null)**. Le LER de sortie économise ainsi un lookup : il reçoit directement le paquet avec son label suivant (interne au cœur, déjà retiré) ou l'IP nue si un seul label existait.

:::attention
PHP est un détail d'implémentation transparent pour l'administrateur dans la plupart des cas, mais il explique pourquoi un traceroute MPLS peut parfois ne pas afficher de label sur le dernier saut avant la destination.
:::

## 6. Ingénierie de trafic (TE) — notions

**MPLS-TE** permet de forcer un chemin **différent** du meilleur chemin choisi par l'IGP, par exemple pour éviter un lien engorgé ou garantir une bande passante réservée à un flux.

- Le chemin est calculé explicitement (*Explicit Route Object*, ERO) soit par l'administrateur (statique), soit dynamiquement par **CSPF (Constrained Shortest Path First)**, une variante de SPF qui tient compte de contraintes (bande passante disponible, affinités de liens).
- Le protocole de signalisation est **RSVP-TE** (au lieu de LDP), qui réserve la bande passante le long du chemin choisi et distribue les labels correspondants.
- Le résultat est un **tunnel MPLS-TE**, visible comme une interface virtuelle sur le routeur source, dans lequel on peut faire transiter du trafic par politique de routage.

:::exemple
Un opérateur a deux chemins possibles entre Cotonou et Parakou : un lien à 10 Gbit/s historiquement saturé par du trafic voix, et un second lien à 10 Gbit/s récemment posé mais ignoré par l'IGP car le coût OSPF du premier lien reste légèrement inférieur. Un tunnel MPLS-TE force une partie du trafic data vers le second lien, sans toucher à la métrique IGP globale qui reste optimale pour les autres flux.
:::

## 7. MPLS vs SD-WAN (rappel de la Partie 10)

Le module a déjà couvert le SD-WAN (chapitre 10.6) comme réponse **côté client** aux limites du MPLS opérateur classique (coût, rigidité, lenteur de provisioning). MPLS reste néanmoins la technologie sous-jacente de transport **côté opérateur** : un lien SD-WAN peut très bien s'appuyer sur un circuit MPLS comme l'un de ses transports sous-jacents, aux côtés d'Internet et de la 4G/5G.

| | MPLS (opérateur) | SD-WAN (overlay client) |
|---|---|---|
| Qui le déploie | L'opérateur télécom | L'entreprise, par-dessus un ou plusieurs transports |
| Garantie de SLA | Oui, contractuelle, par le cœur MPLS | Dépend du transport sous-jacent, mesurée dynamiquement |
| Coût | Élevé, facturé à la bande passante garantie | Généralement inférieur (utilise Internet) |
| Flexibilité de provisioning | Lente (semaines) | Rapide (zero-touch, heures) |

## Exercices corrigés

**Exercice 1.** Un paquet MPLS porte deux labels empilés. Lequel des deux a le bit S à 1 ?

<details><summary>Solution</summary>
Le label le plus **interne** (le plus proche de l'en-tête IP, donc le label du bas de la pile) a S=1. Le label de transport, au-dessus, a S=0 tant qu'il n'est pas seul.
</details>

**Exercice 2.** Pourquoi un routeur P (cœur MPLS) n'a-t-il jamais besoin d'une table de routage IP complète du client ?

<details><summary>Solution</summary>
Parce qu'il ne fait que commuter sur le label (lookup dans la LFIB), sans jamais inspecter l'en-tête IP. Il n'a besoin que des routes vers les LER (PE) du domaine MPLS, apprises par l'IGP interne.
</details>

**Exercice 3.** Quel protocole distribue automatiquement les labels suivant la topologie de l'IGP, et sur quel port fonctionne-t-il ?

<details><summary>Solution</summary>
LDP (Label Distribution Protocol), sessions Hello en UDP/646 puis session TCP/646 entre voisins.
</details>
