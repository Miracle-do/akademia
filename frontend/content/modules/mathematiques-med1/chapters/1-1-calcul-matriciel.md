## 1.1. Définitions et généralités

Soient $n$ et $p$ deux entiers naturels non nuls. On appelle **matrice** de nombres réels de type $(n, p)$ tout tableau rectangulaire de nombres réels possédant $n$ **lignes** et $p$ **colonnes**. On note $a_{ij}$ l'élément situé sur la $i$-ème ligne et la $j$-ème colonne, et on écrit $A = (a_{ij})$ avec $1 \le i \le n$ et $1 \le j \le p$. L'ensemble des matrices de type $(n, p)$ se note $M_{n,p}(\mathbb{R})$.

:::exemple Lire une matrice
$$A = \begin{pmatrix} -1 & \ln 3 & \sin\frac{\pi}{6} & e^{-8} \\ 2 & \frac{1}{\sqrt{9}} & 0{,}0045 & 2010 \\ 0 & -\sqrt{3} & \frac{500}{2} & 0 \end{pmatrix}$$
est une matrice de type $(3, 4)$ : 3 lignes, 4 colonnes. Le terme $a_{23}$, par exemple, vaut $0{,}0045$ (ligne 2, colonne 3).
:::

## 1.2. Typologie des matrices

- **Matrice colonne** (ou unicolonne) d'ordre $n$ : type $(n, 1)$.
- **Matrice ligne** (ou uniligne) d'ordre $p$ : type $(1, p)$.
- **Matrice nulle** de type $(n, p)$, notée $0_{(n,p)}$ : tous les termes sont nuls.
- **Matrice carrée** d'ordre $n$ : type $(n, n)$. L'ensemble $M_{n,n}(\mathbb{R})$ se note alors $M_n(\mathbb{R})$. Si $A = (a_{ij})$ est carrée d'ordre $n$, les termes $a_{11}, a_{22}, \dots, a_{nn}$ forment sa **diagonale**.
- **Matrice triangulaire supérieure** : $a_{ij} = 0$ pour $i > j$ (zéros sous la diagonale). **Triangulaire inférieure** : $a_{ij} = 0$ pour $i < j$.
- **Matrice diagonale** : $a_{ij} = 0$ pour $i \ne j$ (zéros partout sauf sur la diagonale).
- **Matrice unité** (ou identité) d'ordre $n$, notée $I_n$ : diagonale, avec des 1 sur toute la diagonale. Par exemple $I_2 = \begin{pmatrix} 1 & 0 \\ 0 & 1\end{pmatrix}$.
- **Matrice scalaire** : matrice carrée diagonale dont tous les termes de la diagonale sont égaux.

:::attention Matrice carrée ≠ matrice symétrique
Être carrée (même nombre de lignes et de colonnes) ne veut pas dire être symétrique. Une matrice carrée $A$ est **symétrique** si $^tA = A$ (elle est égale à sa transposée) et **antisymétrique** si $^tA = -A$. Ces notions sont indépendantes l'une de l'autre : une matrice carrée quelconque n'est en général ni l'une ni l'autre.
:::

## 1.3. Opérations sur les matrices

**Égalité.** $A = (a_{ij})$ et $B = (b_{ij})$, toutes deux de type $(n,p)$, sont égales si $a_{ij} = b_{ij}$ pour tous $i, j$.

**Addition.** Pour $A, B$ de même type $(n,p)$ : $A + B = (a_{ij} + b_{ij})$.

**Produit par un réel.** Pour $\alpha \in \mathbb{R}$ : $\alpha A = (\alpha\, a_{ij})$. On a $0A = 0_{(n,p)}$ et $1A = A$ ; l'opposé de $A$ est $-A = (-a_{ij})$. Muni de l'addition et de la multiplication par un réel, $M_{n,p}(\mathbb{R})$ est un espace vectoriel réel.

