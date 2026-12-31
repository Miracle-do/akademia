# Chapitre 6 — Introduction à la théorie probabiliste

## 6.1 Notion d'expérience aléatoire

On appelle **expérience aléatoire** toute épreuve dont l'issue est due au hasard mais dont on connaît tous les résultats possibles.

:::exemple
Une pièce de monnaie comporte deux faces : « tête » (T) et « franc » (F). L'ensemble de tous les résultats possibles au terme d'un lancer de cette pièce est $\Omega = \{T, F\}$. Avant le lancer, on ne peut dire avec certitude quelle issue sortira : c'est une expérience aléatoire.

De même, un dé cubique dont les faces sont numérotées de 1 à 6 donne, après un lancer, un résultat appartenant à $\Omega = \{1, 2, 3, 4, 5, 6\}$.
:::

## 6.2 Langage probabiliste

- L'ensemble de tous les résultats possibles d'une expérience aléatoire est appelé **univers** (ou espace des épreuves), souvent noté $\Omega$.
- Chaque élément de l'univers est appelé **éventualité**, noté $\omega$.
- Toute partie de l'univers $\Omega$ est appelée **évènement**. Si $\Omega$ est fini, $\mathcal{P}(\Omega)$ désigne l'ensemble des évènements associés à l'expérience.
- Les singletons $\{\omega\}$ de $\Omega$ sont appelés **évènements élémentaires**.
- L'**évènement impossible** est la partie vide $\varnothing$ de l'univers.
- L'**évènement certain** est $\Omega$ tout entier.
- L'**évènement contraire** d'un évènement $A$, noté $\overline{A}$, est le complémentaire de $A$ dans $\Omega$ : il est réalisé lorsque $A$ ne l'est pas, et réciproquement. On a
$$A \cup \overline{A} = \Omega \quad \text{et} \quad A \cap \overline{A} = \varnothing.$$
- L'évènement « $A$ et $B$ » ne contient que les éléments qui assurent à la fois la réalisation de $A$ et de $B$ : il se représente par $A \cap B$.
- Deux évènements $A$ et $B$ sont dits **incompatibles** lorsqu'ils ne peuvent pas se réaliser à la fois, c'est-à-dire lorsque $A \cap B = \varnothing$.
- L'évènement « $A$ ou $B$ » est réalisé si et seulement si l'un au moins des deux évènements se réalise : il se représente par $A \cup B$.

## 6.3 Notion de probabilité : espace probabilisé fini

### 6.3.1 Définition

**Définition.**

