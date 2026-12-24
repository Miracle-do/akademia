## 9.4.1 Pourquoi la QoS : toutes les applications ne souffrent pas pareil de la congestion

Sur un lien saturé, un transfert de fichier qui attend 200 ms de plus ne se remarque pas ; un appel voix ou une visioconférence avec 200 ms de latence variable devient inutilisable. La **QoS** (*Quality of Service*) ne crée pas de bande passante supplémentaire : elle **priorise** certains flux par rapport à d'autres pendant les moments de congestion, selon une politique définie à l'avance.

| Sensibilité | Application | Exigence principale |
|---|---|---|
| Très élevée | Voix (VoIP) | **Latence** et **gigue** (variation de délai) très faibles ; perte de paquets tolérée en petite quantité |
| Élevée | Visioconférence | Latence et gigue faibles, bande passante garantie |
| Moyenne | Applications métier interactives | Latence raisonnable, pertes rares |
| Faible | Transfert de fichiers, sauvegardes, mises à jour | Bande passante importante, latence peu importante |

## 9.4.2 Les quatre étapes de la QoS

1. **Classification** : identifier à quel type de trafic appartient un paquet (par port, par adresse, par application via DPI...).
2. **Marquage** : inscrire cette classification dans le paquet lui-même, pour que les équipements suivants n'aient pas à reclasser.
3. **Mise en file d'attente et ordonnancement** (*queuing/scheduling*) : décider dans quel ordre les paquets en attente sont transmis.
4. **Policing et shaping** : faire respecter un débit maximal pour une classe de trafic.

### Marquage : CoS, ToS/DSCP

- **CoS** (*Class of Service*) : 3 bits dans l'en-tête 802.1Q (couche 2), donc **perdu dès qu'on sort du domaine Ethernet commuté**.
- **DSCP** (*Differentiated Services Code Point*) : 6 bits dans l'en-tête IP (ancien champ ToS réinterprété), **porté de bout en bout**, y compris à travers des routeurs — c'est le marquage de référence pour la QoS moderne.

