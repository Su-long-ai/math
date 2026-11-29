# Long chords: scaling obstruction, repeated lengths, and projected energy

Throughout this note the polynomial is the pure cube. Let $A\subset[1,M]\cap\mathbb Z$, $n=|A|$, and let $C$ be the symmetric set of nonzero values of the allowed signed long chords $a^3-b^3$. Write $L=|C|\le n^2$. All $M^\eta$ bounds are for arbitrary fixed $\eta>0$, with constants depending on $\eta$. Nonzero values have $M^{o(1)}$ endpoint representations, by the factorization of a difference of cubes. This absorbs the cost of lifting any fixed number of value coordinates.

## 1. The long condition does not imply emptiness

The example in STATUS has signed horizontal lengths $(14,6,-19,8,7,-17)$. Dilate all endpoints by a positive integer $t$ and set $M=24t$. Each vertical coordinate is multiplied by $t^3$; all three linear value relations and 12-distinctness survive. The shortest length is $M/4$, strictly greater than $M^{1-\sigma}$ for sufficiently large $M$ at **every fixed** $\sigma>0$. Also $14+(-19)\ne 7$: even the displayed relation $v_1+v_3=v_5$ need not hold horizontally.

This is compatible with the *set-level* residual assumptions. Choose a Sidon set $T\subset [M/48,M/24]\cap\mathbb Z$ of cardinality comparable to $M^{1/3}$. A greedy construction suffices: at size $k$, maintaining distinct unordered pair sums (including repetitions) forbids $O(k^3+k^2+k)$ choices for the new point. For a sufficiently small constant $c>0$ the interval is not exhausted before $cM^{1/3}$ points have been chosen. Let $U$ be the twelve base endpoints and $A=\{ut:u\in U,t\in T\}$. As $1\in U$, we have $T\subset A$, $n\asymp M^{1/3}$, and
$$
 |2A-2A|\ge |T-T|\gg M^{2/3}.
$$
For every fixed $0<\varepsilon\le 1/2$ both middle-density inequalities and the large-doubling inequality hold for sufficiently large $M$. Each $t\in T$ contributes a distinct solution with all six horizontal lengths at least $M/8$. This disproves emptiness under the displayed six-chord conditions, **not** a numerical upper bound or a claim involving unrecovered side conditions.

## 2. The six values are the six edges of an ordered four-point set

The four vertices $0,y,x+y,x+y+z$ have as directed differences exactly the six coordinate forms in the handoff. Since $C=-C$ and $0\notin C$, one may permute the four vertices and translate the new first vertex to zero; reversal of any edge changes its orientation but not its absolute horizontal length. Thus there are only two types of pairs of edges: adjacent and opposite. The vertex model also shows why ignoring all endpoint identifications includes unavoidable configurations: any four cubes from $A$ with all six gaps of their roots allowed give a four-vertex pattern from only four endpoints.

**Fixed displacement and repeated absolute length.** For any fixed $t\ne0$, there are $O_\eta(M^\eta)$ choices of *two ordered endpoint pairs* giving signed cubic values differing by $t$ with equal absolute horizontal length. Indeed, write $h>0$ for their common absolute length, and $v_h(b)=(b+h)^3-b^3$. For equal orientations their difference, up to a sign, is
$$
 v_h(b+w)-v_h(b)=3hw(2b+w+h).
$$
Here $h\mid t$, $w\mid t$, $w\ne0$; for fixed $h,w$ at most one $b$ works. For opposite orientations use $4v_h(b)=h(3(2b+h)^2+h^2)$. Then $h\mid t$ and
$$
 3(s_1^2+s_2^2)=4|t|/h-2h^2,qquad s_i=2b_i+h>0 .
$$
The right-hand side must be a positive multiple of 3. The sum-of-two-squares representation bound $r_2(m)\le4\tau(m)$, and $O(\tau(|t|))$ choices of $h$, finish the proof. The numbers to which divisor bounds apply are of polynomial size in $M$.

**Consequence.** The endpoint count of displayed six-chord configurations with at least one repeated absolute horizontal length satisfies
$$
 N_{6,\mathrm{repeat}}^{\mathrm{endpoints}}\ll_\eta M^\eta L^2\le M^\eta n^4 .
