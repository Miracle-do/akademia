## 1.4.1 Le principe de la défense en profondeur

La **défense en profondeur** est une doctrine militaire classique, transposée telle quelle à la sécurité informatique : on ne compte jamais sur une seule protection, on **superpose plusieurs couches de défense** indépendantes. Si une couche est franchie, les suivantes doivent encore arrêter ou ralentir l'attaquant.

:::exemple Le pare-feu, une couche parmi d'autres
Sécuriser individuellement chaque poste et chaque serveur est nécessaire, mais rarement suffisant — et pas toujours rentable — sur un réseau de centaines de machines. Le **pare-feu**, placé entre le réseau interne et Internet, ajoute une couche de défense supplémentaire : il crée un **point de passage unique** où l'on peut appliquer une politique de sécurité et un audit centralisés, sans devoir reconfigurer chaque machine individuellement.
:::

## 1.4.2 Les lignes de défense

Le cours décrit trois lignes de défense concentriques, de l'extérieur vers l'intérieur :

1. **Le périmètre** : un pare-feu contrôle les paquets qui franchissent la frontière entre le réseau de l'organisation et l'extérieur.
2. **Le contrôle d'accès** (fonction de garde) : authentification par mot de passe, filtrage des virus et des vers à l'entrée du réseau.
3. **Les contrôles internes** : si un intrus ou un logiciel malveillant parvient malgré tout à passer les deux premières lignes, on surveille son activité pour le détecter — notamment à l'aide d'un **système de détection d'intrusion** (IDS, voir plus loin dans le programme du cours).

Aucune de ces trois lignes n'est infaillible seule ; c'est leur **superposition** qui rend l'ensemble robuste.

## 1.4.3 Évaluer le risque réseau : les niveaux d'impact (FIPS 199)

Avant de choisir des mécanismes de protection, il faut évaluer ce qu'on protège et avec quelle intensité. Pour chaque objectif de sécurité (confidentialité, intégrité, disponibilité), on peut estimer l'**impact** que causerait une perte de cette propriété sur l'organisation ou sur les personnes concernées. Le référentiel américain **FIPS 199** propose trois niveaux :

| Niveau | Effet d'une perte de l'un des principes de sécurité |
|---|---|
| **Faible** | Effet limité : l'organisation assure ses fonctions principales, avec une efficacité réduite ; dommages et pertes financières mineurs |
| **Modéré** | Effet sérieux : efficacité nettement réduite ; dommages et pertes financières importants ; préjudice grave aux personnes sans mise en danger de leur vie |
| **Élevé** | Effet grave ou catastrophique : l'organisation ne peut plus assurer une ou plusieurs fonctions principales ; pertes majeures ; atteinte pouvant aller jusqu'à la vie des personnes |

### Exemples d'évaluation

| Objectif | Besoin élevé | Besoin faible |
|---|---|---|
| **Confidentialité** | Notes des étudiants | Annuaire public de l'établissement |
| **Intégrité** | Allergies d'un patient dans un dossier hospitalier | Sondage anonyme en ligne |
| **Disponibilité** | Service d'authentification des systèmes critiques | Annuaire téléphonique en ligne |

:::retenir Le niveau de protection dépend de la valeur de l'actif
Le niveau de protection à mettre en place dépend donc à la fois de la **valeur de l'actif** à protéger et de l'**impact** qu'aurait sa compromission. Protéger un sondage anonyme en ligne comme un dossier médical serait disproportionné ; protéger un dossier médical comme un sondage anonyme serait dangereux. Cette évaluation préalable du risque guide le choix des mécanismes présentés dans le reste du cours : chiffrement, contrôle d'accès, pare-feu, systèmes de détection d'intrusion.
:::

:::examen Exercice type : le distributeur automatique de billets (DAB)
Un DAB permet à des utilisateurs d'accéder à leur compte en présentant une carte et un code personnel (PIN). Exigences typiques : **confidentialité** élevée sur le solde du compte et le code PIN ; **intégrité** élevée sur le montant débité ou crédité (une erreur d'un centime répétée à grande échelle serait catastrophique) ; **disponibilité** modérée à élevée (un DAB en panne pénalise les usagers mais ne menace pas leur vie). Cet exercice illustre la méthode : pour chaque principe de sécurité, on estime d'abord le besoin, puis on en déduit le niveau de protection à mettre en œuvre.
:::
