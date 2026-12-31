## 2.1. Fonctions équivalentes au voisinage d'un point

Soient $f$ et $g$ deux fonctions définies au voisinage d'un point $a$ (fini ou infini), sauf peut-être en $a$. On dit que $f$ est **équivalente** à $g$ au voisinage de $a$, et l'on note $f \underset{a}{\sim} g$, si
$$\lim_{x \to a} \frac{f(x)}{g(x)} = 1.$$

**Propriétés.** La relation $\sim$ est réflexive, symétrique et transitive (c'est une relation d'équivalence). Surtout : si $f \underset{a}{\sim} g$ et si $g$ a une limite $\ell$ en $a$, alors $f$ a la même limite $\ell$ en $a$. C'est tout l'intérêt de la notion : remplacer une fonction compliquée par une fonction équivalente plus simple ne change pas la limite cherchée.

:::exemple Vérifier une équivalence
Pour $f(x) = x^3 + 2x^2 + 5x$ et $g(x) = x^3 + 5x$, on a $\dfrac{f(x)}{g(x)} \xrightarrow[x \to 0]{} 1$ (en factorisant par $x$ au numérateur et au dénominateur), donc $f \underset{0}{\sim} g$.
:::

:::attention On ne compose pas les équivalents comme on veut
On **ne peut pas**, en général, additionner deux équivalences : si $f_1 \underset{a}{\sim} g_1$ et $f_2 \underset{a}{\sim} g_2$, on n'a pas forcément $f_1+f_2 \underset{a}{\sim} g_1+g_2$ (les termes dominants peuvent s'annuler). En revanche, on peut **multiplier** et **diviser** des équivalents entre eux : si $f_1 \underset{a}{\sim} g_1$ et $f_2 \underset{a}{\sim} g_2$, alors $f_1 f_2 \underset{a}{\sim} g_1 g_2$ et $\dfrac{f_1}{f_2} \underset{a}{\sim} \dfrac{g_1}{g_2}$ (si $g_2 \ne 0$).
:::

**Équivalents usuels en 0.** Pour $u \to 0$ : $\sin u \sim u$, $\tan u \sim u$, $1-\cos u \sim \dfrac{u^2}{2}$, $\ln(1+u) \sim u$, $e^u - 1 \sim u$, $(1+u)^{\alpha} - 1 \sim \alpha u$.

**Polynômes et fractions rationnelles.** Au voisinage de $+\infty$ ou $-\infty$, un polynôme est équivalent à son terme de plus haut degré, et une fraction rationnelle est équivalente au quotient des termes de plus haut degré du numérateur et du dénominateur.

