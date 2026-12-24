# 11.6 · Sécurité RF avancée et détection d'intrusion sans fil (WIPS)

## 1. Des menaces propres au médium radio

Le chapitre 5.6 a couvert la sécurité Wi-Fi « classique » (WEP/WPA/WPA2/WPA3, 802.1X). Mais le médium radio introduit des catégories de menaces qu'aucun chiffrement ne résout, car elles n'attaquent pas la confidentialité des données : elles attaquent la **disponibilité** et l'**intégrité de l'infrastructure radio** elle-même.

:::retenir
On ne peut pas « clôturer » les ondes radio comme un câble réseau : un signal Wi-Fi dépasse les murs d'un bâtiment. La sécurité RF avancée consiste à **détecter et localiser** les menaces qui exploitent cette ouverture physique, plutôt qu'à les empêcher par du chiffrement seul.
:::

## 2. Rogue AP (point d'accès non autorisé)

Un **rogue AP** est un point d'accès connecté au réseau de l'entreprise sans autorisation — souvent un salarié qui branche sa propre box Wi-Fi pour son confort, créant une porte dérobée invisible pour l'équipe sécurité qui contourne tout le pare-feu de périmètre et les contrôles 802.1X.

Classification par risque :

| Catégorie | Définition | Risque |
|---|---|---|
| **Rogue non connecté** | AP détecté en RF mais non relié au réseau filaire de l'entreprise | Faible (ex. box Wi-Fi du voisin) |
| **Rogue connecté (malicious rogue)** | AP détecté en RF **et** dont l'adresse MAC est vue sur le réseau filaire interne | Critique : porte dérobée confirmée, contourne tous les contrôles d'accès filaires |

Le WLC (chapitre 11.5) détecte les rogue AP en comparant les BSSID entendus en RF à ceux qu'il gère, puis confirme la connexion filaire en recherchant l'adresse MAC du client rogue dans les tables CAM des commutateurs.

## 3. Attaques par usurpation : Evil Twin et déauthentification

- **Evil Twin** : un attaquant déploie un AP avec le **même SSID** qu'un réseau légitime (ex. « Wifi_Entreprise »), souvent avec un signal plus puissant pour inciter les clients à s'y associer préférentiellement, afin d'intercepter leur trafic ou de capturer leurs identifiants sur un faux portail captif.
- **Attaque de désauthentification (deauth)** : exploite le fait que les trames de gestion 802.11 (désauthentification, désassociation) n'étaient historiquement pas protégées par chiffrement. Un attaquant envoie des trames de désauthentification falsifiées (en usurpant l'adresse MAC de l'AP légitime) pour déconnecter en masse les clients, souvent comme étape préliminaire à un Evil Twin (forcer les clients à se reconnecter, cette fois au faux AP) ou à la capture d'une poignée de main WPA pour une attaque hors ligne sur la clé.

:::exemple
Un attaquant installe un Evil Twin nommé « Wifi_Entreprise » dans le parking, avec une antenne directionnelle puissante. Il lance en parallèle des trames de désauthentification contre les clients connectés au vrai AP. Les postes clients, déconnectés, détectent le SSID identique avec un meilleur signal et s'y reconnectent automatiquement — l'attaquant intercepte alors tout le trafic avant de le relayer vers Internet (attaque de l'homme du milieu transparente pour l'utilisateur).
:::

## 4. 802.11w : protéger les trames de gestion

La norme **802.11w (Management Frame Protection, MFP)**, intégrée obligatoirement dans WPA3, chiffre et authentifie les trames de gestion critiques (désauthentification, désassociation). Un client conforme 802.11w ignore toute trame de désauthentification non authentifiée par la bonne clé de session — ce qui neutralise directement l'attaque de désauthentification décrite ci-dessus.

:::retenir
WPA3 impose 802.11w (MFP), contrairement à WPA2 où il restait optionnel et rarement activé. C'est l'une des raisons concrètes pour lesquelles WPA3 est significativement plus résistant aux attaques réseau courantes, au-delà du simple remplacement de PSK par SAE déjà vu en 5.6.
:::

## 5. WIPS : détection d'intrusion sans fil

