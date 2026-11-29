# Cube intersections for thin-row progressions

## Statement and scope

Let $L\ge2$, $M\asymp L^2$, and let $P=u+d[0,L-1]+D[0,L-1]$ be an integer rank-two progression (properness is not required). Normalize $d\ge0$ by reversing the short coordinate if needed, let $D\ge1$, and put $W=d(L-1)$. All bounds are uniform in the shift $u$.

* If $W\ll L^{4/3}$, then for **every** $D$,
  $$
  \#\{1\le a\le M:a^3\in P\}\ll_\eta L^{17/18+\eta}. \tag{1}
  $$
* If $D\asymp L^5$ and $W\ll L^{27/7}$, then
  $$
  \#\{1\le a\le M:a^3\in P\}\ll_\eta L^{6/7+\eta}. \tag{2}
  $$

Thus the balanced example $[0,L-1]+L^5[0,L-1]$ from [the scalar progression note](cubic-scalar-progression-cuts.md) cannot contain $L^{1-o(1)}$ cubes in any translate, even though a near-full subset of it requires $L^{1-o(1)}$ short ordinary progressions to cover. These are special rank-two families, not a structure theorem for the output of Balog--Szemerédi--Gowers.

## Reductions

Enlarge each row to the real interval $[x_j,x_j+W]$ where $x_j=u+jD$. For (1), if $D\le L^{11/6}$ the total span is $O(L^{17/6})$, which contains $O(1+L^{17/18})$ positive cubes by $v^3-u^3\ge(v-u)^3$ for $v\ge u\ge0$. Otherwise $W<D$ for sufficiently large $L$, as also holds for (2). Discard rows not meeting $[1,M^3]$. At most two remaining rows have $x_j<D$ (their bases lie in $[-W,D)$). For (1) these cost $O(1+W^{1/3})=O(L^{4/9})$ using real intervals. For (2) use the sharper height-dependent rank-one estimate $O_\eta(M^\eta L^{1/3})$ from [the scalar progression note](cubic-scalar-progression-cuts.md) on the **original** row, not the enlarged interval; if $d=0$ the row costs at most one. Henceforth $D\le x_j\le M^3$.

A cube in row $j$ has its integer root within $W/(3x_j^{2/3})$ of $f(j)=(u+Dj)^{1/3}$. Repeated counting of roots in distinct rows only enlarges the desired upper bound.

## Intermediate strides: an elementary lattice estimate

This part is needed for (1) when $L^{11/6}<D<L^{9/2}$. Divide into dyadic shells $U\le x_j^{1/3}<2U$. The side length in $j$ on this shell is $N\ll\min(L,U^3/D)$, with constant factors and rounding harmless because $x_j\ge D$. On the shell write
$$
\delta\asymp W U^{-2},\qquad |f''|\asymp\lambda=D^2 U^{-5},\qquad S=\sqrt{\delta/\lambda}\asymp W^{1/2}U^{3/2}/D.
$$
One may replace $W$ by $\max(1,W)$ in these upper bounds. The number of integer points $(j,a)$ with $|a-f(j)|\le\delta$ is
$$
\ll (1+N\lambda^{1/3}+N\delta)(1+S).
\tag{3}
$$
To prove this, for $\delta<1/2$ and $\lambda$ small subdivide the $j$ interval into blocks of length $c\min(\lambda^{-1/3},\delta^{-1})$ with small $c$. Subtract a tangent line to $f$ from the last column of the determinant of any three points $(1,j,a)$ in one block. The resulting determinant is $O(B(\delta+\lambda B^2))<1$, where $B$ is the block length. Since the original determinant is an integer, the points all lie on one line. The portion of a line satisfying $|a-f(j)|\le\delta$ lies above at most two intervals in $j$, each of length $O(S)$ by strict convexity/concavity and the lower bound on $|f''|$. Indeed the midpoint secant deviation on an interval of length $b$ is $\gg\lambda b^2$ and cannot exceed $2\delta$ on such an interval. There are at most $O(1+S)$ integer points per block. If $\delta\ge1/2$ or the chosen block length is less than $1$, the trivial row count $O(N(1+\delta))$ suffices for (3).

The admissible *cubes* in the shell also number at most $O(1+LD/U^2)$, since the entire span of rows is $O(LD)$ and counted roots are at least $U$. Set $A_0=N\lambda^{1/3}$, $B_0=N\delta$. Splitting at $U=(DL)^{1/3}$ to maximize each expression yields
$$
\begin{aligned}
A_0&\ll L^{4/9}D^{1/9}\ll L^{17/18},\\
B_0&\ll W L^{1/3}D^{-2/3}\ll L^{4/9},\\
A_0S&\ll W^{1/2}L^{17/18}D^{-7/18}\ll L^{97/108}.
\end{aligned}
$$
The leftover term $(1+B_0)S$ grows with $U$ and can be intersected with the decreasing span bound. More precisely,
$$
\min\{(1+B_0)S,LD/U^2\}
 \ll \min\{L^{10/9}U^{3/2}/D,LD/U^2\}
 \ll L^{67/63}D^{-1/7}\ll L^{101/126};
$$
the middle step follows by taking the weighted geometric mean with weights $4/7,3/7$. Including the additive constants, this bounds (3) intersected with the span bound by $O(L^{17/18})$ per shell. Summing the shells proves (1) for intermediate $D$.

