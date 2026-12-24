## 10.2.1 Le modèle périmétrique et sa limite

Le modèle de sécurité réseau historique est **périmétrique** : un pare-feu protège la frontière entre « l'extérieur, dangereux » et « l'intérieur, de confiance ». Une fois à l'intérieur (VPN connecté, câble branché dans une prise de bureau), un appareil ou un utilisateur est **largement présumé légitime**, avec un accès souvent bien plus large que nécessaire.

:::attention Pourquoi ce modèle échoue en pratique
Un poste interne compromis par un phishing, un visiteur qui branche un câble sur une prise murale oubliée, ou un télétravailleur sur un VPN mal segmenté : dans tous ces cas, le modèle périmétrique accorde une confiance excessive dès que le périmètre est franchi, une fois, par n'importe quel moyen. Le mouvement **latéral** (un attaquant qui, une fois entré, se déplace librement vers d'autres systèmes internes) est la conséquence directe de cette confiance implicite.
:::

## 10.2.2 Zero Trust : ne jamais faire confiance, toujours vérifier

Le modèle **Zero Trust** (« confiance zéro ») part du principe inverse : **aucun** utilisateur, appareil ou flux n'est présumé légitime, **y compris à l'intérieur du réseau d'entreprise**. Chaque demande d'accès est **vérifiée explicitement**, à chaque fois, selon plusieurs principes :

- **Vérification continue** : l'identité et l'état d'un appareil sont réévalués à chaque accès, pas une seule fois à la connexion.
- **Moindre privilège** : un utilisateur ou un service n'obtient que l'accès strictement nécessaire à sa tâche, jamais plus.
- **Micro-segmentation** : le réseau est découpé en zones très fines (idéalement par application ou par charge de travail, pas seulement par VLAN ou par bâtiment), chaque frontière appliquant sa propre politique — un mouvement latéral entre deux segments nécessite une autorisation explicite, pas juste la présence sur le même réseau.
- **Partir du principe qu'une compromission a déjà eu lieu** (*assume breach*) : concevoir l'architecture pour limiter les dégâts d'une intrusion déjà réussie, pas seulement pour l'empêcher.

:::retenir Zero Trust n'est pas un produit, c'est une architecture
Aucun équipement unique n'« est » Zero Trust : c'est une combinaison de briques (authentification forte, 802.1X/NAC pour contrôler l'accès physique/Wi-Fi, micro-segmentation, inspection continue) assemblées selon ces principes. Un fournisseur qui vend « la solution Zero Trust » vend en général une seule de ces briques.
:::

## 10.2.3 802.1X : contrôler l'accès au réseau avant même d'obtenir une adresse IP

**IEEE 802.1X** est le protocole qui met en œuvre, au niveau le plus bas (le port physique ou la session Wi-Fi), l'un des piliers du Zero Trust : **aucun appareil ne reçoit d'accès réseau tant qu'il n'a pas été authentifié**, avant même toute attribution DHCP.

Trois rôles :

- **Supplicant** : le logiciel sur l'appareil qui demande l'accès (intégré nativement dans la plupart des OS modernes).
- **Authenticator** : l'équipement réseau (switch, point d'accès Wi-Fi) qui relaie la demande et **bloque le port** tant que l'authentification n'a pas réussi.
- **Authentication Server** : généralement un serveur **RADIUS**, qui vérifie les identifiants et autorise (ou non) l'accès, éventuellement en précisant un VLAN à assigner dynamiquement.

```
Supplicant  <--- EAPOL --->  Authenticator  <--- RADIUS --->  Authentication Server
(appareil)                  (switch/AP)                      (serveur RADIUS)
```

- Entre supplicant et authenticator : **EAPOL** (*EAP over LAN*), qui transporte l'**EAP** (*Extensible Authentication Protocol* — un cadre générique, pas une méthode d'authentification en soi).
- Entre authenticator et serveur : le protocole **RADIUS**, qui encapsule à son tour l'échange EAP pour le transmettre au serveur d'authentification.
- Avant authentification réussie, le port ne laisse passer **que** le trafic EAPOL — tout le reste (y compris une requête DHCP) est bloqué.

