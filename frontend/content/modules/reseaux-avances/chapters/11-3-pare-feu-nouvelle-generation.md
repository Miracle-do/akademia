# 11.3 · Pare-feu nouvelle génération (NGFW) et IPS

## 1. Des générations successives de pare-feu

| Génération | Couche inspectée | Décision basée sur |
|---|---|---|
| **Pare-feu à filtrage de paquets** (années 1990) | 3-4 (IP, port) | Règles statiques : IP source/destination, port, protocole |
| **Pare-feu à état (stateful)** | 3-4, avec suivi de session | Table d'états (SPI, chapitre 4.3 déjà vu — ACL/sécurité) : autorise le retour d'une connexion initiée en interne |
| **UTM (Unified Threat Management)** | 3-7, fonctions empilées | Pare-feu + antivirus + IPS + filtrage URL + VPN, dans un seul boîtier, modules peu intégrés entre eux |
| **NGFW (Next-Generation Firewall)** | 3-7, inspection intégrée | Identité applicative réelle, utilisateur, contenu — fonctions fusionnées dans un seul moteur d'inspection |

:::retenir
La différence clé entre UTM et NGFW n'est pas la liste de fonctions (souvent identique sur le papier) mais **l'intégration** : un NGFW traite une seule fois le flux à travers un moteur unifié (un seul pipeline d'inspection), alors qu'un UTM chaîne des modules indépendants qui peuvent se dupliquer le travail et dégrader fortement les performances sous charge.
:::

## 2. Inspection approfondie de paquets (DPI)

Un pare-feu à état classique s'arrête à la couche 4 : il voit une IP, un port TCP 443, et une table de session — mais il ne sait pas **quelle application** utilise réellement ce port. Le **DPI (Deep Packet Inspection)** va jusqu'à la couche 7 : il analyse la charge utile du paquet pour identifier l'application réelle, indépendamment du port déclaré.

:::exemple
Une entreprise bloque le port 443 sortant pour tout sauf le trafic web légitime. Un salarié utilise un outil de contournement qui encapsule du trafic de messagerie instantanée dans une connexion HTTPS sur le port 443. Un pare-feu à état laisse passer (port autorisé). Un NGFW avec DPI identifie la signature applicative réelle à l'intérieur du flux chiffré (ou au minimum via l'empreinte TLS/SNI) et peut la bloquer spécifiquement, même si le port est identique à celui du trafic web légitime.
:::

## 3. Contrôle applicatif (App-ID)

Le NGFW classe le trafic par **application** (Facebook, YouTube, Zoom, Salesforce…) plutôt que par port/protocole seul. Cela permet des règles bien plus fines que « bloquer le port 443 » :

```
Règle : autoriser l'application "Microsoft Teams" pour tous
Règle : bloquer l'application "YouTube" sauf pour le groupe Marketing
Règle : bloquer l'application "TikTok" pour tous, quel que soit le port utilisé
```

## 4. Inspection SSL/TLS

Plus de 90 % du trafic web est aujourd'hui chiffré en TLS, ce qui rend le DPI classique aveugle sur le contenu. Le NGFW intercepte alors le trafic en **« homme du milieu » autorisé** (SSL/TLS interception) :

