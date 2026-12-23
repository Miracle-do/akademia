## 8.6.1 Trois façons d'envoyer un paquet

- **Unicast** : un émetteur, un destinataire.
- **Broadcast** : un émetteur, **tous** les hôtes du domaine de diffusion (coûteux, limité au LAN local).
- **Multicast** : un émetteur, **un groupe** d'hôtes intéressés, identifié par une **adresse de groupe** — le réseau ne duplique le paquet qu'aux endroits où des récepteurs existent réellement.

Le multicast IP utilise la **classe D**, `224.0.0.0/4` (224.0.0.0 à 239.255.255.255) :

| Plage | Usage |
|---|---|
| `224.0.0.0/24` | **Local au lien** (jamais routé) : protocoles comme OSPF (`224.0.0.5`/`.6`), EIGRP (`224.0.0.10`), VRRP |
| `224.0.1.0` – `238.255.255.255` | Groupes **globaux**, routables sur tout le réseau/Internet |
| `232.0.0.0/8` | **SSM** (*Source-Specific Multicast*), voir 8.6.4 |
| `239.0.0.0/8` | **Administrativement scopé** (RFC 2365), équivalent multicast des adresses privées RFC 1918 |

:::retenir L'adresse MAC multicast correspondante
Une adresse IP multicast se traduit en une adresse **MAC** de la forme `01:00:5E:xx:xx:xx` : les 23 bits de poids faible de l'adresse IP (sur les 28 bits utiles de la classe D) sont copiés dans les 23 derniers bits de l'adresse MAC. Comme seuls 23 bits sont conservés sur 28, **32 adresses IP multicast différentes** partagent la même adresse MAC : une **ambiguïté** rare mais réelle à connaître.
:::

## 8.6.2 IGMP : s'inscrire à un groupe

**IGMP** (*Internet Group Management Protocol*) est le protocole par lequel un **hôte** signale à son routeur local qu'il veut recevoir un groupe multicast.

| Version | Nouveauté |
|---|---|
| **IGMPv1** | Rapport d'adhésion, pas de message de départ explicite (timeout seulement) |
| **IGMPv2** | Ajoute le message **Leave Group** (départ explicite, plus rapide) et une requête spécifique à un groupe |
| **IGMPv3** | Ajoute le filtrage par **source** (« je veux ce groupe, mais seulement depuis cette source » ou « sauf depuis cette source ») — indispensable pour le SSM |

Le routeur envoie périodiquement des **requêtes générales** (*Query*, toutes les 125 s par défaut) ; les hôtes répondent par un **rapport** (*Report*) pour chaque groupe qui les intéresse encore. Sur un lien avec plusieurs routeurs, un **IGMP Querier** unique est élu (le routeur à la plus basse adresse IP) pour éviter les requêtes redondantes.

## 8.6.3 PIM : router le multicast entre réseaux

**IGMP** ne fonctionne qu'entre un hôte et son routeur local. Entre routeurs, c'est **PIM** (*Protocol Independent Multicast*) qui construit l'arbre de distribution — « *protocol independent* » car PIM réutilise la table de routage **unicast** existante (OSPF, EIGRP, BGP...) plutôt que de calculer sa propre topologie.

### PIM dense mode (PIM-DM) : *flood-and-prune*

Le trafic est d'abord **inondé partout**, puis les branches sans récepteur envoient un message **Prune** pour couper la diffusion vers elles. L'arbre se reconstruit périodiquement (toutes les ~3 minutes) par une nouvelle inondation. Adapté seulement aux réseaux où **la majorité** des segments ont des récepteurs (sinon, gaspillage de bande passante à chaque reconstruction).

### PIM sparse mode (PIM-SM) : adhésion explicite

Hypothèse inverse : **peu** de segments ont des récepteurs. Rien n'est envoyé par défaut ; un routeur avec un récepteur doit envoyer un **Join** explicite vers un point de rendez-vous.

