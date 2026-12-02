# B04 checkpoint 05 — two high-height rainbow cycles sharing one root can both be group-like identities

**Date:** 2026-12-02  
**Status:** exact finite modular countercontrol. It is not a common-exact-\((p,t,T)\) A05 witness.

## 1. The two cycles and the critical-height root set

Take
\[
p=2341,\qquad P(X)=X^3,\qquad g=7\pmod p.
\]
The number \(p\) is prime and \(7\) is primitive modulo \(p\). Let
\[
H_{15}=\langle 7^{156}\rangle,\quad |H_{15}|=15,
\qquad
H_{52}=\langle 7^{45}\rangle,\quad |H_{52}|=52.
\]
Since \(\gcd(15,52)=1\),
\[
H_{15}\cap H_{52}=\{1\}.
\]

Use the positive root set
\[
A=A_{15}\cup A_{52},
\]
where
\[
\begin{aligned}
A_{15}=\{&
1,58,102,444,492,583,735,809,941,1023,1040,1106,1234,1342,1795
\},\\
A_{52}=\{&
1,36,390,401,659,728,753,1296,1613,1644,1884,2027,2067,2276,2305
\}.
\end{aligned}
\]
Thus
\[
|A|=29,\qquad M=2305,\qquad p=2341,
\]
so \(M\asymp p\asymp |A|^2\). The two displayed supports intersect only at \(1\).

The first directed five-cycle is
\[
1\to1795\to583\to809\to941\to1,
\]
and the second is
\[
1\to2276\to36\to2067\to659\to1.
\]
Each cycle uses 15 distinct physical roots: its five graph vertices and ten companion roots. The two cycles share exactly the single physical anchor \(1\), so they are root-disjoint away from that anchor.

## 2. Exact fixed-shape data

For an edge \(x\to y\), write its two companions as \(c,d\), and define
\[
\mu=y/x,\qquad
L=(c-x)/(y-x),\qquad
\alpha=(d-c)/(y-x),
\]
all modulo \(p\). Then
\[
c=\lambda_c x,\quad d=\lambda_d x,\quad
\lambda_c=1+L(\mu-1),\quad
\lambda_d=1+(L+\alpha)(\mu-1).
\]
The five rows in each table are the actual fixed-shape correspondences used by the cycle.

### Cycle 1 — support \(A_{15}\)

| \(x\to y\) | \(\alpha\) | \(L\) | \(\mu\) | \(\lambda_c\) | \(\lambda_d\) | \(\beta\) | heights \((H(\alpha),H(\beta))\) |
|---|---:|---:|---:|---:|---:|---:|---:|
| \(1\to1795\) | 151 | 289 | 1795 | 1106 | 444 | 1897 | (31,40) |
| \(1795\to583\) | 295 | 69 | 492 | 1106 | 809 | 1532 | (19,35) |
| \(583\to809\) | 2310 | 437 | 941 | 1106 | 58 | 2283 | (31,40) |
| \(809\to941\) | 245 | 1576 | 1040 | 1106 | 492 | 1849 | (27,19) |
| \(941\to1\) | 30 | 799 | 102 | 1106 | 1795 | 546 | (30,30) |

### Cycle 2 — support \(A_{52}\)

| \(x\to y\) | \(\alpha\) | \(L\) | \(\mu\) | \(\lambda_c\) | \(\lambda_d\) | \(\beta\) | heights \((H(\alpha),H(\beta))\) |
|---|---:|---:|---:|---:|---:|---:|---:|
| \(1\to2276\) | 128 | 1727 | 2276 | 728 | 1644 | 363 | (37,37) |
| \(2276\to36\) | 804 | 2269 | 1296 | 401 | 2177 | 1518 | (32,37) |
| \(36\to2067\) | 1281 | 2165 | 1423 | 216 | 500 | 845 | (42,36) |
| \(2067\to659\) | 1518 | 490 | 2125 | 1357 | 2032 | 2025 | (37,37) |
| \(659\to1\) | 2025 | 90 | 1357 | 309 | 216 | 1220 | (37,32) |

Here
\[
\beta=\frac{\lambda_d-\mu}{\lambda_c-1}
=\frac{L+\alpha-1}{L}\pmod p.
\]
Every one of the ten \(\alpha,\beta\) heights exceeds
\[
\frac{\sqrt{2341}}4<12.1;
\]
the smallest observed height is \(19\). Thus this is not a low-height degeneration.

