# Vertical power classes in a marked $K_{3,3}$

Let $A\subset[1,M]\cap\mathbb Z$, $n=|A|$. Consider ordered grids of actual roots in $A$,
$$
 x_i^3-y_j^3+c_{ij}^3-d_{ij}^3=t,\qquad 1\le i,j\le3,
$$
with the 24 displayed root slots all distinct. In particular all cell values $V_{ij}=c_{ij}^3-d_{ij}^3$ are nonzero. These bounds do not require the longness condition on the chords, so also apply under it. For each fixed prime $k$, write $\operatorname{pf}_k(N)=\prod_{p}p^{v_p(N)\bmod k}$ for the positive $k$-power-free part of $N>0$; for $k=2$ this is the squarefree kernel. All exponents below are for arbitrary $\eta>0$, with constants allowed to depend on fixed $k$ and fixed height exponents. This note is independent of the graph transfer.

Fix the six outer roots. The cell values are $V_{ij}=t+a_{ij}$, with known offsets $a_{ij}=y_j^3-x_i^3$. Once $t$ is fixed, each cell lifts in divisor-many ways: $c-d\mid V$, and at fixed nonzero $c-d$ the equation in $d$ is quadratic. Hence the baseline grid count is $O_\eta(M^\eta n^8)$: choose the six outer roots and the two roots of one cell; they fix $t$. If any two offsets coincide, those cells cannot share a row or a column. Equality of their offsets is a nontrivial signed equality of four distinct outer cubes. Fix five of the outer roots outside one endpoint of that equality, and the last is uniquely determined. Thus grids with any repeated offsets are $O_\eta(M^\eta n^7)$, by the same choice of one cell.

## 1. A product relation among two or more cell values costs $n^6$

Assume the offsets are distinct. Choose a subset $I$ of at least two cells and coefficients $\alpha_i\in\{1,\ldots,k-1\}$ (a cell is indexed here by a single symbol $i$). Suppose the label
$$
                 d=\operatorname{pf}_k\!\left(\prod_{i\in I}|V_i|^{\alpha_i}\right)
$$
belongs to a list of at most $J$ values specified after seeing the six outer roots, without knowing $t$ or the actual cell roots. Then the grid count is $O_{k,\eta}(M^\eta J n^6)$. The list can also be supplied by all divisors of a nonzero polynomial-size integer, absorbing its size into $M^\eta$. For $k=2$, an example is that the product of the four cells of a rectangle is a square in absolute value; no two individual cells need share a square class.

For a fixed label $d$, put $d_i=\operatorname{pf}_k(|V_i|)$. Every prime factor of $d_i$ either divides $d$ or divides at least one offset difference $a_i-a_j$ with $j\in I\setminus\{i\}$. Indeed if it divides no offset difference then it cannot divide another $V_j$; since $k$ is prime and $\alpha_i$ is nonzero modulo $k$, its nonzero exponent in $d_i$ persists in the product label. Thus each $d_i$ divides
$$
           \left(d\prod_{j\in I\setminus\{i\}} |a_i-a_j|\right)^{k-1},
$$
a known nonzero polynomial-size integer. Choose the divisor-many labels for just two selected cells. Writing their signed values as $\epsilon_1 d_1 u^k,\epsilon_2 d_2 v^k$ with $u,v>0$, they solve
$$
           \epsilon_1 d_1 u^k-\epsilon_2 d_2 v^k=a_1-a_2\ne0 .