## Large strides: fractional parts of cube roots

Use a dyadic shell $T\le x_j/D<2T$, with $1\le T\ll L^6/D$ and $N\ll\min(T,L)$ rows, as well as the comparable bound on their index span. There
$$
|f'''|\asymp \Lambda=D^{1/3}T^{-8/3},\qquad
\delta_T\ll W(DT)^{-2/3}.
$$
Apply the classical van der Corput third-derivative estimate (for example [Heath-Brown, eq. (1) at $k=3$](https://arxiv.org/abs/1601.04493)): for each integer $h\ge1$ the exponential sum over the rows with phase $h f(j)$ is $O(N(h\Lambda)^{1/6}+N^{1/2}(h\Lambda)^{-1/6})$. Using the positive Fejér kernel to count points with distance at most $\delta_T$ from an integer bounds the count of roots in the shell by
$$
\ll N\delta_T+N/H+N\Lambda^{1/6}H^{1/6}+N^{1/2}\Lambda^{-1/6}
\tag{4}
$$
with $H=\max(1,\lfloor L^{1/7}\rfloor)$. If $\delta_T\ge1/4$ each row costs $O(\delta_T)$ directly. Otherwise there is at most one root per row. Take the Fejér kernel of order $H'=\min(H,\lfloor(4\delta_T)^{-1}\rfloor)$ (use $H'=H$ if $\delta_T=0$). This kernel is nonnegative and is $\gg H'$ on $\|t\|\le \delta_T$, so the count is $O(N/H'+(H')^{-1}\sum_{h<H'}|\sum_j e(hf(j))|)$, with the sum taken over $1\le h<H'$. Then $N/H'\ll N/H+N\delta_T$ and the two derivative terms sum to those in (4). For closely related use of fractional-part estimates, see [Chan, *Finding almost squares VII*, §2](https://math.colgate.edu/~integers/w27/w27.pdf).

For $D\ge L^{9/2}$, use $N\ll\min(T,L)$ to see $N\Lambda^{1/6}\ll L^{5/6}$: when $D\le L^5$ the maximum for free $T$ is at $T=L$ and is $O(D^{1/18}L^{5/9})$; when $D\ge L^5$ use $T\ll L^6/D$ and obtain $O(L^{10/3}D^{-1/2})$. Also
$$
N^{1/2}\Lambda^{-1/6}\ll L^{19/6}D^{-1/2}\ll L^{11/12},\qquad
N\delta_T\ll W D^{-2/3}L^{1/3}.
$$
For $W\ll L^{4/3}$ all terms in (4) are $O(L^{11/12})$. If $D\asymp L^5$ the inverse-derivative term improves to $O(L^{2/3})$ and the length term is $O(W/L^3)=O(L^{6/7})$ when $W\ll L^{27/7}$. The other terms are $O(L^{6/7})$, since $5/6+(1/7)/6=6/7$. This proves (1) in its remaining range and proves (2), absorbing the dyadic logarithms.

**Primary-literature refinement.** [Robert and Sargos, *A third derivative test for mean values of exponential sums with application to lattice point problems*, Corollary 2](https://perso.univ-st-etienne.fr/rool6510/robert-2003-acta.pdf) directly gives, in place of (4),
$$
O_\eta(N\delta_T+N^{1+\eta}\Lambda^{3/19}+N^{3/4+\eta}+\Lambda^{-1/3})
$$
for $\delta_T<1/2$ (otherwise use the trivial row count). For $D\ge L^{9/2}$, the same calculation gives $N\Lambda^{3/19}\ll L^{16/19}$ and $\Lambda^{-1/3}\ll L^{16/3}/D\ll L^{5/6}$. Thus the whole large-stride contribution is
$$
O_\eta\!\left(L^{16/19+\eta}+L^\eta W D^{-2/3}L^{1/3}\right),
$$
in addition to the already-separated low rows. In particular for $D\asymp L^5$ this sharpens (2) to exponent $16/19+\eta$ if $W\ll L^{73/19}$. This is an application to the same thin-physical-row shape, not a general rank-two theorem.

## What this rules out and what it leaves open

For $|A|=n\asymp\sqrt M$ and $L\asymp n$, the reflection/translation $a^3-P$ has the same row geometry. By fixing $a$, (1) bounds the number of marked ordered chords with $a^3-b^3\in P$ by $O_\eta(n^{2-1/18+\eta})$ after rescaling $\eta$, or $O_\eta(n^{2-1/7+\eta})$ in (2). The same fixed-power saving survives a subpower-size union of such progressions. In a six-value support rectangle with a marked coordinate, two other suitable coordinates form an independent basis with it, giving at most $n^4$ choices for those two; this saves the same power relative to $n^6$ for that cut. Neither conclusion supplies the smaller marked count needed to close the general $n^5$ eighth-moment bound, nor does small scalar doubling alone force an arbitrary GAP to have a thin physical row.

The primary existence theorem by [Croot--Lyall--Rice](https://arxiv.org/abs/1310.5275) bounds the density of symmetric progressions avoiding a nonzero polynomial value. It does not give an intersection upper bound for arbitrary translated progressions. [Shkredov--Solymosi](https://arxiv.org/abs/2005.11559) give a related intersection approach for **squares** that uses the Uniformity Conjecture; this is not an unconditional cubic upper bound. The genuinely thick-balanced or high-rank cases are not treated here.
