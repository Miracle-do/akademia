Fil rouge de ce chapitre : le réseau de l'école. Tout le monde sur Internet doit pouvoir consulter le site des inscriptions. Personne de l'extérieur ne doit atteindre le serveur des notes. Les étudiants du Wi-Fi ne doivent pas toucher aux postes de l'administration.

```text
                 Internet
                     │
             Routeur de l'école
          ┌──────────┼──────────┐
   Serveur web   Serveur    Postes de
   inscriptions  des notes  l'administration
                     │
              Wi-Fi des étudiants
```

**La question du chapitre : comment laisser passer le trafic utile et bloquer tout le reste ?**

## 3.1.1 Rappel : ce que contient un paquet

Un pare-feu prend ses décisions en lisant les **en-têtes** des paquets.

| Champ | Signification |
|---|---|
| Adresse IP source | la machine qui envoie le paquet |
| Adresse IP destination | la machine à qui il est destiné |
| Protocole | TCP, UDP, ICMP, etc. |
| Port source et destination | le service concerné : 22 pour SSH, 25 pour SMTP, 53 pour DNS, 80 pour HTTP, 443 pour HTTPS |
| Indicateurs TCP | SYN pour ouvrir une connexion, ACK pour les segments suivants |

Les ports inférieurs à 1024 sont les **ports connus**, réservés aux serveurs. Un client utilise un **port temporaire** choisi au hasard, entre 1024 et 65535.

## 3.1.2 Qu'est-ce qu'un pare-feu ?

**Image** : le vigile à l'entrée du campus — tout le monde passe devant lui, et il applique les consignes de l'école pour laisser entrer ou refouler.

**Définition** : combinaison de matériel et de logiciel qui isole le réseau interne d'une organisation du reste d'Internet, en laissant passer certains paquets et en bloquant les autres.

Trois objectifs :

1. Tout le trafic entre l'intérieur et l'extérieur passe par le pare-feu.
2. Seul le trafic autorisé par la politique de sécurité locale peut passer.
3. Le pare-feu lui-même résiste aux attaques : mal installé, il ne donne qu'une fausse impression de sécurité.

## 3.1.3 Ce qu'un pare-feu peut faire, et ce qu'il ne peut pas faire

| Il peut | Il ne peut pas |
|---|---|
| Être le point de passage unique, ce qui simplifie la gestion de la sécurité | Arrêter une attaque qui le contourne, par une autre connexion vers l'extérieur |
| Surveiller et journaliser les événements de sécurité | Protéger entièrement contre une menace interne, comme un employé malveillant |
| Assurer d'autres fonctions : traduction d'adresses (NAT), suivi de l'usage d'Internet | Empêcher l'accès par un réseau Wi-Fi mal sécurisé |
| Servir d'extrémité à un VPN IPSec | Bloquer un ordinateur portable infecté à l'extérieur puis rebranché à l'intérieur |

:::retenir Une couche parmi d'autres
Le pare-feu est **une** couche de la défense en profondeur (chapitre 1), pas une protection suffisante à elle seule.
:::

## 3.1.4 Le filtrage de paquets

**Image** : le vigile ne lit que ce qui est écrit sur l'enveloppe — expéditeur, destinataire, service demandé. Il n'ouvre jamais la lettre.

Le pare-feu examine chaque paquet séparément et le compare à une liste de règles :

- les règles sont lues de haut en bas ;
- la **première** règle qui correspond décide : laisser passer ou rejeter ;
- si aucune règle ne correspond, on applique la **politique par défaut**.

:::attention Deux politiques par défaut
**Refuser par défaut** : tout ce qui n'est pas expressément permis est interdit. C'est la plus prudente, celle des entreprises et des administrations. **Autoriser par défaut** : tout ce qui n'est pas expressément interdit est permis. Plus confortable, mais il faut réagir à chaque nouvelle menace.
:::

### Exemples de politiques et de règles

Réseau : 130.207.0.0/16 ; serveur web : 130.207.244.203.

| Politique | Règle de filtrage |
|---|---|
| Pas d'accès au web extérieur | rejeter tous les paquets sortants vers le port 80 |
| Aucune connexion TCP entrante, sauf vers le serveur web public | rejeter tous les paquets TCP SYN entrants, sauf ceux vers 130.207.244.203, port 80 |
| Empêcher les radios web de saturer la bande passante | rejeter tous les paquets UDP entrants, sauf ceux du DNS |
| Empêcher que le réseau serve à une attaque smurf | rejeter les ping envoyés à une adresse de diffusion, comme 130.207.255.255 |
| Empêcher la cartographie du réseau par traceroute | rejeter les messages ICMP « TTL expiré » sortants |

## 3.1.5 Les limites du filtrage simple

- Il ne lit pas les **données** : s'il autorise une application, il autorise toutes ses commandes.
- Ses journaux restent pauvres : adresses, ports et protocole seulement.
- Il est facile à mal configurer, car il dispose de peu de critères.

### Attaques qui le visent, et parades

| Attaque | Parade |
|---|---|
| Usurpation d'adresse IP : un paquet venant de l'extérieur prétend venir de l'intérieur | rejeter tout paquet arrivé sur l'interface externe avec une adresse source interne |
| Routage par la source : l'attaquant impose le chemin du paquet | rejeter les paquets qui utilisent cette option |
| Petits fragments : l'en-tête TCP est découpé pour échapper aux règles | exiger un en-tête minimal dans le premier fragment |

## 3.1.6 L'inspection d'état (*stateful*)

**Le problème** : pour qu'un étudiant navigue sur le web, il faut laisser entrer les réponses des serveurs vers les ports élevés du client. Un filtre simple doit donc ouvrir tous ces ports — une porte pour l'attaquant.

**Image** : le vigile note qui est sorti, et ne laisse entrer que les personnes qui reviennent répondre à quelqu'un de l'intérieur.

Le pare-feu à état tient une **table des connexions** en cours, observées à leur ouverture (SYN, SYN-ACK, ACK) et à leur fermeture (FIN). Un paquet entrant n'est accepté que s'il appartient à une connexion de la table.

| Adresse source | Adresse dest. | Port source | Port dest. |
|---|---|---|---|
| 222.22.1.7 | 37.96.87.123 | 12699 | 80 |
| 222.22.93.2 | 199.1.205.23 | 37654 | 80 |