Within each cycle, and also across the two cycles, the following five label lists are separately rainbow:
- first-prime row \(g=P(d)-P(c)\pmod p\);
- Jacobi phase \(\alpha-\alpha^{-1}\);
- crossed ratio \(\beta\);
- tangent slope \(\mu\);
- \(\alpha\) itself.

The row lists are respectively
\[
(734,607,453,1355,1533),\qquad
(1612,564,2048,2045,754).
\]
The two cycles therefore have no repeated value in any of these five labels.

## 3. Both return maps are exactly the identity component

For the pure cube, the fixed-\((\alpha,L)\) switch conic is homogeneous:
\[
A_2\Delta^2+3A_1W\Delta+3(\alpha-1)W^2=0,
\quad
A_1=2\alpha L+\alpha^2-1,\quad
A_2=3\alpha L^2+3\alpha^2L+\alpha^3-1.
\]
Writing \(\Delta=(\mu-1)W\), every row in both tables satisfies
\[
A_2(\mu-1)^2+3A_1(\mu-1)+3(\alpha-1)=0.
\]
Consequently the selected branch is the exact scaling line
\[
W'=\mu W,
\]
not merely a branch with the same first derivative.

The five multipliers in each cycle telescope:
\[
\prod_{i=1}^5\mu_i
=\prod_{i=1}^5\frac{x_{i+1}}{x_i}=1.
\]
Hence both cycle return maps are exactly
\[
F(W)=W,\qquad G(W)=W.
\]
The regression expands each edge branch through order five and verifies that every edge germ is \(\mu_i x\), each return germ is \(x\), and the shared-anchor commutator
\[
F^{-1}G^{-1}FG
\]
is also the identity through order five (indeed, on the selected split branches it is exactly the identity).

This is a stronger group-like obstruction than a trace-only identity: two different, high-height, fully rainbow physical cycles share only one root and nevertheless both lie in the split identity component.

## 4. The exact selectors are not present

Orienting each cycle as displayed, the exact integer levels
\[
t_i=x_i^3-y_i^3-c_i^3+d_i^3
\]
are nonzero and divisible by \(p\), but they are pairwise distinct. Their values are:

| Cycle | \(t_i\) |
|---|---|
| 1 | \(-7048905506,\ 5981383755,\ -277055009,\ -422662868,\ 295424836\) |
| 2 | \(-7732610943,\ 5638422573,\ -5061492487,\ 8539881383,\ -5273156343\) |

The primitive determinants
\[
T_i=\frac{t_i}{\gcd(x_i+d_i,y_i+c_i)\,
\gcd(x_i^2-x_id_i+d_i^2,\ y_i^2-y_ic_i+c_i^2)}
\]
are also pairwise distinct within each cycle. In particular, the common exact \((p,t,T)\) selector is absent.

There is also a finite exact-lift check. For each cycle separately, exhaust all \(2^{15}=32768\) assignments that lift each of its 15 physical residues \(r\) to either \(r\) or \(r+p\), with the shared anchor's carry fixed in turn to 0 and 1. No assignment makes the five second digits
\[
\kappa_i=(t_i/p)\bmod p
\]
equal. Thus even one extra \(p\)-carry per root cannot turn either cycle into a common-exact-\(t\) cycle.

This construction is **not** an A05 counterexample: it fails common exact \(t\), common primitive \(T\), and the common lifted-root selector. Its conclusion is narrower and useful: high height, full rainbow labels, critical scale, and two cycles sharing exactly one physical root do not by themselves force nontrivial holonomy. Any B04 aggregation argument must use the exact common selectors before excluding the pure-cube split component.

## 5. Regression and next step

Run:
\[
\texttt{node auxiliary/B04/experiments/b04\_coprime\_subgroup\_shared\_anchor\_checks.js}
\]
The regression verifies subgroup orders/intersection, all physical roots and label colors, the ten switch conics, projective heights, exact levels and primitive determinants, both identity return maps, the shared-anchor commutator, and the exhaustive one-carry second-digit searches.

**Next:** impose the actual common \((p,t,T,\eta)\) and B02 second-digit constraints on the two-cycle shared-anchor construction. Either find a common-selector pair with nonzero commutator jet, or prove that the common selectors force the split branch and then identify the first higher invariant that survives.
