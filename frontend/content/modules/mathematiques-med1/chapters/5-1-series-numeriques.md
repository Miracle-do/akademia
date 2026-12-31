## 5.1. Généralités

Soit $(u_n)_{n \ge n_0}$ une suite réelle. On appelle **série de terme général $u_n$**, notée $\sum u_n$, la suite des sommes partielles $S_N = \displaystyle\sum_{n=n_0}^{N} u_n$. Si $(S_N)$ converge vers une limite finie $S$, on dit que la série **converge** et que sa **somme** vaut $S = \displaystyle\sum_{n=n_0}^{+\infty} u_n$. Sinon, la série **diverge**.

**Condition nécessaire de convergence.** Si $\sum u_n$ converge, alors $u_n \to 0$. (La réciproque est fausse : voir la série harmonique ci-dessous.)

## 5.2. La série géométrique

Pour $q \in \mathbb{R}$, la série géométrique $\sum q^n$ **converge si et seulement si $|q| < 1$**, et dans ce cas
$$\sum_{n=0}^{+\infty} q^n = \frac{1}{1-q}.$$
Si $|q| \ge 1$, le terme général $q^n$ ne tend pas vers $0$ (ou vaut $1$ sans s'annuler) : la série diverge.

:::exemple Calculer la somme d'une série géométrique
$\displaystyle\sum_{n=0}^{+\infty}\left(\frac{1}{3}\right)^n = \frac{1}{1-\frac13} = \frac32$, puisque $\left|\frac13\right|<1$.
:::

## 5.3. Séries à termes positifs

Pour une série $\sum u_n$ à termes positifs, la suite des sommes partielles est croissante : la série converge si et seulement si $(S_N)$ est majorée. On dispose de plusieurs critères pratiques.

**Règle de d'Alembert.** Si $u_n > 0$ et si $\dfrac{u_{n+1}}{u_n} \to \ell$, alors : $\ell < 1 \Rightarrow$ convergence ; $\ell > 1 \Rightarrow$ divergence ; $\ell = 1 \Rightarrow$ on ne peut pas conclure (il faut un autre critère).

:::exemple Appliquer la règle de d'Alembert
Pour $u_n = \dfrac{5^n\,n}{n!}$ : $\dfrac{u_{n+1}}{u_n} = \dfrac{5(n+1)}{(n+1)\,n!/n!} \cdot \dfrac{1}{n+1}\cdot n= \dfrac{5n}{n+1} \cdot \dfrac1n\cdot n \to 0$ (le facteur $n!$ au dénominateur l'emporte largement). Comme $0<1$, la série $\sum u_n$ **converge**.
:::

**Comparaison à une série de Riemann.** La **série de Riemann** $\sum \dfrac{1}{n^\alpha}$ converge si et seulement si $\alpha>1$ (en particulier, la **série harmonique** $\sum \frac1n$, cas $\alpha=1$, **diverge**, bien que $\frac1n \to 0$ : c'est l'exemple classique montrant que la condition nécessaire de convergence n'est pas suffisante). Si $0 \le u_n \le v_n$ à partir d'un certain rang et que $\sum v_n$ converge, alors $\sum u_n$ converge aussi (et si $\sum u_n$ diverge, $\sum v_n$ diverge aussi).

**Équivalents.** Si $u_n, v_n \ge 0$ et $u_n \underset{+\infty}{\sim} v_n$, les séries $\sum u_n$ et $\sum v_n$ sont de même nature (convergent ou divergent toutes les deux).

## 5.4. Séries à termes de signe quelconque

**Convergence absolue.** On dit que $\sum u_n$ **converge absolument** si $\sum |u_n|$ converge. Toute série absolument convergente est convergente (la réciproque est fausse).

**Séries alternées.** Une série $\sum (-1)^n a_n$ (avec $a_n \ge 0$) est dite **alternée**. Si, de plus, $(a_n)$ décroît vers $0$, le **critère des séries alternées** assure que la série converge.

:::exemple Série alternée convergente mais pas absolument
La série $\displaystyle\sum_{n\ge1} \frac{(-1)^n}{n}$ est alternée, avec $a_n=\frac1n$ décroissante vers $0$ : elle **converge** (sa somme vaut $-\ln 2$). Mais $\displaystyle\sum \left|\frac{(-1)^n}{n}\right| = \sum \frac1n$ est la série harmonique, qui **diverge** : la convergence n'est donc pas absolue, seulement **semi-convergente**.
:::

:::attention Ne pas confondre convergence simple et absolue
Une série peut converger sans converger absolument (c'est le cas de l'exemple ci-dessus). En revanche, l'implication inverse est toujours vraie : convergence absolue $\Rightarrow$ convergence. C'est donc une méthode pratique : si $\sum |u_n|$ converge (en se ramenant à des séries à termes positifs, par d'Alembert ou comparaison), on peut conclure directement que $\sum u_n$ converge.
:::

:::retenir À retenir du chapitre
Une série est la limite des sommes partielles d'une suite ; elle converge ou diverge. La série géométrique $\sum q^n$ converge ssi $|q|<1$ (somme $\frac{1}{1-q}$) et la série de Riemann $\sum 1/n^\alpha$ converge ssi $\alpha>1$ — ce sont les deux références de comparaison. Pour une série à termes positifs : règle de d'Alembert, comparaison ou équivalent à une série de référence. Pour une série de signe quelconque : étudier d'abord la convergence absolue (qui entraîne la convergence), sinon le critère des séries alternées si elle s'y prête.
:::
