# 11.4 · Segmentation réseau avancée et micro-segmentation

## 1. Au-delà du VLAN simple

Le module a déjà couvert le VLAN (chapitre 4.1) comme outil de base pour séparer des domaines de diffusion. À l'échelle d'un data center ou d'un grand campus moderne, le VLAN seul montre ses limites :

- Nombre maximal de **4094 VLAN** (12 bits du tag 802.1Q) — déjà contourné par VXLAN (chapitre 9.5, 16 millions de VNI) pour les très grandes échelles, mais le problème **opérationnel** reste : gérer des centaines de VLAN à la main devient ingérable.
- Un VLAN protège les domaines de diffusion **entre** groupes, mais n'empêche pas un mouvement latéral **à l'intérieur** d'un même VLAN si un poste est compromis (pas de contrôle entre deux machines du même VLAN).

:::retenir
Le VLAN segmente le réseau en grandes zones. La micro-segmentation va plus loin : elle contrôle le trafic **entre machines individuelles**, même au sein d'une même zone, selon le principe de moindre privilège vu avec le Zero Trust (chapitre 10.2).
:::

## 2. Micro-segmentation : principe

La **micro-segmentation** applique des politiques de sécurité fines, souvent au niveau de chaque charge de travail (VM, conteneur, serveur), indépendamment de sa position topologique (VLAN, sous-réseau). Deux approches principales :

| Approche | Mécanisme | Avantage | Limite |
|---|---|---|---|
| **Basée réseau** | Pare-feu/ACL entre chaque segment physique ou virtuel (VRF, VXLAN par groupe de sécurité) | S'appuie sur l'infrastructure réseau existante | Granularité limitée par la topologie |
| **Basée hôte/agent** | Agent logiciel sur chaque VM/conteneur qui applique la politique localement (pare-feu distribué) | Granularité maximale, indépendante de la topologie, suit la VM si elle migre | Nécessite un agent sur chaque charge de travail |
| **Basée identité** | Politique liée à l'identité de la charge de travail (certificat, tag applicatif) plutôt qu'à son IP | Survit aux changements d'adresse IP, cohérent avec le Zero Trust | Nécessite une plateforme de gestion d'identité des charges de travail |

:::exemple
Dans un data center avec 200 VM sur le même VLAN applicatif, la micro-segmentation permet d'autoriser explicitement « le serveur web peut interroger le serveur de base de données sur le port 5432 » et de bloquer implicitement tout le reste — y compris entre deux VM du même VLAN — contrairement à une ACL de périmètre classique qui ne filtre qu'à l'entrée/sortie du VLAN entier.
:::

## 3. Groupes de sécurité et politiques déclaratives

Les plateformes modernes de micro-segmentation (y compris dans le cloud) remplacent les règles basées sur l'IP par des **groupes de sécurité** basés sur des étiquettes (tags) :

```
groupe "web-tier"      : toute VM avec le tag app=frontend
groupe "db-tier"       : toute VM avec le tag app=database

politique : web-tier → db-tier : autoriser TCP/5432
politique : * → db-tier         : refuser (sauf règle explicite ci-dessus)
```

L'avantage majeur : quand une nouvelle VM est créée avec le tag `app=frontend`, elle hérite automatiquement de la politique du groupe `web-tier`, sans reconfiguration manuelle de pare-feu — essentiel dans des environnements qui s'auto-dimensionnent (auto-scaling).

## 4. Segmentation est-ouest vs nord-sud

| | Trafic nord-sud | Trafic est-ouest |
|---|---|---|
| Définition | Entre le data center/réseau interne et l'extérieur (Internet, utilisateurs) | Entre serveurs/VM à l'intérieur du data center |
| Volume typique dans un data center moderne | Minoritaire | Majoritaire (souvent 70-80 % du trafic total) |
| Outil de contrôle historique | Pare-feu de périmètre (chapitre 11.3) | Historiquement peu contrôlé — angle mort classique |

:::attention
La plupart des investissements historiques en sécurité réseau se sont concentrés sur le trafic nord-sud (le pare-feu de périmètre). Or une fois qu'un attaquant a franchi le périmètre (phishing, poste compromis), le trafic est-ouest non segmenté lui permet de se déplacer librement entre serveurs. La micro-segmentation est la réponse directe à cet angle mort, et prolonge concrètement les principes Zero Trust déjà vus en 10.2.
:::

## 5. Segmentation dans un environnement conteneurisé

Avec Kubernetes et les conteneurs, la segmentation s'exprime par des **Network Policies**, qui définissent quels pods peuvent communiquer avec quels autres pods, par sélecteurs d'étiquettes plutôt que par IP (les IP de pods changent à chaque redéploiement) :

```yaml
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: allow-frontend-to-backend
spec:
  podSelector:
    matchLabels:
      app: backend
  ingress:
    - from:
        - podSelector:
            matchLabels:
              app: frontend
      ports:
        - protocol: TCP
          port: 8080
```

Cette politique n'autorise que les pods étiquetés `app: frontend` à joindre les pods étiquetés `app: backend` sur le port 8080 — tout le reste est refusé par défaut dès qu'une Network Policy existe pour ce pod.

## 6. Mise en œuvre progressive

Déployer la micro-segmentation d'un seul coup sur un réseau existant est risqué (interruptions de service si une dépendance applicative est oubliée). La démarche recommandée en production :

1. **Visibilité d'abord** : cartographier tous les flux réels entre applications (outils de visualisation de flux, NetFlow/IPFIX) avant d'écrire la moindre règle.
2. **Mode observation (log only)** : déployer les politiques en mode « journalisation seule », sans blocage, pour vérifier qu'aucun flux légitime n'est cassé.
3. **Application progressive** : passer en mode bloquant application par application, en commençant par les moins critiques.
4. **Révision continue** : les applications évoluent, les politiques doivent être revues régulièrement (dette de sécurité sinon).

:::retenir
La micro-segmentation échoue le plus souvent non pas pour des raisons techniques, mais parce qu'elle est déployée sans cartographie préalable des flux réels — une règle trop restrictive casse une dépendance applicative méconnue de l'équipe réseau.
:::

## Exercices corrigés

**Exercice 1.** Deux VM sur le même VLAN, l'une compromise par un attaquant. Pourquoi une ACL de périmètre classique ne protège-t-elle pas la seconde VM, et quelle solution y répond ?

<details><summary>Solution</summary>
Une ACL de périmètre filtre le trafic qui entre ou sort de la zone/VLAN, pas le trafic entre deux machines à l'intérieur du même VLAN (trafic est-ouest). La micro-segmentation (agent hôte ou groupe de sécurité basé sur des tags) contrôle le trafic entre machines individuelles, indépendamment de leur VLAN commun.
</details>

**Exercice 2.** Pourquoi les politiques de micro-segmentation modernes utilisent-elles des tags/étiquettes plutôt que des adresses IP ?

<details><summary>Solution</summary>
Parce que les IP changent fréquemment dans les environnements dynamiques (VM qui migrent, conteneurs recréés, auto-scaling), alors qu'une étiquette applicative (ex. app=database) reste stable et permet à la politique de s'appliquer automatiquement à toute nouvelle instance portant ce tag, sans reconfiguration manuelle.
</details>

**Exercice 3.** Quelle est la première étape recommandée avant de déployer des règles bloquantes de micro-segmentation en production, et pourquoi ?

<details><summary>Solution</summary>
Cartographier les flux réels existants (visibilité, souvent suivie d'un mode journalisation seule), car déployer des règles bloquantes sans connaître toutes les dépendances applicatives risque de casser des flux légitimes méconnus de l'équipe réseau.
</details>
