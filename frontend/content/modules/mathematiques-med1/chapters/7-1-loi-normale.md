# Chapitre 7 — Loi normale (loi de Laplace-Gauss)

## 7.1 Généralités

La loi normale (ou gaussienne) occupe une place privilégiée en calcul des probabilités et en statistique : elle intervient dans de très nombreuses questions théoriques et appliquées. Ce rôle central tient au fait que la somme de nombreuses variables aléatoires obéit, dans des conditions très générales, à une loi de probabilité proche d'une loi normale.

**Définition.** Une variable aléatoire réelle $X$ suit la **loi normale** (ou loi de Gauss) de moyenne $m$ et d'écart-type $\sigma$, notée $N(m, \sigma)$, lorsque $X$ admet pour densité
$$f(x) = \frac{1}{\sigma\sqrt{2\pi}}\, e^{-\frac{1}{2}\left(\frac{x-m}{\sigma}\right)^2}, \qquad x \in \mathbb{R}.$$

## 7.2 Loi normale centrée réduite

Les calculs à partir de la densité de $X \sim N(m,\sigma)$ ne sont pas aisés en pratique. On introduit la variable **centrée réduite** associée :
$$T = \frac{X - m}{\sigma}.$$

$T$ suit alors la loi $N(0,1)$, dite **loi normale centrée réduite**, de densité
$$f(x) = \frac{1}{\sqrt{2\pi}}\, e^{-\frac{x^2}{2}}.$$

On note $\pi$ la fonction de répartition de $T$ : $\pi(t) = P(T \le t)$. Cette fonction est tabulée, le plus souvent pour des valeurs positives de $t$ ; pour $t$ négatif, on utilise la propriété de symétrie
$$\pi(-t) = 1 - \pi(t).$$

**Propriétés utiles au calcul :**
- $P(T = t) = 0$ pour tout réel $t$ (loi continue) ;
- $P(t_1 < T < t_2) = P(t_1 \le T < t_2) = P(t_1 < T \le t_2) = P(t_1 \le T \le t_2) = \pi(t_2) - \pi(t_1)$.

### Table de la loi normale centrée réduite — $\pi(u) = P(T \le u)$