:::exemple Addition et produit par un scalaire
$$\begin{pmatrix} 1 & 2 & 5 \\ 0 & -1 & 2 \end{pmatrix} + \begin{pmatrix} 3 & 2 & -1 \\ 3 & 1 & 0 \end{pmatrix} = \begin{pmatrix} 4 & 4 & 4 \\ 3 & 0 & 2 \end{pmatrix}, \qquad 2 \begin{pmatrix} 1 & 2 & 5 \\ 0 & -1 & 2 \end{pmatrix} = \begin{pmatrix} 2 & 4 & 10 \\ 0 & -2 & 4 \end{pmatrix}$$
:::

**Produit de matrices.** Si $A = (a_{ik})$ est de type $(n, m)$ et $B = (b_{kj})$ de type $(m, p)$, le produit $AB$ est la matrice de type $(n, p)$ définie par $c_{ij} = \displaystyle\sum_{k=1}^{m} a_{ik}\, b_{kj}$.

:::attention Le produit matriciel n'est pas commutatif
- $AB$ n'existe que si le nombre de colonnes de $A$ égale le nombre de lignes de $B$.
- $AB$ peut exister sans que $BA$ existe, et les deux peuvent exister sans être égaux. Quand $AB = BA$, on dit que $A$ et $B$ **commutent**.
- En revanche, le produit reste associatif et distributif : $(AB)C = A(BC)$, $(A+B)C = AC+BC$, $A(B+C) = AB+AC$, et $AI_p = I_n A = A$ pour $A$ de type $(n,p)$.
:::

:::exemple Calculer un produit de matrices
$$\begin{pmatrix} 1 & 2 & 5 \\ 0 & -1 & 2 \end{pmatrix} \begin{pmatrix} 1 & 3 \\ 2 & 0 \\ 1 & 2 \end{pmatrix} = \begin{pmatrix} 1\times1+2\times2+5\times1 & 1\times3+2\times0+5\times2 \\ 0\times1+(-1)\times2+2\times1 & 0\times3+(-1)\times0+2\times2 \end{pmatrix} = \begin{pmatrix} 10 & 13 \\ 0 & 4 \end{pmatrix}$$
Une matrice $(2,3)$ multipliée par une matrice $(3,2)$ donne une matrice $(2,2)$.
:::

**Transposition.** La transposée d'une matrice $A = (a_{ij})$ de type $(n,p)$ est la matrice $^tA$ de type $(p,n)$ de terme général $a_{ji}$ (on échange lignes et colonnes). Propriétés : $^t({}^tA) = A$, $^t(\alpha A) = \alpha\, {}^tA$, $^t(A+B) = {}^tA + {}^tB$, et surtout $^t(AB) = {}^tB \cdot {}^tA$ (l'ordre s'inverse).

## 1.4. Calcul du déterminant

**Ordre 2.** Si $A = \begin{pmatrix} a & c \\ b & d \end{pmatrix}$, alors $\det A = \begin{vmatrix} a & c \\ b & d \end{vmatrix} = ad - bc$.

**Ordre supérieur : mineurs et cofacteurs.** Pour une matrice carrée $A = (a_{ij})$ d'ordre $n$, le **mineur** $D_{ij}$ associé à $a_{ij}$ est le déterminant d'ordre $n-1$ obtenu en barrant la $i$-ème ligne et la $j$-ème colonne. Le **cofacteur** associé est $A_{ij} = (-1)^{i+j} D_{ij}$.

Le déterminant s'obtient alors par développement selon n'importe quelle ligne $i$ ou colonne $j$ :
$$\det A = \sum_{j=1}^{n} a_{ij} A_{ij} \quad \text{(développement par rapport à la ligne } i\text{)}$$

En pratique, on choisit la ligne ou la colonne comportant le plus de zéros, pour limiter les calculs.

:::exemple Calculer un déterminant 3×3
Pour $A = \begin{pmatrix} -1 & 1 & 2 \\ 2 & 3 & 1 \\ 0 & 5 & 6 \end{pmatrix}$, on développe selon la première colonne (qui contient un zéro) :
$$\det A = -1 \begin{vmatrix} 3 & 1 \\ 5 & 6 \end{vmatrix} - 2 \begin{vmatrix} 1 & 2 \\ 5 & 6 \end{vmatrix} + 0 = -1(18-5) - 2(6-10) = -13 + 8 = -5$$
:::

