## 3.1. Primitives

Soit $f$ une fonction continue sur un intervalle $I$. On appelle **primitive** de $f$ sur $I$ toute fonction $F$ dérivable sur $I$ telle que $F' = f$. Deux primitives d'une même fonction sur un intervalle diffèrent d'une constante : si $F_0$ en est une, toutes les primitives de $f$ s'écrivent $F_0 + C$, $C \in \mathbb{R}$.

**Primitives usuelles.** $\displaystyle\int x^n\,dx = \frac{x^{n+1}}{n+1}+C$ ($n \ne -1$) ; $\displaystyle\int \frac{1}{x}\,dx = \ln|x|+C$ ; $\displaystyle\int e^x\,dx = e^x+C$ ; $\displaystyle\int \cos x\,dx = \sin x + C$ ; $\displaystyle\int \sin x\,dx = -\cos x + C$ ; $\displaystyle\int \frac{u'}{u}\,dx = \ln|u|+C$ ; $\displaystyle\int u'\,e^u\,dx = e^u+C$.

## 3.2. Intégration sur un segment

Pour $f$ continue sur $[a,b]$ et $F$ une primitive de $f$, on définit
$$\int_a^b f(x)\,dx = F(b)-F(a) = \big[F(x)\big]_a^b.$$

**Propriétés.** Linéarité : $\int_a^b (\lambda f + \mu g) = \lambda\int_a^b f + \mu\int_a^b g$. Relation de Chasles : $\int_a^b f = \int_a^c f + \int_c^b f$. Positivité : si $f \ge 0$ sur $[a,b]$ (avec $a\le b$), alors $\int_a^b f \ge 0$.

:::exemple Calculer une intégrale directement
$$\int_{-1}^{4} (2x^2-1)\,dx = \left[\frac{2x^3}{3}-x\right]_{-1}^{4} = \left(\frac{128}{3}-4\right)-\left(-\frac{2}{3}+1\right) = \frac{115}{3}$$
:::

**Intégration par parties.** Si $u$ et $v$ sont de classe $C^1$ sur $[a,b]$ :
$$\int_a^b u(x)\,v'(x)\,dx = \big[u(x)v(x)\big]_a^b - \int_a^b u'(x)\,v(x)\,dx$$

:::exemple Intégration par parties
$$\int_0^1 x\,e^x\,dx = \big[x\,e^x\big]_0^1 - \int_0^1 e^x\,dx = e - \big[e^x\big]_0^1 = e-(e-1) = 1$$
(on a posé $u(x)=x$, $v'(x)=e^x$, donc $u'(x)=1$, $v(x)=e^x$.)
:::

## 3.3. Applications du calcul intégral

**Aire entre deux courbes.** Si $f \ge g$ sur $[a,b]$, l'aire du domaine compris entre les deux courbes, pour $a \le x \le b$, vaut $\mathcal{A} = \left(\displaystyle\int_a^b \big(f(x)-g(x)\big)\,dx\right) \times \mathcal{U}$, où $\mathcal{U}$ est l'aire de l'unité graphique (si $1$ cm représente $i$ unités en abscisse et $j$ unités en ordonnée, $\mathcal{U}=i\times j$ cm²).

:::exemple Calculer une aire
L'aire du domaine compris entre les courbes de $x \mapsto \sqrt{x}$ et $x \mapsto x^2$ sur $[0,1]$ (où $\sqrt x \ge x^2$) vaut, en unités d'aire, $\displaystyle\int_0^1 \big(\sqrt{x}-x^2\big)\,dx = \left[\frac{2}{3}x^{3/2}-\frac{x^3}{3}\right]_0^1 = \frac{2}{3}-\frac{1}{3}=\frac{1}{3}$ unité d'aire.
:::

## 3.4. Intégrale généralisée (ou impropre)

Lorsque l'intervalle d'intégration est non borné, ou que $f$ n'est pas bornée au voisinage d'une borne, on parle d'**intégrale généralisée**. Pour $f$ continue sur $[a, +\infty[$, on pose $\displaystyle\int_a^{+\infty} f(x)\,dx = \lim_{A \to +\infty} \int_a^A f(x)\,dx$ lorsque cette limite existe et est finie ; on dit alors que l'intégrale **converge** (sinon, elle **diverge**).

:::exemple Une intégrale généralisée convergente
$$\int_0^{+\infty} e^{-x}\,dx = \lim_{A\to+\infty}\big[-e^{-x}\big]_0^A = \lim_{A\to+\infty}\big(1-e^{-A}\big) = 1$$
L'intégrale converge et vaut $1$.
:::

**Intégrales de Riemann (critères de référence).** $\displaystyle\int_1^{+\infty} \frac{dx}{x^{\alpha}}$ converge si et seulement si $\alpha > 1$ ; $\displaystyle\int_0^{1} \frac{dx}{x^{\alpha}}$ converge si et seulement si $\alpha < 1$. Ces intégrales de référence permettent, par comparaison, d'étudier la convergence d'intégrales plus compliquées (sans toujours calculer de primitive).

:::exemple Intégrale de Riemann en 0
$$\int_0^1 \frac{dx}{\sqrt{x}} = \lim_{\varepsilon\to0^+}\big[2\sqrt{x}\big]_\varepsilon^1 = 2$$
Convergente, conformément au critère de Riemann ($\alpha = \frac12 < 1$).
:::

:::attention Toujours vérifier le type d'intégrale avant de calculer
Avant de calculer une intégrale, il faut repérer si elle est **propre** (intervalle borné, fonction continue) ou **généralisée** (borne infinie, ou fonction non bornée près d'une borne finie). Dans ce second cas, on calcule d'abord sur un intervalle tronqué puis on passe à la limite — et cette limite peut très bien ne pas exister (intégrale divergente), même si le calcul formel de la primitive semble immédiat.
:::

:::retenir À retenir du chapitre
Intégrer, c'est inverser la dérivation : $\int_a^b f = F(b)-F(a)$ pour une primitive $F$ de $f$. L'intégration par parties ($\int u v' = [uv]-\int u'v$) traite les produits de fonctions ; le calcul intégral sert aussi à calculer des aires. Lorsque l'intervalle est infini ou la fonction non bornée, l'intégrale est dite généralisée : elle se calcule comme une limite, qui peut exister (convergence) ou non (divergence) — les intégrales de Riemann $\int x^{-\alpha}$ donnent le critère de référence.
:::
