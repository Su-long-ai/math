# A power saving for the repeated-large-prime part of the #5737 rectangle

The exact source is [discussion #5737](https://github.com/CGandGameEngineLearner/goldbach-proofs/discussions/5737), §2–§4. Use its notation $N=|A|$, $A\subseteq[1,M]\cap\mathbb Z$, and write
$$
 V=\{a^3-b^3:a,b\in A,\ a\ne b\},\qquad L=|V|\le N^2 .
$$
The count $\mathcal Q(V)$ is the number of $(z,h,k)\in V^3$ with $z-h,z+k,z-h+k\in V$. The six values are the six edge differences of the four ordered integer vertices $(0,k,z-h+k,z+k)$. This description includes all sign conventions since $V=-V$. A vertex permutation followed by translating the first vertex back to zero is a bijection of these ordered configurations. Adjacent and opposite pairs are the only two types of selected edges. In particular this is an exact treatment of the restricted six-difference count, not a replacement by unrestricted scalar energy.

## 1. A new controlled part of the actual six-edge residual

Fix $\kappa>0$, $P\ge M^\kappa$, and let $\mathcal Q_{\rm shared}(V;P)$ count six-edge configurations in which two of the edges have values divisible by some prime $p\ge P$. The divisibility is of the **vertical values**, with no assertion about their horizontal lengths. Then, for every $\eta>0$,
$$
 \boxed{\quad
 \mathcal Q_{\rm shared}(V;P)
 \ll_{\kappa,\eta}
 M^\eta N^{11/2}
       \left(1+\frac M{P^2}+\frac M{PN}\right)^{1/2}.
 \quad} \tag{1}
$$
For $N\asymp\sqrt M$ and $P=M^{1/4+\delta}$, $0<\delta\le1/4$, this is
$$
       \mathcal Q_{\rm shared}(V;P)
       \ll_{\delta,\eta} M^\eta N^{6-2\delta}.
$$
In particular this is a fixed power saving, not merely logarithmic. The result still holds if all twelve endpoints must be distinct, all six lengths must exceed $M^{1-\sigma}$, or additional conditions are imposed: the proof bounds an enlarged value-level subcount. If endpoint lifts are counted rather than value configurations, each nonzero difference of cubes has $O_\eta(M^\eta)$ representations by factoring $a-b$, so the result transfers with arbitrary exponent rescaling.

Write $B(P)=1+M/P^2+M/(PN)$ and let $V_p=\{v\in V:p\mid v\}$. It is useful to use the endpoint weight
$$
 W_p=\#\{(a,b)\in A^2:a\ne b,\ p\mid a^3-b^3\},
 \qquad \sum_{p\ge P}W_p\ll_\kappa N^2 .
$$
Indeed each nonzero vertical value has polynomial size and at most $O_\kappa(1)$ prime divisors above $M^\kappa$. Also, from the direct fourth-moment estimate for the restricted difference kernel proved in [the large-prime cut, equation (3)](large-prime-chord-cut.md#1-sum-of-same-prime-four-chord-energies),
$$
 \sum_{p\ge P} E_+(V_p)\ll_{\kappa,\eta} M^\eta B(P)N^5 . \tag{2}
$$
Here the unweighted energies on the left are at most the corresponding endpoint-weighted Fourier moments in the source. This uses the direct estimate (3), not its subsequent absorption argument for the eight-point count.

### Adjacent selected edges

If the two divisible edges meet at a vertex then the edge closing that triangle is also divisible by $p$. The selected triangle has at most
$$
      \#\{u,v,w\in V_p:u+v=w\}
         \le |V_p|^{1/2}E_+(V_p)^{1/2}
$$
choices, by Cauchy on its third value. Any chosen edge connecting the fourth vertex to this triangle has at most $L$ choices; the other two values then follow. Sum over $p$ using Cauchy, (2), and $\sum_p|V_p|\le\sum_pW_p$ to get
$$
 L\left(\sum_p W_p\right)^{1/2}\left(\sum_p E_+(V_p)\right)^{1/2}
 \ll_{\kappa,\eta} M^\eta B(P)^{1/2}N^{11/2}.
$$

### Opposite selected edges

Write the vertices as $u_0,u_1,u_2,u_3$ so the selected edges are $u_1-u_0$ and $u_3-u_2$. If both vanish modulo $p$, orient the remaining four edges from $\{u_0,u_1\}$ to $\{u_2,u_3\}$. All four lie in the same signed scalar residue class $\gamma$ and form an additive quadruple. They determine the vertices up to translation. Thus this contribution at fixed $p$ is at most
$$
 \sum_{\gamma\bmod p} E_+(V_{p,\gamma}),\qquad
 V_{p,\gamma}:=\{v\in V:v\equiv\gamma\bmod p\}. \tag{3}
$$
The uniform bound for (3) is $O_\eta(M^\eta B(P)N^5)$, as follows. For $r\in\mathbf F_p$ let $A_r=\{a\in A:a^3\equiv r\bmod p\}$, $s_r=|A_r|$, $F_r(\alpha)=\sum_{a\in A_r}e(\alpha a^3)$ and $f_r=\|F_r\|_8$ on the probability torus. If $r\ne0$, the group $A_r$ splits into at most three nonzero root residue classes modulo $p$. The [primitive-progression estimate](localized-cubic-moments.md#one-progression) on each class (using $J_1\ll1+M/p^2$), followed by Minkowski, gives
$$
 f_r^8\ll_\eta M^\eta(1+M/p^2)s_r^5 .
$$
For $r=0$ divide the roots by $p$ and use [Hughes–Wooley, Theorem 4.1](https://arxiv.org/abs/1911.12262) in ambient size $\lfloor M/p\rfloor$; this gives $f_0^8\ll_\eta M^\eta(M/p)s_0^4$ when the class is nonempty. Consequently
$$
  \sum_r f_r^{8/5}
   \ll_\eta M^\eta \left((1+M/p^2)^{1/5}N
       +(M/p)^{1/5}N^{4/5}\right)
   \ll_\eta M^\eta B(P)^{1/5}N .
$$
The endpoint-weighted phase on difference residue $\gamma$ is
$$
 U_{p,\gamma}(\alpha)
    =\sum_{r-s=\gamma}F_r(\alpha)\overline{F_s(\alpha)}
           -N{\bf 1}_{\gamma=0}.
$$
The subtraction exactly removes the zero chords. By Hölder in $\alpha$, then Young's convolution inequality on $\mathbf F_p$ with counting measure,
$$
 \sum_\gamma E_+(V_{p,\gamma})
 \le \sum_\gamma\|U_{p,\gamma}\|_4^4
 \ll \|f*\widetilde f\|_{\ell^4}^4+N^4
 \le O\!\left(\left(\sum_r f_r^{8/5}\right)^5+N^4\right)
 \ll_\eta M^\eta B(P)N^5 .
$$
Here $\widetilde f(s)=f(-s)$. This uses all signed difference-residue classes, not only the zero class from (2).

On the other hand these same configurations at fixed $p$ are bounded by $|V_p|^2 L\le W_p^2N^2$, by choosing the two opposite edges and any given connecting edge. Taking the geometric mean of these two upper bounds gives
$$
  O_\eta\!\left(M^\eta B(P)^{1/2}N^{7/2}W_p\right).
$$
Sum over $p$, and sum over the finitely many choices of edge positions along with the adjacent case. This proves (1).

## 2. Composite common divisors, including smooth ones

The preceding prime estimate has a sharper exponent at large $P$, but a related argument removes regularity and primality entirely. In fact it handles shared composite divisors at **any fixed positive power of $M$**. The final applications below are at the critical density $N\asymp\sqrt M$.

**One scaled chord.** If at least one selected endpoint pair $(a,b)$ has $\gcd(a,b)\ge H$, then its contribution is
$$
   \mathcal Q_{\mathrm{scale}}(H)\ll_\eta M^\eta N^6 H^{-1/4}. \tag{4}
$$
For $d\ge H$, put $n_d=|A\cap d\mathbb Z|$ and $U_d=V(A\cap d\mathbb Z)$. Dividing the roots by $d$ scales all vertical values by $1/d^3$ and preserves scalar additive energy. Hughes–Wooley gives
$E_+(U_d)\ll_\eta M^\eta(M/d)n_d^4$ and $E_+(V)\ll_\eta M^{1+\eta}N^4$.
For any one marked edge in a set $U\subseteq V$, use a triangle containing it, and then choose one edge connecting the fourth vertex. The count is at most
$$
 L^{3/2}\|1_U*1_V\|_2
 \le L^{3/2}\big(E_+(U)E_+(V)\big)^{1/4}.
$$
The first inequality is Cauchy on the third edge of the triangle, with at most $L$ choices for the edge connecting the fourth vertex. The second is Parseval and Cauchy. For $U_d$ this costs at most $O_\eta(M^\eta N^5 n_d d^{-1/4})$ at critical density. Sum over $d\ge H$ using $\sum_d n_d=\sum_{a\in A}\tau(a)\ll_\eta M^\eta N$. This proves (4) for a single marked edge and hence for any of the six.

**A unit-residue estimate for any integer modulus.** For arbitrary $g\ge1$, keep nonzero chords divisible by $g$ for which both cubic roots are units modulo $g$. For an input set of size $n_0$ in $[1,M_0]$ with $M_0\le M$, write $W_g$ for the number of such ordered endpoint pairs, and let $U_g$ be their endpoint-weighted Fourier sum. Then
$$
 \|U_g\|_4^4 \ll_\eta M^\eta \min\!\left(1+M_0/g^2,\ (1+M_0/g)^{1/2}\right)n_0^3 W_g . \tag{5}
$$
For each unit cube residue $\gamma\bmod g$, the number of root residue classes mapping to $\gamma$ is at most $3^{\omega(g)}$. At primes other than $3$ use the simple-root lifting of the at most three roots over the prime field. For $3^e$, if a unit root exists then the quotient of any other root by it is a cube root of unity; it is $1\bmod 3$, and $v_3(u^2+u+1)=1$, so $u-1\equiv0\bmod 3^{e-1}$. There are at most three such classes, also for $e=1$. CRT gives the claimed number. Since any contributing modulus is no larger than a nonzero chord value, the number of classes is $O_\eta(M^\eta)$.

For one root class $r\bmod g$, write the roots as $r+g x$ with index diameter $\le M_0/g$. At a cubic collision, division by $g$ and reduction modulo $g$ gives $g\mid 3r^2 S_1$ for the first power-sum defect $S_1$ of the indices. As $r$ is a unit, the number of choices of $S_1$ is $O(1+M_0/g^2)$. Each fixed $S_1$ costs $O_\eta(M^\eta s^5)$ for a root class of size $s$, by fixing five endpoints then factoring the remaining triple with prescribed linear and cubic sums, as in [the progression estimate](localized-cubic-moments.md#one-progression). This gives the first factor in the minimum.

There is a better factor for small polynomial moduli, using two independent estimates on the root class. First, the fourth moment is $O_\eta(M^\eta s^2)$ by the individual difference divisor bound; multiplication by the fourth power of the supremum gives eighth moment $O_\eta(M^\eta s^6)$. Second, write $Q(x)=(r+gx)^3$ for the cubic on the index interval. The coefficient-uniform [ordinary-defect foliation](large-prime-chord-cut.md#extension-to-an-arbitrary-fixed-integral-cubic) gives eighth moment $O_\eta(M^\eta(1+M_0/g)s^4)$. For clarity, split eight points into two four-point blocks of common $Q$-defect, then fix the ordinary defect of **one** block. Fourier positivity over this defect bounds each specified slice by the zero slice. There are $O(1+M_0/g)$ slices. At zero ordinary defect and nonzero $Q$-level $\lambda$, the common index sum $S$ satisfies $\lambda=(3\alpha S+2\beta)(cd-ab)$, where $\alpha,\beta$ are the cubic and quadratic coefficients of $Q$, and $(a,b;c,d)$ are indices. The factor $3\alpha S+2\beta$ is a nonzero divisor of $\lambda$ and determines $S$. The two factors $(a-c)(a-d)=cd-ab$ then determine the block. At $\lambda=0$ the mixed contribution is bounded by the square of the fourth moment. All divisor arguments are uniform here because all polynomial values, coefficients and marked factorizations have size $M^{O(1)}$. Taking the geometric mean of the $s^6$ and $(1+M_0/g)s^4$ bounds gives the factor $(1+M_0/g)^{1/2}$ with $s^5$.

Now use Minkowski over the root classes. If $B$ is the minimum appearing in (5), the eighth moment of the entire cube-residue group of size $s_\gamma$ is at most $O_\eta(M^\eta B s_\gamma^5)$. Its nonzero-chord phase is $|F_\gamma|^2-s_\gamma$, zero for $s_\gamma\le1$; the $L^4$ bound on the other groups is $O_\eta(M^\eta B^{1/4}s_\gamma^{5/4})$. Finally
$$
 \left(\sum_{s_\gamma\ge2}s_\gamma^{5/4}\right)^4
 \le n_0^3\sum_{s_\gamma\ge2}s_\gamma^2
 \le 2n_0^3 W_g
$$
gives (5). In particular the group includes all eligible pairs; (5) is not asserted with the weight of an arbitrary additional edge filter.

**Pooling the possible scales.** For $P'\ge1$, define a chord subset $\mathcal V_g\subseteq V$ for each $g\ge P'$ as follows. Pool all original chords whose roots are both divisible by some $d\ge1$, such that after division by $d$ the two root values are units modulo $g$ and their nonzero vertical difference is divisible by $g$. Let $W_{g,d}$ be the endpoint-pair count for this choice of $g,d$, and $W_g=\sum_d W_{g,d}$. Each ordered pair is counted at most divisor-many times in $d$, and for each such $d$ at most divisor-many times in $g\mid (a^3-b^3)/d^3$. Hence $\sum_g W_g\ll_\eta M^\eta N^2$.

At a fixed $g$, apply (5) after division by $d$; the argument $\alpha\mapsto d^3\alpha$ preserves the Fourier norm. Minkowski over $d$ and Hölder give
$$
 E_+(\mathcal V_g)^{1/4}
 \ll_\eta M^\eta B_g^{1/4}\sum_d n_d^{3/4}W_{g,d}^{1/4}
 \ll_\eta M^\eta B_g^{1/4}N^{3/4}W_g^{1/4},\qquad
 B_g=\min\!\left(1+M/g^2,\ (1+M/g)^{1/2}\right). \tag{6}
$$
Here the endpoint-weighted pooled sum dominates the value-set energy by its nonnegative coefficients. No uniqueness in the choice of $d$ is needed.

**Two edges from the same pooled $\mathcal V_g$.** In the adjacent case count the other value of the triangle without any congruence restriction. Its total, together with the matched fourth vertex, is at most $L^{3/2}E_+(\mathcal V_g)^{1/2}$. In the opposite case place the two marked edges in the positions $h,k$ of $\mathcal Q(V)$. Drop the condition $z-h+k\in V$ and bound the choices by
$$
 \sum_z (1_{\mathcal V_g}*1_V(z))^2
 \le \big(E_+(\mathcal V_g)E_+(V)\big)^{1/2},
$$
using symmetry of the two chord sets and Parseval. Thus both cases cost
$$
 O_\eta\!\left(M^\eta B_{P'}^{1/2}N^{9/2}W_g^{1/2}\right).
$$
The basis bound is also $N^2 W_g^2$. Interpolating the minimum using powers $2/3$ and $1/3$, and summing $W_g$, gives
$$
 \#\{\text{at least two edges in the same }\mathcal V_g,\ g\ge P'\}
 \ll_\eta M^\eta B_{P'}^{1/3}N^{17/3}. \tag{7}
$$

**Consequence without regularity.** Fix $0<\delta\le1$. Suppose two of the six vertical values share some positive integer divisor $g_0\ge M^\delta$. If any of the six chords has root gcd $\ge H=M^{\delta/8}$, use (4). Otherwise the two marked chords have root gcds $d_1,d_2<H$. Divide their endpoint pairs individually by these gcds. Then
$$
 g'=\frac{g_0}{\gcd(g_0,\operatorname{lcm}(d_1^3,d_2^3))}
 \ \ge\ M^\delta/H^6
 = M^{\delta/4}
$$
divides both normalized vertical differences. Both normalized endpoint pairs are primitive: if a prime dividing $g'$ divided one endpoint, the cube difference would force it to divide both. Thus the two original chord values belong to the same $\mathcal V_{g'}$. In (7) use $P'=M^{\delta/4}$ and $B_{P'}\le(1+M/P')^{1/2}$, giving $O_{\delta,\eta}(M^\eta N^{6-\delta/12})$ in this case. Combining with (4) proves the unconditional composite-divisor cut
$$
 \boxed{\quad
 \mathcal Q_{\gcd}(M^\delta)
   \ll_{\delta,\eta} M^\eta N^{6-\delta/16}.
 \quad} \tag{8}
$$
The count in (8) can be taken over marked endpoint configurations; one may also use the value-level count since any witness is enough, and the divisor lift bound is harmless. No power-smoothness hypothesis is needed. In particular the remaining branch may be restricted to all pairwise gcds of vertical values below $M^\delta$ and to all six root gcds below $M^{\delta/8}$, for **any fixed** $\delta>0$ in the stated range.

The same root-class interpolation also strengthens the original prime-only calculation. In (2) and (3) one can replace $B(P)$ by its minimum with $(1+M/P)^{1/2}$: every nonzero prime cube-residue group has the interpolated eighth-moment estimate from (5), and for the zero class simply divide the roots by $p$ to use the shorter interval. For (2), the same group-size fourth-power inequality used in (5) gives $O_\eta(M^\eta (1+M/p)^{1/2}N^3W_p)$ before summing. For (3), use the interpolated estimate in the Young argument. In particular at critical density the prime-only cut admits $O_{\kappa,\eta}(M^\eta N^{6-\kappa/2})$ for $P=M^\kappa$, $0<\kappa\le1$, as well as (1).

## 3. What the prime cut does not cover

The remaining branch may have no two of its six vertical values sharing any prime above $M^{1/4+\delta}$. The proof uses two selected edges in an essential way: with only one edge marked as divisible, the four cross edges in (3) need not belong to a single residue class, and the bound above does not give a saving for that more general count. The abstract six linear relations alone do not force large common primes. For example choose four vertex values $u_i=m_i T+m_i^2$ with $m_i\in\{0,1,3,7\}$. Each edge value is $(m_j-m_i)(T+m_i+m_j)$. All pair sums $m_i+m_j$ are distinct, so the gcd of any two edge values is bounded independently of $T$ by the product of the fixed slopes and the difference of the corresponding pair sums. This is an abstract integer relation, **not** a construction of six cubic chords.

Nor does the almost-coprime cut imply a saving for abstract integer sets with small additive doubling. For $V=[-X,X]\cap\mathbb Z\setminus\{0\}$, choose for example $X/2\le z\le5X/8$ and $1\le h,k\le X/8$. This gives $\gg X^3$ configurations. For any pair of edges their two linear forms in $(z,h,k)$ are independent and have a nonzero constant-size integral minor. With the third coordinate fixed there are $O(1)$ solutions of the two congruences modulo $g$ on the remaining coordinates, so at most $O(X(1+X/g)^2)$ tuples in the box have that pair divisible by $g$. Summing $D\le g\le X$ gives $O(X^3/D+X^2\log X)$; hence for $D\to\infty$ almost all of this displayed positive-density family still has every pairwise gcd below $D$. This example has no cubic-endpoint representation requirement. It identifies why a proof for the remaining branch still needs that requirement, rather than just scalar small doubling and pairwise gcds.

There are also finite actual cubic configurations in the complementary class. One witness, with $M=100$, is
$$
 \begin{array}{c|c|r}
  i&(a_i,b_i)&v_i\\\hline
  1&(84,32)&559936\\
  2&(91,18)&747739\\
  3&(36,76)&-392320\\
  4&(26,59)&-187803\\
  5&(56,20)&167616\\
  6&(53,90)&-580123
 \end{array}
$$
All twelve endpoints differ, the shortest length is $33>100^{3/4}$, and the three relations in #5737 hold. Every pairwise gcd is in $\{1,9,64\}$. Thus for $\delta=1/10$ none of its edges share a prime $p\ge M^{1/4+\delta}$ in a pair.

This also supplies asymptotic witnesses for the complement of the **prime** cut. Scale all endpoints by $T=2^{2j}$ and set $M=100T$. Vertical values scale by $T^3$, so the only possible shared primes remain $2,3$; all lengths exceed $M^{1-\sigma}$ for sufficiently large $j$ for every fixed $\sigma>0$. The twelve endpoints alone do not give critical density. To obtain it, choose an odd prime $s$ between $2^j$ and $2^{j+1}$ and pad the input by the Sidon set
$$
 B_s=\{1+2si+(i^2\bmod s):0\le i<s\}.
$$
It lies below $8T$, disjoint from the marked endpoints, and $N\asymp\sqrt M$, $|2A-2A|\gg M$. Indeed equality of two pair sums first gives equal index sums by lack of carry modulo $2s$, and then equal index products modulo $s$, fixing the unordered pair. The padding cannot change the marked six values or their pairwise prime factors. This gives only specific complementary configurations, not a lower bound for their contribution at the scale of $\mathcal Q$. These scaled witnesses are **covered** by (4) and (8); they are not examples in the complement of the composite cut.

## 4. A CRT reduction on the nearly coprime long chords

Suppose the six actual horizontal lengths $d_{ij}$ are all greater than $M^{1-\sigma}$ and the pairwise gcds of their vertical values are all below $M^\delta$. Since $d_{ij}$ divides the corresponding nonzero vertical value, every pairwise horizontal gcd is also below $M^\delta$. In each prime occurring in the six lengths, retain its entire power only in an edge where its exponent is largest (break ties in any fixed way). The resulting six divisors $m_{ij}\mid d_{ij}$ are pairwise coprime and satisfy
$$
 m_{ij}\ \ge\ \frac{d_{ij}}{\prod_{\{i',j'\}\ne\{i,j\}}\gcd(d_{ij},d_{i'j'})}
 \ >\ M^{1-\sigma-5\delta}.
$$
Indeed a whole prime power lost from an edge divides its gcd with the edge retaining that prime.

After relabelling the four scalar vertices write $u_0=0$ and $u=(u_1,u_2,u_3)$. At fixed marked divisors a necessary condition is membership in the lattice
$$
 \Lambda=\{u\in\mathbb Z^3:\ m_{ij}\mid u_i-u_j\text{ for all }i<j\}.
$$
Its index is exactly $\prod_{i<j}m_{ij}$: each edge row is primitive, and the maps to its residue class are jointly surjective by the coprime CRT. Write $m_*=\min_{i<j}m_{ij}$ and $\lambda_i$ for successive minima of $\Lambda$ in the unit cube. Then
$$
 \lambda_1\gg m_*,\qquad
 \lambda_1\lambda_2\gg m_*^3,\qquad
 \lambda_1\lambda_2\lambda_3\gg \prod_{i<j}m_{ij}\ge m_*^6.
$$
For the first estimate a nonzero vertex coordinate is a nonzero multiple of $m_{0i}$. For two independent lattice vectors $u,w$, some minor $u_iw_j-u_jw_i$ is nonzero and is divisible by $m_{0i}m_{0j}m_{ij}$: modulo the first two factors its corresponding row vanishes, and modulo the third the two rows agree. The factors are coprime. For three independent vectors their determinant is a nonzero multiple of the lattice index, giving the last bound.

In particular a single fixed six-modulus fibre in a box of side $O(M^3)$ has at most $O(M^{3+O(\sigma+\delta)})$ points. To see the usual lattice-box estimate, take independent vectors at the successive minima. By Minkowski's second theorem their sublattice has bounded index in fixed dimension, and Cramer's rule bounds the coefficient of its $i$th basis vector by $O(M^3/\lambda_i)$ in each translated lattice coset. Multiply $O(1+M^3/\lambda_i)$ over $i$ and use the three lower bounds. This is a volume-scale estimate for prescribed modulus data, not a saving for the sum over the unknown divisors. A further step would have to connect the distribution of these six near-full-length moduli to the requirement that all lifted endpoints lie in $A$, or to the six square conditions, rather than count the lattice sites alone.

## 5. What the near-extremal BSG route would still need

For comparison, if $\mathcal Q(V)\ge N^{6-\rho}$ then $E_+(V)\ge\mathcal Q(V)$: for each translating value in the restricted rectangle, first drop the last edge condition to get the square of a translate overlap, then sum over all translates. With $K=L^3/E_+(V)$ one therefore has $K\le N^\rho$ and $L\ge N^{2-\rho/3}$. The [Reiher–Schoen energy theorem](https://arxiv.org/abs/2308.10245) gives a vertical subset $V'$ with
$$
 |V'|\gg L K^{-1/2}\gg N^{2-5\rho/6},
 \qquad |V'-V'|/|V'|\ll K^4\le N^{4\rho}.
$$
Choosing one endpoint pair for each value makes this a genuinely dense bipartite set of root pairs, of density $\gg N^{-5\rho/6}$ in $A\times A$. But the small-doubling assertion is still exclusively about the **vertical** subset. For example a common root with many neighbors only supplies a translate of a large subset of $A^3$ inside $V'$, whose size can already be of order $N^2$; the ordinary doubling of that root subset is not bounded by $N^{O(\rho)}$ times its own size. Neither does this theorem put a polynomially large proportion of the selected horizontal lengths in one progression of controllably small width. The crude lift of a width-$H$ window has planar doubling ratio bounded in terms of scalar doubling only after paying a factor $2H+1$, plus the cost of restricting to that window. The resulting mismatch with planar chord expansion is quantified in [the direct-energy bridge](direct-energy-bridge.md#why-a-planar-lift-does-not-fix-the-scalar-loss). A new integer-height-sensitive extraction, beyond passing scalar small doubling through a horizontal projection, is still needed for the complementary branch.

Finally the discussion's announced inequality is $E_4\ll_\eta M^\eta (N^4\mathcal Q(V)^{1/3}+N^{17/3})$ after absorbing the divisor weights. Even a full saving $\mathcal Q(V)\ll_\eta M^\eta N^{6-\rho}$ from all branches would give only $N^{6-\min(\rho,1)/3}$ by that inequality. Result (1) is a partial step toward the fixed-power saving in #5737, **not** a proof of that full saving or of the stronger historical $M^\eta N^5$ target.
