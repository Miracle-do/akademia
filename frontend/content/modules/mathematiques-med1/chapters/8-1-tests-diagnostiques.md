# Chapitre 8 — Sensibilité, spécificité et formule de Bayes

## 8.1 Généralités

Pour de nombreuses maladies, le médecin a recours à un **test diagnostique** pour savoir si un patient est atteint ou non. Considérons un patient soumis à un tel test et notons :

- $M$ : « le patient est atteint de la maladie » ;
- $\overline{M}$ : « le patient n'est pas atteint de la maladie » ;
- $T^+$ : « le résultat du test est positif » ;
- $T^-$ : « le résultat du test est négatif ».

| | Patient atteint | Patient sain |
|---|---|---|
| **Test positif** | bon diagnostic | erreur |
| **Test négatif** | erreur | bon diagnostic |

Il existe donc deux types d'erreurs :

- le test est positif chez une personne saine : c'est un **faux positif** ;
- le test est négatif chez une personne malade : c'est un **faux négatif**.

Idéalement, on souhaite que les probabilités de faux positifs et de faux négatifs soient toutes deux aussi faibles que possible.

## 8.2 Sensibilité d'un test diagnostique

**Définition.** La **sensibilité** d'un test diagnostique pour une maladie est la probabilité que le test soit positif sachant que le patient est atteint de la maladie :
$$\text{Sensibilité} = P(T^+ \mid M).$$

Un test de bonne sensibilité conduit à un résultat positif chez presque tous les malades.

:::exemple
Un test diagnostique est administré à 1000 personnes :

| | Patient atteint | Patient sain |
|---|---|---|
| **Test positif** | 475 | 5 |
| **Test négatif** | 25 | 495 |
| **Total** | 500 | 500 |

$$\text{Sensibilité} = \frac{475}{500} = 95\,\%.$$
:::

## 8.3 Spécificité d'un test diagnostique

**Définition.** La **spécificité** d'un test diagnostique pour une maladie est la probabilité que le test soit négatif sachant que le patient n'est pas atteint de la maladie :
$$\text{Spécificité} = P(T^- \mid \overline{M}).$$

Un test de bonne spécificité conduit à un résultat négatif chez presque tous les non-malades.

:::exemple
Pour le test de l'exemple précédent :
$$\text{Spécificité} = \frac{495}{500} = 99\,\%.$$
:::

## 8.4 Valeurs prédictives et formule de Bayes

Connaître la sensibilité et la spécificité d'un test ne répond pas directement à la question qui intéresse le clinicien face à un patient donné :

- si le test est positif, quelle est la probabilité que le patient soit *réellement* atteint ?
- si le test est négatif, quelle est la probabilité que le patient ne soit *réellement pas* atteint ?

Ces probabilités sont appelées **valeurs prédictives**.

**Définition.**

- La **valeur prédictive positive** ($VPP$) est la probabilité que le patient soit atteint sachant que le test est positif : $VPP = P(M \mid T^+)$.
- La **valeur prédictive négative** ($VPN$) est la probabilité que le patient ne soit pas atteint sachant que le test est négatif : $VPN = P(\overline{M} \mid T^-)$.

Pour calculer les valeurs prédictives à partir de la sensibilité et de la spécificité, il faut une donnée supplémentaire : la **prévalence** $P(M)$, c'est-à-dire la probabilité qu'une personne choisie au hasard dans la population soit atteinte de la maladie.

En appliquant la définition de la probabilité conditionnelle et la formule des probabilités totales ($T^+ = (T^+ \cap M) \cup (T^+ \cap \overline{M})$) :
$$VPP = P(M \mid T^+) = \frac{P(T^+ \cap M)}{P(T^+)} = \frac{P(T^+ \mid M)\,P(M)}{P(T^+ \mid M)\,P(M) + P(T^+ \mid \overline{M})\,P(\overline{M})}.$$

C'est la **formule de Bayes**. En remplaçant $P(T^+|M)$ par la sensibilité et $P(T^+|\overline M) = 1-\text{Spécificité}$ (fréquence des faux positifs), on obtient :

**Proposition.**
$$VPP = \frac{\text{Sensibilité} \times \text{Prévalence}}{\text{Sensibilité} \times \text{Prévalence} + (1 - \text{Spécificité})(1 - \text{Prévalence})}.$$