1. Le NGFW présente son propre certificat au client (déployé comme autorité de confiance sur les postes de l'entreprise).
2. Il déchiffre le flux, l'inspecte en clair (DPI, antivirus, DLP), puis le rechiffre vers la vraie destination.

:::attention
L'inspection SSL casse le principe de bout en bout du chiffrement et pose des questions de confidentialité et de conformité légale (données bancaires, santé). La plupart des entreprises excluent certains domaines sensibles (banques, services de santé) de l'inspection SSL par politique explicite, et informent les salariés de cette interception sur le réseau de l'entreprise.
:::

## 5. Sensibilisation à l'identité (identity awareness)

Un NGFW intègre souvent un annuaire (Active Directory, LDAP, RADIUS — voir 802.1X au chapitre 10.2) pour appliquer des règles **par utilisateur ou groupe**, et non plus seulement par adresse IP :

```
Règle : le groupe "Comptabilité" peut accéder au serveur ERP sur le VLAN 30
Règle : le groupe "Stagiaires" n'a accès qu'à Internet, jamais aux VLAN internes
```

Cela résout un problème classique des règles par IP : le DHCP peut réattribuer une adresse différente à un utilisateur selon le jour, ou un même poste peut être utilisé par plusieurs personnes.

## 6. IDS vs IPS

Deux approches de détection d'intrusion, souvent confondues :

| | IDS (Intrusion Detection System) | IPS (Intrusion Prevention System) |
|---|---|---|
| Position | En dérivation (span port/TAP), hors du chemin du trafic | En ligne (inline), dans le chemin direct du trafic |
| Action | Alerte uniquement (détection a posteriori) | Bloque le paquet en temps réel (prévention) |
| Impact sur la latence | Aucun (copie passive du trafic) | Introduit un délai (chaque paquet traverse le moteur d'inspection) |
| Risque | Aucun risque de blocage de trafic légitime | Un faux positif peut bloquer du trafic légitime (disponibilité) |

:::retenir
IDS = voir et alerter (passif). IPS = voir et agir (actif, en ligne). Un NGFW intègre généralement un moteur IPS directement dans son flux de traitement, ce qui en fait le point d'application principal de la détection d'intrusion en entreprise moderne.
:::

Méthodes de détection utilisées par un IPS/IDS :

- **Détection par signatures** : base de motifs connus d'attaques (comme un antivirus), efficace contre les menaces déjà documentées, inefficace contre les attaques inédites (zero-day).
- **Détection par anomalies** : établit une ligne de base du trafic « normal » et alerte sur tout écart statistique significatif — peut détecter des attaques inconnues, mais génère plus de faux positifs.

## 7. Zones de sécurité

Les NGFW modernes (contrairement aux ACL simples du chapitre 4.3) organisent les interfaces en **zones de sécurité** nommées (ex. `INSIDE`, `OUTSIDE`, `DMZ`, `GUEST`), et les règles s'écrivent entre zones plutôt qu'entre interfaces individuelles :

```
zone INSIDE : interfaces Gi0/1, Gi0/2 (réseau interne)
zone DMZ    : interface Gi0/3 (serveurs exposés)
zone OUTSIDE: interface Gi0/0 (Internet)

règle : INSIDE → OUTSIDE : autoriser HTTP/HTTPS/DNS
règle : OUTSIDE → DMZ : autoriser HTTPS vers le serveur web uniquement
règle : DMZ → INSIDE : refuser tout (politique implicite, comme vu en 4.3)
règle : INSIDE → DMZ : autoriser l'administration SSH depuis le poste admin uniquement
```

:::exemple
Sans zones, un administrateur doit répéter la même logique de confiance sur chaque paire d'interfaces. Avec 5 zones et une matrice de confiance, l'ajout d'une sixième interface dans une zone existante hérite automatiquement de toutes les règles déjà définies pour cette zone — gain de temps et réduction du risque d'oubli.
:::

## Exercices corrigés

**Exercice 1.** Un pare-feu à état classique laisse passer un flux sortant sur le port 443 utilisé en réalité par une application de messagerie non autorisée. Pourquoi, et quelle fonctionnalité NGFW corrige ce problème ?

<details><summary>Solution</summary>
Le pare-feu à état ne regarde que le port déclaré (couche 4), pas le contenu réel du flux. Le contrôle applicatif (App-ID) combiné au DPI (couche 7) permet d'identifier l'application réelle indépendamment du port et de la bloquer spécifiquement.
</details>

**Exercice 2.** Une entreprise veut inspecter le trafic HTTPS de ses employés pour détecter des malwares téléchargés, sauf vers les sites bancaires. Quelle technique et quelle précaution de configuration ?

<details><summary>Solution</summary>
Inspection SSL/TLS (interception, re-chiffrement avec le certificat du NGFW déployé comme autorité de confiance sur les postes). Précaution : exclure explicitement les domaines bancaires (et plus largement les catégories sensibles) de la politique d'inspection SSL, pour raisons de confidentialité et de conformité.
</details>

**Exercice 3.** Quelle est la principale différence de position et de conséquence entre un IDS et un IPS ?

<details><summary>Solution</summary>
L'IDS est en dérivation (copie passive du trafic, aucun impact sur la latence, alerte seulement). L'IPS est en ligne dans le chemin du trafic, peut bloquer activement un paquet malveillant en temps réel, mais introduit de la latence et un risque de faux positif bloquant du trafic légitime.
</details>