### Méthodes EAP courantes

| Méthode | Principe |
|---|---|
| **EAP-MD5** | Authentification simple par mot de passe haché, obsolète (vulnérable, pas de vérification du serveur) |
| **PEAP** (*Protected EAP*) | Établit d'abord un tunnel TLS (authentifiant le serveur via certificat), puis authentifie l'utilisateur à l'intérieur (souvent par mot de passe) |
| **EAP-TLS** | Authentification **mutuelle par certificats** des deux côtés (serveur et client) — la plus robuste, mais exige une infrastructure de certificats clients |

## 10.2.4 NAC : au-delà de l'identité, l'état de l'appareil

Le **NAC** (*Network Access Control*) étend 802.1X : au-delà de « qui êtes-vous », il vérifie **l'état de conformité** de l'appareil avant de l'autoriser pleinement — antivirus à jour, correctifs de sécurité installés, pare-feu local actif. Un appareil authentifié mais non conforme peut être placé dans un **VLAN de quarantaine** (accès limité, par exemple uniquement vers un serveur de mise à jour), plutôt qu'un accès complet ou un rejet total.

:::exemple Attribution dynamique de VLAN par 802.1X/RADIUS
Un poste authentifié avec les identifiants du service comptabilité peut être assigné automatiquement, par le serveur RADIUS, au VLAN comptabilité — **quel que soit le port physique** sur lequel il se branche. L'appartenance au bon réseau suit l'identité de l'utilisateur, pas l'emplacement physique de la prise.
:::

:::examen Ce qui tombe à l'examen
Expliquer pourquoi le modèle périmétrique échoue (mouvement latéral) et les principes Zero Trust (vérification continue, moindre privilège, micro-segmentation, assume breach) ; décrire les trois rôles 802.1X (supplicant/authenticator/authentication server) et les protocoles utilisés (EAPOL, RADIUS) ; comparer PEAP et EAP-TLS ; expliquer ce que le NAC ajoute à l'authentification simple.
:::

## 10.2.5 Exercices corrigés

**Exercice 1.** Un visiteur branche son ordinateur sur une prise murale de bureau protégée par 802.1X, sans identifiants valides. Que se passe-t-il ?

<details>
<summary>Voir le corrigé</summary>

Le port reste bloqué pour tout trafic sauf EAPOL : l'ordinateur n'obtient ni adresse IP par DHCP, ni aucun accès réseau, tant que l'authentification auprès du serveur RADIUS n'a pas réussi.

</details>

**Exercice 2.** Pourquoi EAP-TLS est-il considéré plus robuste que PEAP, et quel est son principal inconvénient opérationnel ?

<details>
<summary>Voir le corrigé</summary>

EAP-TLS authentifie **mutuellement** les deux parties par certificats (contre une authentification serveur par certificat puis utilisateur par mot de passe pour PEAP) : plus robuste contre le vol d'identifiants. Son inconvénient est la nécessité de déployer et gérer des certificats sur chaque appareil client, une charge administrative plus lourde.

</details>

**Exercice 3.** En quoi le NAC va-t-il plus loin que la simple authentification 802.1X ?

<details>
<summary>Voir le corrigé</summary>

Le NAC vérifie en plus l'**état de conformité** de l'appareil (antivirus à jour, correctifs installés...) avant de l'autoriser pleinement, pouvant le placer en VLAN de quarantaine s'il est authentifié mais non conforme — l'authentification seule ne vérifie que l'identité, pas l'état de santé de l'appareil.

</details>

**Exercice 4.** Un employé change de bureau et se branche sur un port physique différent de l'habituel. Pourquoi reste-t-il automatiquement dans le bon VLAN sans reconfiguration manuelle du port ?

<details>
<summary>Voir le corrigé</summary>

Parce que le VLAN est assigné **dynamiquement** par le serveur RADIUS lors de l'authentification 802.1X, en fonction de l'identité de l'utilisateur et non du port physique sur lequel il se connecte.

</details>
