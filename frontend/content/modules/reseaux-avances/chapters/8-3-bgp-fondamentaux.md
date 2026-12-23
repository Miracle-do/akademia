## 8.3.1 BGP : le protocole qui fait tenir Internet

**BGP** (*Border Gateway Protocol*, RFC 4271, version actuelle BGP-4) est le **seul EGP** (*Exterior Gateway Protocol*) utilisé en pratique : il relie les **systèmes autonomes (AS)** entre eux, et porte **la table de routage complète d'Internet** (plus de 900 000 préfixes IPv4 en 2026). Contrairement aux IGP (OSPF, EIGRP, IS-IS), BGP ne cherche pas le chemin « le plus court » mais le chemin **conforme à la politique** : un AS peut préférer un chemin plus long parce qu'il coûte moins cher, ou parce qu'un accord commercial l'impose.

| | BGP |
|---|---|
| Distance administrative | **20** (eBGP), **200** (iBGP) |
| Transport | **TCP port 179** (fiabilité déléguée à TCP, pas de mécanisme propre) |
| Algorithme | Vecteur de chemin (*path vector*) : chaque route porte la **liste des AS traversés** |
| Mises à jour | Déclenchées uniquement (pas de rafraîchissement périodique) |

:::retenir Vecteur de chemin, pas vecteur de distance ni état de lien
BGP annonce un **chemin d'AS** (*AS-PATH*), pas une métrique de distance ni une carte de liens. Cela permet de détecter et rejeter immédiatement une boucle : si un routeur voit son **propre numéro d'AS** déjà présent dans l'AS-PATH reçu, il rejette l'annonce.
:::

## 8.3.2 Système autonome (AS) et numéros

Un **AS** est un ensemble de réseaux sous une même administration, avec une politique de routage cohérente. Chaque AS porte un **numéro** :

- **AS publics** : 1 à 64495 et 131072 à 4199999999 (32 bits), attribués par les RIR (ARIN, RIPE, AFRINIC...) aux opérateurs et grandes entreprises connectées à Internet.
- **AS privés** : **64512 à 65534** (16 bits), utilisables librement en interne (labos, interconnexions privées entre deux organisations sans visibilité Internet), jamais annoncés sur Internet public.

## 8.3.3 eBGP et iBGP

| | eBGP (*External BGP*) | iBGP (*Internal BGP*) |
|---|---|---|
| Entre | Deux **AS différents** | Deux routeurs du **même AS** |
| TTL par défaut | 1 (voisins souvent directement connectés) | 255 (peut traverser plusieurs sauts internes) |
| AS-PATH | **Incrémenté** à chaque annonce | **Inchangé** (ne grandit pas à l'intérieur de l'AS) |
| Next-hop | **Changé** vers l'adresse de l'annonceur | **Inchangé** par défaut (règle du *split horizon* iBGP) |
| Règle de propagation | Libre | Une route apprise par iBGP **n'est pas réannoncée** à un autre pair iBGP (évite les boucles internes sans protocole de distance) |

:::attention La règle d'or de l'iBGP
Pour que la propagation interne fonctionne malgré la règle « pas de réannonce iBGP vers iBGP », tous les routeurs iBGP d'un AS doivent soit être **pleinement maillés** (session iBGP entre chaque paire), soit utiliser un **route reflector** ou des **confederations** (voir 8.4) pour éviter un maillage en O(n²).
:::

## 8.3.4 Établir une session BGP

Deux routeurs BGP échangent des messages **OPEN** (négociation des paramètres : version, AS, temporisateurs, capacités), puis des **UPDATE** (annonces/retraits de routes), des **KEEPALIVE** (toutes les 60 s par défaut, pour maintenir la session sans attendre 180 s de *hold time*) et des **NOTIFICATION** (erreur, fermeture de session).

```text
R1(config)# router bgp 65001
R1(config-router)# neighbor 203.0.113.2 remote-as 65002
R1(config-router)# network 198.51.100.0 mask 255.255.255.0
```

- `router bgp 65001` : numéro d'AS **local**.
- `neighbor ... remote-as ...` : adresse du voisin et son AS — si l'AS diffère, c'est de l'**eBGP** ; identique, c'est de l'**iBGP**.
- `network` **n'injecte pas** une route comme sur un IGP avec masque générique : il annonce une route **déjà présente dans la table de routage locale** (via une route statique ou un IGP), avec le masque **exact**.

### Annoncer une route : network vs redistribution

```text
ip route 198.51.100.0 255.255.255.0 null0     ! route « agrégat » fiable
router bgp 65001
 network 198.51.100.0 mask 255.255.255.0
```