:::retenir Astuce pratique
Pour une matrice **triangulaire** (supérieure ou inférieure), le déterminant est simplement le **produit des termes diagonaux** — aucun développement n'est nécessaire. C'est pourquoi on cherche toujours, en pratique, la ligne ou la colonne la plus « creuse » (avec le plus de zéros).
:::

**Propriétés.** Pour $A, B$ carrées d'ordre $n$ et $\lambda \in \mathbb{R}$ : $\det({}^tA) = \det A$ ; $\det(\lambda A) = \lambda^n \det A$ ; $\det(AB) = \det A \times \det B = \det(BA)$.

## 1.5. Inverse d'une matrice

Une matrice carrée $A$ d'ordre $n$ est **inversible** (ou régulière) s'il existe une matrice carrée $B$ d'ordre $n$ telle que $AB = BA = I_n$. On note alors $B = A^{-1}$.

**Propriétés.** $A$ est inversible si et seulement si $\det A \ne 0$. Dans ce cas : $\det(A^{-1}) = \frac{1}{\det A}$ ; si $A$ et $B$ sont inversibles, $AB$ l'est aussi et $(AB)^{-1} = B^{-1}A^{-1}$ (l'ordre s'inverse, comme pour la transposée).

**Calcul par la comatrice.** La **comatrice** de $A$, notée $\mathrm{Com}(A)$, s'obtient en remplaçant chaque terme $a_{ij}$ par son cofacteur $A_{ij}$. Si $A$ est inversible :
$$A^{-1} = \frac{1}{\det A} \,{}^t\mathrm{Com}(A)$$

:::exemple Calculer une matrice inverse
Soit $A = \begin{pmatrix} 1 & 2 & 3 \\ 0 & 1 & 4 \\ 1 & 1 & 1 \end{pmatrix}$. En développant selon la première colonne : $\det A = 1(1-4) - 0 + 1(8-3) = -3+5 = 2 \ne 0$, donc $A$ est inversible.

On calcule les 9 cofacteurs, ce qui donne $\mathrm{Com}(A) = \begin{pmatrix} -3 & 4 & -1 \\ 1 & -2 & 1 \\ 5 & -4 & 1 \end{pmatrix}$, d'où en transposant :
$$A^{-1} = \frac{1}{2}\begin{pmatrix} -3 & 1 & 5 \\ 4 & -2 & -4 \\ -1 & 1 & 1 \end{pmatrix}$$
:::

## 1.6. Systèmes d'équations linéaires

Un système de $n$ équations linéaires à $p$ inconnues $x_1, \dots, x_p$ s'écrit, sous forme matricielle, $AX = B$, où $A = (a_{ij})$ est la matrice des coefficients, $X$ la colonne des inconnues et $B$ la colonne des seconds membres.

**Méthode du pivot de Gauss.** On transforme le système en un système échelonné équivalent, à l'aide de trois opérations autorisées : multiplier une équation par un réel non nul ($L_i \leftarrow \alpha L_i$), échanger deux équations ($L_i \leftrightarrow L_j$), ou ajouter à une équation une combinaison linéaire des autres.

:::exemple Résoudre par le pivot de Gauss
$$\begin{cases} x + 2y - z = 1 \\ 2x + y - 2z = 0 \\ -x + y + z = 2 \end{cases}$$
On élimine $x$ : $L_2 \leftarrow L_2 - 2L_1$ donne $-3y = -2$, soit $y = \frac{2}{3}$ ; et $L_3 \leftarrow L_3 + L_1$ donne $3y = 3$, soit $y = 1$. Ces deux valeurs de $y$ sont incompatibles : en les soustrayant on obtient $0 = 1$, une égalité impossible. Le système est donc **incompatible** : $S = \varnothing$.