$$
For $k=2$ this is a binary norm equation with nonzero right-hand side and polynomially bounded coefficients and variables. The [uniform quadratic norm estimate](pair-sum-norm-bands.md#why-the-norm-estimate-is-uniform) bounds it by $O_\eta(M^\eta)$, including split, indefinite, and definite cases. For $k\ge3$, the binary form on the left has $k$ distinct projective roots over $\mathbb C$. The coefficient-uniform [Evertse–Győry decomposable binary form bound, Theorem 6](https://ir.cwi.nl/pub/1828/1828D.pdf), with $R=\mathbb Z$, gives the same divisor-size estimate: its splitting field degree is at most $k!$, and $C_k^{\omega(|a_1-a_2|)}\ll_{k,\eta} M^\eta$. This theorem covers reducible forms as well. Either way there are divisor-many $V_1$, hence $t$, after the outer roots and one label have been fixed.

In particular the presence of several rows and columns allows *any* nontrivial multiplicative relation modulo $k$-th powers among at least two of the nine signed values in absolute value. This is not limited to a one-dimensional row, column, or pair of cells.

## 2. A prescribed power class on only one cell

For any prescribed positive $k$-power-free label $d$, the number of nonzero ordered chords from $A$ with $\operatorname{pf}_k(|x^3-y^3|)=d$ is
$$
   O_{k,\eta}\!\left(M^\eta
      \min\left(n^2,\ M^{1/(2k-1)}n^{(2k-2)/(2k-1)}\right)\right).
   \tag{1}
$$
First prove that for each exact endpoint gcd $g$, the count is at most
$$
       O_{k,\eta}\!\left(M^\eta \min(n_g^2,(M/g)^{1/k})\right),
       \qquad n_g=|A\cap g\mathbb Z| .
       \tag{2}
$$
Orientation costs a factor of two. Let the primitive roots be $a>b>0$, so the actual roots are $ga,gb$. Put $p=a-b$ and $N=a^2+ab+b^2$, so the primitive value is $pN$. Its $k$-power-free part is known from $d,g$: at each prime subtract $3v_p(g)$ from the prescribed exponent, modulo $k$. Also $\gcd(p,N)\mid3$ since $N\equiv3b^2\bmod p$ and $\gcd(b,p)=1$. Thus the power-free parts of both $p$ and $N$ can be chosen from divisor-size lists (away from 3 their prime exponents split between disjoint supports). Fixed power-free part of $p$ means $p=r f^k$ for fixed $r$, with $p\le M/g$. There are $O_\eta(M^\eta(M/g)^{1/k})$ choices for $p$.

For $k=2$, with $p$ fixed and $r_2=\operatorname{pf}_2(N)$ specified, write $N=r_2 z^2$, $s=a+b$. Then $4r_2 z^2-3s^2=p^2$; the nonzero norm bound gives divisor-many solutions, hence primitive pairs. This proves (2) for $k=2$.

For $k\ge3$ use the Eisenstein integer $\alpha=a-b\omega$, where $\omega^2+\omega+1=0$. Its norm is $N$. Any common irreducible factor of $\alpha,\overline\alpha$ divides the element $\omega-\overline\omega$: linear combinations of the two elements give $a(\omega-\overline\omega)$ and $b(\omega-\overline\omega)$, up to signs and multiplication by units, and $\gcd(a,b)=1$. Accordingly, at a rational split prime different from 3, exactly one of the two conjugate prime factors may occur in $\alpha$. An inert prime cannot divide $\alpha$, and the ramified prime above 3 is harmless. From the fixed power-free class of $N$, the residues modulo $k$ of the ideal-factor exponents in $\alpha$ therefore determine $\alpha=\gamma\beta^k$ with $\gamma$ from a divisor-size list of Eisenstein integers. To construct the list, at each rational split prime dividing the class choose its orientation; include the ramified prime residue and one of six units. UFD gives the stated representation. Representatives can be chosen with polynomially bounded norm, since the remaining norm divides $N$.

Write $\beta=u+v\omega$. The length $p=a-b$ is the sum of the two integral coordinates of $\alpha$ in the basis $(1,\omega)$. Applying this coordinate-sum functional to $\gamma(u+v\omega)^k$ gives an integer binary form $F_\gamma(u,v)$ of degree $k$. Over $\mathbb C$ it is
$$
       A_\gamma(u+\omega v)^k+B_\gamma(u+\overline\omega v)^k,
       \qquad A_\gamma B_\gamma\ne0.
$$
Indeed the coordinate-sum functional is a nonzero real-linear functional on the complex plane, with nonzero coefficients on both conjugate coordinates, and $\gamma\ne0$. Since the two linear forms are independent, its $k$ projective roots are distinct. Apply the same Evertse–Győry bound to $F_\gamma(u,v)=p\ne0$. Thus for each chosen $p,\gamma$ there are divisor-many primitive pairs, completing (2). This argument requires neither coprime $(u,v)$ nor an irreducible binary form.

To sum (2), $\sum_{g\le M} n_g\ll_\eta M^\eta n$, since each $x\in A$ is counted once for each positive divisor. For $g\le G$, use the second term in (2), obtaining $O_{k,\eta}(M^\eta M^{1/k}G^{1-1/k})$. For $g>G$, use $\min(n_g^2,(M/g)^{1/k})\le n_g(M/g)^{1/(2k)}$, obtaining $O_\eta(M^\eta n(M/G)^{1/(2k)})$. If $n\ge M^{1/(2k)}$, balance at $G=(n^{2k}/M)^{1/(2k-1)}$, which lies in $[1,M]$. Otherwise the trivial bound $n^2$ suffices. This proves (1).

For grids choose the six outer roots, a cell from the specified class, and then all other cells by divisor lifts. At $n\asymp\sqrt M$, (1) gives $O_{k,\eta}(M^\eta n^{7+1/(2k-1)})$ grids for a single class, even if chosen adaptively from the outer roots. In particular a single prescribed square class costs $M^\eta n^{22/3}$, and a single cubic class costs $M^\eta n^{36/5}$. A list of $J$ prescribed classes costs at most $J$ times this bound. These estimates are independent of the estimate from Section 1.

## 3. What the reduction leaves

For any fixed prime $k$, the nine classes of $|V_{ij}|$ in $\mathbb Q_{>0}^{\times}/(\mathbb Q_{>0}^{\times})^k$ may be required to be linearly independent over $\mathbb F_k$ after paying the preceding power-saving errors at critical density. A dependent set has a nonzero relation vector; there are only $O_k(1)$ candidate vectors since there are nine cells. A relation supported on at least two cells uses Section 1 with label $1$; a singleton relation also has label $1$, so use Section 2. Repeated numerical offsets have already been bounded separately. One can impose this requirement simultaneously for any fixed finite list of primes, but not for a growing list without checking all constants.

This is a rigorous arithmetic pruning, not a global saving for the remaining independent grids. The exact affine sharing of $t$ and the familiar constant rectangle determinants do not in this argument force a power-class dependence. A new structural theorem or count for the independent grids is needed to turn the reduction into a weak global saving.

## 4. Private coprime factors relative to the fixed outer grid

For distinct offsets set $\Omega=\prod_{i<j}|a_i-a_j|\ne0$ over the nine cells. For each cell let $D_i$ be the part of $\operatorname{pf}_k(|V_i|)$ supported on primes not dividing $\Omega$. Every such prime divides no other cell value, so the nine $D_i$ are pairwise coprime. The removed part divides $\Omega^{k-1}$. Consequently, if $D_i\le H$ for any cell, its full power class lies in an outer-dependent list of at most $H\tau(\Omega^{k-1})$ positive integers. For $n\asymp\sqrt M$, Section 2 gives a total bound
\[
                  O_{k,\eta}(M^\eta H n^{7+1/(2k-1)})
\]
for these grids, allowing a finite choice of the cell. In the remaining case one may require *each* $D_i>n^{1-1/(2k-1)-\delta}$ for a fixed $\delta>0$, with a power-saving error. This is stronger than merely demanding independence of the classes: it gives a large factor supported on genuinely private primes for every cell. For example with $k=3$ and $\delta<2/15$, the product of all nine $D_i$ exceeds the interval length $O(M^3)$ of possible $t$ for sufficiently large $M$. Then the congruences $t\equiv-a_i\pmod{D_i}$ determine the translation uniquely once the private factors are given.

There is also a version directly in the horizontal lengths. Strip the primes dividing $\Omega$ from $\operatorname{pf}_k(|c_i-d_i|)$, leaving $D_i^{\rm len}$. These are again pairwise coprime, because $c_i-d_i$ divides $V_i$. If one $D_i^{\rm len}\le H$, its whole length power class has an outer-dependent list of size $O_{k,\eta}(M^\eta H)$. For a fixed such class, there are at most $M^{1/k}$ candidate lengths and at most $2n$ oriented endpoint pairs per absolute length. After appending the six outer roots and lifting all other cells, the bound is $O_{k,\eta}(M^\eta H n^7 M^{1/k})$. Thus at critical density one can require $D_i^{\rm len}>n^{1-2/k-\delta}$ for all cells for any fixed prime $k>2$, again with a power-saving error. For $k\ge7$ and sufficiently small fixed $\delta$, the product even of the nine horizontal private factors exceeds the possible translation interval. Uniqueness by Chinese remaindering is **not** a saving on its own: the number of candidate private-factor lists is not bounded here.
