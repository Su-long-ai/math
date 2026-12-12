# A single finite-order cubic defect is enough

**Status.** The prime amplification, twisted-moment equivalence, and exact
anchor quotient below are proved. The uniform one-witness assertion at
arbitrary polynomial height is open. They are reductions for the low-fold
near-six obstruction, not a proof of the unrestricted eighth moment.

Let \(H\subset[-m^C,m^C]\cap\mathbb Z\), \(m=|H|\), be a genuine raw set. For
a fixed \(l\) write \(V_l(H)\) for the distinct integers
\[
 \sum_{i=1}^l (x_i^3-y_i^3),\qquad
 \sum_i(x_i-y_i)=\sum_i(x_i^2-y_i^2)=0,\qquad x_i,y_i\in H.
\]
Repeated entries are allowed. Then \(0\in V_l\) and padding makes \(V_l\)
nested in \(l\). The interest comes from the [cheap power modulus and
single raw row](https://github.com/Su-long-ai/math/blob/4beadcbca91d35538a0001db9ce9a0343ba31c78/checkpoints/original-all-sublog-rank-and-fixed-near-unit-width.md#3-a-separate-consequence-on-arbitrary-low-folds-and-the-gap),
which supplies an actual raw \(H\) of polynomial height with \(|V_l(H)|=m^{o(1)}\)
for every fixed \(l\) from the low-fold hypothesis.

## 1. Existence amplifies to a power without combining separate ledgers

Suppose that, for every fixed \(C'\), there is an \(l=l(C')\) such that every
sufficiently large genuine \(H'\subset[-|H'|^{C'},|H'|^{C'}]\) has
\(V_l(H')\ne\{0\}\). Then for every \(C\ge1\), for all large \(m\) as above,
\[
                  |V_{l(2C+2)}(H)|\ge m^{1/12}.
\]
Indeed, if \(|V_l|\le m^{1/12}\), every nonzero element has size
\(\le 2l\,m^{3C}\) and hence has \(O_{C,l}(1)\) distinct prime factors
in \([m^{1/6},2m^{1/6}]\). The number of primes there is
\(\gg m^{1/6}/\log m\), so choose one \(p\) dividing none of these
nonzero elements. Some residue \(r\bmod p\) contains at least \(m/p\) true
roots. The normalized genuine subset
\[
 H'=\{(x-r)/p:x\in H,\ x\equiv r\pmod p\}
\]
has size \(\gg m^{5/6}\) and polynomial height with exponent \(2C+2\).
Taylor expansion gives \(p^3 V_l(H')\subset V_l(H)\), because the first
two defects are identically zero and the two shores have equal size.
Every member of the left side is divisible by \(p\), so it must be zero,
contradicting the asserted existence for \(H'\). The denominator was
chosen before the new true residue and no nonzero label was moved across
moduli. Other fixed power exponents are possible; their exact value is
irrelevant to the subpower obstruction.

## 2. An exact test using one third coefficient

Put \(F_H(\alpha,\beta,\gamma)=\sum_{x\in H}e(\alpha x+\beta x^2+\gamma x^3)\).
On the true two-dimensional torus,
\[
 Q_l(\gamma)=\int |F_H(\alpha,\beta,\gamma)|^{2l}\,d\alpha\,d\beta
             =\sum_{v\in V_l(H)}r_l(v)e(\gamma v),
\]
where each \(r_l(v)\) is strictly positive. Consequently \(V_l(H)=\{0\}\)
if and only if \(Q_l\) is constant, not merely close to its average.
For any fixed \(l\), Cauchy on possible integer readings gives
\[
 Q_l(0)\gg_l m^{2l-3C}.
\]
Thus a single \(\gamma\), allowed to depend on \(H\), such that
\(\sup_{\alpha,\beta}|F_H(\alpha,\beta,\gamma)|\ll_C m^{1-\rho(C)}\)
for some \(\rho(C)>0\) suffices to prove existence, by choosing
\(l>3C/(2\rho(C))\). The supremum is over **real** lower coefficients,
not just residues modulo the denominator chosen for \(\gamma\).
The exact two-phase integral, rather than the supremum, can also be
estimated directly if that is easier.

The usual critical three-phase restriction estimate bounds
\(\int_{\mathbb T^3}|F_H|^{12}\ll_\varepsilon m^6(m^C)^\varepsilon\);
integrating in \(\gamma\) and using the lower bound above gives an existence
proof when \(C<2\). More generally, with actual endpoint width \(D\),
\[
 |V_6(H)|\ \ge\ Q_6(0)\Big/\int_{\mathbb T^3}|F_H|^{12}
          \ \gg_\varepsilon\ m^6D^{-3-\varepsilon},
\]
since each positive \(r_6(v)\) is at most \(r_6(0)\) by Cauchy. This falls
short at the sparse \(C\ge2\) ratio. A grid over the two real lower
coefficients costs of order \(D^3\) in the naive supremum argument,
so conventional dense-alphabet maximal Weyl bounds are no substitute for
the required sparse maximal statement.

## 3. Exact anchor quotient with bounded carries, even at very large height

Choose three distinct anchors \(a,b,c\in H\) maximizing the absolute
Vandermonde product \(D_{abc}=|(a-b)(a-c)(b-c)|\) on \(H\). Put
\(u(x)=(1,x,x^2)\), and let \(L=\mathbb Zu(a)+\mathbb Zu(b)+\mathbb Zu(c)\)
in \(\mathbb Z^3\). Let \(\lambda_i(x)\) be the Lagrange coordinates of
\(u(x)\) in this basis. By Cramer's rule and maximality of the determinant,
\[
                |\lambda_i(x)|\le1 \quad(x\in H,\ i=a,b,c).
\]
Let \(G(x)=(x-a)(x-b)(x-c)\); this is precisely the defect of \(x^3\)
relative to quadratic interpolation at the anchors.

If any signed list of at most \(2k\) raw roots has
\(\sum_j\sigma_j u(x_j)\in L\), where \(\sigma_j=\pm1\), then its
coordinates \(b_i=\sum_j\sigma_j\lambda_i(x_j)\) are **integers** with
\(|b_i|\le 2k\). Balance the vector sum by adding \(-b_i\) copies of
the anchored vectors, allowing either sign. The new lists use only true
roots, sum to zero in all three coordinates of \(u\), and have at most
\(2k+\sum_i|b_i|\le8k\) entries, hence at most \(4k\) on either shore.
Their true cubic defect is exactly \(\sum_j\sigma_j G(x_j)\).
In particular any pair of \(k\)-fold sums with the same label in
\(\mathbb Z^3/L\) but different \(G\)-sum witnesses \(V_{4k}(H)\ne\{0\}\).
This is independent of the possibly enormous determinant and needs no
long coefficient relation. The \(1\)-coordinate preserves the balancing,
and anchor repetition is permitted.

Conversely, in the absence of a defect at order \(4k\), the integer
function \(G\) on the genuine residue set is well-defined and preserves
each \(k\)-fold equality in this quotient. It is **not** thereby a group
homomorphism: the subgroup index can be about \(D^3\), and neither a fixed
fold filling that subgroup nor a short relation that wraps in it is
automatic. This is a finite-quotient reduction with bounded carry, not an
existence proof. In particular a lattice point of a convex hull is not
allowed as a new root.

The [arithmetic fixture](../experiments/original-finite-order-cubic-defect.py)
checks the actual signed balancing, maximum-volume coordinates, and the
\(p^3\) scaling, including a genuine two-moment equality whose cubic value
changes.
