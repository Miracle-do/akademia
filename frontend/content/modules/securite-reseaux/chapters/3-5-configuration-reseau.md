## 3.5.1 La zone démilitarisée (DMZ)

```text
Internet
   │
Routeur
   │
Pare-feu externe
   │
DMZ : web, messagerie, DNS
   │
Pare-feu interne
   │
Réseau interne : notes, postes
```

La **DMZ** accueille les serveurs qui doivent être joignables par l'extérieur — pour l'école : le site des inscriptions.

- Le **pare-feu externe** laisse l'extérieur atteindre la DMZ, et seulement elle.
- Le **pare-feu interne** filtre plus strictement : il protège le réseau interne si un serveur de la DMZ est compromis, et protège aussi la DMZ contre une attaque venue de l'intérieur.
- D'autres pare-feu internes peuvent séparer des parties du réseau, par exemple les serveurs et les postes de travail.

## 3.5.2 Les principales architectures

| Architecture | Principe | Pour qui |
|---|---|---|
| Pare-feu d'hôte | logiciel sur chaque serveur ou poste | en complément des autres |
| Routeur filtrant | un seul routeur filtre entre intérieur et extérieur | très petites structures |
| Bastion unique en ligne | un pare-feu entre le routeur externe et le réseau interne | petites et moyennes structures |
| Bastion unique en T | le pare-feu a une troisième interface vers la DMZ | moyennes et grandes structures |
| Double bastion | la DMZ est placée entre deux pare-feu | grandes entreprises, administrations |
| Pare-feu distribué | pare-feu réseau et pare-feu d'hôtes gérés depuis une console centrale | grandes organisations |

## 3.5.3 Exemple : un pare-feu Linux avec iptables

**iptables** est l'outil de filtrage fourni avec Linux. Exemple pour le serveur web des inscriptions :

```bash
iptables -P INPUT DROP
iptables -A INPUT -i lo -j ACCEPT
iptables -A INPUT -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT
iptables -A INPUT -p tcp --dport 443 -j ACCEPT
iptables -A INPUT -p tcp --dport 22 -s 192.168.10.0/24 -j ACCEPT
```

1. **Politique par défaut** : refuser tout ce qui entre.
2. Accepter le trafic interne de la machine (interface `lo`).
3. **Inspection d'état** : accepter les réponses aux connexions déjà établies.
4. Accepter HTTPS depuis n'importe où : c'est un site public.
5. Accepter SSH, pour l'administration, seulement depuis le réseau de l'administration.

## 3.5.4 Les bonnes pratiques

:::retenir À appliquer
Refuser par défaut, puis n'ouvrir que ce qui est nécessaire. Placer les règles les plus précises avant les plus générales. Rejeter les paquets entrants qui prétendent venir de l'intérieur. Placer les serveurs publics en DMZ, jamais dans le réseau interne. Limiter l'administration à quelques adresses de confiance. Activer la journalisation et consulter les journaux. Durcir le pare-feu lui-même : un pare-feu compromis ne protège plus rien.
:::

## 3.5.5 Retour au fil rouge

| Besoin de l'école | Mesure |
|---|---|
| Site des inscriptions ouvert à tous | serveur en DMZ ; seul HTTPS est autorisé depuis Internet |
| Serveur des notes inaccessible de l'extérieur | réseau interne derrière le pare-feu interne ; aucune règle d'entrée depuis Internet |
| Wi-Fi des étudiants séparé de l'administration | sous-réseau distinct, séparé par un pare-feu interne ou une ACL |
| Navigation des étudiants sur Internet | connexions sortantes autorisées ; réponses acceptées par inspection d'état |
| Contrôle fin de l'usage du web | proxy web avec authentification et journalisation |

:::examen Pare-feu, hôte unique, bastion ou double bastion ?
Pour une petite structure avec peu de services exposés, un bastion unique en ligne suffit souvent. Dès qu'il faut héberger des serveurs publics (site web, messagerie) tout en protégeant fortement un réseau interne sensible, la **DMZ** (bastion en T ou double bastion) devient nécessaire : elle évite d'exposer directement le réseau interne, et contient les dégâts si un serveur public est compromis.
:::