| Classe DSCP (PHB) | Usage typique | Valeur décimale courante |
|---|---|---|
| **EF** (*Expedited Forwarding*) | Voix, trafic temps réel critique | 46 |
| **AF** (*Assured Forwarding*, 4 classes × 3 niveaux de rejet) | Trafic métier avec garantie relative | AF41 = 34, par exemple |
| **CS** (*Class Selector*, rétrocompatible avec l'ancien ToS) | Compatibilité avec les anciens marquages | CS0 à CS7 |
| **BE** (*Best Effort*) | Trafic par défaut, sans garantie | 0 |

:::retenir DiffServ, pas IntServ
Deux philosophies existent : **IntServ** (*Integrated Services*) réserve explicitement de la bande passante **par flux** de bout en bout (signalisation RSVP) — précis mais ne passe pas à l'échelle d'Internet. **DiffServ** (*Differentiated Services*, DSCP) classe le trafic en un **petit nombre de catégories** marquées dans chaque paquet, chaque équipement appliquant localement sa politique sans état par flux à maintenir : c'est le modèle qui a gagné en pratique, à l'échelle d'un réseau d'opérateur ou d'entreprise.
:::

## 9.4.3 Files d'attente et ordonnancement

Sur un lien congestionné, plusieurs paquets attendent leur tour dans des **files** ; l'ordre de sortie dépend de la méthode :

- **FIFO** (*First In, First Out*) : aucune priorité, premier arrivé premier servi — inadapté dès qu'un trafic doit être privilégié.
- **PQ** (*Priority Queuing*) : une file stricte est toujours vidée en premier — risque de **famine** des autres files si la file prioritaire est toujours pleine.
- **WFQ** (*Weighted Fair Queuing*) : répartit équitablement la bande passante entre flux, en tenant compte d'un poids.
- **LLQ** (*Low Latency Queuing*) : combine une file **stricte prioritaire** (pour la voix, avec une bande passante **plafonnée** pour éviter la famine des autres files) et du CBWFQ (*Class-Based WFQ*) pour le reste — c'est le modèle standard recommandé pour la voix sur IP en entreprise.

## 9.4.4 Policing et shaping : deux façons de faire respecter un débit

| | **Policing** (limitation stricte) | **Shaping** (lissage) |
|---|---|---|
| Paquets en excès | **Rejetés** (ou re-marqués à une priorité plus basse) | **Mis en attente** dans une file tampon, puis transmis plus tard |
| Débit en sortie | Peut rester en pics puis chutes brutales | Lissé, régulier |
| Usage typique | Limiter un client à son forfait contractuel (FAI) | Adapter un débit LAN rapide à un lien WAN plus lent sans provoquer de rejets |
| Mémoire tampon | Aucune (rejet immédiat) | Utilise une file d'attente |

:::exemple Pourquoi le shaping est préféré en sortie vers un lien WAN plus lent
Un site relié en Gigabit Ethernet local mais avec un lien WAN loué à 10 Mb/s générerait, avec du simple policing, des rejets brutaux dès que le trafic dépasse 10 Mb/s en rafale. Le shaping **lisse** ces rafales en les mettant en attente plutôt qu'en les jetant, réduisant les retransmissions et améliorant le débit effectif perçu par les applications.
:::

## 9.4.5 Configurer une politique QoS simple (MQC - Modular QoS CLI)

```text
class-map match-all VOIX
 match dscp ef
!
policy-map SORTIE-WAN
 class VOIX
  priority percent 20
 class class-default
  fair-queue
!
interface g0/1
 service-policy output SORTIE-WAN
```

- **class-map** : définit **quoi** classifier (ici, tout paquet marqué DSCP EF).
- **policy-map** : définit **quoi faire** de chaque classe (ici, une file prioritaire plafonnée à 20 % de la bande passante du lien pour la voix — LLQ — et un partage équitable pour le reste).
- **service-policy** : applique la politique à une interface, en **entrée** ou en **sortie**.

:::examen Ce qui tombe à l'examen
Expliquer pourquoi CoS (couche 2) ne survit pas à une traversée de routeur, contrairement à DSCP (couche 3) ; comparer policing et shaping (rejet vs mise en attente) ; décrire LLQ et pourquoi une file stricte sans plafond créerait un risque de famine ; écrire une politique MQC simple (class-map / policy-map / service-policy).
:::

## 9.4.6 Exercices corrigés

**Exercice 1.** Un paquet marqué uniquement en CoS (802.1Q) traverse un routeur L3 vers un autre domaine Ethernet. Son marquage de priorité survit-il ?

<details>
<summary>Voir le corrigé</summary>

**Non** : le CoS est un champ de couche 2 (dans l'en-tête 802.1Q), perdu dès que le paquet est routé entre deux domaines Ethernet. Seul le DSCP, porté dans l'en-tête IP, traverse les routeurs de bout en bout.

</details>

**Exercice 2.** Pourquoi une file de priorité stricte (PQ) sans aucun plafond peut-elle affamer tout le reste du trafic ?

<details>
<summary>Voir le corrigé</summary>

Si la file prioritaire est toujours vidée en premier et reste constamment alimentée, les autres files ne sont jamais servies tant qu'il reste des paquets prioritaires à transmettre : d'où l'usage de LLQ, qui plafonne la bande passante allouée à la file stricte.

</details>

**Exercice 3.** Un opérateur veut faire respecter strictement le forfait contractuel d'un client, quitte à rejeter l'excédent en rafale. Policing ou shaping ?

<details>
<summary>Voir le corrigé</summary>

**Policing** : il rejette (ou re-marque) immédiatement le trafic en excès, sans mémoire tampon — adapté à l'application stricte d'un contrat de débit.

</details>

**Exercice 4.** À quoi correspond la classe DSCP EF, et pour quel type de trafic est-elle réservée ?

<details>
<summary>Voir le corrigé</summary>

**EF (Expedited Forwarding)**, valeur décimale 46 : réservée au trafic le plus sensible à la latence et à la gigue, typiquement la voix sur IP.

</details>
