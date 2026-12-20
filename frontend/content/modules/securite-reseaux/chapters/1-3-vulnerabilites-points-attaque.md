## 1.3.1 L'écoute du trafic (sniffing)

Un récepteur **passif** placé à proximité d'un émetteur peut obtenir une copie de chaque paquet transmis : mots de passe, données personnelles, secrets d'entreprise. C'est le principe du **reniflage** (sniffing).

| Point d'attaque | Pourquoi il est exposé |
|---|---|
| **Réseau sans fil (Wi-Fi, cellulaire)** | Tout récepteur à portée capte les transmissions radio |
| **LAN Ethernet en diffusion** | Les paquets diffusés sont reçus par tous les postes du segment |
| **Accès par câble** | La technologie diffuse aussi le trafic à tous les postes connectés |
| **Routeur ou lien d'accès** | Un renifleur installé là copie tout le trafic de l'organisation |

Le renifleur étant **passif**, il est difficile à détecter : rien ne distingue, sur le réseau, une machine qui écoute passivement d'une machine silencieuse. La meilleure défense reste la **cryptographie** : même interceptés, des paquets chiffrés restent illisibles sans la clé.

## 1.3.2 L'usurpation d'adresse IP (IP spoofing)

:::retenir Principe
Il est techniquement simple de fabriquer un paquet avec une **adresse source arbitraire**, puis de l'injecter dans Internet, qui l'achemine jusqu'à sa destination. Un récepteur qui fait confiance à cette adresse peut alors exécuter la commande contenue dans le paquet, par exemple modifier sa table de routage, en croyant qu'elle provient d'une source légitime.
:::

**Parade** : il faut un mécanisme d'**authentification des extrémités**, qui permette de savoir avec certitude d'où vient réellement un message. C'est tout l'enjeu des mécanismes étudiés au chapitre suivant (cryptographie appliquée : signatures, certificats).

## 1.3.3 Ce que peut faire un intrus présent sur le canal

Considérons un échange entre Alice et Bob, et un intrus — appelons-le Trudy — capable d'intercepter leur canal de communication. Un tel intrus peut, selon ses capacités d'accès :

- **écouter et enregistrer** les messages échangés (attaque passive) ;
- **modifier, insérer ou supprimer** des messages (attaque active).

Ces capacités ouvrent la voie à plusieurs attaques concrètes : le **vol de mots de passe et de données**, l'**usurpation d'une autre entité**, le **détournement de session** (session hijacking) et le **déni de service**.

Ce petit scénario résume à lui seul pourquoi la sécurité des réseaux est nécessaire : dès qu'un canal de communication n'est pas protégé, n'importe quel intermédiaire capable de s'y interposer peut, à des degrés divers, menacer chacune des trois propriétés de la triade CIA.

## 1.3.4 Un réseau conçu sur la confiance, pas sur la défiance

Comme vu au chapitre précédent, Internet a hérité d'une architecture historiquement pensée pour un cercle d'utilisateurs de confiance. Les points d'attaque présentés dans ce chapitre (sniffing, spoofing, interposition sur le canal) sont en réalité des **conséquences directes** de ce choix d'origine : rien, dans la conception de base du protocole IP, n'empêche d'écouter un lien physique partagé ou de déclarer une adresse source arbitraire. Toute la sécurité réseau moderne consiste à ajouter, par-dessus cette architecture ouverte, des mécanismes de chiffrement, d'authentification et de contrôle d'accès.
