## 4.2.1 IDS passif, IPS en ligne

```text
Internet → Commutateur → Réseau interne
                 │
              copie
                 │
                IDS
```

**IDS : mode passif.** L'IDS reçoit une **copie** du trafic. Il ne se trouve pas sur le chemin des paquets : il peut seulement donner l'alerte. S'il tombe en panne, le réseau continue de fonctionner.

```text
Internet → IPS → Réseau interne
```

**IPS : mode en ligne (*inline*).** Tout le trafic traverse l'IPS. Il peut donc bloquer un paquet avant qu'il n'arrive. En contrepartie, une fausse alerte bloque du trafic légitime, et une panne de l'IPS peut couper le réseau.

## 4.2.2 Comment un IPS réagit

Le NIST distingue trois façons de réagir à une attaque détectée :

| Réaction | Exemples |
|---|---|
| **Arrêter l'attaque** | couper la connexion ou la session ; bloquer le compte, l'adresse IP de l'attaquant ou l'accès à la cible |
| **Modifier l'environnement** | reconfigurer un pare-feu ou un routeur pour bloquer l'attaque ; appliquer un correctif |
| **Modifier le contenu de l'attaque** | retirer la partie malveillante, par exemple une pièce jointe infectée dans un courriel |

:::retenir En pratique
On commence souvent une règle en mode **alerte**, on vérifie dans les journaux qu'elle ne vise que le trafic voulu, puis on la passe en mode **blocage**.
:::

## 4.2.3 Pare-feu, IDS et IPS : la comparaison

| Critère | Pare-feu | IDS | IPS |
|---|---|---|---|
| **Position** | sur le chemin | à côté du chemin | sur le chemin |
| **Ce qu'il examine** | surtout les en-têtes | en-têtes et contenu | en-têtes et contenu |
| **Action** | autoriser ou bloquer | alerter | alerter et bloquer |
| **Effet d'une erreur** | trafic utile bloqué ou trafic dangereux admis | fausse alerte ou attaque non vue | trafic utile bloqué ou attaque non vue |
| **Effet d'une panne** | coupure ou passage libre, selon la configuration | perte de visibilité seulement | coupure ou passage libre, selon la configuration |

:::attention À retenir
Ces outils ne se remplacent pas : le pare-feu réduit ce qui entre, l'IDS ou l'IPS surveille ce qui a été autorisé.
:::