1. Soit $\Omega$ un ensemble fini et $\mathcal{P}(\Omega)$ l'ensemble des parties de $\Omega$. Le couple $(\Omega, \mathcal{P}(\Omega))$ est appelé **espace probabilisable**.
2. On appelle **probabilité** définie sur $(\Omega, \mathcal{P}(\Omega))$ toute application $P$ de $\mathcal{P}(\Omega)$ dans $[0, 1]$ vérifiant :
   - $P(\Omega) = 1$ ;
   - si $A$ et $B$ sont deux évènements incompatibles (c'est-à-dire $A \cap B = \varnothing$), alors $P(A \cup B) = P(A) + P(B)$.

Le triplet $(\Omega, \mathcal{P}(\Omega), P)$ est appelé **espace probabilisé**. Pour tout évènement $A$, le réel $P(A)$ est appelé probabilité de l'évènement $A$.

### 6.3.2 Propriétés

Soit $(\Omega, \mathcal{P}(\Omega), P)$ un espace probabilisé fini, $A$ et $B$ deux évènements. On a :

1. $P(\varnothing) = 0$.
2. $P(\overline{A}) = 1 - P(A)$.
3. $P(A \setminus B) = P(A) - P(A \cap B)$.
4. Si $A \subset B$, alors $P(A) \le P(B)$.
5. $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.

:::attention
La propriété 5 est la formule générale : elle se réduit à l'additivité simple $P(A \cup B) = P(A) + P(B)$ uniquement lorsque $A$ et $B$ sont incompatibles (car alors $P(A \cap B) = 0$). Oublier le terme $-P(A \cap B)$ est l'erreur la plus fréquente dès que deux évènements peuvent se produire ensemble.
:::

### 6.3.3 Conditions d'équiprobabilité

**Définition.** Il y a **équiprobabilité** lorsque les probabilités de tous les évènements élémentaires sont égales ; on dit que la probabilité est **uniforme** sur $(\Omega, \mathcal{P}(\Omega))$.

**Proposition.** S'il y a équiprobabilité, pour tout évènement $A$ :
$$P(A) = \frac{\mathrm{card}\, A}{\mathrm{card}\, \Omega} = \frac{\text{nombre de cas favorables}}{\text{nombre de cas possibles}}.$$

:::exemple
On jette un dé cubique numéroté de 1 à 6 et on lit le chiffre apparu sur la face supérieure.

1. Le dé est parfaitement équilibré (équiprobabilité) : la probabilité d'obtenir un chiffre pair est $P(\{2,4,6\}) = \dfrac{3}{6} = \dfrac{1}{2}$.
2. Le dé est truqué de sorte que la probabilité de chaque face soit proportionnelle à son numéro : en posant $P(\{k\}) = \alpha k$, la condition $P(\Omega) = 1$ donne $\alpha(1+2+\cdots+6) = 1$, soit $\alpha = \dfrac{1}{21}$. La probabilité d'obtenir un numéro pair vaut alors $\dfrac{2+4+6}{21} = \dfrac{12}{21} = \dfrac{4}{7}$.
:::

## 6.4 Probabilités conditionnelles

### 6.4.1 Théorème-définition

Soient $(\Omega, \mathcal{P}(\Omega), P)$ un espace probabilisé et $A$ un évènement de probabilité non nulle. Pour tout évènement $B$, on pose :
$$p_A(B) = \frac{P(A \cap B)}{P(A)}.$$

$p_A$ est elle-même une probabilité sur $(\Omega, \mathcal{P}(\Omega))$, appelée **probabilité conditionnelle relative à $A$**, ou probabilité sachant $A$. On note également $p_A(B) = P(B \mid A)$.

:::exemple
Une urne contient 2 boules rouges et 3 boules vertes, indiscernables au toucher. On tire successivement et sans remise 2 boules.

Sachant que la première boule tirée est rouge, il reste dans l'urne 1 boule rouge et 3 boules vertes (4 boules au total). La probabilité d'obtenir une boule verte au second tirage, sachant que la première est rouge, vaut donc $\dfrac{3}{4}$.
:::

:::attention
Le conditionnement **réduit l'univers** : sachant $A$ réalisé, on raisonne comme si $A$ devenait le nouvel univers de référence. C'est pourquoi, dans l'exemple ci-dessus, on recompte directement les boules restantes plutôt que d'appliquer la formule à l'aveugle — les deux approches coïncident, mais la seconde est souvent plus rapide en pratique clinique (tests diagnostiques, antécédents, etc.).
:::

## 6.5 Notion d'indépendance en probabilité

### 6.5.1 Indépendance de deux évènements

**Définition.** Soient $A$ et $B$ deux évènements d'un même espace probabilisé $(\Omega, \mathcal{P}(\Omega), P)$. $A$ et $B$ sont dits **indépendants** pour $P$ si
$$P(A \cap B) = P(A) \times P(B).$$

**Proposition.**

1. Si $P(A) \ne 0$ : $A$ et $B$ sont indépendants si et seulement si $p_A(B) = P(B)$.
2. Si $P(B) \ne 0$ : $A$ et $B$ sont indépendants si et seulement si $p_B(A) = P(A)$.

Cela traduit le fait que la réalisation de $A$ n'a, a priori, aucune influence sur celle de $B$, et réciproquement.

:::exemple
Soit $\Omega = \{1,2,3,4,5,6\}$ muni de deux probabilités :

| $k$ | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| $P_1(\{k\})$ | $\frac{1}{6}$ | $\frac{1}{6}$ | $\frac{1}{3}$ | $\frac{1}{9}$ | $\frac{1}{9}$ | $\frac{1}{9}$ |
| $P_2(\{k\})$ | $\frac{1}{6}$ | $\frac{1}{6}$ | $\frac{1}{6}$ | $\frac{1}{6}$ | $\frac{1}{6}$ | $\frac{1}{6}$ |

On considère $A = \{1,2\}$ et $B = \{2,3\}$.

Pour $P_2$ (équiprobable) : $P_2(A) = \frac{2}{6} = \frac{1}{3}$, $P_2(B) = \frac{1}{3}$, $P_2(A \cap B) = P_2(\{2\}) = \frac{1}{6}$. Comme $\frac{1}{3} \times \frac{1}{3} = \frac{1}{9} \ne \frac{1}{6}$, $A$ et $B$ **ne sont pas indépendants** pour $P_2$.

Pour $P_1$ : $P_1(A) = \frac{1}{6}+\frac{1}{6} = \frac{1}{3}$, $P_1(B) = \frac{1}{3}+\frac{1}{9} = \frac{4}{9}$, $P_1(A \cap B) = P_1(\{2\}) = \frac{1}{6}$. Or $\frac{1}{3} \times \frac{4}{9} = \frac{4}{27} \ne \frac{1}{6}$ : $A$ et $B$ **ne sont pas indépendants** pour $P_1$ non plus. Ce qui montre bien que l'indépendance dépend entièrement de la probabilité choisie, et pas seulement des évènements eux-mêmes.
:::

### 6.5.2 Indépendance de $n$ évènements

- $A_1, A_2, \dots, A_n$ sont dits **deux à deux indépendants** si pour tous $i \ne j$ dans $\{1,\dots,n\}$ : $P(A_i \cap A_j) = P(A_i) \times P(A_j)$.
- $A_1, A_2, \dots, A_n$ sont dits **mutuellement indépendants** si, pour tout ensemble d'indices $I \subset \{1,\dots,n\}$ :
$$P\Big(\bigcap_{i \in I} A_i\Big) = \prod_{i \in I} P(A_i).$$

:::attention
L'indépendance mutuelle de $n$ évènements entraîne leur indépendance deux à deux, mais la réciproque est **fausse** : des évènements peuvent être deux à deux indépendants sans être mutuellement indépendants. L'exemple classique est le lancer de deux dés avec $A_1$ « le premier nombre est pair », $A_2$ « le second nombre est impair » et $A_3$ « la somme des deux nombres est paire » : on vérifie que chaque paire est indépendante, mais pas les trois évènements pris ensemble, car $A_3$ est en réalité entièrement déterminé par la parité (et donc la réalisation simultanée) de $A_1$ et $A_2$.
:::

### Exercice du cours : appendicite et température corporelle

> Dans une population présentant une douleur abdominale, 30 % des patients ont une appendicite aiguë. Parmi ces derniers, 70 % ont une température corporelle supérieure à 37,5 °C, alors que chez les patients sans appendicite, une température supérieure à 37,5 °C n'est retrouvée que dans 40 % des cas. On note $A$ : « le patient présente une appendicite aiguë » et $T$ : « le patient a une température supérieure à 37,5 °C ».
>
> **1.** Calculer $P(A)$, $P(T \mid A)$, $P(T \mid \overline{A})$ et $P(T)$.
> **2.** Pour un patient ayant une température supérieure à 37,5 °C, calculer la probabilité qu'il ait une appendicite aiguë.
> **3.** Pour un patient n'ayant pas une température supérieure à 37,5 °C, calculer la probabilité qu'il n'ait pas d'appendicite aiguë.

**1.** Les données de l'énoncé se traduisent directement par $P(A) = 0{,}30$, $P(T \mid A) = 0{,}70$ et $P(T \mid \overline{A}) = 0{,}40$, avec $P(\overline{A}) = 1 - 0{,}30 = 0{,}70$.

$A$ et $\overline{A}$ formant une partition de l'univers, on a $T = (T \cap A) \cup (T \cap \overline{A})$, une réunion de deux évènements incompatibles, d'où la **formule des probabilités totales** :
$$P(T) = P(T \mid A)\,P(A) + P(T \mid \overline{A})\,P(\overline{A}) = 0{,}70 \times 0{,}30 + 0{,}40 \times 0{,}70 = 0{,}21 + 0{,}28 = 0{,}49.$$

**2.** On cherche $P(A \mid T)$. Par définition de la probabilité conditionnelle, $P(A \mid T) = \dfrac{P(A \cap T)}{P(T)}$, avec $P(A \cap T) = P(T \mid A)\,P(A) = 0{,}21$ (calculé ci-dessus). D'où
$$P(A \mid T) = \frac{0{,}21}{0{,}49} = \frac{3}{7} \approx 0{,}429.$$

**3.** On cherche $P(\overline{A} \mid \overline{T})$. On a $P(\overline{T}) = 1 - P(T) = 0{,}51$, et $P(\overline{A} \cap \overline{T}) = P(\overline{T} \mid \overline{A})\,P(\overline{A}) = (1 - 0{,}40) \times 0{,}70 = 0{,}60 \times 0{,}70 = 0{,}42$. D'où
$$P(\overline{A} \mid \overline{T}) = \frac{0{,}42}{0{,}51} = \frac{14}{17} \approx 0{,}824.$$

Ce calcul illustre un point essentiel en pratique médicale : même si la fièvre est nettement plus fréquente en cas d'appendicite (70 % contre 40 %), un patient fébrile reste plus souvent *sans* appendicite qu'*avec* ($P(A \mid T) \approx 43\,\%$ seulement), car l'appendicite est a priori rare dans cette population (30 %). C'est tout l'enjeu de la formule de Bayes, étudiée en détail au chapitre 8.

:::retenir
- Un évènement est une partie de l'univers $\Omega$ ; $P(\varnothing)=0$, $P(\overline A)=1-P(A)$, $P(A\cup B)=P(A)+P(B)-P(A\cap B)$.
- En situation d'équiprobabilité : $P(A) = \dfrac{\text{cas favorables}}{\text{cas possibles}}$.
- Probabilité conditionnelle : $P(B\mid A) = \dfrac{P(A\cap B)}{P(A)}$ (avec $P(A)\ne 0$).
- Formule des probabilités totales (partition $A,\overline A$) : $P(T) = P(T\mid A)P(A) + P(T\mid\overline A)P(\overline A)$.
- Indépendance : $P(A\cap B) = P(A)\,P(B)$ ; équivaut à $P(B\mid A)=P(B)$. L'indépendance deux à deux n'entraîne pas l'indépendance mutuelle.
:::