| $u$ | 0,00 | 0,01 | 0,02 | 0,03 | 0,04 | 0,05 | 0,06 | 0,07 | 0,08 | 0,09 |
|---|---|---|---|---|---|---|---|---|---|---|
| 0,0 | 0,5000 | 0,5040 | 0,5080 | 0,5120 | 0,5160 | 0,5199 | 0,5239 | 0,5279 | 0,5319 | 0,5359 |
| 0,1 | 0,5398 | 0,5438 | 0,5478 | 0,5517 | 0,5557 | 0,5596 | 0,5636 | 0,5675 | 0,5714 | 0,5753 |
| 0,2 | 0,5793 | 0,5832 | 0,5871 | 0,5910 | 0,5948 | 0,5987 | 0,6026 | 0,6064 | 0,6103 | 0,6141 |
| 0,3 | 0,6179 | 0,6217 | 0,6255 | 0,6293 | 0,6331 | 0,6368 | 0,6406 | 0,6443 | 0,6480 | 0,6517 |
| 0,4 | 0,6554 | 0,6591 | 0,6628 | 0,6664 | 0,6700 | 0,6736 | 0,6772 | 0,6808 | 0,6844 | 0,6879 |
| 0,5 | 0,6915 | 0,6950 | 0,6985 | 0,7019 | 0,7054 | 0,7088 | 0,7123 | 0,7157 | 0,7190 | 0,7224 |
| 0,6 | 0,7257 | 0,7290 | 0,7324 | 0,7357 | 0,7389 | 0,7422 | 0,7454 | 0,7486 | 0,7517 | 0,7549 |
| 0,7 | 0,7580 | 0,7611 | 0,7642 | 0,7673 | 0,7704 | 0,7734 | 0,7764 | 0,7794 | 0,7823 | 0,7852 |
| 0,8 | 0,7881 | 0,7910 | 0,7939 | 0,7967 | 0,7995 | 0,8023 | 0,8051 | 0,8078 | 0,8106 | 0,8133 |
| 0,9 | 0,8159 | 0,8186 | 0,8212 | 0,8238 | 0,8264 | 0,8289 | 0,8315 | 0,8340 | 0,8365 | 0,8389 |
| 1,0 | 0,8413 | 0,8438 | 0,8461 | 0,8485 | 0,8508 | 0,8531 | 0,8554 | 0,8577 | 0,8599 | 0,8621 |
| 1,1 | 0,8643 | 0,8665 | 0,8686 | 0,8708 | 0,8729 | 0,8749 | 0,8770 | 0,8790 | 0,8810 | 0,8830 |
| 1,2 | 0,8849 | 0,8869 | 0,8888 | 0,8907 | 0,8925 | 0,8944 | 0,8962 | 0,8980 | 0,8997 | 0,9015 |
| 1,3 | 0,9032 | 0,9049 | 0,9066 | 0,9082 | 0,9099 | 0,9115 | 0,9131 | 0,9147 | 0,9162 | 0,9177 |
| 1,4 | 0,9192 | 0,9207 | 0,9222 | 0,9236 | 0,9251 | 0,9265 | 0,9279 | 0,9292 | 0,9306 | 0,9319 |
| 1,5 | 0,9332 | 0,9345 | 0,9357 | 0,9370 | 0,9382 | 0,9394 | 0,9406 | 0,9418 | 0,9429 | 0,9441 |
| 1,6 | 0,9452 | 0,9463 | 0,9474 | 0,9484 | 0,9495 | 0,9505 | 0,9515 | 0,9525 | 0,9535 | 0,9545 |
| 1,7 | 0,9554 | 0,9564 | 0,9573 | 0,9582 | 0,9591 | 0,9599 | 0,9608 | 0,9616 | 0,9625 | 0,9633 |
| 1,8 | 0,9641 | 0,9649 | 0,9656 | 0,9664 | 0,9671 | 0,9678 | 0,9686 | 0,9693 | 0,9699 | 0,9706 |
| 1,9 | 0,9713 | 0,9719 | 0,9726 | 0,9732 | 0,9738 | 0,9744 | 0,9750 | 0,9756 | 0,9761 | 0,9767 |
| 2,0 | 0,9772 | 0,9779 | 0,9783 | 0,9788 | 0,9793 | 0,9798 | 0,9803 | 0,9808 | 0,9812 | 0,9817 |
| 2,1 | 0,9821 | 0,9826 | 0,9830 | 0,9834 | 0,9838 | 0,9842 | 0,9846 | 0,9850 | 0,9854 | 0,9857 |
| 2,2 | 0,9861 | 0,9864 | 0,9868 | 0,9871 | 0,9875 | 0,9878 | 0,9881 | 0,9884 | 0,9887 | 0,9890 |
| 2,3 | 0,9893 | 0,9896 | 0,9898 | 0,9901 | 0,9904 | 0,9906 | 0,9909 | 0,9911 | 0,9913 | 0,9916 |
| 2,4 | 0,9918 | 0,9920 | 0,9922 | 0,9925 | 0,9927 | 0,9929 | 0,9931 | 0,9932 | 0,9934 | 0,9936 |
| 2,5 | 0,9938 | 0,9940 | 0,9941 | 0,9943 | 0,9945 | 0,9946 | 0,9948 | 0,9949 | 0,9951 | 0,9952 |
| 2,6 | 0,9953 | 0,9955 | 0,9956 | 0,9957 | 0,9959 | 0,9960 | 0,9961 | 0,9962 | 0,9963 | 0,9964 |
| 2,7 | 0,9965 | 0,9966 | 0,9967 | 0,9968 | 0,9969 | 0,9970 | 0,9971 | 0,9972 | 0,9973 | 0,9974 |
| 2,8 | 0,9974 | 0,9975 | 0,9976 | 0,9977 | 0,9977 | 0,9978 | 0,9979 | 0,9979 | 0,9980 | 0,9981 |
| 2,9 | 0,9981 | 0,9982 | 0,9982 | 0,9983 | 0,9984 | 0,9984 | 0,9985 | 0,9985 | 0,9986 | 0,9986 |

**Table pour les grandes valeurs de $u$**

| $u$ | 3,0 | 3,1 | 3,2 | 3,3 | 3,4 | 3,5 | 3,6 | 3,8 | 4,0 |
|---|---|---|---|---|---|---|---|---|---|
| $\pi(u)$ | 0,99865 | 0,99904 | 0,99931 | 0,99952 | 0,99966 | 0,99976 | 0,999841 | 0,999928 | 0,999968 |

