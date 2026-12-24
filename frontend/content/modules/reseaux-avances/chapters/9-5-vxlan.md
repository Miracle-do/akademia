## 9.5.1 Le problème que VXLAN résout : 4 094 VLAN, ce n'est plus assez

Un identifiant de VLAN 802.1Q tient sur **12 bits** : 4 094 VLAN utilisables au maximum sur un réseau de couche 2. Dans un grand data center multi-locataire (cloud, hébergement), où chaque client ou chaque application peut vouloir son propre domaine de diffusion isolé, cette limite est atteinte très vite. **VXLAN** (*Virtual Extensible LAN*, RFC 7348) résout le problème en encapsulant les trames Ethernet dans des paquets **IP/UDP**, avec un identifiant de segment sur **24 bits**.

| | VLAN (802.1Q) | VXLAN |
|---|---|---|
| Taille de l'identifiant | 12 bits | **24 bits** |
| Segments maximum | 4 094 | **16 777 215** (~16,7 millions) |
| Transport | Trame Ethernet native | **Encapsulée en UDP**, port **4789** |
| Portée | Un seul domaine de diffusion L2 contigu | **Un réseau L3 routé** (le LAN virtuel peut s'étendre au-dessus de n'importe quelle topologie IP) |

:::retenir L'idée centrale : un réseau virtuel de couche 2 au-dessus d'un réseau physique de couche 3
VXLAN crée un **overlay** : du point de vue des machines virtuelles ou des serveurs connectés, tout se comporte comme un VLAN Ethernet classique (même domaine de diffusion, ARP fonctionne normalement). En dessous, l'**underlay** physique est un simple réseau IP routé (souvent en architecture spine-leaf, 9.6) : aucune contrainte de contiguïté de couche 2 entre les racks ou les salles.
:::

## 9.5.2 VTEP : le point de bascule entre overlay et underlay

Le **VTEP** (*VXLAN Tunnel Endpoint*) est l'équipement qui **encapsule** une trame Ethernet sortante dans un paquet VXLAN, et **dé-encapsule** un paquet VXLAN entrant pour en extraire la trame Ethernet d'origine. Un VTEP peut être :

- **Logiciel** : le commutateur virtuel d'un hyperviseur (chaque serveur physique hébergeant des VM devient son propre VTEP).
- **Matériel** : un switch ou routeur physique dédié, agissant comme passerelle VXLAN pour des équipements qui ne parlent pas VXLAN eux-mêmes.

### Structure du paquet VXLAN

```
[En-tête Ethernet externe] [En-tête IP externe] [En-tête UDP, port dest. 4789] [En-tête VXLAN, VNI 24 bits] [Trame Ethernet originale complète]
```

:::attention L'overhead qui oblige à augmenter la MTU
L'encapsulation ajoute environ **50 à 54 octets** par trame (en-têtes Ethernet, IP, UDP et VXLAN externes). Une trame originale déjà proche de 1 500 octets dépasserait la MTU standard une fois encapsulée : il faut augmenter la MTU de l'**underlay** (souvent à 1 600 ou 9 000 octets en *jumbo frames*) pour éviter une fragmentation coûteuse en performance.
:::

## 9.5.3 VNI : l'identifiant de segment

Le **VNI** (*VXLAN Network Identifier*, 24 bits) joue exactement le rôle d'un VLAN ID, mais avec un espace d'adressage bien plus grand : deux machines ne peuvent communiquer en couche 2 virtuelle que si elles appartiennent au **même VNI**, quelle que soit leur localisation physique réelle dans le data center.

## 9.5.4 Comment un VTEP trouve-t-il la destination ? Le problème du BUM traffic

Un VTEP qui reçoit une trame **inconnue** (destination MAC jamais vue), une **diffusion** (ARP) ou du **multicast** (*BUM traffic* : *Broadcast, Unknown-unicast, Multicast*) doit la transmettre à **tous** les autres VTEP participant au même VNI, exactement comme un switch inonderait un VLAN classique. Deux approches historiques :

- **Multicast IP sur l'underlay** : chaque VNI est associé à un groupe multicast ; le BUM traffic encapsulé est envoyé à ce groupe. Fonctionne, mais exige que l'underlay supporte le multicast (PIM, 8.6) — une contrainte opérationnelle supplémentaire.
- **Ingress replication** (sans multicast) : le VTEP source envoie une copie **unicast** du BUM traffic à chacun des autres VTEP connus un par un — plus simple côté underlay, mais plus coûteux en bande passante si de nombreux VTEP participent.

La solution moderne et dominante, qui évite ces deux compromis, est un **plan de contrôle** dédié : **EVPN** (9.6), qui annonce les adresses MAC et IP par BGP plutôt que de s'appuyer sur l'inondation.

:::examen Ce qui tombe à l'examen
Expliquer pourquoi 4 094 VLAN est insuffisant en grand data center et comment le VNI (24 bits) résout ce problème ; décrire le rôle du VTEP et la structure du paquet VXLAN (port UDP 4789) ; justifier l'augmentation de MTU côté underlay ; expliquer le problème du BUM traffic et les deux approches (multicast vs ingress replication).
:::

## 9.5.5 Exercices corrigés

**Exercice 1.** Pourquoi un grand data center multi-locataire ne peut-il pas se contenter de VLAN 802.1Q classiques ?

<details>
<summary>Voir le corrigé</summary>

Un VLAN ID tient sur 12 bits, soit 4 094 segments maximum : largement insuffisant dès que de nombreux clients ou applications ont chacun besoin de leur propre domaine isolé. Le VNI VXLAN, sur 24 bits, offre environ 16,7 millions de segments possibles.

</details>

**Exercice 2.** Une trame Ethernet de 1 500 octets est encapsulée en VXLAN. L'underlay a une MTU de 1 500 octets. Que se passe-t-il, et comment l'éviter ?

<details>
<summary>Voir le corrigé</summary>

Le paquet encapsulé dépasse la MTU de l'underlay (overhead d'environ 50-54 octets) : il serait fragmenté, ce qui dégrade sérieusement la performance. On évite ce problème en augmentant la MTU des équipements de l'underlay (par exemple 1 600 octets ou des jumbo frames à 9 000 octets).

</details>

**Exercice 3.** Un VTEP reçoit une trame ARP (diffusion) à transmettre sur son VNI. Quelles sont les deux approches possibles sans plan de contrôle EVPN, et quel est l'inconvénient de chacune ?

<details>
<summary>Voir le corrigé</summary>

**Multicast sur l'underlay** (exige que l'underlay supporte PIM/multicast) ou **ingress replication** (le VTEP source envoie une copie unicast à chaque autre VTEP, ce qui coûte en bande passante si beaucoup de VTEP participent au VNI).

</details>