:::exemple Équivalent d'une somme de polynômes à l'infini
Pour $f(x) = x^3+2x^2+5x$ et $g(x) = -x^3+5x$, la somme $f(x)+g(x) = 2x^2+10x$ est équivalente, au voisinage de $+\infty$, à son terme dominant $2x^2$ — et non à la somme des équivalents de $f$ et $g$ pris séparément ($x^3$ et $-x^3$ s'annuleraient à tort).
:::

## 2.2. Développements limités

**Définition.** Soit $f$ une fonction définie au voisinage de $0$ (ou d'un point $a$, par translation). On dit que $f$ admet un **développement limité d'ordre $n$ en $0$** s'il existe des réels $a_0, a_1, \dots, a_n$ tels que, au voisinage de $0$,
$$f(x) = a_0 + a_1 x + a_2 x^2 + \dots + a_n x^n + x^n\, \varepsilon(x), \qquad \text{avec } \varepsilon(x) \xrightarrow[x \to 0]{} 0.$$
Le polynôme $a_0+a_1x+\dots+a_nx^n$ est la **partie régulière** du DL, et $x^n\varepsilon(x)$ en est le **reste**. Un DL, lorsqu'il existe, est **unique**.

**Formule de Taylor-Young.** Si $f$ est $n$ fois dérivable en $0$, elle admet un DL d'ordre $n$ en $0$ donné par
$$f(x) = f(0) + f'(0)\,x + \frac{f''(0)}{2!}x^2 + \dots + \frac{f^{(n)}(0)}{n!}x^n + x^n\varepsilon(x).$$

:::exemple Lire un DL déjà écrit sous forme polynomiale
Si $f(x) = 2+x+3x^2-\frac{1}{4}x^3+\sqrt5\,x^4$ au voisinage de $0$ (fonction polynomiale), son DL à l'ordre 5 en $0$ est lui-même, complété par un reste nul : $f(x) = 2+x+3x^2-\frac14x^3+\sqrt5\,x^4+0+x^5\varepsilon(x)$. Son DL à l'ordre 4 s'obtient simplement en tronquant après le terme en $x^4$.
:::

**DL usuels en 0** (à connaître par cœur) :
$$e^x = 1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+\dots+\frac{x^n}{n!}+x^n\varepsilon(x)$$
$$\sin x = x - \frac{x^3}{3!}+\frac{x^5}{5!}-\dots \qquad \cos x = 1-\frac{x^2}{2!}+\frac{x^4}{4!}-\dots$$
$$\ln(1+x) = x-\frac{x^2}{2}+\frac{x^3}{3}-\dots+(-1)^{n-1}\frac{x^n}{n} \qquad \frac{1}{1-x} = 1+x+x^2+\dots+x^n$$
$$(1+x)^{\alpha} = 1+\alpha x + \frac{\alpha(\alpha-1)}{2!}x^2+\dots \qquad \sqrt{1+x} = 1+\frac{x}{2}-\frac{x^2}{8}+\dots$$

**Opérations sur les DL.** Deux DL de même ordre $n$ en $0$ peuvent s'additionner, se soustraire et se multiplier terme à terme (en ne gardant que les termes de degré $\le n$ dans le produit) ; on peut aussi composer ou diviser des DL, avec un peu plus de précaution.

:::exemple Utiliser un DL pour calculer une limite
Calculer $\displaystyle\lim_{x\to0} \frac{\sqrt{1+x}-1-\frac{x}{2}+\frac{x^2}{8}}{x^3}$. Le DL à l'ordre 3 de $\sqrt{1+x}$ en $0$ est $1+\frac{x}{2}-\frac{x^2}{8}+\frac{x^3}{16}+x^3\varepsilon(x)$. En substituant, le numérateur devient $\frac{x^3}{16}+x^3\varepsilon(x)$, donc le quotient tend vers $\boxed{\frac{1}{16}}$.
:::

:::exemple Combiner deux DL usuels
DL à l'ordre 3 en 0 de $\sin x + \cos x$ : en additionnant terme à terme, $\sin x + \cos x = 1+x-\frac{x^2}{2}-\frac{x^3}{6}+x^3\varepsilon(x)$.

DL à l'ordre 3 en 0 de $\sin x \cos x$ : en multipliant les DL de $\sin x$ et $\cos x$ et en ne gardant que les termes de degré $\le 3$, on obtient $\sin x \cos x = x - \frac{2}{3}x^3+x^3\varepsilon(x)$ (on retrouve d'ailleurs $\sin x\cos x = \frac12\sin(2x)$, dont le DL direct donne le même résultat).
:::

:::retenir À retenir du chapitre
Un équivalent remplace une fonction compliquée par une fonction simple de même comportement (utile surtout pour les limites, mais jamais pour une somme d'équivalents) ; un développement limité va plus loin, en donnant une approximation polynomiale précise à un ordre choisi, obtenue soit par la formule de Taylor-Young, soit en combinant les DL usuels ($e^x$, $\sin x$, $\cos x$, $\ln(1+x)$, $(1+x)^\alpha$…) par addition, produit ou composition. Les DL sont l'outil de référence pour calculer une limite qui se présente sous une forme indéterminée.
:::