:::exemple
Soit $T \sim N(0,1)$. Calculons $P\left(-\dfrac{2}{3} < T < \dfrac{2}{3}\right)$.

On arrondit $\frac{2}{3} \approx 0{,}67$. Dans la table, $\pi(0{,}67) = 0{,}7486$. Par symétrie, $\pi(-0{,}67) = 1 - 0{,}7486 = 0{,}2514$. D'où
$$P\left(-\tfrac{2}{3} < T < \tfrac{2}{3}\right) = \pi(0{,}67) - \pi(-0{,}67) = 0{,}7486 - 0{,}2514 = 0{,}4972.$$
:::

**Proposition.** Une variable aléatoire réelle $X$ suit la loi normale de paramètres $m$ et $\sigma$ (on note $X \sim N(m,\sigma)$) si et seulement si la variable centrée réduite $T = \dfrac{X-m}{\sigma}$ associée suit la loi normale centrée réduite.

:::exemple
La taille d'une population est distribuée normalement, de moyenne $m = 165$ cm et d'écart-type $\sigma = 15$ cm. On pose $T = \dfrac{X - 165}{15}$.

**1.** $P(X < 150) = P\left(T < \dfrac{150-165}{15}\right) = P(T < -1) = \pi(-1) = 1 - \pi(1) = 1 - 0{,}8413 = 0{,}1587.$

**2.** $P(X \le 175) = P\left(T \le \dfrac{175-165}{15}\right) = P(T \le 0{,}67) = \pi(0{,}67) = 0{,}7486.$

**3.** $P(X \ge 175) = 1 - P(X \le 175) = 1 - 0{,}7486 = 0{,}2514.$

**4.** $P(150 < X < 175) = \pi(0{,}67) - \pi(-1) = 0{,}7486 - 0{,}1587 = 0{,}5899.$
:::

## 7.3 Approximation par la loi normale

### 7.3.1 Approximation de la loi binomiale par la loi normale

Soit $X \sim B(n,p)$. On sait que $E(X) = np$ et $\sigma(X) = \sqrt{np(1-p)}$. Soit $T = \dfrac{X - np}{\sigma(X)}$. Lorsque $n$ est assez grand, la loi de $T$ peut être approchée par la loi normale centrée réduite.

En pratique, on approche $B(n,p)$ par $N\big(np, \sqrt{np(1-p)}\big)$ lorsque :
$$n \ge 30, \qquad np \ge 15, \qquad \sqrt{np(1-p)} \ge 5.$$

### 7.3.2 Correction de continuité

$X \sim B(n,p)$ est une variable **discrète** ; l'approcher par une loi normale (continue) exige la correction suivante :
- pour $k \in \{1,\dots,n-1\}$, on remplace $P(X = k)$ par $P(k - 0{,}5 \le X < k + 0{,}5)$ ;
- on remplace $P(X = 0)$ par $P(X < 0{,}5)$ ;
- on remplace $P(X = n)$ par $P(n - 0{,}5 \le X)$.

:::exemple
Une pièce de monnaie est jetée 100 fois. $X$ est le nombre de fois où « pile » sort.

**1.** $X \sim B(100,\, 0{,}5)$.

**2.** $E(X) = np = 50$ et $V(X) = np(1-p) = 100 \times 0{,}5 \times 0{,}5 = 25$, soit $\sigma(X) = 5$. Les conditions d'approximation sont vérifiées ($n=100\ge30$, $np=50\ge15$, $\sigma=5\ge5$) : on approche $X$ par $N(50, 5)$.

**3.** Avec correction de continuité :
$$P(X > 55) = P(X \ge 55{,}5) = P\left(T \ge \frac{55{,}5-50}{5}\right) = P(T \ge 1{,}1) = 1 - \pi(1{,}1) = 1 - 0{,}8643 = 0{,}1357.$$
$$P(45 < X < 55) = P(45{,}5 \le X \le 54{,}5) = \pi(0{,}9) - \pi(-0{,}9) = 0{,}8159 - (1-0{,}8159) = 0{,}6318.$$
:::

### 7.3.3 Approximation de la loi de Poisson par la loi normale

