Fil rouge de ce chapitre : le pare-feu du chapitre 3 laisse passer le trafic vers le site des inscriptions, puisque le site est public. Mais rien n'empêche quelqu'un d'utiliser ce trafic autorisé pour essayer des mots de passe sur la page d'administration du site, ou de scanner les machines depuis le Wi-Fi.

**La question du chapitre : comment savoir ce qui se passe à l'intérieur du trafic que le pare-feu laisse passer, et réagir à temps ?**

## 4.1.1 Du vigile à la caméra de surveillance

**Image** : au chapitre 3, le pare-feu était le vigile à l'entrée du campus — il contrôle qui entre, mais ne suit personne une fois à l'intérieur. Un **IDS** joue le rôle des caméras de surveillance et de l'agent qui les regarde : il observe ce qui se passe et donne l'alerte. Un **IPS** est en plus un agent qui intervient pour arrêter la personne.

| Outil | Ce qu'il examine | Ce qu'il fait |
|---|---|---|
| **Pare-feu** | surtout les en-têtes : adresses, ports, protocole | laisse passer ou bloque selon des règles |
| **IDS** | les en-têtes et le contenu des paquets | signale le trafic suspect |
| **IPS** | les en-têtes et le contenu des paquets | signale et bloque le trafic suspect |

## 4.1.2 Les intrus

L'intrus cherche à entrer dans un système ou à y obtenir plus de droits qu'il n'en a. Une étude de référence, celle d'Anderson (1980), distingue trois classes d'intrus :

| Classe | Description | Origine |
|---|---|---|
| **Usurpateur** (*masquerader*) | n'a aucun droit sur le système ; contourne les contrôles pour utiliser le compte d'un utilisateur légitime | souvent extérieur |
| **Utilisateur abusif** (*misfeasor*) | utilisateur légitime qui accède à ce qui ne lui est pas permis, ou abuse de ses droits | souvent intérieur |
| **Utilisateur clandestin** | prend le contrôle de l'administration du système pour échapper aux contrôles et effacer ses traces | intérieur ou extérieur |

Exemples d'intrusions : deviner ou casser des mots de passe, défigurer un serveur web, copier une base de données de clients, installer un renifleur de paquets pour capturer des identifiants, utiliser un poste resté ouvert sans autorisation.

### Le déroulement typique d'une intrusion

Un cas réel rapporté par Stallings : l'intrusion dans le réseau de 700 postes d'une institution financière.

1. Choisir la cible avec des outils de recherche d'adresses (nslookup, dig).
2. Cartographier les services accessibles avec **nmap**.
3. Repérer un service vulnérable — ici un logiciel de prise en main à distance.
4. Deviner son mot de passe par force brute : l'administrateur utilisait le même mot de trois lettres comme identifiant et comme mot de passe.
5. Installer un outil d'administration à distance.
6. Attendre que l'administrateur se connecte et capturer son mot de passe.
7. Utiliser ce mot de passe pour accéder au reste du réseau.

:::attention Ce qui a manqué
Aucun système de détection n'était en place. L'intrus a été découvert par hasard, quand une responsable a vu le curseur de son poste se déplacer tout seul.
:::

## 4.1.3 Définitions

**Détection d'intrusion** : surveiller les événements qui se produisent dans un système ou un réseau, et les analyser pour repérer les signes d'incidents possibles, c'est-à-dire des violations ou des menaces imminentes de violation de la politique de sécurité.

**Prévention d'intrusion** : faire de la détection d'intrusion et essayer, en plus, d'arrêter les incidents détectés.

- **IDS** (*Intrusion Detection System*) : système qui fait de la détection d'intrusion.
- **IPS** (*Intrusion Prevention System*) : système qui fait de la prévention d'intrusion.
- Le NIST regroupe les deux sous le nom d'**IDPS**. Un IPS peut fonctionner comme un simple IDS si l'on désactive le blocage.

## 4.1.4 Pourquoi détecter, si l'on a déjà un pare-feu ?

La meilleure protection finit toujours par céder. La détection d'intrusion est la **deuxième ligne de défense** (chapitre 1). Elle apporte trois choses :

