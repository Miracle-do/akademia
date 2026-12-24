## 9.3.1 Pourquoi agréger des liens plutôt que d'en ajouter un plus gros ?

Entre deux switchs, un seul lien redondant physique serait **bloqué par STP** (9.2) pour éviter une boucle : toute la bande passante du second câble serait perdue, utilisée uniquement en cas de panne. L'**agrégation de liens** (*EtherChannel* chez Cisco, *link aggregation* en général) regroupe **plusieurs liens physiques** en une **seule interface logique** : STP ne voit plus qu'un seul lien (donc rien à bloquer), et le trafic se répartit réellement sur tous les liens du groupe.

:::retenir Un agrégat n'additionne pas simplement la bande passante utile par flux
Un agrégat de 4 liens à 1 Gb/s offre bien 4 Gb/s de capacité **globale**, mais un **flux unique** (une seule session TCP, par exemple) ne dépasse jamais le débit d'**un seul lien physique** : l'algorithme de répartition (9.3.3) affecte chaque flux à un lien précis, il ne le découpe pas entre plusieurs liens.
:::

## 9.3.2 PAgP et LACP : négocier l'agrégat automatiquement

Un agrégat peut être configuré en **statique** (`on` des deux côtés, aucune négociation, aucune vérification de cohérence) ou en **dynamique**, avec un protocole de négociation :

| | **PAgP** (*Port Aggregation Protocol*) | **LACP** (*Link Aggregation Control Protocol*, IEEE 802.3ad) |
|---|---|---|
| Origine | Cisco (propriétaire) | Standard IETF, interopérable multi-constructeur |
| Modes | `desirable` (négocie activement), `auto` (répond seulement) | `active` (négocie activement), `passive` (répond seulement) |
| Nombre max de liens actifs | 8 | 8 actifs + 8 en secours (16 max) |

:::attention La combinaison de modes qui ne forme jamais d'agrégat
Deux ports en mode **passif** (LACP) ou deux ports en **auto** (PAgP) des deux côtés : aucun ne prend l'initiative de négocier, l'agrégat ne se forme **jamais**. Il faut qu'au moins un côté soit `active` (LACP) ou `desirable` (PAgP).
:::

```text
Switch(config)# interface range g0/1-2
Switch(config-if-range)# channel-group 1 mode active
Switch(config)# interface port-channel 1
Switch(config-if)# switchport mode trunk
```

- `channel-group 1 mode active` : active LACP sur les deux ports physiques, qui forment ensemble l'interface logique **Port-channel 1**.
- La configuration **de couche 2** (trunk, VLAN natif, filtrage de VLAN) se fait sur l'interface **Port-channel**, pas sur les ports physiques individuellement — ceux-ci héritent automatiquement de la configuration du groupe.

## 9.3.3 Pourquoi tous les ports d'un agrégat doivent être identiques

LACP/PAgP **refusent** d'intégrer un port dans un groupe si ses paramètres diffèrent des autres membres : même **débit**, même **duplex**, même **mode trunk/access et VLAN autorisés**. Un port non conforme reste exclu du groupe (souvent visible en état *suspended*), plutôt que de dégrader silencieusement tout l'agrégat.

## 9.3.4 L'algorithme de répartition (load-balancing)

Chaque trame est assignée à **un seul lien physique** du groupe, selon un **hachage** calculé à partir de critères configurables :

- Par adresse MAC source/destination, par adresse IP source/destination, ou une combinaison, voire le port TCP/UDP selon la plateforme.
- Le but : répartir la charge **entre plusieurs flux différents**, pas découper un flux unique.

```text
Switch(config)# port-channel load-balance src-dst-ip
```

:::exemple Pourquoi un seul gros transfert ne profite jamais de l'agrégat complet
Une sauvegarde massive entre deux serveurs (une seule session TCP) sera hachée vers **un seul lien** de l'agrégat, plafonnant à son débit (par exemple 1 Gb/s sur un agrégat de 4×1 Gb/s), même si les 3 autres liens sont totalement inactifs. En revanche, 4 sauvegardes simultanées vers 4 destinations différentes peuvent, elles, se répartir sur les 4 liens si le hachage les distingue.
:::

## 9.3.5 Vérifier un agrégat

```text
show etherchannel summary          ! état global, liens membres, protocole utilisé
show etherchannel port-channel     ! détail du groupe
show lacp neighbor                 ! voisin LACP, priorité, état
```

:::examen Ce qui tombe à l'examen
Expliquer pourquoi un agrégat empêche STP de bloquer un lien redondant ; comparer PAgP et LACP (modes, interopérabilité) ; citer la combinaison de modes qui ne forme jamais d'agrégat ; expliquer pourquoi un flux unique ne dépasse jamais le débit d'un seul lien membre.
:::

## 9.3.6 Exercices corrigés

**Exercice 1.** SW1 a ses ports en `channel-group 1 mode passive`, SW2 a les siens en `channel-group 1 mode passive`. L'agrégat se forme-t-il ?

<details>
<summary>Voir le corrigé</summary>

**Non** : deux extrémités passives n'ont, ni l'une ni l'autre, l'initiative de négocier. Il faut qu'au moins un côté soit en mode `active`.

</details>

**Exercice 2.** Un agrégat de 4 liens à 1 Gb/s transporte une unique session de transfert de fichiers. Quel débit maximal peut-elle atteindre ?

<details>
<summary>Voir le corrigé</summary>

**1 Gb/s** (le débit d'un seul lien) : un flux unique est haché vers un seul lien physique membre, il ne se répartit jamais sur plusieurs liens à la fois.

</details>

**Exercice 3.** Pourquoi un port configuré en duplex half ne peut-il pas rejoindre un agrégat dont les autres ports sont en duplex full ?

<details>
<summary>Voir le corrigé</summary>

LACP/PAgP exigent des paramètres identiques (débit, duplex, configuration VLAN) sur tous les ports d'un même groupe : un port non conforme reste exclu (état suspended) plutôt que de dégrader l'ensemble du groupe.

</details>
