La sécurité des réseaux est une discipline où la frontière entre **sécurité physique** et **sécurité réseau** est de plus en plus floue : dans un système d'information distribué, protéger les données veut dire protéger à la fois les machines, les supports et tout ce qui circule entre elles.

## 1.1.1 La sécurité informatique selon le NIST

Le NIST (National Institute of Standards and Technology, États-Unis) définit la **sécurité informatique** comme la protection d'un système d'information automatisé, destinée à préserver l'**intégrité**, la **disponibilité** et la **confidentialité** des ressources du système (matériel, logiciel, micrologiciel, informations/données, télécommunications).

Cette définition couvre volontairement un périmètre large : ce ne sont pas seulement les données qu'il faut protéger, mais aussi les machines qui les traitent et les réseaux qui les transportent.

## 1.1.2 La triade CIA

Trois propriétés fondamentales structurent tout le cours :

| Propriété | Ce qu'elle garantit |
|---|---|
| **Confidentialité** | Seules les personnes autorisées peuvent lire une donnée |
| **Intégrité** | Une donnée n'a pas été modifiée de façon non autorisée |
| **Disponibilité** | Un service ou une donnée reste accessible à ceux qui en ont le droit |

:::retenir La triade CIA
**C**onfidentialité, **I**ntégrité, **A**vailability (disponibilité). Toute attaque, toute mesure de protection se classe d'abord par rapport à l'une de ces trois propriétés : qu'est-ce qui est menacé, qu'est-ce qui est protégé ?
:::

Au-delà de la triade, le cours retient trois propriétés complémentaires :

- **Authenticité** : la garantie qu'une entité (personne, machine, message) est bien celle qu'elle prétend être.
- **Imputabilité** : la traçabilité des actions — pouvoir relier une action à son auteur.
- **Non-répudiation** : ni l'émetteur ni le destinataire d'un échange ne peuvent nier y avoir participé.

Kurose et Ross résument ainsi les objectifs d'une communication sécurisée : **confidentialité** (seul le destinataire comprend le message), **intégrité des messages** (le destinataire est sûr que le message n'a pas été altéré), **authentification des extrémités** (l'émetteur et le destinataire confirment l'identité de l'autre partie), et **sécurité opérationnelle du réseau** — pare-feu et IDS protègent l'infrastructure elle-même contre les intrusions.

## 1.1.3 L'architecture de sécurité OSI (X.800)

La recommandation UIT-T X.800 (architecture de sécurité OSI) structure la sécurité des réseaux autour de trois notions :

1. **Attaque** : une action qui compromet la sécurité de l'information détenue par une organisation.
2. **Mécanisme de sécurité** : un procédé conçu pour détecter, empêcher une attaque, ou se remettre de ses effets.
3. **Service de sécurité** : un service qui renforce la sécurité des systèmes et des transferts de données, en utilisant un ou plusieurs mécanismes de sécurité.

Cette distinction à trois niveaux est utile pour analyser n'importe quelle situation : on identifie l'attaque visée, le ou les mécanismes mobilisés (chiffrement, pare-feu, journalisation...), puis le service de sécurité obtenu au final (confidentialité, authentification...).

## 1.1.4 Pourquoi la sécurité est difficile

Le cours insiste sur un point souvent sous-estimé par les débutants : sécuriser un réseau est intrinsèquement plus dur que de le faire fonctionner. Plusieurs raisons :

- Les **mécanismes** de sécurité sont souvent complexes, alors que les **besoins** semblent simples à énoncer ("je veux que seules les bonnes personnes accèdent à ce fichier").
- **Asymétrie structurelle** : l'attaquant n'a besoin de trouver qu'**une seule** faille ; le défenseur doit toutes les fermer.
- Avant un incident, la sécurité suscite **peu d'intérêt** — elle coûte sans bénéfice visible.
- Elle exige une **surveillance régulière**, difficile à maintenir dans la durée.
- Elle est souvent **ajoutée après coup**, plutôt qu'intégrée dès la conception du système (*security by design*).
- Elle est souvent perçue par les utilisateurs comme un **frein** à leur productivité, ce qui encourage le contournement des mesures (mots de passe notés, partage d'identifiants...).

:::attention Un réseau conçu sur la confiance
Internet n'a pas été conçu avec la sécurité comme priorité : à l'origine, il reliait un groupe restreint d'utilisateurs qui se faisaient mutuellement confiance. Le réseau devait être transparent et efficace, pas sécurisé. Deux conséquences encore visibles aujourd'hui : par défaut, **tout utilisateur peut envoyer un paquet à n'importe qui**, et **l'identité déclarée dans un paquet est acceptée telle quelle**, sans authentification native. Toute la sécurité qu'on connaît aujourd'hui (TLS, IPsec, pare-feu...) a été ajoutée **par-dessus** cette architecture de confiance d'origine.
:::