Un **WIPS (Wireless Intrusion Prevention System)** est l'équivalent, pour le médium radio, de l'IPS filaire vu au chapitre 11.3 : un ensemble de capteurs RF dédiés (ou des AP en mode moniteur à temps partiel) qui scrutent en permanence le spectre pour détecter :

- les rogue AP et clients rogue ;
- les Evil Twin (SSID dupliqué avec anomalie de BSSID/canal) ;
- les attaques de désauthentification en rafale (signature de volume anormal de trames de gestion) ;
- le brouillage radio intentionnel (jamming) — bruit RF large bande qui empêche toute communication légitime sur un canal.

Un WIPS peut, selon sa configuration, **alerter seulement** (mode détection) ou **contenir activement** une menace, par exemple en envoyant lui-même des trames de désauthentification ciblées contre un rogue AP détecté (neutralisation active), à manier avec précaution car cette technique affecte le même médium partagé que les communications légitimes.

## 6. Localisation physique des menaces

Au-delà de la détection logique, un WIPS mature peut **localiser physiquement** la source d'une menace RF, en exploitant la force du signal (RSSI) reçue par plusieurs AP/capteurs à des positions connues :

- **Triangulation RSSI** : si 3 AP ou plus à positions connues mesurent l'intensité du signal d'une même source, leur recoupement permet d'estimer sa position physique approximative sur un plan du bâtiment.
- Utile en pratique pour envoyer une équipe de sécurité physique retirer un rogue AP ou identifier le bureau d'où provient une attaque de désauthentification.

:::exemple
Une entreprise détecte un rogue AP persistant. Le WIPS, en recoupant le RSSI mesuré par 4 AP du même étage, localise la source dans une salle de réunion précise plutôt que « quelque part dans le bâtiment » — permettant une intervention ciblée en quelques minutes plutôt qu'une recherche manuelle étage par étage.
:::

## 7. Jamming : le cas limite

Le brouillage radio (jamming) reste la menace la plus difficile à contrer techniquement : il n'exploite aucune faille protocolaire, il sature simplement le spectre physique avec du bruit RF, rendant impossible toute communication légitime sur la bande concernée — un déni de service au niveau physique (couche 1), insensible à tout chiffrement ou authentification des couches supérieures.

:::attention
Un WIPS peut **détecter** un jamming (chute brutale et généralisée du rapport signal/bruit sur un canal, sans trafic légitime identifiable) mais ne peut pas l'empêcher par des moyens logiciels : la seule parade est physique (localisation de la source puis intervention humaine, ou bascule vers une autre bande de fréquence si le brouillage est limité à 2,4 GHz par exemple).
:::

## Exercices corrigés

**Exercice 1.** Un AP est détecté en RF avec un SSID inconnu de l'entreprise, mais son adresse MAC n'apparaît dans aucune table CAM des commutateurs internes. Quel est son niveau de risque, et pourquoi ?

<details><summary>Solution</summary>
Risque faible : c'est un rogue non connecté (probablement un réseau voisin), car il n'est pas relié au réseau filaire de l'entreprise. Un rogue devient critique uniquement lorsque son adresse MAC est confirmée sur le réseau filaire interne (rogue connecté), ce qui indique une porte dérobée réelle.
</details>

**Exercice 2.** Pourquoi WPA3 résiste-t-il nativement à l'attaque de désauthentification qui fonctionnait efficacement contre WPA2 ?

<details><summary>Solution</summary>
WPA3 impose 802.11w (Management Frame Protection), qui chiffre et authentifie les trames de gestion. Un client conforme ignore les trames de désauthentification falsifiées non authentifiées par la bonne clé, neutralisant l'attaque — alors que sous WPA2, le 802.11w restait optionnel et souvent désactivé.
</details>

**Exercice 3.** Un WIPS détecte un brouillage radio (jamming) sur la bande 2,4 GHz. Quelle action logicielle peut-il entreprendre pour l'arrêter directement ?

<details><summary>Solution</summary>
Aucune : le jamming est une attaque de couche 1 (saturation physique du spectre) insensible à toute mesure logicielle de couches supérieures. Le WIPS peut seulement détecter et alerter (chute du rapport signal/bruit), la neutralisation nécessitant une intervention physique (localisation de la source) ou une bascule de bande de fréquence si possible.
</details>