1. **Limiter les dégâts** : plus une intrusion est repérée tôt, plus vite on chasse l'intrus et on remet le système en état.
2. **Dissuader** : un système surveillé décourage une partie des attaquants.
3. **Apprendre** : les informations recueillies sur les techniques d'attaque servent à renforcer les protections.

:::retenir Ce qu'un pare-feu ne voit pas
Le filtrage de paquets ne lit que les en-têtes. Pour repérer beaucoup d'attaques, il faut aussi lire les données transportées par les paquets : c'est l'**inspection approfondie des paquets** (*deep packet inspection*), que pratiquent les IDS.
:::

## 4.1.5 L'hypothèse de départ : un intrus ne se comporte pas comme un utilisateur normal

Les deux comportements diffèrent en moyenne, mais ils se recouvrent : la zone grisée contient à la fois des intrus et des utilisateurs honnêtes — l'IDS ne peut pas trancher avec certitude.

:::attention Le compromis
Si l'on interprète largement le comportement suspect, on attrape plus d'intrus mais on accuse aussi plus d'utilisateurs honnêtes. Si l'on serre les critères, on accuse moins d'innocents mais on laisse passer plus d'intrus.
:::

## 4.1.6 Faux positifs et faux négatifs

| | L'IDS donne l'alerte | L'IDS ne dit rien |
|---|---|---|
| **Il y a une attaque** | vrai positif : c'est le but | faux négatif : l'attaque passe inaperçue |
| **Il n'y a pas d'attaque** | faux positif : fausse alerte | vrai négatif : tout est normal |

On ne peut pas supprimer les deux à la fois : réduire l'un augmente en général l'autre. Le **réglage** (*tuning*) consiste à ajuster la configuration de l'IDS pour améliorer la justesse de ses détections. Trop de fausses alertes, et les administrateurs finissent par toutes les ignorer. Trop peu de détections, et l'IDS donne un faux sentiment de sécurité.

:::exemple Le piège des fausses alertes : un exemple chiffré
Quand les attaques sont rares par rapport au trafic normal, la plupart des alertes sont fausses, sauf si l'IDS est extrêmement précis. Stallings appelle ce phénomène **l'erreur du taux de base** (*base-rate fallacy*).

Sur 100 000 connexions, 10 sont des attaques. L'IDS détecte 99 % des attaques et se trompe sur 1 % des connexions normales. Vraies alertes : 99 % de 10, soit environ 10. Fausses alertes : 1 % de 99 990, soit environ 1 000. Sur environ 1 010 alertes, 10 seulement sont de vraies attaques : moins d'une alerte sur cent.

**À retenir** : un IDS qui « se trompe seulement 1 % du temps » peut quand même noyer l'administrateur sous les fausses alertes.
:::

## 4.1.7 Les quatre types d'IDPS

Le NIST classe les IDPS selon ce qu'ils surveillent :

| Type | Ce qu'il surveille |
|---|---|
| **Réseau (NIDS)** | le trafic d'un segment de réseau ; analyse les protocoles réseau et applicatifs |
| **Sans fil** | le trafic radio et les protocoles du réseau sans fil eux-mêmes (voir chapitre 6) |
| **Analyse du comportement réseau (NBA)** | les flux de trafic inhabituels : déni de service distribué, certains logiciels malveillants, violations de la politique |
| **Hôte (HIDS)** | une seule machine : son trafic, ses journaux, ses processus, ses fichiers et les changements de sa configuration |

Dans ce cours, on s'intéresse surtout au **NIDS**, qui protège tout un réseau, et au **HIDS**, qui protège une machine sensible comme le serveur des notes.

## 4.1.8 Une architecture répartie

Trois éléments : un **agent** sur chaque hôte (*agent module*), qui collecte les événements de sécurité ; un **moniteur du réseau local** (*LAN monitor*), qui analyse le trafic ; un **gestionnaire central** (*central manager*), qui met les rapports en relation et déclenche les alertes.

:::attention Protéger l'IDS lui-même
Les données envoyées au gestionnaire central doivent être protégées en **intégrité**, pour qu'un intrus ne puisse pas effacer ses traces, et en **confidentialité**.
:::