- **RP** (*Rendezvous Point*) : routeur désigné comme **point de rencontre** pour un groupe donné — la source envoie son trafic au RP, les récepteurs envoient leurs Join vers le RP : tout le monde se retrouve sans se connaître directement au départ.
- **Arbre partagé** (*shared tree*, noté **(\*, G)** : n'importe quelle source, ce groupe) : chemin via le RP, utilisé au démarrage.
- **Arbre de plus court chemin** (*shortest-path tree*, noté **(S, G)** : cette source précise, ce groupe) : une fois le trafic identifié, les derniers routeurs (*last-hop*) peuvent basculer directement vers la source réelle, sans repasser par le RP — évite un détour permanent et un point de passage unique.

:::exemple Le chemin d'un paquet multicast en PIM-SM
1. Le récepteur envoie un IGMP Report à son routeur.
2. Le routeur envoie un PIM Join **(\*, G)** vers le RP, construisant l'arbre partagé.
3. Si une source envoie du trafic, celui-ci atteint d'abord le RP puis descend l'arbre partagé.
4. Le routeur du récepteur, voyant le débit, envoie un Join **(S, G)** direct vers la source réelle (bascule *SPT switchover*), puis un Prune vers le RP pour arrêter le doublon.
:::

### RPF : éviter les boucles multicast

Un routeur multicast **n'accepte** un paquet sur une interface que si cette interface est celle que la table de routage **unicast** désignerait pour **revenir vers la source** (*Reverse Path Forwarding check*). Reçu sur la mauvaise interface, le paquet est **rejeté**, même si le groupe est légitime : c'est le mécanisme anti-boucle central du multicast, qui remplace l'absence de TTL décrémenté « intelligemment » comme en unicast.

## 8.6.4 SSM : simplifier avec la source connue

Le **SSM** (*Source-Specific Multicast*, plage `232.0.0.0/8`) supprime le besoin de RP : le récepteur connaît **à l'avance** la source exacte (via IGMPv3, `(S, G)` directement demandé), donc l'arbre de plus court chemin se construit immédiatement, sans étape intermédiaire. Utilisé pour la diffusion vidéo à grande échelle (IPTV), où la source (le head-end) est toujours la même et connue de l'application cliente.

:::attention PIM-SM sans RP ne fonctionne pas
Contrairement à PIM-DM, PIM-SM est **inutilisable sans RP** configuré (statiquement, ou dynamiquement via Auto-RP ou BSR — deux mécanismes Cisco/standard pour élire et annoncer automatiquement un RP). Un oubli de configuration du RP est la cause n°1 des pannes multicast en PIM-SM.
:::

:::examen Ce qui tombe à l'examen
Expliquer la différence IGMP (hôte ↔ routeur) / PIM (routeur ↔ routeur) ; comparer PIM-DM (flood-and-prune) et PIM-SM (Join explicite, RP) ; définir (\*, G) et (S, G) et le mécanisme de bascule SPT ; expliquer le RPF check et pourquoi il remplace un TTL décrémenté classique.
:::

## 8.6.5 Exercices corrigés

**Exercice 1.** Un routeur reçoit un paquet multicast destiné à `239.1.1.1` sur l'interface G0/1, mais la table de routage unicast indique que la source serait normalement atteinte via G0/0. Que fait le routeur ?

<details>
<summary>Voir le corrigé</summary>

Il **rejette** le paquet : échec du **RPF check** (l'interface d'arrivée ne correspond pas à l'interface attendue vers la source), même si l'adresse de groupe est légitime.

</details>

**Exercice 2.** Pourquoi PIM-DM est-il mal adapté à un réseau où très peu de segments ont des récepteurs actifs ?

<details>
<summary>Voir le corrigé</summary>

PIM-DM **inonde d'abord partout** puis élague (*prune*) les branches sans récepteur, et répète cette inondation périodiquement (~3 min) : avec peu de récepteurs, la grande majorité du trafic diffusé est inutile et consomme de la bande passante pour rien.

</details>

**Exercice 3.** Que signifie la notation (\*, G) et en quoi diffère-t-elle de (S, G) ?

<details>
<summary>Voir le corrigé</summary>

**(\*, G)** désigne l'arbre partagé : n'importe quelle source (*), groupe G, construit via le RP. **(S, G)** désigne l'arbre de plus court chemin vers une source précise S pour le groupe G, utilisé après la bascule SPT pour éviter le détour par le RP.

</details>

**Exercice 4.** Un service de télévision IP connaît toujours l'adresse de sa propre source de diffusion. Quelle technologie multicast est la plus adaptée, et sur quelle plage d'adresses ?

<details>
<summary>Voir le corrigé</summary>

**SSM** (*Source-Specific Multicast*), plage `232.0.0.0/8` : le récepteur demande directement (S, G) via IGMPv3, sans passer par un RP.

</details>
