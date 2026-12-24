## 10.3.1 Le réseau traditionnel : plan de contrôle et plan de données mêlés

Sur un routeur ou un switch classique, deux fonctions cohabitent **sur le même équipement** :

- **Plan de données** (*data plane*) : transmettre effectivement chaque paquet, interface par interface, le plus vite possible.
- **Plan de contrôle** (*control plane*) : décider des règles de transmission — tables de routage calculées par OSPF/BGP, tables MAC apprises, ACL, etc.

Chaque équipement calcule ses propres décisions **localement**, en coordination avec ses voisins via des protocoles distribués (OSPF, STP...). Modifier une politique à l'échelle du réseau entier exige de toucher **chaque équipement individuellement**.

## 10.3.2 SDN : séparer les deux plans

Le **SDN** (*Software-Defined Networking*) sépare explicitement ces deux fonctions : les équipements réseau ne gardent que le **plan de données** (transmission pure, rapide, en matériel), tandis que le **plan de contrôle** est **centralisé** dans un logiciel séparé, le **contrôleur SDN**, qui calcule les décisions pour **tout le réseau** et les pousse vers les équipements.

| | Réseau traditionnel | SDN |
|---|---|---|
| Plan de contrôle | Distribué, sur chaque équipement | **Centralisé**, dans le contrôleur |
| Vue du réseau | Chaque équipement ne voit que ses voisins directs | Le contrôleur a une **vue globale** de la topologie |
| Modifier une politique | Équipement par équipement, souvent manuellement | **Une seule interface**, programmable |
| Protocole entre équipement et contrôleur | N/A | **OpenFlow** (le plus répandu historiquement) |

:::retenir L'analogie utile : un chef d'orchestre plutôt que des musiciens qui s'accordent entre eux
Un réseau traditionnel ressemble à des musiciens qui s'écoutent mutuellement pour rester synchronisés (protocoles distribués). Le SDN introduit un chef d'orchestre (le contrôleur) qui voit la partition complète et dirige chaque musicien (équipement) individuellement — plus de cohérence globale, au prix d'un point de décision centralisé à sécuriser et rendre hautement disponible.
:::

## 10.3.3 OpenFlow : le protocole de référence entre contrôleur et équipements

**OpenFlow** (ONF, *Open Networking Foundation*) est le protocole standard le plus connu pour cette communication contrôleur ↔ équipement. Un switch OpenFlow maintient une ou plusieurs **tables de flux** (*flow tables*), chaque entrée composée de :

- **Champs de correspondance** (*match fields*) : critères identifiant un flux (adresses MAC/IP source-destination, ports, VLAN...).
- **Actions** : que faire des paquets correspondants (transmettre vers un port précis, modifier un champ, rejeter, envoyer au contrôleur pour décision...).
- **Compteurs** : statistiques (paquets/octets traités) par entrée, utiles pour la supervision.

```
Paquet entrant → recherche dans la table de flux
   ├─ Correspondance trouvée → applique l'action (transmettre, modifier, rejeter)
   └─ Aucune correspondance → envoie le paquet au contrôleur (« Packet-In »), qui décide et installe une nouvelle règle (« Flow-Mod »)
```

:::exemple Le premier paquet d'un nouveau flux
Un switch OpenFlow qui reçoit un paquet sans règle correspondante l'envoie au contrôleur (*Packet-In*). Le contrôleur, avec sa vue globale du réseau, décide du chemin et installe une règle (*Flow-Mod*) sur les switchs concernés : tous les paquets suivants du même flux sont ensuite traités directement par le plan de données, sans repasser par le contrôleur — seul le **premier** paquet d'un nouveau flux subit ce détour.
:::

## 10.3.4 Les bénéfices recherchés, et le compromis central

- **Programmabilité** : une politique de sécurité ou de routage peut être écrite en code et appliquée uniformément à tout le réseau depuis le contrôleur, plutôt que configurée équipement par équipement.
- **Visibilité globale** : le contrôleur connaît l'état complet du réseau, utile pour l'ingénierie de trafic ou la détection d'anomalies.
- **Matériel simplifié** : les switchs n'ont plus besoin d'implémenter des protocoles de routage complexes eux-mêmes, seulement l'exécution de règles de flux.

:::attention Le contrôleur devient un point de défaillance critique
Centraliser le plan de contrôle crée un **point unique de défaillance** potentiel : si le contrôleur tombe (ou est submergé par les Packet-In), de nouveaux flux peuvent ne plus pouvoir être établis. Les déploiements réels prévoient donc des contrôleurs **redondants** et une latence maîtrisée entre contrôleur et équipements — le SDN ne supprime pas le besoin de haute disponibilité, il le déplace.
:::

:::examen Ce qui tombe à l'examen
Expliquer la séparation plan de contrôle / plan de données en SDN par rapport à un réseau traditionnel ; décrire une table de flux OpenFlow (match/action/compteurs) et le mécanisme Packet-In/Flow-Mod ; citer les bénéfices (programmabilité, vue globale) et le risque principal (point de défaillance centralisé).
:::

## 10.3.5 Exercices corrigés

**Exercice 1.** Dans un réseau traditionnel, pour changer une politique de routage sur 50 switchs, combien d'équipements faut-il reconfigurer individuellement ? Et en SDN ?

<details>
<summary>Voir le corrigé</summary>

Traditionnel : **50**, un par un (ou via un script d'automatisation externe, voir 10.5). SDN : **un seul point**, le contrôleur, qui pousse la nouvelle politique à tous les équipements concernés.

</details>

**Exercice 2.** Un switch OpenFlow reçoit un paquet pour lequel aucune règle de sa table de flux ne correspond. Que se passe-t-il ?

<details>
<summary>Voir le corrigé</summary>

Le switch envoie le paquet au contrôleur via un message **Packet-In** ; le contrôleur décide du traitement et installe une nouvelle règle via un message **Flow-Mod**, que le switch applique ensuite directement pour les paquets suivants du même flux.

</details>

**Exercice 3.** Quel est le principal risque architectural introduit par la centralisation du plan de contrôle en SDN ?

<details>
<summary>Voir le corrigé</summary>

Le contrôleur devient un **point de défaillance critique** : s'il tombe ou est submergé, de nouveaux flux peuvent ne plus être établis. D'où la nécessité de contrôleurs redondants en déploiement réel.

</details>
