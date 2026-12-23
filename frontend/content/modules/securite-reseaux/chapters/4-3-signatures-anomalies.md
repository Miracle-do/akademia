## 4.3.1 Les trois méthodes de détection

- **Détection par signatures** : comparer ce qui passe à des modèles d'attaques connues.
- **Détection par anomalies** : comparer ce qui passe au comportement normal, appris à l'avance.
- **Analyse de protocole avec état** : vérifier que chaque échange respecte le fonctionnement normal du protocole.

:::retenir Résumé de Stallings
Les approches statistiques cherchent à définir le comportement **normal** ; les approches à base de règles cherchent à définir le comportement **correct**.
:::

**Image** : le contrôle à l'aéroport — comparer chaque passager à une liste de personnes recherchées, c'est la **signature** ; remarquer un passager qui se comporte de façon inhabituelle, c'est l'**anomalie**.

## 4.3.2 La détection par signatures

Une **signature** est un ensemble de règles qui décrivent une activité d'intrusion : quelques caractéristiques d'un paquet (ports, protocole, suite d'octets dans les données) ou toute une série de paquets. L'IDS compare chaque paquet qui passe à toutes les signatures de sa base.

:::exemple Une signature de Snort
```text
alert icmp $EXTERNAL_NET any -> $HOME_NET any
    (msg:"ICMP PING NMAP"; dsize: 0; itype: 8;)
```
Elle repère un ping (ICMP de type 8) venant de l'extérieur avec des données vides, comme ceux que l'outil nmap envoie pour découvrir les machines d'un réseau. L'alerte porte le message « ICMP PING NMAP ».
:::

**Limites** : aveugle aux attaques nouvelles, qui n'ont pas encore de signature ; fausses alertes possibles ; avec des dizaines de milliers de signatures à comparer, un IDS surchargé peut laisser passer des paquets.

## 4.3.3 La détection par anomalies

On observe d'abord le trafic ou l'activité normale pour en tirer un profil, puis on signale ce qui s'en écarte nettement : par exemple une proportion anormale de paquets ICMP, ou une hausse brutale des balayages de ports. Stallings distingue deux techniques :

- **Détection par seuil** : compter un type d'événement sur une période ; au-delà d'un nombre raisonnable, on suppose une intrusion. Simple, mais grossière si elle est utilisée seule.
- **Détection par profil** : décrire le comportement habituel de chaque utilisateur ou groupe, puis repérer les écarts importants.

| Mesure | Ce qu'un écart peut révéler |
|---|---|
| Heure de connexion | un intrus se connecte souvent en dehors des heures habituelles |
| Échecs de mot de passe | une tentative de deviner un mot de passe |
| Connexion à un compte inactif | l'utilisation d'un compte abandonné |
| Volume de données envoyées vers l'extérieur | une fuite de données sensibles |

## 4.3.4 Comparaison des méthodes

| Méthode | Points forts | Points faibles |
|---|---|---|
| **Signatures** | très efficace contre les menaces connues ; alertes faciles à comprendre | aveugle aux attaques nouvelles et aux variantes ; suit mal les attaques en plusieurs étapes |
| **Anomalies** | peut repérer des attaques jamais vues | beaucoup de faux positifs ; alertes difficiles à expliquer ; une activité malveillante peut finir intégrée au profil normal |
| **Analyse de protocole avec état** | repère des attaques que les autres méthodes manquent | gourmande en ressources ; ne voit pas une attaque qui respecte le protocole |

:::retenir En pratique
La plupart des IDS déployés reposent surtout sur les **signatures**, avec quelques fonctions de détection d'anomalies. Selon Stallings, combiner les deux approches permet de couvrir un plus grand nombre d'attaques.
:::
