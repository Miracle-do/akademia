## 10.4.1 Les limites de la CLI pour gérer des centaines d'équipements

Configurer un équipement via sa CLI (`show running-config`, commandes successives) fonctionne bien pour un ou quelques routeurs. À l'échelle de centaines d'équipements, cette approche montre ses limites : la CLI produit du **texte destiné à un humain**, pas une structure de données facilement exploitable par un programme, et chaque constructeur a sa propre syntaxe.

## 10.4.2 NETCONF : un protocole de gestion structuré

**NETCONF** (*Network Configuration Protocol*, RFC 6241) remplace l'échange de texte brut par l'échange de **données structurées en XML**, via des opérations standardisées (RPC, *Remote Procedure Call*) :

| Opération | Effet |
|---|---|
| `<get>` | Récupère l'état courant et la configuration |
| `<get-config>` | Récupère uniquement la configuration (pas l'état opérationnel) |
| `<edit-config>` | Modifie la configuration |
| `<commit>` | Valide une configuration candidate (si le modèle **candidate/running** est utilisé) |
| `<lock>` / `<unlock>` | Verrouille la configuration pour éviter des modifications concurrentes |

- Transport : **SSH**, port **830** (dédié, distinct du port 22 habituel bien que souvent superposable).
- Modèle **candidate/running** : une configuration peut être préparée et validée dans un espace **candidate** avant d'être appliquée à la configuration **running** active via `<commit>` — permet de valider un changement avant de l'appliquer réellement, avec une possibilité de **rollback** propre.

:::retenir NETCONF structure l'échange, YANG structure le contenu
NETCONF définit **comment** envoyer et recevoir des données de configuration (le protocole, les opérations RPC) ; il ne dit rien sur **la forme** que doivent prendre ces données pour un équipement donné — c'est le rôle de YANG.
:::

## 10.4.3 YANG : le langage qui modélise les données

**YANG** (*Yet Another Next Generation*, RFC 7950) est un langage de **modélisation de données** : il décrit, de façon hiérarchique et typée, la structure exacte des données de configuration et d'état d'un équipement (interfaces, VLAN, routes, compteurs...), un peu comme un schéma XML ou une définition de classe en programmation.

```yang
container interfaces {
  list interface {
    key "name";
    leaf name { type string; }
    leaf enabled { type boolean; default true; }
    leaf mtu { type uint16 { range "68..9216"; } }
  }
}
```

- Un modèle YANG définit des **containers** (regroupements), des **listes** (éléments répétés, comme une liste d'interfaces), des **leafs** (valeurs simples typées) et des **contraintes** (plages de valeurs, types).
- Des modèles YANG **standardisés** existent pour des fonctions communes (IETF, OpenConfig) ; les constructeurs ajoutent aussi leurs propres modèles **natifs** pour des fonctionnalités spécifiques à leur plateforme.

:::exemple Pourquoi un modèle YANG évite les erreurs de syntaxe
Une tentative de configurer un MTU de 70000 sur l'interface du modèle ci-dessus est **rejetée avant même d'atteindre l'équipement** si l'outil côté client valide contre le modèle YANG (contrainte `range "68..9216"`) : l'erreur est détectée tôt, de façon identique quel que soit le constructeur de l'équipement, contrairement à une faute de syntaxe CLI qui ne serait détectée qu'au moment de l'exécution, différemment selon chaque plateforme.
:::

## 10.4.4 RESTCONF : la même idée, en HTTP

**RESTCONF** (RFC 8040) expose les mêmes données modélisées en YANG, mais via une API **HTTP/HTTPS** classique plutôt que des RPC NETCONF/XML sur SSH — plus familier pour des développeurs habitués aux API REST modernes.

| Opération HTTP | Équivalent NETCONF |
|---|---|
| `GET` | `<get>` / `<get-config>` |
| `POST` | Créer une ressource |
| `PUT` | Remplacer une ressource existante |
| `PATCH` | Modifier partiellement |
| `DELETE` | Supprimer |

- Données encodées en **JSON** ou **XML** au choix (`Accept`/`Content-Type` HTTP).
- Pas de notion de **candidate/commit** native comme NETCONF : RESTCONF agit directement sur la configuration active, ce qui en fait un choix pertinent pour des opérations simples et rapides, mais moins adapté à un changement complexe nécessitant une validation préalable.

:::attention NETCONF/RESTCONF ne remplacent pas la CLI, ils la complètent
Un ingénieur continue d'utiliser la CLI pour du dépannage interactif ponctuel ; NETCONF/RESTCONF (et l'automatisation qui s'appuie dessus, 10.5) prennent le relais pour les opérations **répétitives et à grande échelle** — déployer la même modification de configuration sur 200 équipements, de façon fiable et vérifiable, par exemple.
:::

:::examen Ce qui tombe à l'examen
Distinguer le rôle de NETCONF (protocole, opérations RPC, port 830) et de YANG (modèle de données) ; expliquer le modèle candidate/running et son intérêt (validation avant application, rollback) ; comparer RESTCONF à NETCONF (HTTP vs SSH/XML, absence de candidate/commit) ; justifier pourquoi ces outils complètent la CLI plutôt qu'ils ne la remplacent.
:::

## 10.4.5 Exercices corrigés

**Exercice 1.** Sur quel port NETCONF fonctionne-t-il, et sur quel protocole de transport s'appuie-t-il ?

<details>
<summary>Voir le corrigé</summary>

Port **830**, sur **SSH**.

</details>

**Exercice 2.** Quelle est la différence de rôle entre NETCONF et YANG ?

<details>
<summary>Voir le corrigé</summary>

NETCONF définit **comment** communiquer (le protocole, les opérations RPC comme get-config/edit-config/commit) ; YANG définit **la structure** des données échangées (modèle hiérarchique typé des éléments de configuration et d'état).

</details>

**Exercice 3.** À quoi sert le modèle candidate/running de NETCONF ?

<details>
<summary>Voir le corrigé</summary>

Il permet de préparer et valider une configuration dans un espace candidate avant de l'appliquer réellement (commit) à la configuration running active, avec une possibilité de rollback propre si un problème est détecté avant validation finale.

</details>

**Exercice 4.** Pourquoi RESTCONF est-il souvent préféré pour des opérations simples et rapides, mais moins adapté à un changement complexe nécessitant une validation préalable ?

<details>
<summary>Voir le corrigé</summary>

RESTCONF n'a pas de notion native de candidate/commit comme NETCONF : il agit directement sur la configuration active via des opérations HTTP classiques (GET/POST/PUT/PATCH/DELETE), sans étape de validation intermédiaire intégrée au protocole.

</details>
