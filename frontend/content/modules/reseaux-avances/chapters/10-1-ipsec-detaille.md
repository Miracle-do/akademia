## 10.1.1 IPsec : une suite, pas un protocole unique

**IPsec** (*IP Security*, RFC 4301 et suivants) n'est pas un protocole mais une **suite** de protocoles qui ajoutent authenticité, intégrité et confidentialité au-dessus d'IP, nativement sans dépendre d'une application compatible (contrairement à TLS, qui protège une connexion applicative précise). Deux grandes familles de composants : **IKE** (négociation des clés et des paramètres) et **AH/ESP** (protection effective des paquets).

## 10.1.2 IKE : deux phases, deux tunnels différents

**IKE** (*Internet Key Exchange*, aujourd'hui en version 2, IKEv2, RFC 7296) négocie tout ce dont IPsec a besoin, **en deux phases distinctes** :

- **Phase 1** : construit un tunnel de **gestion** (canal ISAKMP), sécurisé, sur lequel les deux pairs s'authentifient mutuellement (clé pré-partagée, certificats...) et négocient les paramètres de chiffrement/hachage/groupe Diffie-Hellman pour **ce canal lui-même**. Ce tunnel ne protège aucune donnée utilisateur : il sert uniquement à négocier en toute sécurité la phase suivante.
- **Phase 2** : négociée **à l'intérieur** du tunnel de phase 1, elle construit la ou les **SA IPsec** (*Security Association*) qui protégeront réellement le trafic utilisateur — avec ses propres paramètres (protocole AH ou ESP, mode tunnel ou transport, algorithmes, durée de vie).

:::retenir Pourquoi deux phases séparées plutôt qu'une seule négociation
Séparer la négociation de gestion (phase 1, coûteuse en calcul à cause de Diffie-Hellman) de la négociation des données (phase 2, plus légère) permet de **renouveler fréquemment** les clés de phase 2 (meilleure sécurité contre une clé compromise) sans refaire à chaque fois toute l'authentification lourde de phase 1.
:::

## 10.1.3 AH et ESP : deux façons de protéger un paquet

| | **AH** (*Authentication Header*) | **ESP** (*Encapsulating Security Payload*) |
|---|---|---|
| Protocole IP | **51** | **50** |
| Authenticité et intégrité | Oui | Oui |
| Confidentialité (chiffrement) | **Non** | **Oui** |
| Compatible avec NAT | **Non** (le hachage couvre les adresses IP, modifiées par NAT) | Oui, avec NAT-T (*NAT Traversal*, encapsulation UDP supplémentaire) |
| Usage réel aujourd'hui | Rare | **Très majoritaire** |

:::attention Pourquoi AH est quasiment abandonné en pratique
AH hache la quasi-totalité du paquet IP, **y compris les adresses source/destination**, pour garantir leur intégrité. Mais c'est exactement ce qui casse : un routeur NAT qui modifie l'adresse source en chemin invalide la vérification AH côté destinataire. ESP, en ne protégeant pas l'en-tête IP externe de la même façon, reste compatible avec NAT (via NAT-T) — un avantage décisif qui explique sa domination presque totale en déploiement réel.
:::

## 10.1.4 Mode tunnel vs mode transport

| | **Mode transport** | **Mode tunnel** |
|---|---|---|
| En-tête IP | **L'original est conservé**, AH/ESP inséré juste après | **Un nouvel en-tête IP est ajouté** devant tout le paquet d'origine |
| Ce qui est protégé | Les données utilisateur, l'en-tête IP original reste visible | **Le paquet entier**, y compris l'en-tête IP d'origine (adresses privées masquées) |
| Usage typique | Protection hôte à hôte (ex. une session Telnet/SSH chiffrée directement entre deux machines) | **VPN de site à site**, où des adresses privées doivent traverser Internet sans être exposées |

:::exemple Pourquoi un VPN site à site utilise toujours le mode tunnel
Deux sites avec des adresses privées (10.1.0.0/24 et 10.2.0.0/24) doivent échanger du trafic à travers Internet, qui ne route pas les adresses privées. Le mode tunnel encapsule chaque paquet original (adresses privées incluses) dans un nouveau paquet dont l'en-tête IP externe porte les adresses **publiques** des deux passerelles VPN : Internet ne voit et ne route que ces adresses publiques, le contenu privé restant invisible et protégé à l'intérieur.
:::

## 10.1.5 Configurer un VPN IPsec site à site (vue d'ensemble, Cisco IOS)

```text
crypto isakmp policy 10
 encryption aes 256
 hash sha256
 authentication pre-share
 group 14
crypto isakmp key MaCléPartagée address 203.0.113.2
!
crypto ipsec transform-set TS esp-aes 256 esp-sha256-hmac
 mode tunnel
!
crypto map VERS-SITE-B 10 ipsec-isakmp
 set peer 203.0.113.2
 set transform-set TS
 match address ACL-TRAFIC-INTERESSANT
!
interface g0/0
 crypto map VERS-SITE-B
```

- `crypto isakmp policy` : paramètres de **phase 1** (ici AES-256, SHA-256, clé pré-partagée, groupe DH 14).
- `crypto ipsec transform-set` : paramètres de **phase 2** (ESP avec AES-256 et SHA-256, mode tunnel).
- Une **ACL** (*trafic intéressant*) définit quel trafic doit effectivement passer par le tunnel — tout le reste continue en clair ou suit une autre route.

:::examen Ce qui tombe à l'examen
Expliquer la séparation phase 1 / phase 2 d'IKE et pourquoi ; comparer AH et ESP (protocoles 51/50, compatibilité NAT) et expliquer pourquoi AH est quasi abandonné ; comparer mode transport et mode tunnel et justifier le choix du mode tunnel pour un VPN site à site.
:::

## 10.1.6 Exercices corrigés

**Exercice 1.** Deux sites communiquent via IPsec à travers un routeur NAT intermédiaire. Pourquoi AH échouerait-il ici, alors qu'ESP avec NAT-T fonctionne ?

<details>
<summary>Voir le corrigé</summary>

AH hache l'en-tête IP, y compris les adresses source/destination. Si le routeur NAT modifie l'adresse source en chemin, la vérification d'intégrité AH échoue côté destinataire. ESP, combiné à NAT-T (encapsulation UDP supplémentaire), reste compatible avec cette modification d'adresse.

</details>

**Exercice 2.** Pourquoi la phase 1 d'IKE est-elle plus coûteuse en calcul que la phase 2, et pourquoi cela justifie-t-il de la renouveler moins souvent ?

<details>
<summary>Voir le corrigé</summary>

La phase 1 implique un échange Diffie-Hellman complet et une authentification mutuelle forte, coûteux en calcul. La séparer de la phase 2 (plus légère) permet de renouveler fréquemment les clés de données (meilleure sécurité) sans répéter cette authentification lourde à chaque renouvellement.

</details>

**Exercice 3.** Deux sièges d'entreprise avec des adresses privées 10.0.0.0/24 doivent communiquer de façon sécurisée via Internet. Mode transport ou mode tunnel, et pourquoi ?

<details>
<summary>Voir le corrigé</summary>

**Mode tunnel** : il encapsule le paquet original (adresses privées incluses) dans un nouvel en-tête IP portant les adresses publiques des passerelles VPN, permettant le routage à travers Internet tout en masquant les adresses privées internes.

</details>