Le pivot de Gauss ne sert pas qu'à trouver une solution unique : il permet aussi de **détecter qu'un système n'a aucune solution**, dès qu'une combinaison des lignes aboutit à une égalité absurde comme $0 = 1$.
:::

**Méthode matricielle (systèmes de Cramer).** Quand le système a autant d'équations que d'inconnues ($A$ carrée d'ordre $n$) et $\det A \ne 0$, on dit que le système est **de Cramer** : $A$ est inversible et $AX = B \iff X = A^{-1}B$.

:::exemple Résoudre par la méthode matricielle
$$\begin{cases} x + 2y + 2z = 1 \\ x + 2y + z = 0 \\ x + y + z = 2 \end{cases}$$
On vérifie $\det A = -1 \ne 0$. En calculant $X = A^{-1}B$, on trouve $x = 3$, $y = -2$, $z = 1$.
:::

**Méthode des déterminants (règle de Cramer).** Pour un système de Cramer, en notant $D_{x_i}$ le déterminant obtenu en remplaçant la $i$-ème colonne de $A$ par $B$ :
$$x_i = \frac{D_{x_i}}{\det A}$$

:::exemple Résoudre par la méthode des déterminants
$$\begin{cases} 2x + 3y + z = 4 \\ x + 2y + 4z = 1 \\ 3x + 5y + 2z = 5 \end{cases}$$
$\det A = -3$. En remplaçant successivement chaque colonne par le second membre, on obtient $D_x = -15$, $D_y = 6$, $D_z = 0$, donc $x = 5$, $y = -2$, $z = 0$.
:::

### Exercice du cours : de l'inverse d'une matrice à la résolution d'un système

> Soit $A = \begin{pmatrix} 2 & -1 & 1 \\ 1 & -2 & -1 \\ 3 & 1 & 2 \end{pmatrix}$. **1.** Montrer que $A$ est inversible et calculer $A^{-1}$. **2.** En déduire la solution du système $\begin{cases} 2x - y + z = 0 \\ x - 2y - z = 3 \\ 3x + y + 2z = 1 \end{cases}$.

**1.** En développant selon la première ligne : $\det A = 2\begin{vmatrix}-2&-1\\1&2\end{vmatrix} - (-1)\begin{vmatrix}1&-1\\3&2\end{vmatrix} + 1\begin{vmatrix}1&-2\\3&1\end{vmatrix} = 2(-3) + 1(5) + 1(7) = 6 \ne 0.$ $A$ est donc inversible. Le calcul des 9 cofacteurs donne
$$A^{-1} = \frac{1}{6}\begin{pmatrix} -3 & 3 & 3 \\ -5 & 1 & 3 \\ 7 & -5 & -3 \end{pmatrix} = \begin{pmatrix} -\frac{1}{2} & \frac{1}{2} & \frac{1}{2} \\ -\frac{5}{6} & \frac{1}{6} & \frac{1}{2} \\ \frac{7}{6} & -\frac{5}{6} & -\frac{1}{2} \end{pmatrix}.$$

**2.** Le système s'écrit $AX = B$ avec $B = \begin{pmatrix}0\\3\\1\end{pmatrix}$, donc $X = A^{-1}B$. Le calcul donne $x = 2$, $y = 1$, $z = -3$ — on vérifie bien $2(2)-1+(-3)=0$, $2-2(1)-(-3)=3$ et $3(2)+1+2(-3)=1$.

:::retenir À retenir du chapitre
Une matrice est un tableau de nombres ; on l'additionne, la multiplie par un scalaire ou par une autre matrice (sous condition de compatibilité des tailles), et on la transpose. Le déterminant (produit des termes diagonaux pour une matrice triangulaire, développement par cofacteurs sinon) indique si une matrice carrée est inversible ($\det \ne 0$) ; l'inverse s'obtient via la comatrice transposée. Un système linéaire $AX=B$ à autant d'équations que d'inconnues se résout par pivot de Gauss (qui révèle aussi les systèmes incompatibles ou indéterminés), par $X=A^{-1}B$, ou par la règle de Cramer $x_i = D_{x_i}/\det A$.
:::
