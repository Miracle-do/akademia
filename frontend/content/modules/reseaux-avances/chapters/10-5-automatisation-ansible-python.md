## 10.5.1 Pourquoi automatiser la configuration réseau

Déployer manuellement la même modification sur 200 switchs, un par un, est lent et **sujet à l'erreur humaine** : une faute de frappe sur l'équipement n°147 est facile à manquer. L'automatisation applique une configuration **identique et vérifiable** à grande échelle, documentée dans du code plutôt que dans la mémoire d'un ingénieur.

## 10.5.2 Netmiko : automatiser une CLI existante en Python

De nombreux équipements réseau, notamment les plus anciens, n'exposent pas d'API NETCONF/RESTCONF (10.4) : seule la CLI est disponible. **Netmiko** est une bibliothèque Python qui **automatise l'interaction avec cette CLI** via SSH, en gérant les particularités de chaque constructeur (invites de commande, pagination, mode privilégié...).

```python
from netmiko import ConnectHandler

equipement = {
    "device_type": "cisco_ios",
    "host": "10.0.0.1",
    "username": "admin",
    "password": "motdepasse",
}

connexion = ConnectHandler(**equipement)
connexion.enable()
sortie = connexion.send_config_set([
    "interface g0/1",
    "description Lien vers switch distribution",
    "no shutdown",
])
print(sortie)
connexion.disconnect()
```

- `device_type` indique à Netmiko quel « pilote » utiliser (invites, commandes spécifiques) selon le constructeur.
- `send_config_set` envoie une liste de commandes en mode configuration, exactement comme un humain les taperait une par une.
- `send_command` (non montré) récupère la sortie d'une commande `show`, exploitable ensuite comme du texte à analyser.

:::retenir Netmiko automatise la CLI, il ne la remplace pas par un modèle structuré
Contrairement à NETCONF/YANG, Netmiko envoie toujours des **commandes CLI textuelles** et récupère du **texte** en retour : il faut encore analyser ce texte (souvent avec des expressions régulières ou la bibliothèque `TextFSM`) pour en extraire des données structurées. C'est une automatisation « par-dessus » la CLI existante, utile précisément parce que tous les équipements ne supportent pas NETCONF.
:::

## 10.5.3 Ansible : décrire l'état souhaité plutôt que la séquence de commandes

**Ansible** est un outil d'automatisation plus large, **déclaratif** : plutôt que d'écrire la séquence exacte de commandes à exécuter (approche **impérative**, comme Netmiko), on décrit **l'état final souhaité**, et Ansible se charge de déterminer les actions nécessaires pour l'atteindre.

```yaml
# playbook.yml
- name: Configurer les interfaces d'accès
  hosts: switchs_acces
  tasks:
    - name: S'assurer que VLAN 10 existe
      cisco.ios.ios_vlans:
        config:
          - vlan_id: 10
            name: Utilisateurs
        state: merged
```

- Un **playbook** décrit une liste de **tâches** appliquées à un groupe d'hôtes (défini dans un fichier d'**inventaire**).
- `state: merged` exprime une intention (« assure-toi que ce VLAN existe avec ces paramètres »), pas une commande précise : Ansible compare l'état actuel à l'état désiré et n'applique que les changements nécessaires.
- **Idempotence** : exécuter le même playbook plusieurs fois produit le même résultat final sans effet de bord (si le VLAN existe déjà avec les bons paramètres, rien n'est modifié) — une propriété essentielle pour exécuter en toute sécurité le même playbook régulièrement, y compris sur des équipements déjà configurés.

:::exemple Pourquoi l'idempotence change la façon de travailler
Avec une approche impérative (script de commandes), relancer le même script deux fois peut produire une erreur (« VLAN déjà existant ») ou un doublon. Avec Ansible et un module idempotent, relancer le même playbook ne fait rien de plus si l'état désiré est déjà atteint — on peut donc le programmer pour s'exécuter régulièrement (ex. toutes les nuits) afin de **corriger automatiquement** toute dérive de configuration, sans risque de casser quoi que ce soit si rien n'a changé.
:::

## 10.5.4 Netmiko ou Ansible : deux outils complémentaires

| | **Netmiko** | **Ansible** |
|---|---|---|
| Approche | Impérative (commandes CLI exactes) | **Déclarative** (état souhaité) |
| Niveau d'abstraction | Bas (proche de la CLI brute) | Plus haut (modules par fonction : VLAN, ACL, interface...) |
| Idempotence | À gérer manuellement dans le code | **Native** dans la plupart des modules |
| Usage typique | Scripts ciblés, récupération de données `show`, cas non couverts par un module Ansible | Déploiements répétés à grande échelle, gestion de configuration continue |

:::attention L'automatisation n'élimine pas le besoin de comprendre le réseau
Un playbook ou un script mal conçu déploie une erreur **partout, en même temps, très vite** — l'inverse exact du bénéfice recherché. Tester sur un environnement de validation avant un déploiement en production, et prévoir un mécanisme de retour arrière, restent indispensables, automatisation ou non.
:::

:::examen Ce qui tombe à l'examen
Expliquer pourquoi Netmiko reste nécessaire malgré NETCONF/YANG (équipements sans support NETCONF, approche différente) ; distinguer approche impérative (Netmiko) et déclarative (Ansible) ; définir l'idempotence et son intérêt pratique ; citer un cas d'usage typique de chaque outil.
:::

## 10.5.5 Exercices corrigés

**Exercice 1.** Un parc de 300 anciens switchs n'expose aucune API NETCONF. Quel outil parmi les deux présentés est le plus adapté pour automatiser leur configuration, et pourquoi ?

<details>
<summary>Voir le corrigé</summary>

**Netmiko**, car il automatise directement l'interaction avec la CLI existante via SSH, sans nécessiter de support NETCONF/YANG côté équipement.

</details>

**Exercice 2.** Un playbook Ansible exécuté deux fois de suite sur le même équipement, sans aucun changement de configuration entre les deux exécutions, modifie-t-il quelque chose la seconde fois ?

<details>
<summary>Voir le corrigé</summary>

**Non**, grâce à l'idempotence : Ansible compare l'état actuel à l'état désiré décrit dans le playbook et n'applique que les changements réellement nécessaires ; si l'état désiré est déjà atteint, rien n'est modifié.

</details>

**Exercice 3.** Quelle est la différence entre une approche impérative et une approche déclarative de l'automatisation réseau ?

<details>
<summary>Voir le corrigé</summary>

L'approche impérative (Netmiko) décrit la **séquence exacte de commandes** à exécuter ; l'approche déclarative (Ansible) décrit **l'état final souhaité**, laissant l'outil déterminer lui-même les actions nécessaires pour l'atteindre.

</details>
