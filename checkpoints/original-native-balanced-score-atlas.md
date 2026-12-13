# Original prime, one proper balanced score table, exact mixed lifts

**Proved extraction for every fixed excess exponent. Open energy bound.**
Here the four true positive roots in an octet suffice to recover
all four negative roots once a single public chart is supplied. The
chart works at the old prime \(p\asymp n\), not a smaller auxiliary
denominator. In particular both books use the *same* two scales and
the *same* table. The price is explicit: we keep \(T/p^3\), up to
subpowers, not \(T/p\) or \(T\). An abstract Sidon table shows why
an upper bound for this remaining stock still needs arithmetic.

## Statement

Use the monotone comparable shell and polynomial-height convention
of [the physical combs](original-physical-combs.md). For a fixed
integral cubic \(f\), write \(s_x=f(x)\), \(n=|A|\),
\(F(t)=\sum_{x\in A}e(ts_x)\), \(G=|F|^4\),
\[
 T=\int G^2\ge n^{5+\delta},\qquad H(\tau)=\int G(t)G(t+\tau)\,dt
             \ge T/L_0,\qquad L_0=n^{o(1)}.
\]
Here \(\delta>0\) is fixed; \(\tau=0\) is allowed. Write \(L\)
for changing subpower losses. The standard cubic divisor bound
gives multiplicity at most \(L\) for each binary sum and each
nonzero binary difference on this shell.

For a \(1-o(1)\) proportion of primes \(p\asymp n\) there is a
distribution of charts and weights **independent of** \(\tau\).
Choose \(Z=n^{o(1)}\) growing sufficiently fast as specified below,
and \(h=\lfloor\sqrt p/Z\rfloor\). Each nonempty chart has
\[
  c_0\in\mathbb F_p,\quad \alpha,\beta\in\mathbb F_p^\times,\quad
  \alpha r+\beta t\ne0\pmod p
  \quad(0<\max(|r|,|t|)\le 2h).                                 \tag{1}
\]
In an \(h\)-by-\(h\) table keep at most one genuine root in each
cell, with exact integer lift
\[
 s_{x_{ij}}=\widetilde c_0+\widetilde\alpha i+
                 \widetilde\beta j+p y_{ij},\qquad 1\le i,j\le h.
\]
Use consistent integer representatives; the choice does not
affect mixed differences. Empty cells are allowed.