$$
For adjacent edges place their values at $y,x+y$. Sum over $x,z$ with $x,z,x+z\in C$; there are at most $L^2$ choices, and $x\ne0$. For each, the displacement lemma controls the two repeated-length edges, then all other values are fixed and their lifts are divisor-bounded. For opposite edges place their values at $y,z$. Choose $x+y,x+z\in C$ in at most $L^2$ ways. Their difference fixes $z-y$; when nonzero apply the lemma, and then $x$ is determined. If $y=z$, choosing $x,y\in C$ suffices, with divisor-bounded lifts of the six coordinates. Sum over the 15 possible pairs. The bound does not require twelve distinct endpoints.

## 3. A direct scalar expansion test and its energy consequences

Let $C'\subseteq C$ be nonempty. Select one endpoint representation for each value and let $m$ be the number of occupied *signed* horizontal lengths in the lift. Partition $C'$ into columns $C'_h$, put $L'=|C'|$, and define $r(t)=\sum_h|C'_h\cap(C'_h-t)|$. The preceding displacement bound gives $r(t)\ll_\eta M^\eta$ for every $t\ne0$. Therefore
$$
 (L')^2/m\le\sum_h|C'_h|^2=L'+\sum_{t\ne0}r(t)
 \ll_\eta M^\eta |C'-C'|,
$$
using $|C'-C'|\ge L'$. This is **scalar** difference-set expansion. It uses only column overlaps, not any identification of planar and scalar doubling.

Now select one representation per element of $C$, using $m$ columns in all. Set $E_+(C)=L^3/K$. By [Reiher–Schoen](https://arxiv.org/abs/2308.10245), there exists $C'\subseteq C$ with $L'\gg LK^{-1/2}$ and $|C'-C'|\ll K^4L'$. Its inherited lift uses at most $m$ columns; substituting yields $K^{9/2}\gg_\eta M^{-\eta}L/m$. Rescaling the loss,
$$
  N_6(C)\le E_{\rm res}(C)\le E_+(C)
  \ll_\eta M^\eta L^3\min\{1,(m/L)^{2/9}\}.
$$
Without concentration $m$ can have order $M$; the saving does not recover the full target.

A complementary estimate is useful for narrow length families, including endpoint multiplicities. Given allowed signed lengths $h\ne0$, let $C_h$ contain all vertical values in that column, and $F_h(\alpha)=\sum_{v\in C_h} e(\alpha v)$. For a fixed $h$, the endpoints-to-value map is injective on the positive root domain. The column bound gives
$$
 E_+(C_h)=|C_h|^2+\sum_{t\ne0}r_h(t)^2\ll_\eta M^\eta |C_h|^2.
$$
Minkowski in $L^4([0,1])$ yields
$$
 \int\Big|\sum_h F_h\Big|^4\ll_\eta M^\eta\Big(\sum_h\sqrt{|C_h|}\Big)^4
 \le O_\eta(M^\eta)m^4 n^2 .
$$
Thus four-chord scalar collisions in a family of at most $n^{3/4}$ signed lengths (or that many absolute lengths up to a factor of two) are at the eight-endpoint scale $M^\eta n^5$. This is a restricted subcase, not a license to partition all lengths and ignore cross-window collisions.

## 4. What the published chord estimate actually controls

[Lai–Wu, Propositions 5.5 and 5.9, equation (5.22)](https://arxiv.org/html/2611.32210v1#S5) concern **two-dimensional** integer chord points. For a common fixed $p\ge1$ and positively oriented chords with $p\mid a-b$, their $r=5,d=3$ conclusion, in a window of width $H\le XM^{-2/5}$ with $1\le H\le X\le h_0$, is $|B-B|/|B|\gg_\eta M^{-\eta}|B|^{1/31}$. Multiplicity control for each projected *point* does not control the number of distinct horizontal differences with one projected *difference*. Short horizontal windows also do not follow for free from a long lower cutoff. The scalar bound of Section 3 is an alternative conditional test, not a derivation of scalar expansion with exponent $1/31$ on all long chords. No preceding square-sieve inequality is assumed here.
