## 8.4.1 L'algorithme complet de sélection de route BGP

Quand BGP reçoit **plusieurs chemins** vers le même préfixe, il les compare **attribut par attribut**, dans un ordre strict, et s'arrête au premier qui les départage :

| Ordre | Critère | Règle |
|---|---|---|
| 1 | **Weight** | Le plus haut (propre à Cisco, local au routeur, jamais transmis) |
| 2 | **Local Preference** | La plus haute (propre à l'AS, transmise en iBGP) |
| 3 | **Route originée localement** | Préférée (via `network`, redistribution ou agrégation) |
| 4 | **Longueur de l'AS-PATH** | La plus courte |
| 5 | **Code d'origine** | IGP < EGP < Incomplete |
| 6 | **MED** | Le plus bas (comparé seulement entre routes du même AS voisin, sauf config contraire) |
| 7 | **eBGP vs iBGP** | eBGP préféré |
| 8 | **Métrique IGP vers le next-hop** | La plus basse |
| 9 | **Ancienneté de la route** | La plus ancienne (eBGP seulement, stabilité) |
| 10 | **Router ID le plus bas** | Départage final la plupart du temps |
| 11 | **Adresse IP du voisin la plus basse** | Dernier recours |

:::retenir Une suite de départages, pas un score
Il n'y a **pas** de calcul global : BGP compare le critère 1, et si toutes les routes sont ex æquo, passe au critère 2, et ainsi de suite. C'est pour cela qu'un seul attribut mal configuré (par exemple un Weight oublié sur un routeur) peut faire basculer tout le trafic d'un AS entier vers un mauvais chemin.
:::

:::exemple Manipuler la sortie d'un AS
Pour forcer tout le trafic sortant à préférer le lien vers le FAI A plutôt que le FAI B, le plus simple et le plus prioritaire est d'augmenter la **Local Preference** des routes reçues du FAI A (critère n°2), via une `route-map` appliquée en entrée sur la session avec A. Jouer sur l'AS-PATH (en l'allongeant artificiellement côté FAI B, *AS-PATH prepending*) est une méthode plus faible, qui n'agit qu'au critère n°4 et peut être ignorée si un critère antérieur déjà tranché ailleurs.
:::

## 8.4.2 Route-maps et politiques

Une **route-map** est une suite de clauses `permit`/`deny`, chacune avec des conditions (`match`) et des actions (`set`), appliquée à l'entrée ou à la sortie d'une session BGP :

```text
ip prefix-list CLIENTS permit 198.51.100.0/24
!
route-map DEPUIS-FAI-A permit 10
 match ip address prefix-list CLIENTS
 set local-preference 200
!
router bgp 65001
 neighbor 203.0.113.2 route-map DEPUIS-FAI-A in
```

- `match` sélectionne les routes concernées (préfixe, AS-PATH, community...).
- `set` modifie un attribut (`local-preference`, `metric` pour le MED, `community`, `weight`...).
- Une route-map sans clause correspondante **rejette implicitement** tout le reste (comme une ACL) : toujours terminer par une clause `permit` englobante si l'intention n'est pas de tout filtrer.

## 8.4.3 Communities

Une **community** BGP est une étiquette de 32 bits (notée `AS:valeur`, par exemple `65001:100`) attachée à une route, qui ne change **aucun** comportement par elle-même : elle sert à **marquer** des routes pour qu'une politique s'applique ensuite dessus, chez soi ou chez un partenaire.

| Community standard | Effet |
|---|---|
| `no-export` | La route n'est **jamais** réannoncée en dehors de la confederation/AS |
| `no-advertise` | La route n'est **jamais** réannoncée à **aucun** voisin BGP |
| `internet` (implicite) | Comportement normal, annonçable partout |

Les opérateurs définissent aussi des communities **propres** (souvent documentées publiquement) pour des services comme « ne pas annoncer vers l'Europe » ou « réduire la préférence de cette route chez le partenaire » — une forme de télécommande à distance de la politique de routage d'un tiers, **par accord mutuel**.

## 8.4.4 Route reflectors et confederations

Deux solutions au problème du maillage complet iBGP (8.3.3) :

### Route reflector (RR)

Un routeur désigné **route reflector** est autorisé à **réannoncer** une route apprise d'un client iBGP vers d'autres clients iBGP (dérogation à la règle de non-réannonce), ce qui évite le maillage en O(n²) :

```text
router bgp 65001
 neighbor 10.0.0.2 remote-as 65001
 neighbor 10.0.0.2 route-reflector-client
```

- Les routeurs non reconfigurés deviennent des **clients** du RR, qui leur relaie les routes des autres clients.
- Pour la résilience, on déploie en général **deux route reflectors** redondants.
- Un attribut `ORIGINATOR_ID` et une liste `CLUSTER_LIST` évitent les boucles entre route reflectors (équivalents du Router ID et de l'AS-PATH pour ce mécanisme).

### Confederations

Découpe un grand AS en **sous-AS privés**, invisibles de l'extérieur : les sessions entre sous-AS ressemblent à de l'eBGP (donc pleinement maillées n'est plus nécessaire), mais l'ensemble s'annonce à l'extérieur comme un **AS unique**.

:::attention RR ou confederation ?
Le **route reflector** est la solution la plus répandue (déploiement progressif, sans redécouper l'AS). La **confederation** demande une réorganisation plus lourde (renumérotation logique en sous-AS) mais permet d'appliquer des politiques différentes entre sous-AS, utile pour de très grands opérateurs multi-régions.
:::

## 8.4.5 Multihoming et filtrage des annonces

Une entreprise connectée à **deux FAI** (*multihomed*) doit décider comment entrer et sortir :

- **Pour le trafic sortant** : jouer sur la Local Preference (8.4.1).
- **Pour le trafic entrant** : AS-PATH prepending, MED, ou plus simplement n'annoncer qu'un sous-ensemble de préfixes à chaque FAI.
- **Filtrer ce qu'on annonce et ce qu'on accepte** est une obligation de sécurité : un `prefix-list` ou une `route-map` en entrée doit rejeter les préfixes trop spécifiques (`/25` à `/32` reçus d'un pair, souvent filtrés), les préfixes privés (RFC 1918) annoncés par erreur, et le **propre AS** de l'entreprise réannoncé par un tiers (signe de fuite de routage, *route leak*).

:::retenir BGP est une affaire de confiance
BGP n'a **aucun mécanisme d'authenticité des annonces** par défaut : n'importe quel AS peut, par erreur ou malveillance, annoncer un préfixe qui ne lui appartient pas (*BGP hijacking*). Les RIR déploient progressivement **RPKI** (*Resource Public Key Infrastructure*) pour signer cryptographiquement « cet AS a le droit d'annoncer ce préfixe », vérifiable par les opérateurs qui activent la validation d'origine.
:::

:::examen Ce qui tombe à l'examen
Réciter dans l'ordre les 11 critères de sélection BGP (au moins les 6 premiers) ; écrire une route-map simple avec `match`/`set` ; expliquer pourquoi un route reflector déroge à la règle iBGP ; définir `no-export` et `no-advertise` ; citer le principe du BGP hijacking et le rôle de RPKI.
:::

## 8.4.6 Exercices corrigés

**Exercice 1.** Deux routes vers le même préfixe ont la même Local Preference, mais l'une a un AS-PATH de 3 AS et l'autre de 5 AS. Laquelle est préférée, et pourquoi ne faut-il pas s'arrêter au critère Weight pour le dire ?

<details>
<summary>Voir le corrigé</summary>

La route à **3 AS** (AS-PATH le plus court, critère n°4) est préférée — à condition que le Weight (n°1) et la Local Preference (n°2) soient déjà égaux, ce qui est précisé dans l'énoncé. On ne peut conclure sur un critère qu'après avoir vérifié que tous les critères précédents sont à égalité.

</details>

**Exercice 2.** Une entreprise veut que tout le trafic sortant passe par le FAI A sauf en cas de panne. Quel attribut modifier, sur quelle session, et avec quelle action ?

<details>
<summary>Voir le corrigé</summary>

Augmenter la **Local Preference** des routes reçues du FAI A (route-map `in` sur la session avec A, `set local-preference` à une valeur supérieure à celle du FAI B) : critère n°2, prioritaire sur l'AS-PATH.

</details>

**Exercice 3.** À quoi sert la community `no-export` sur une route annoncée à un partenaire ?

<details>
<summary>Voir le corrigé</summary>

Elle demande au partenaire de **ne jamais réannoncer** cette route en dehors de son AS (ou de sa confederation) : utile pour partager une route en transit limité sans qu'elle ne fuite vers le reste d'Internet.

</details>

**Exercice 4.** Pourquoi un route reflector a-t-il besoin d'un `ORIGINATOR_ID` et d'une `CLUSTER_LIST` ?

<details>
<summary>Voir le corrigé</summary>

Parce qu'il déroge à la règle normale de non-réannonce iBGP → iBGP, il doit se protéger contre les boucles qui en découleraient : `ORIGINATOR_ID` identifie le routeur d'origine de la route (pour qu'il la rejette s'il la revoit), `CLUSTER_LIST` trace les clusters de route reflectors déjà traversés (équivalent de l'AS-PATH pour ce mécanisme interne).

</details>

**Exercice 5.** Un opérateur mal configuré annonce par erreur le préfixe d'une grande entreprise, détournant une partie de son trafic. Comment nomme-t-on cet incident et quelle technologie permet de s'en prémunir ?

<details>
<summary>Voir le corrigé</summary>

**BGP hijacking** (détournement de préfixe). La **RPKI** permet de signer cryptographiquement quel AS est autorisé à annoncer quel préfixe, et aux opérateurs qui valident l'origine de rejeter les annonces non conformes.

</details>
