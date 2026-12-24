# 11.5 · Architecture WLAN d'entreprise : contrôleurs et itinérance

## 1. Rappel et limite du Wi-Fi « autonome »

La Partie 5 a couvert les normes 802.11, la conception WLAN et la sécurité Wi-Fi en considérant chaque point d'accès (AP) comme une entité autonome, configurée individuellement. Cette approche (**AP autonomes**) devient ingérable au-delà de quelques dizaines d'AP : chaque mise à jour de SSID, de clé ou de canal doit être répétée partout, et rien ne coordonne les AP entre eux (canaux qui se chevauchent, itinérance mal gérée).

L'architecture d'entreprise moderne répond à ce problème avec des **AP légers (lightweight AP, LAP)** pilotés centralement par un **contrôleur WLAN (WLC, Wireless LAN Controller)**.

## 2. Architecture « split-MAC »

Dans l'architecture lightweight, les fonctions de la couche MAC 802.11 sont réparties entre l'AP et le contrôleur :

| Fonction | Reste sur l'AP (temps réel) | Centralisée sur le WLC |
|---|---|---|
| Émission/réception radio, beacons, accusés de réception (ACK) | ✓ | |
| Chiffrement des trames (WPA2/WPA3) | ✓ (souvent, selon le mode) | |
| Association/authentification des clients, décisions de roaming, gestion RF (RRM), QoS globale, politiques de sécurité | | ✓ |

:::retenir
Le split-MAC sépare ce qui doit rester local (contraintes de temps réel radio, impossibles à centraliser sans latence) de ce qui peut être centralisé (décisions de gestion, politiques, coordination inter-AP).
:::

## 3. CAPWAP : le tunnel de contrôle

Les AP légers communiquent avec leur WLC via **CAPWAP (Control And Provisioning of Wireless Access Points)**, protocole standardisé (RFC 5415, dérivé de LWAPP propriétaire Cisco) qui établit deux tunnels UDP distincts :

| Tunnel | Port UDP | Contenu |
|---|---|---|
| **Control** | 5246 | Messages de configuration, de gestion, de statistiques — toujours chiffré (DTLS) |
| **Data** | 5247 | Trafic utilisateur réel (données des clients Wi-Fi), chiffrement DTLS optionnel selon le déploiement |

:::exemple
Un AP léger qui démarre découvre automatiquement son WLC (par DHCP option 43, DNS, ou diffusion locale), établit le tunnel CAPWAP, télécharge sa configuration (SSID, canaux, puissance) et devient opérationnel — sans qu'un technicien n'ait besoin de le configurer individuellement sur site.
:::

## 4. Gestion radio centralisée (RRM)

Le WLC ne fait pas que relayer le trafic : il pilote activement la couche radio de tous ses AP via **RRM (Radio Resource Management)** :

- **Attribution dynamique des canaux (DCA)** : ajuste automatiquement le canal de chaque AP pour minimiser les interférences co-canal avec les AP voisins.
- **Contrôle de puissance dynamique (TPC)** : ajuste la puissance d'émission de chaque AP pour une couverture optimale sans chevauchement excessif.
- **Détection de trous de couverture** : si un AP tombe en panne, les AP voisins peuvent augmenter leur puissance pour limiter la perte de couverture (« self-healing »).

## 5. Itinérance (roaming) : trois scénarios

Quand un client Wi-Fi se déplace d'un AP à un autre en gardant une session active (appel voix, visioconférence), trois cas se présentent :

### a) Itinérance intra-contrôleur
Les deux AP (source et destination) sont gérés par le **même** WLC. Le contrôleur, qui maintient déjà la base de données des clients associés à l'ensemble de ses AP, met simplement à jour l'association en interne. C'est le cas le plus simple et le plus rapide.

### b) Itinérance inter-contrôleurs, couche 2
Les deux AP sont gérés par des WLC **différents**, mais le client reste sur le **même sous-réseau IP** (même VLAN logique côté client). Les deux WLC échangent l'état du client (clés de session, contexte de sécurité) via un **groupe de mobilité (mobility group)** pour éviter une nouvelle authentification complète — le client garde son adresse IP.