An ordered occupied rectangle has four corners
\(a=x_{ij},b=x_{i'j},c=x_{i'j'},d=x_{ij'}\), with \(i\ne i'\)
and \(j\ne j'\). Its true signed lag is
\[
 v=s_a-s_b+s_c-s_d=p(y_{ij}-y_{i'j}+y_{i'j'}-y_{ij'}).
\]
Take two ordered rectangles in the **same table** with all eight
roots distinct, and equal, nonzero **integer** lag \(v=v'\).
There are nonnegative weights at most one such that
\[
 \boxed{\displaystyle
 \mathbb E_{\rm chart}\operatorname{Re}
           \sum_{\rm such\ pairs} w\,e(-\tau v)
                     \ \ge\ \frac{T}{L p^3}.}                     \tag{2}
\]
The pair of books enters the original equation with the second
book subtracted. No replacement lag, aliased equality, or change of
real shift is being made. A chart attaining the average can depend
on \(\tau\). At zero shift no weights are needed for a lower bound.

Given the four positive roots \(a,c,b',d'\) the four negative
corners are forced in a fixed chart. In fact before choosing
\(c_0\), the first opposite pair already has at most one possible
field decomposition
\[
   s_a-s_c=\alpha r+\beta t\pmod p,\qquad |r|,|t|<h
\]
by (1); the other opposite pair works in the same way. Thus the
two global scales predict the field targets. With the residue
selection in the chart, the integer targets are forced too.
This does **not** produce a small list of scales capturing all the
original marked stock. Compare the conditional [two-reading
decoder](original-two-true-secant-readings-fifth-scale-decoder.md).

## 1. Keep the genuine signed mark

A book \((a,b,c,d)\in A^4\) of lag \(v=s_a-s_b+s_c-s_d\)
has count \(C_A(v)=\widehat G(v)\). Thus
\(T=\sum C_A(v)^2\) and \(C_A(v)\le L n^2\) by the binary
bound. For almost every \(p\asymp n\),
\[
 \sum_{0\ne v\in p\mathbb Z} C_A(v)\le L n^4/p,\qquad
 \sum_{0\ne v\in p\mathbb Z} C_A(v)^2\le LT/p.                   \tag{3}
\]
Indeed each nonzero lag has polynomial height, so average over
primes and use Markov. Likewise for each fixed root the expected
size of its score residue class is at most a subpower, since the
scores are distinct. Discard roots in classes larger than a
sufficiently large subpower cutoff. For the deleted set \(D\),
\(\mathbb E_p T_8(D)\) is at most \(T\) times the maximum deletion
probability of one fixed root, by positivity of the octet count.
Choose the cutoff so that for almost all primes
\(T_8(D)=o(T/L_0^8)\). Expanding a telescoping difference and
applying Hölder to eight shifted factors gives
\(|H(\tau)-H_{A\setminus D}(\tau)|=o(T/L_0)\) uniformly in
\(\tau\). Write \(B=A\setminus D\), so every retained residue
has at most \(L\) roots.

By positivity,
\[
 \sum_{p\mid v} C_B(v)^2 e(-\tau v)
   =p^{-1}\sum_{j\bmod p}H_B(\tau+j/p)\ge H_B(\tau)/p.
\]
The zero lag costs at most \(Ln^4\). At a fixed nonzero \(v\),
books with a repeated score residue number at most \(Ln\):
choose the two colliding entries in at most \(Ln\) ways, then
use the binary bound. If the other two have opposite signs and
zero difference, the colliding pair itself has prescribed nonzero
difference, so the same bound holds. By (3), removing such books
from either side costs at most \(Ln^5/p\).

For the remaining books put
\[
 U=s_a-s_b=s_d-s_c,\qquad V=s_a-s_d=s_b-s_c\quad\text{in }\mathbb F_p.
\]
Delete also ratios \(V/U\) representable by two nonzero integers
of absolute value at most \(Z^3\). Indeed \(O(Z^6)\) ratios
times \(p^2\) possibilities for \(s_a,U\) fix the four residues,
so at most \(Lp^2\) such books occur. Their partners cost at most
\(Ln^2\) each. These losses are \(o(T/(p L_0))\); writing \(C(v)\)
for the eligible counts on nonzero multiples of \(p\), we obtain
\[
    \operatorname{Re}\sum_v e(-\tau v) C(v)^2\ge T/(2p L_0).         \tag{4}
\]


The same deletion works for **any** further prescribed \(Ln^2\)
exceptional marked books. For example we can require the raw
alternating difference \(a-b+c-d\) to be nonzero modulo \(p\).
Indeed at a good prime change raw variables by the invertible
affine depression of the cubic, giving \(X^3+\kappa X\) up to
a unit and additive constant. If the two raw diagonal sums agree
modulo \(p\), write their common value in the new coordinates
as \(S\). Equality of their score sums and
\(X^3+Y^3=S^3-3SXY\) forces equal unordered pairs unless
\(S=0\); the former is forbidden by distinct score residues. In
the latter case the two initial diagonal endpoints determine their
partners modulo \(p\), giving at most \(Lp^2\) books. This filter
can be applied before (4), for every fixed \(\delta>0\).

## 2. A genuinely proper table at the cost of one more factor

Choose \(\alpha,\beta\) independently uniformly among units and
\(c_0\) uniformly among residues. If (1) fails leave the chart
empty. Otherwise distinct cells have distinct residues. From each
nonempty residue of \(B\) choose a uniform root independently.

For every eligible book \(b_0\), its success probability
\(\pi_{b_0}\) as an ordered rectangle satisfies
\[
                   \pi_{b_0}\ge 1/(Lp).                            \tag{5}
\]
To check the only delicate part, try nonzero integers
\(|s|,|t|\le h/10\) as steps, with
\(\alpha=U/s,\ \beta=V/t\). They give distinct pairs of scales.
A violation of (1) would require nonzero \(r,u\) of absolute
value at most \(2h\) with
\[
                rt\equiv -(V/U)us\pmod p.
\]
The lattice of possible products \((rt,us)\) has determinant \(p\)
and shortest sup length \(>Z^3\). Its point count in a box of
radius \(Q=2h^2\) is \(O(1+Q/Z^3+Q^2/p)\): if a shortest
Euclidean vector of length \(l\) meets the doubled box, its
parallel lattice lines have spacing \(p/l\), giving
\(O((1+Ql/p)(1+Q/l))\); otherwise only the origin occurs.
For nonzero products the number of signed factorizations of both
coordinates is at most \(L_{\rm div}=n^{o(1)}\), uniformly for
products up to \(2p\). Take \(Z\to\infty\) subpower with
\(L_{\rm div}=o(Z^2)\). The bad pairs are then
\(O(L_{\rm div}(1+Q/Z^3+Q^2/p))=o(h^2)\).
For each surviving pair of scales at least
\((h-|s|)(h-|t|)\) choices of the first corner give distinct
origins by (1). The four actual roots are retained with conditional
probability at least \(L^{-4}\). This proves (5), since
\(h^2/p^2\) times \(h^2/p\) is \(\asymp1/(p Z^4)\).

## 3. Use the same table twice without squaring a signed inequality

Let \(\pi=\min\pi_{b_0}\). Give each eligible successful book
weight \(\pi/\pi_{b_0}\); let \(R(v)\) be their weighted count
in the chart. Then \(\mathbb E R(v)=\pi C(v)\). By (4),
\[
 \mathbb E\operatorname{Re}\sum_v e(-\tau v) R(v) C(v)
                            \ge\pi T/(2pL_0).
\]
For \(K=n^{o(1)}\) sufficiently large define
\(b(v)=\min(1,C(v)/(Kp R(v)))\), zero if \(R(v)=0\).
For each chart and \(v\),
\[
  0\le R(v) C(v)-Kp\,b(v)R(v)^2\le C(v)^2/(4Kp).
\]
Use (3) and take \(K\) much larger than \(L L_0/(p\pi)\).
This pointwise **absolute** error estimate and division by \(Kp\)
give (2) with weights the two book weights times \(b(v)\),
but for now with possible intersections. Neither \(K\) nor
the weights need depend on \(\tau\).

## 4. Remove all cross-book coincidences

Define
\[
 D(z)=\#\{0<|u|,|v|\le h:v\equiv zu\pmod p\}.
\]
Since \(2h^2<p\), each represented residue ratio has a unique
reduced signed fraction up to simultaneous negation. At primitive
height \(k\) there are \(O(k)\) possibilities with
\(D(z)\le 2h/k\). Thus \(\sum_z D(z)^2\ll h^2\log(2h)\).

Fix one eligible book and the positions of one shared root. The
probability of realizing it and a second book with that shared
root is bounded by
\[
       (p-1)^{-2}D(U'/U)D(V'/V),
\]
by ignoring the common origin and the cell choices. Given the
shared root and \(U'\), the adjacent corner on that axis has a
fixed residue, hence at most \(L\) choices. The remaining opposite
edge has prescribed nonzero integer difference by the common
true lag and distinct residues, hence at most \(L\) choices.
The same holds with \(V'\) instead. Cauchy and the just-proved
second moment bound give at most \(L h^2/p^2\le L/p\) after
summing probabilities over the second book. Summing over first
books by (3) costs
\[
                   L n^4/p^2=o(T/(Lp^3))
\]
even against any fixed subpower loss in the last denominator.
This removes all intersections in expectation, as claimed.

## What would close the argument, and what will not

For \(\tau=0\), it suffices to prove an \(n^{2+o(1)}\) upper
on the average number of ordered disjoint pairs in (2), or just
for the weighted version there. Even an individual-chart bound
of that strength would work. This is a **sufficient condition**,
not a bound we have proved. Only nonzero mixed lags enter; including
degenerate rows, columns, or the large unrestricted zero stock
in a Cauchy estimate can swamp the desired scale.

A warning from the independent sparse-lifting check: with
\(N=h^2\) and \(p\) of size \(h^{2+o(1)}\) but \(p>12h^2\), set
\(\alpha=1,\ \beta=4h\), \(K>4h^2\) of order \(h^2\), and use
the **artificial** scores
\[
  s_{ij}=i+4hj+p\,[K(i^2+2j^2)+ij].
\]
These are not required to be cubic values. The chart is proper
even on doubled gaps. Two equal nonzero ordered score differences
fix the same gaps \(u,v\) by reduction modulo \(p\). Separating
the high and low parts by \(K\), the differences \(a,b\) of the
two starting cells satisfy
\(2ua+4vb=0,\ va+ub=0\). The determinant
\(2(u^2-2v^2)\ne0\), so all nonzero ordered differences are
unique. Yet mixed lifts equal \((i-i')(j-j')\), giving
\(\gg h^6=N^3\) equal-lag pairs even with disjoint corners
(already use the same two gaps and disjoint translates).
Consequently properness and the strongest binary divisor bound
alone cannot yield the desired individual table estimate. The
next test must use true cubic lifts, or averaging over charts,
not just an abstract Sidon property.
