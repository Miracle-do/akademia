## 4.5.1 Snort et Suricata

| | Snort | Suricata |
|---|---|---|
| **Nature** | IDS libre et open source | IDS et IPS libre et open source |
| **Systèmes** | Linux, UNIX, Windows | Linux, UNIX, Windows |
| **Capture** | bibliothèque libpcap, la même que Wireshark | libpcap, AF_PACKET ; NFQUEUE en mode IPS sous Linux |
| **Règles** | signatures écrites et partagées par une large communauté | syntaxe proche de celle de Snort ; jeux de règles installés avec suricata-update |
| **Atout** | une signature publiée souvent quelques heures après une nouvelle attaque | reconnaît de nombreux protocoles applicatifs : HTTP, TLS, DNS, SSH, SMB, etc. |

Dans ce cours, on utilise **Suricata** : il est disponible dans Kali Linux et fonctionne aussi bien en IDS qu'en IPS.

## 4.5.2 Anatomie d'une règle Suricata

Une règle comporte trois parties : l'**action**, l'**en-tête** et les **options**.

```text
alert http any any -> $HOME_NET any (msg:"TP4 acces a la page admin"; http.uri; content:"/admin"; sid:1000002; rev:1;)
```

| Élément | Rôle |
|---|---|
| `alert`, `drop`, `reject`, `pass` | génère une alerte et laisse passer le paquet ; bloquer et renvoyer une erreur à l'émetteur ; arrêter l'examen du paquet |
| `http`, `tcp`, `udp`, `icmp`, `ip` | le protocole visé ; `ip` veut dire n'importe lequel |
| `any any -> $HOME_NET any` | source et port source, sens, destination et port destination ; `$HOME_NET` désigne le réseau protégé, défini dans suricata.yaml |
| `msg` | le texte de l'alerte |
| `http.uri; content:"/admin"` | chercher « /admin » dans l'adresse de la page demandée |
| `sid, rev` | numéro unique de la règle et numéro de version |

Les actions **drop** et **reject** n'ont d'effet qu'en mode IPS.

## 4.5.3 Suricata en mode IDS

Le serveur web du TP tourne sur le port 8080. On écrit trois règles dans un fichier `local.rules` :

```text
alert icmp any any -> $HOME_NET any
  (msg:"TP4 ping vers le serveur"; itype:8; sid:1000001; rev:1;)

alert http any any -> $HOME_NET any
  (msg:"TP4 acces a la page admin"; http.uri; content:"/admin";
   sid:1000002; rev:1;)

alert tcp any any -> $HOME_NET any
  (msg:"TP4 nombreuses tentatives de connexion"; flags:S;
   threshold: type both, track by_src, count 20, seconds 10;
   sid:1000003; rev:1;)
```

On lance Suricata sur l'interface réseau avec ces règles, puis on suit les alertes au fur et à mesure dans `fast.log`. Un ping, une visite de la page d'accueil, puis de la page `/admin/`, puis un balayage de ports avec nmap déclenchent chacun l'une des règles — sauf la visite de la page d'accueil, qui ne correspond à aucune.

:::retenir La troisième règle : une détection par seuil
`threshold: type both, track by_src, count 20, seconds 10` ne déclenche qu'une seule alerte quand une même source ouvre plus de 20 connexions en 10 secondes — même si le balayage ouvre des dizaines de connexions, l'administrateur ne reçoit qu'une alerte groupée plutôt qu'une avalanche.
:::

## 4.5.4 Les journaux de Suricata

En plus de `fast.log` (une ligne par alerte), Suricata écrit dans **eve.json** un événement détaillé par ligne, au format JSON : alertes, mais aussi événements HTTP, DNS, TLS, flux réseau, selon ce qui a été observé.

L'événement `http` donne la page demandée, la méthode et le navigateur utilisé par le client — des informations que Suricata ne peut **pas** lire si le site est en HTTPS, puisque le contenu de la requête est alors chiffré.

## 4.5.5 Suricata en mode IPS

```text
drop icmp any any -> $HOME_NET any (msg:"TP4 ping bloque"; itype:8; sid:1000011; rev:1;)
drop http any any -> $HOME_NET any (msg:"TP4 acces admin bloque"; http.uri; content:"/admin"; sid:1000012; rev:1;)
```

On remplace **alert** par **drop**, et on demande au noyau Linux d'envoyer les paquets entrants **et sortants** à Suricata avant de les laisser passer (file NFQUEUE), avec l'option `--queue-bypass` :

```bash
iptables -I INPUT -j NFQUEUE --queue-num 0 --queue-bypass
iptables -I OUTPUT -j NFQUEUE --queue-num 0 --queue-bypass
```

:::attention Pourquoi `--queue-bypass` est essentiel
Sans cette option, si Suricata s'arrête ou plante, plus aucun paquet ne passe : c'est le risque de panne d'un IPS en ligne. Avec elle, si Suricata ne tourne pas, le trafic passe sans contrôle — un compromis à choisir selon ce qu'on redoute le plus pour le service protégé : une panne qui coupe tout, ou une panne qui laisse tout passer sans filtrage.
:::

Une règle **drop** mal écrite produit un **faux positif** qui, en mode IPS, bloque réellement du trafic légitime — alors qu'en mode IDS, la même règle n'aurait produit qu'une alerte sans conséquence. C'est pourquoi on teste toujours une nouvelle règle en mode **alerte** avant de la passer en mode **drop**.