Soit $X \sim \mathcal{P}(\lambda)$ ; on sait que $E(X) = \lambda$ et $\sigma(X) = \sqrt{\lambda}$. Soit $T = \dfrac{X - \lambda}{\sqrt{\lambda}}$. Lorsque $\lambda$ est assez grand, la loi de $T$ peut être approchée par la loi normale centrée réduite.

En pratique, on approche $\mathcal{P}(\lambda)$ par $N\big(\lambda, \sqrt{\lambda}\big)$ lorsque $\lambda \ge 20$. La correction de continuité s'applique de la même façon que pour la loi binomiale.

:::exemple
Le nombre d'atterrissages reçus toutes les 30 minutes par une tour de contrôle suit une loi de Poisson de paramètre $\lambda = 24 \ge 20$ : l'approximation normale $N\big(24, \sqrt{24}\big)$ est donc légitime, avec $\sqrt{24} \approx 4{,}90$.

Avec correction de continuité,
$$P(X > 30) = P(X \ge 30{,}5) = P\left(T \ge \frac{30{,}5 - 24}{4{,}90}\right) = P(T \ge 1{,}33) = 1 - \pi(1{,}33) \approx 1 - 0{,}9082 = 0{,}0918.$$
:::

:::attention
La correction de continuité n'est pas un détail accessoire : elle corrige le décalage introduit en remplaçant une variable **discrète** (qui ne « saute » que de valeur entière en valeur entière) par une variable **continue**. L'oublier décale systématiquement le résultat — dans l'exemple du lancer de pièce, ignorer la correction donnerait $P(T \ge 1) = 1-\pi(1) = 0{,}1587$ au lieu de la valeur correcte $0{,}1357$.
:::

### Exercice du cours : glycémie et seuils biologiques

> On suppose que la glycémie $X$ est distribuée normalement dans une population, de moyenne $1$ g/l et d'écart-type $0{,}03$ g/l. On mesure la glycémie d'un individu pris au hasard.
>
> **1.** Calculer $P(X < 1{,}06)$.
> **2.** Calculer $P(X > 0{,}9985)$.
> **3.** Calculer $P(0{,}94 < X < 1{,}08)$.
> **4.** Sur 1000 individus mesurés, donner le nombre moyen d'individus dont la glycémie dépasse $0{,}99$.

On pose $T = \dfrac{X - 1}{0{,}03}$.

**1.** $P(X < 1{,}06) = P\left(T < \dfrac{1{,}06-1}{0{,}03}\right) = P(T < 2) = \pi(2) = 0{,}9772.$

**2.** $P(X > 0{,}9985) = P\left(T > \dfrac{0{,}9985-1}{0{,}03}\right) = P(T > -0{,}05) = 1 - \pi(-0{,}05) = \pi(0{,}05) = 0{,}5199.$

**3.** $P(0{,}94 < X < 1{,}08) = P\left(\dfrac{0{,}94-1}{0{,}03} < T < \dfrac{1{,}08-1}{0{,}03}\right) = P(-2 < T < 2{,}67) = \pi(2{,}67) - \pi(-2) \approx 0{,}9962 - (1-0{,}9772) = 0{,}9962 - 0{,}0228 = 0{,}9734.$

**4.** $P(X > 0{,}99) = P\left(T > \dfrac{0{,}99-1}{0{,}03}\right) = P(T > -0{,}33) = \pi(0{,}33) = 0{,}6293.$ Sur 1000 individus, le nombre moyen attendu est $1000 \times 0{,}6293 \approx 629$ individus.

:::retenir
- $X \sim N(m,\sigma) \iff T = \dfrac{X-m}{\sigma} \sim N(0,1)$ : on se ramène toujours à la table de $\pi$ via ce changement de variable.
- $\pi(-t) = 1 - \pi(t)$ (symétrie) ; $P(t_1 < T < t_2) = \pi(t_2) - \pi(t_1)$.
- $B(n,p)$ s'approche par $N\big(np,\sqrt{np(1-p)}\big)$ si $n\ge30$, $np\ge15$, $\sqrt{np(1-p)}\ge5$ ; $\mathcal P(\lambda)$ s'approche par $N(\lambda,\sqrt\lambda)$ si $\lambda\ge20$.
- Dans les deux cas, ne jamais oublier la **correction de continuité** ($\pm 0{,}5$) avant de passer à la variable centrée réduite.
:::