### c) Itinérance inter-contrôleurs, couche 3
Les deux AP sont gérés par des WLC différents, et le client change de **sous-réseau IP** en se déplaçant (topologie où chaque WLC sert un sous-réseau distinct). Pour éviter que le client perde sa session (changement d'IP = rupture TCP), on utilise un mécanisme d'**ancrage (mobility anchor)** : le WLC d'origine reste le point d'ancrage, et le trafic du client continue de transiter via un tunnel (EoIP/CAPWAP) vers ce WLC ancre, qui conserve l'IP d'origine du client malgré son déplacement physique.

:::retenir
Itinérance couche 2 = le client garde son IP car le VLAN logique est identique des deux côtés. Itinérance couche 3 = le client changerait normalement d'IP ; un tunnel vers le WLC d'ancrage masque ce changement pour préserver la session.
:::

## 6. Groupes de mobilité (mobility groups)

Un **groupe de mobilité** est un ensemble de WLC configurés pour se faire confiance mutuellement et échanger en temps réel les informations de session de leurs clients (clés, contexte QoS, politiques). Sans appartenance au même groupe de mobilité, deux WLC adjacents traiteraient chaque itinérance comme une toute nouvelle connexion : le client devrait se réauthentifier complètement (DHCP + 802.1X + association), ce qui casse les flux temps réel (voix, vidéo).

:::exemple
Un campus universitaire avec 3 bâtiments, chacun avec son propre WLC. Sans groupe de mobilité, un étudiant en appel vocal sur Teams qui marche du bâtiment A au bâtiment B perd son appel à chaque changement de WLC. Avec les 3 WLC dans le même groupe de mobilité, l'itinérance est transparente et l'appel continue sans interruption perceptible.
:::

## 7. Architectures alternatives : cloud-managed et maillage

Deux évolutions modernes de l'architecture lightweight :

- **Contrôleur dans le cloud (cloud-managed WLAN)** : le WLC n'est plus un boîtier physique sur site mais un service cloud (ex. solutions SaaS de gestion Wi-Fi) ; les AP établissent leur tunnel CAPWAP (ou équivalent propriétaire) vers Internet. Avantage : zéro contrôleur physique à maintenir sur site, gestion multi-sites centralisée depuis une seule console. Limite : dépendance à la connectivité Internet pour la gestion (le trafic data des clients, lui, reste généralement local).
- **Wi-Fi maillé (mesh)** : les AP se relient entre eux par radio plutôt que par câble Ethernet, utile pour étendre la couverture dans des zones où le câblage est impossible ou trop coûteux (entrepôts, extérieurs). Chaque saut sans fil supplémentaire réduit le débit disponible (la bande passante radio est partagée entre le lien montant et les clients).

## Exercices corrigés

**Exercice 1.** Pourquoi l'architecture split-MAC garde-t-elle certaines fonctions sur l'AP plutôt que de tout centraliser sur le WLC ?

<details><summary>Solution</summary>
Certaines fonctions (émission/réception radio, accusés de réception immédiats) ont des contraintes de temps réel strictes (microsecondes) incompatibles avec un aller-retour réseau vers un contrôleur distant. Elles restent donc locales à l'AP, alors que les décisions de gestion (association, roaming, RRM) tolèrent la latence d'une centralisation.
</details>

**Exercice 2.** Un client Wi-Fi en appel vocal se déplace entre deux AP gérés par deux WLC différents, sur deux sous-réseaux IP différents. Quel mécanisme permet d'éviter la coupure de l'appel, et pourquoi est-il nécessaire ?

<details><summary>Solution</summary>
Itinérance inter-contrôleurs de couche 3 avec ancrage de mobilité (mobility anchor) : le WLC d'origine reste le point d'ancrage IP du client, et le trafic continue de transiter vers lui via un tunnel, ce qui évite le changement d'adresse IP qui casserait la session TCP/RTP en cours.
</details>

**Exercice 3.** Sur quels deux ports UDP fonctionne CAPWAP, et que transporte chacun ?

<details><summary>Solution</summary>
UDP/5246 pour le tunnel de contrôle (configuration, gestion, toujours chiffré en DTLS), UDP/5247 pour le tunnel de données (trafic utilisateur réel des clients Wi-Fi).
</details>
