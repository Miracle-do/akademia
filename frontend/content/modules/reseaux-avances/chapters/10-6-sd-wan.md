## 10.6.1 Le problème du WAN traditionnel multi-sites

Une entreprise avec de nombreuses agences relie historiquement chacune au siège par des liens **MPLS** loués, chers, provisionnés manuellement (délai de plusieurs semaines pour un nouveau site), et peu flexibles : tout le trafic, y compris celui destiné à des services cloud publics, transite souvent par le siège avant de ressortir vers Internet (*trombone effect*, ou *hairpinning*), ajoutant une latence inutile.

## 10.6.2 SD-WAN : appliquer les principes du SDN au réseau étendu

Le **SD-WAN** (*Software-Defined WAN*) applique au réseau étendu la même idée centrale que le SDN (10.3) appliquée au data center : séparer le **plan de contrôle** (centralisé, dans un contrôleur/orchestrateur cloud ou on-premise) du **plan de données** (les équipements SD-WAN déployés sur chaque site), et **abstraire les liens physiques sous-jacents**.

| | WAN traditionnel (MPLS) | SD-WAN |
|---|---|---|
| Liens utilisés | Généralement MPLS uniquement | **N'importe quelle combinaison** : MPLS, fibre Internet, 4G/5G, VSAT... |
| Choix du chemin | Fixe, déterminé par le routage statique/IGP du lien loué | **Dynamique**, selon les performances mesurées en continu (latence, gigue, perte) et le type d'application |
| Provisionnement d'un nouveau site | Plusieurs semaines (installation du lien MPLS) | **Zero-touch provisioning** : un boîtier préconfiguré en usine se connecte seul au contrôleur dès son branchement |
| Accès direct à Internet/cloud | Souvent en hairpinning via le siège | **Local breakout** : sortie directe vers Internet depuis chaque site, sans détour |

:::retenir L'overlay SD-WAN, comme VXLAN mais pour le WAN
Comme VXLAN crée un réseau virtuel au-dessus d'un underlay IP quelconque (9.5), le SD-WAN crée des tunnels chiffrés **au-dessus** de n'importe quel lien physique sous-jacent (MPLS, Internet, 4G) : les sites communiquent via cet overlay logique, sans se soucier de la nature exacte du lien physique traversé à un instant donné.
:::

## 10.6.3 Le routage conscient des applications

La caractéristique la plus visible du SD-WAN est le **routage applicatif** (*application-aware routing*) : le contrôleur peut identifier le type de trafic (visioconférence, voix, ERP critique, navigation web générale) et choisir **dynamiquement** le lien le plus adapté à cet instant, selon des règles de **SLA applicatif** (seuils de latence/gigue/perte tolérés par type d'application).

:::exemple Basculer automatiquement un flux voix en cas de dégradation
Un site a deux liens actifs simultanément : un MPLS stable mais limité en débit, et une connexion Internet fibre plus rapide mais parfois instable. Le SD-WAN mesure en continu la qualité de chaque lien ; si la gigue sur le lien Internet dépasse le seuil toléré pour la voix, le trafic voix bascule automatiquement vers le lien MPLS pour ce flux précis, tandis que la navigation web générale continue d'utiliser le lien Internet moins coûteux — une décision **par application**, pas un simple basculement de secours tout-ou-rien.
:::

## 10.6.4 Zero-touch provisioning : déployer un site sans ingénieur sur place

Un boîtier SD-WAN, préconfiguré par son numéro de série dans le contrôleur central avant expédition, n'a besoin d'aucune configuration manuelle sur site : branché et connecté à Internet (par n'importe quel moyen disponible localement), il contacte automatiquement le contrôleur, s'authentifie, et télécharge sa configuration complète — une personne sans compétence réseau peut physiquement installer le boîtier.

:::attention Le SD-WAN ne supprime pas le besoin de sécurité, il la déplace
Ouvrir un accès Internet direct (local breakout) sur chaque site augmente la **surface d'exposition** par rapport à un trafic systématiquement centralisé via un pare-feu de siège unique. Les déploiements SD-WAN sérieux intègrent des fonctions de sécurité **distribuées** sur chaque site (pare-feu local, parfois une passerelle cloud de sécurité - *SASE*, *Secure Access Service Edge*, qui combine SD-WAN et sécurité cloud) plutôt que de reporter cette responsabilité uniquement sur le siège.
:::

:::examen Ce qui tombe à l'examen
Expliquer le problème du hairpinning en WAN traditionnel MPLS ; décrire le principe de l'overlay SD-WAN au-dessus de liens hétérogènes (MPLS, Internet, 4G) ; expliquer le routage conscient des applications et donner un exemple de bascule dynamique ; définir le zero-touch provisioning et le local breakout, et le compromis de sécurité qu'il introduit.
:::

## 10.6.5 Exercices corrigés

**Exercice 1.** Pourquoi un WAN MPLS traditionnel provoque-t-il souvent un détour inutile (hairpinning) pour un trafic destiné à un service cloud public ?

<details>
<summary>Voir le corrigé</summary>

Parce que tout le trafic d'une agence transite historiquement par le siège avant de ressortir vers Internet, même quand la destination finale (un service cloud) n'a aucun rapport avec le siège : un détour de latence inutile que le SD-WAN évite via le local breakout.

</details>

**Exercice 2.** Un site a un lien MPLS stable et un lien Internet moins cher mais parfois instable. Le trafic voix bascule automatiquement vers le MPLS quand la gigue Internet dépasse un seuil, tandis que la navigation web reste sur Internet. Comment nomme-t-on ce mécanisme ?

<details>
<summary>Voir le corrigé</summary>

Le **routage conscient des applications** (*application-aware routing*) : une décision de chemin différenciée par type d'application et par SLA applicatif, pas un simple basculement de secours global.

</details>

**Exercice 3.** Qu'est-ce que le zero-touch provisioning, et pourquoi réduit-il considérablement le délai de déploiement d'un nouveau site par rapport à un lien MPLS classique ?

<details>
<summary>Voir le corrigé</summary>

Un boîtier préconfiguré en usine se connecte seul au contrôleur central dès son branchement et télécharge sa configuration automatiquement, sans ingénieur réseau sur place ni installation de lien dédié prenant plusieurs semaines comme pour un MPLS classique.

</details>

**Exercice 4.** Pourquoi le local breakout (sortie Internet directe sur chaque site) augmente-t-il la surface d'exposition, et comment les déploiements SD-WAN compensent-ils ce risque ?

<details>
<summary>Voir le corrigé</summary>

Chaque site expose désormais sa propre sortie Internet, au lieu d'un unique point de sortie centralisé et protégé au siège. Les déploiements sérieux distribuent la sécurité sur chaque site (pare-feu local, passerelle SASE) plutôt que de reporter toute la protection sur un seul point central.

</details>
