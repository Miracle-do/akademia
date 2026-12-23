## 2.4.1 Où se place la sécurité ?

```text
Application (HTTP, ...)
TLS
TCP
IP + IPSec
Liaison
```

**TLS** (*Transport Layer Security*) se place entre l'application et TCP. Il ajoute à une connexion la **confidentialité**, l'**intégrité** et l'**authentification du serveur**. HTTPS, c'est HTTP au-dessus de TLS : c'est le cadenas affiché par le navigateur. **SSL** est l'ancien nom de ses toutes premières versions.

**IPSec** (*IP Security*) est une suite de protocoles de la couche réseau : il protège **tous** les datagrammes IP échangés entre deux hôtes ou deux routeurs, quelle que soit l'application. C'est la base de nombreux VPN (voir le chapitre 5 du programme).

## 2.4.2 Ouvrir une session TLS en trois temps

| Étape | Ce qui se passe |
|---|---|
| **1. Se mettre d'accord** | le navigateur propose des algorithmes ; le serveur choisit. Chacun envoie un nonce, un nombre aléatoire utilisé une seule fois |
| **2. Vérifier et échanger un secret** | le serveur envoie son certificat ; le navigateur le vérifie, puis envoie un secret chiffré avec la clé publique du serveur |
| **3. Calculer les clés et contrôler** | les deux côtés calculent les clés de session à partir du secret et des nonces ; chacun envoie un MAC de toute la négociation, pour détecter une modification |

Les **nonces** changent à chaque session : une session enregistrée puis rejouée plus tard par un attaquant est rejetée, car ses nonces ne correspondent plus à une session en cours.

:::retenir Versions de TLS
**TLS 1.0 et 1.1** sont abandonnées (jugées trop faibles) ; on utilise aujourd'hui **TLS 1.2** et **TLS 1.3**. TLS 1.3 suit les mêmes idées que TLS 1.2, avec une négociation plus courte (moins d'allers-retours avant que les données puissent circuler).
:::

## 2.4.3 Retour au fil rouge : ce que fait le cadenas du navigateur

Quand Alice paie en HTTPS, chaque brique vue dans ce chapitre répond à une menace du chapitre 1 :

| Quand Alice paie en HTTPS | Outil utilisé |
|---|---|
| Elle est sûre de parler au vrai site | certificat X.509 signé par une AC (section 5) |
| Une clé est partagée sans être exposée | chiffrement asymétrique (RSA ou Diffie-Hellman, section 1) |
| Ses données sont illisibles en route | chiffrement symétrique (AES) avec la clé de session |
| Une modification serait détectée | MAC calculé avec une fonction de hachage (section 3) |
| Une ancienne session ne peut pas être rejouée | nonces |

:::examen IPSec : protéger la couche réseau entière
Contrairement à TLS, qui protège une connexion applicative précise, IPSec protège **tout le trafic IP** entre deux points — utile par exemple pour relier en toute confidentialité le réseau d'une agence à celui du siège, sans que chaque application ait à gérer elle-même sa propre sécurité. C'est le mécanisme qui sera détaillé au chapitre consacré aux VPN.
:::
