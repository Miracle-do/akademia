## 4.1. Généralités

Une **équation différentielle linéaire du premier ordre** est une équation de la forme
$$a(x)\,y' + b(x)\,y = c(x) \qquad (E)$$
où $a$, $b$, $c$ sont des fonctions continues sur un intervalle $I$ et $y$ est la fonction inconnue (dérivable sur $I$). Résoudre $(E)$, c'est trouver toutes les fonctions $y$ qui la vérifient sur $I$.

On appelle **équation homogène associée** à $(E)$ l'équation $a(x)\,y' + b(x)\,y = 0$, obtenue en remplaçant le second membre par $0$.

:::retenir Structure de l'ensemble des solutions
La solution générale de $(E)$ s'obtient en ajoutant à **une** solution particulière de $(E)$ la solution générale de l'équation homogène associée : $y = y_p + y_h$.
:::

## 4.2. Résolution de l'équation homogène

Pour $a(x)\,y' + b(x)\,y = 0$ avec $a(x) \ne 0$ sur $I$, on se ramène à $y' = -\dfrac{b(x)}{a(x)}\,y$. Si $k$ est une primitive de $-\dfrac{b(x)}{a(x)}$ sur $I$, les solutions sont
$$y(x) = C\,e^{k(x)}, \qquad C \in \mathbb{R}.$$

:::exemple Deux équations homogènes
- $y' + x\,y = 0$ : ici $-\frac{b(x)}{a(x)} = -x$, de primitive $-\frac{x^2}{2}$, donc $y(x) = C\,e^{-x^2/2}$.
- $x\,y' + y = 0$ (sur $]0,+\infty[$) : $-\frac{b(x)}{a(x)} = -\frac{1}{x}$, de primitive $-\ln x$, donc $y(x) = C\,e^{-\ln x} = \dfrac{C}{x}$.
:::

## 4.3. Recherche d'une solution particulière

**Cas où $a$ et $b$ sont des constantes, et $c$ un polynôme.** On cherche alors une solution particulière du même type que $c$ (polynôme de même degré si $b \ne 0$, de degré supérieur sinon), par identification des coefficients.

:::exemple Second membre affine
Pour $2x\,y' + y = 3x+5$, on cherche une solution particulière affine $y_p(x) = \alpha x + \beta$. Alors $y_p' = \alpha$, et en substituant : $2x\alpha + \alpha x + \beta = 3x+5$, soit $3\alpha x + \beta = 3x+5$. Par identification, $\alpha = 1$ et $\beta = 5$ : $y_p(x) = x+5$.

L'équation homogène associée, $2x\,y'+y=0$, a pour solution $y_h(x) = \dfrac{C}{\sqrt{|x|}}$ (primitive de $-\frac{1}{2x}$ : $-\frac12\ln|x|$). La solution générale de l'équation complète est donc
$$y(x) = \frac{C}{\sqrt{|x|}} + x + 5, \qquad C \in \mathbb{R}.$$
:::

**Méthode de la variation de la constante (cas général).** On connaît la solution homogène $y_h(x) = C\,e^{k(x)}$. On cherche une solution particulière sous la forme $y_p(x) = C(x)\,e^{k(x)}$, où $C$ est maintenant une **fonction** à déterminer, en substituant dans l'équation complète.

:::exemple Variation de la constante
Résoudre, sur $]0,+\infty[$, l'équation $x\,y' - 2y = x^3 e^x$.

L'équation homogène $x\,y'-2y=0$ a pour solution $y_h(x) = C\,x^2$ (primitive de $\frac{2}{x}$ : $2\ln x$, donc $e^{2\ln x}=x^2$).

On pose $y_p(x) = C(x)\,x^2$, d'où $y_p'(x) = C'(x)\,x^2 + 2x\,C(x)$. En substituant dans l'équation : $x\big(C'(x)x^2+2xC(x)\big) - 2x^2C(x) = x^3e^x$, ce qui se simplifie en $C'(x)\,x^3 = x^3 e^x$, soit $C'(x) = e^x$, donc $C(x) = e^x$ convient.

La solution générale est donc $y(x) = x^2\big(C + e^x\big)$, $C \in \mathbb{R}$.
:::

## 4.4. Problème de Cauchy

Une équation différentielle admet, en général, une **infinité** de solutions (paramétrées par la constante $C$). Si l'on impose en plus une **condition initiale** $y(x_0) = y_0$, on détermine une unique valeur de $C$ : c'est un **problème de Cauchy**.

:::exemple Détermination de la constante
Reprenons $y(x) = \dfrac{C}{\sqrt{|x|}}+x+5$ (solution générale de $2xy'+y=3x+5$), avec la condition $y(1) = 10$. On a $C+1+5=10$, donc $C=4$, et la solution cherchée est $y(x) = \dfrac{4}{\sqrt{|x|}}+x+5$.
:::

:::attention Un problème de Cauchy a une solution... sur un intervalle
La solution d'un problème de Cauchy n'est valable que sur l'intervalle de continuité contenant $x_0$ sur lequel $a(x) \ne 0$. Pour $x\,y'+y=0$, par exemple, la fonction $a(x)=x$ s'annule en $0$ : les solutions ne sont donc définies que sur $]-\infty,0[$ ou sur $]0,+\infty[$, jamais sur les deux à la fois.
:::

:::retenir À retenir du chapitre
Une équation différentielle linéaire du premier ordre $a(x)y'+b(x)y=c(x)$ se résout en deux temps : trouver la solution générale de l'équation homogène ($y_h = Ce^{k(x)}$), puis une solution particulière $y_p$ de l'équation complète — par identification quand $c$ est simple, ou par variation de la constante dans le cas général. La solution générale est $y = y_h+y_p$ ; une condition initiale $y(x_0)=y_0$ fixe la constante $C$ et donne la solution unique du problème de Cauchy.
:::
