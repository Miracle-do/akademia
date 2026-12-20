## 1.2.1 Menace et attaque : deux notions à distinguer

Une **menace** est une possibilité de violation de la sécurité : elle existe tant qu'une vulnérabilité n'est pas corrigée, même si personne ne l'exploite. Une **attaque** est un acte délibéré qui tente de contourner les services de sécurité et de violer la politique de sécurité d'un système : c'est la menace mise en œuvre.

## 1.2.2 Attaques passives

Une attaque passive consiste à **observer ou surveiller** des transmissions sans les modifier. Elle se décline en deux formes :

- **Divulgation du contenu d'un message** : un attaquant lit un message confidentiel (conversation téléphonique, courriel, fichier transféré).
- **Analyse de trafic** : même si le contenu est chiffré et illisible, un attaquant peut observer la **fréquence** et la **longueur** des messages, en déduire la localisation et l'identité des correspondants, et parfois deviner la nature de la communication.

Imaginons l'échange classique entre **Alice** et **Bob** : un attaquant passif, souvent appelé **Darth** dans les illustrations de cours (ou **Trudy** dans d'autres manuels), se contente d'écouter le canal sans toucher aux messages.

:::retenir Les attaques passives sont difficiles à détecter
Une attaque passive ne modifie ni ne crée aucun flux de données : il n'y a donc **aucun effet observable** par les parties légitimes. On ne peut pas la détecter directement — on peut seulement la **prévenir**, essentiellement par le **chiffrement**.
:::

## 1.2.3 Attaques actives

À l'inverse, une attaque active modifie le flux de données ou crée un flux frauduleux. Le cours en distingue quatre catégories :

| Catégorie | Principe |
|---|---|
| **Usurpation d'identité** | Une entité se fait passer pour une autre |
| **Rejeu** | Capture passive de données, puis retransmission ultérieure pour produire un effet non autorisé |
| **Modification de messages** | Une partie légitime du message est altérée, retardée ou réordonnée |
| **Déni de service (DoS)** | Empêche ou interrompt le fonctionnement normal d'un service |

Contrairement aux attaques passives, les attaques actives sont en général **détectables** (elles laissent des traces, interrompent un service...), mais elles sont très **difficiles à prévenir entièrement** : l'objectif réaliste est de les **détecter** et de **restaurer** rapidement le fonctionnement normal après coup.

## 1.2.4 Logiciels malveillants (malware)

Un logiciel malveillant peut entrer dans un hôte via Internet, souvent dissimulé dans un contenu par ailleurs légitime (pièce jointe, logiciel téléchargé, page web piégée). Une fois en place, il peut :

- **supprimer des fichiers** ou altérer le système ;
- installer un **logiciel espion** qui enregistre les mots de passe saisis, les frappes clavier, ou l'historique de navigation ;
- intégrer la machine infectée à un **botnet** : un réseau de machines compromises, télécommandées à distance pour diffuser du spam ou lancer des attaques par déni de service distribué.

Beaucoup de malwares sont **auto-réplicatifs** : ils se propagent d'eux-mêmes vers d'autres hôtes, sans intervention humaine supplémentaire, ce qui permet une diffusion rapide à grande échelle.

## 1.2.5 Déni de service (DoS) et déni de service distribué (DDoS)

Une attaque par **déni de service** rend un réseau, un hôte ou toute autre infrastructure **inutilisable** par ses utilisateurs légitimes, en saturant une ressource. Le cours distingue trois familles :

1. **Attaque de vulnérabilité** : envoi de quelques messages soigneusement construits à une application ou un protocole vulnérable sur la machine cible, ce qui arrête le service ou la machine elle-même.
2. **Inondation de bande passante** : envoi d'un très grand nombre de paquets vers la cible, de façon à saturer le lien d'accès et empêcher les paquets légitimes d'arriver.
3. **Inondation de connexions** : ouverture d'un grand nombre de connexions TCP, complètes ou **semi-ouvertes** (le fameux SYN flood), jusqu'à épuiser les ressources de connexion de la machine cible.

:::attention DDoS : la variante la plus dangereuse
Dans une attaque **distribuée** (DDoS), l'attaquant prend d'abord le contrôle de nombreuses machines compromises (les **zombies**, formant un botnet), puis leur ordonne d'envoyer simultanément du trafic vers une même victime. Le trafic malveillant provient alors de **centaines ou de milliers de sources différentes**, réparties dans le monde entier : il devient beaucoup plus difficile à distinguer du trafic légitime, et donc beaucoup plus difficile à filtrer ou à bloquer qu'une attaque provenant d'une seule source.
:::

## 1.2.6 Qui sont les menaces sur le système d'information ?

L'adversaire peut être **humain** (pirate, employé mécontent, criminel) ou **logiciel** (virus, ver, autre programme malveillant). Les programmes malveillants présentent toujours l'un des deux types de menaces suivants, parfois les deux à la fois :

- **Menaces d'accès à l'information** : intercepter ou modifier des données auxquelles l'adversaire n'a normalement pas droit d'accéder.
- **Menaces sur les services** : exploiter des failles pour empêcher les utilisateurs légitimes de travailler normalement (déni de service, par exemple).

Dans les deux cas, l'adversaire agit via un **canal d'accès** vers les ressources du système d'information — données, processus, logiciels — qu'il cherche à atteindre.