:::exemple Pourquoi une route vers Null0 ?
Annoncer un préfixe en BGP sans qu'il existe exactement dans la table de routage locale ne fonctionne pas (la commande `network` échoue silencieusement). Une route statique vers `Null0` garantit que le préfixe existe **toujours**, même si un sous-réseau plus spécifique devient indisponible : c'est la pratique standard pour annoncer un bloc d'adresses agrégé à Internet.
:::

## 8.3.5 Attributs essentiels

BGP choisit une route selon des **attributs**, pas une simple métrique :

- **AS-PATH** : liste des AS traversés — sert à éviter les boucles et à préférer (en général) le chemin le plus court en nombre d'AS.
- **NEXT-HOP** : adresse IP du routeur suivant pour atteindre le préfixe.
- **LOCAL PREFERENCE** : attribut interne à l'AS (envoyé uniquement entre routeurs iBGP), indique la route **préférée pour sortir** de l'AS ; plus elle est haute, plus la route est préférée.
- **MED** (*Multi-Exit Discriminator*) : suggestion envoyée à un AS voisin pour indiquer **par quel point entrer** quand plusieurs liens existent entre les deux AS ; plus bas = préféré, mais le voisin reste libre de l'ignorer.
- **Communities** : étiquettes (16 ou 32 bits) attachées à une route pour appliquer une politique (filtrage, préférence) chez soi ou chez un partenaire, sans dépendre de l'AS-PATH.

:::retenir Qui décide : LOCAL_PREF (interne) ou MED (externe) ?
LOCAL_PREF influence **où sortir de mon AS** (décision interne, jamais transmise à l'extérieur). MED influence **où un voisin doit entrer chez moi** (suggestion envoyée à l'extérieur, qu'il peut ignorer). Les deux répondent à la question symétrique « par où passer » mais vue de deux côtés différents de la frontière.
:::

## 8.3.6 Vérifier BGP

```text
show ip bgp summary           ! état des sessions, nombre de préfixes reçus
show ip bgp neighbors         ! détail d'un voisin (état, capacités, compteurs)
show ip bgp                   ! table BGP complète
show ip route bgp             ! routes BGP installées dans la table de routage (code B)
```

:::examen Ce qui tombe à l'examen
Distinguer eBGP et iBGP (TTL, AS-PATH, next-hop, règle de non-réannonce) ; expliquer pourquoi `network` exige une route exacte déjà présente localement (et le rôle d'une route vers Null0) ; citer le port TCP (179), l'AD (20/200) et le rôle de LOCAL_PREF vs MED.
:::

## 8.3.7 Exercices corrigés

**Exercice 1.** R1 (AS 65001) et R2 (AS 65002) sont reliés directement. Quelle commande sur R1 établit la session, et s'agit-il d'eBGP ou d'iBGP ?

<details>
<summary>Voir le corrigé</summary>

`router bgp 65001` puis `neighbor <IP de R2> remote-as 65002` : AS différents → **eBGP**.

</details>

**Exercice 2.** Pourquoi `network 10.0.0.0 mask 255.255.0.0` échoue-t-il si la table de routage locale contient seulement `10.0.1.0/24` et `10.0.2.0/24`, mais pas `10.0.0.0/16` ?

<details>
<summary>Voir le corrigé</summary>

`network` exige une **correspondance exacte** (préfixe **et** masque) dans la table de routage locale. Il faut d'abord créer une route (souvent statique vers `Null0`) pour `10.0.0.0/16` exactement, puis l'annoncer.

</details>

**Exercice 3.** Deux routeurs iBGP R2 et R3 sont tous deux clients iBGP d'un troisième routeur R1, sans session directe entre eux. R1 reçoit une route de R2 : peut-il la réannoncer telle quelle à R3 ?

<details>
<summary>Voir le corrigé</summary>

Non, par la règle de non-réannonce iBGP → iBGP (sauf si R1 est configuré comme **route reflector**, voir 8.4) : sans maillage complet ni route reflector, R3 ne recevra jamais cette route.

</details>

**Exercice 4.** Un AS a deux liens vers le même fournisseur. Quel attribut envoie-t-il à ce fournisseur pour lui suggérer le lien d'entrée préféré ?

<details>
<summary>Voir le corrigé</summary>

Le **MED** (*Multi-Exit Discriminator*) : valeur plus basse = entrée préférée ; le fournisseur reste libre de l'ignorer selon sa propre politique.

</details>

**Exercice 5.** Donnez l'AD eBGP et iBGP, et expliquez pourquoi iBGP a une AD bien plus haute.

<details>
<summary>Voir le corrigé</summary>

eBGP = **20**, iBGP = **200**. Une AD très haute pour iBGP signifie qu'une route apprise par un IGP interne (OSPF 110, EIGRP 90) sera **préférée** à une route iBGP équivalente si les deux existent, car iBGP sert surtout à propager des routes **externes** à l'intérieur de l'AS, pas à remplacer l'IGP interne.

</details>