De même,
$$VPN = \frac{\text{Spécificité} \times (1 - \text{Prévalence})}{(1 - \text{Sensibilité}) \times \text{Prévalence} + \text{Spécificité} \times (1 - \text{Prévalence})}.$$

:::exemple
Pour le test du VIH, on admet une sensibilité de 98 % et une spécificité de 99,8 %. Calculons les valeurs prédictives pour deux prévalences différentes.

**Pour une prévalence de 0,1 % ($0{,}001$) :**
$$VPP = \frac{0{,}98 \times 0{,}001}{0{,}98\times0{,}001 + 0{,}002\times0{,}999} = \frac{0{,}00098}{0{,}002978} \approx 32{,}9\,\%,$$
$$VPN = \frac{0{,}998\times0{,}999}{0{,}02\times0{,}001 + 0{,}998\times0{,}999} \approx 99{,}998\,\%.$$

**Pour une prévalence de 0,01 % ($0{,}0001$) :**
$$VPP \approx 4{,}7\,\%, \qquad VPN \approx 99{,}9998\,\%.$$
:::

:::attention
Ce résultat est **le point clé du chapitre** : à sensibilité et spécificité fixées, la valeur prédictive positive d'un test **chute fortement** quand la prévalence baisse. Un test très performant (98 % / 99,8 %) devient presque inutile pour affirmer la maladie dans une population à très faible prévalence : à 0,01 %, plus de 95 % des tests positifs sont en réalité des faux positifs ! C'est pourquoi le dépistage systématique d'une maladie rare dans la population générale pose un problème d'interprétation, alors que le même test, utilisé chez des sujets à risque (prévalence plus élevée), devient beaucoup plus informatif.

À l'inverse, la sensibilité et la spécificité sont des **propriétés intrinsèques du test**, qui ne dépendent pas de la prévalence ; les valeurs prédictives, elles, varient d'une population — donc d'une zone géographique — à l'autre, pour un même test.
:::

### Exercice du cours : évaluation d'un test de dépistage du paludisme

> Une étude a été conduite chez 1673 personnes pour évaluer un test diagnostique du paludisme. Parmi elles, 233 étaient atteintes de paludisme. Le résultat du test était négatif chez 818 personnes non malades et positif chez 178 personnes malades.
>
> **1.** Récapituler les données dans un tableau.
> **2.** Calculer la sensibilité et la spécificité de ce test.
> **3.** Calculer la valeur prédictive positive et la valeur prédictive négative de ce test.

**1.** Sur les $1673 - 233 = 1440$ personnes non malades, $818$ ont un test négatif, donc $1440 - 818 = 622$ ont un test positif. Sur les $233$ malades, $178$ ont un test positif, donc $233 - 178 = 55$ ont un test négatif.

| | Malades | Sains | Total |
|---|---|---|---|
| **Test positif** | 178 | 622 | 800 |
| **Test négatif** | 55 | 818 | 873 |
| **Total** | 233 | 1440 | 1673 |

**2.** $\text{Sensibilité} = \dfrac{178}{233} \approx 76{,}4\,\%.$ $\quad\text{Spécificité} = \dfrac{818}{1440} \approx 56{,}8\,\%.$

**3.** $VPP = \dfrac{178}{800} = 22{,}25\,\%. \quad VPN = \dfrac{818}{873} \approx 93{,}7\,\%.$

Ce test a donc une spécificité médiocre (56,8 %) : chez les personnes réellement saines, il revient positif près d'une fois sur deux, ce qui explique une valeur prédictive positive faible (22,25 %) même si la prévalence du paludisme dans cette étude n'est pas négligeable ($\frac{233}{1673} \approx 13{,}9\,\%$). En revanche, sa valeur prédictive négative reste élevée (93,7 %) : un test négatif reste assez rassurant.

:::retenir
- Sensibilité $= P(T^+\mid M)$ : capacité à détecter les malades. Spécificité $= P(T^-\mid \overline M)$ : capacité à ne pas « fausse-alarmer » les sains.
- $VPP = P(M\mid T^+)$ et $VPN = P(\overline M\mid T^-)$ répondent à la vraie question clinique, mais nécessitent de connaître la **prévalence** $P(M)$ en plus de la sensibilité et de la spécificité (formule de Bayes).
- Sensibilité et spécificité sont des propriétés du test ; les valeurs prédictives dépendent en plus de la prévalence, donc de la population étudiée.
- Une prévalence faible dégrade fortement la $VPP$, même pour un test très sensible et très spécifique.
:::
