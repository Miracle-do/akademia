## 3.4.1 La passerelle applicative (proxy)

**Image** : le secrétariat — on ne parle jamais directement au directeur. Le secrétariat reçoit la demande, vérifie qui la fait, puis la transmet lui-même.

```text
Client → connexion 1 → Proxy → connexion 2 → Serveur
```

Le client se connecte au proxy et s'authentifie ; le proxy ouvre sa **propre** connexion vers le serveur et relaie les données.

| Avantages | Inconvénient |
|---|---|
| Il lit les données : il peut n'autoriser que certaines commandes d'une application | Il examine tout le trafic, dans les deux sens et sur deux connexions : cela coûte des ressources pour chaque connexion |
| Il authentifie les utilisateurs et journalise finement | |
| Une application qu'il ne connaît pas ne passe pas | |

## 3.4.2 Les quatre types de pare-feu comparés

| Type | Ce qu'il examine | Point fort | Point faible |
|---|---|---|---|
| **Filtrage de paquets** | en-têtes IP et TCP/UDP, paquet par paquet | simple et rapide | ne voit ni le contexte ni les données |
| **Inspection d'état** | en-têtes et état des connexions | n'accepte que les réponses attendues | ne voit pas les données |
| **Passerelle applicative (proxy)** | le contenu de l'application | contrôle fin, authentification, journaux détaillés | coûteux en traitement |
| **Passerelle de circuit** | l'ouverture des connexions TCP | contrôle qui peut se connecter, sans examiner le contenu | ne voit pas les données |

La **passerelle de circuit** établit elle aussi deux connexions, puis relaie les segments **sans les lire**. Exemple : **SOCKS**, sur le port TCP 1080.

## 3.4.3 Le bastion

**Définition** : machine désignée par l'administrateur comme un point fort critique de la sécurité du réseau. Elle héberge en général les passerelles applicatives ou de circuit.

**Ses caractéristiques** :

- un système d'exploitation **durci** ;
- seuls les services indispensables sont installés, par exemple les proxys DNS, HTTP et SMTP ;
- une authentification supplémentaire avant d'utiliser les proxys ;
- chaque proxy n'accepte qu'une partie des commandes de l'application, et seulement vers certaines machines.
