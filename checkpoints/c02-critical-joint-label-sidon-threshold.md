# C02 checkpoint — critical rooted joint labels sit exactly at the Sidon square-root threshold

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED normalization/sharpness no-go for treating the rooted \((\zeta,\nu)\) dispersion as a second independent \(p^{-1}\) saving. This is not a physical cubic counterexample. Scalar eighth remains OPEN.

The critical matching-cover inverse produces a rooted synchronized book with
\[
K\ge n^{2-\varepsilon-o(1)}
\]
physical leaves.  On the critical first-prime scale
\[
p=n^{2+o(1)}.
\]

The genuine physical joint leaf label is
\[
g_i=(\zeta_i,\nu_i)
\in
G:=\mathbf F_p\times\mathbf F_p^\times,
\]
with group law
\[
(z,q)(z',q')=(z+z',qq').
\]
Hence
\[
|G|=p(p-1)=n^{4+o(1)}.
\]

So the critical book has
\[
\boxed{
K\asymp p\asymp |G|^{1/2}
}
\]
at the exponent level.

This is exactly the Sidon threshold.

The existing rooted theorem
\[
\sum_h\rho(h)^2
\ll M^{o(1)}K^{-1}P^4
\tag{1}
\]
is a genuine \(p^{-1}\)-scale gain when \(K\asymp p\).  But the C08 joint-cell Cauchy lower for a \(K\)-leaf equal-weight book is
\[
\sum_h\rho(h)^2
\ge
\frac{K^4}{|G|}
\asymp
K^2.
\tag{2}
\]
At \(K\asymp |G|^{1/2}\), the lower (2) is itself the natural Sidon energy scale.

Moreover this scale is actually attainable in an arbitrary group of size
\(|G|\asymp K^2\): there are \(K\)-element subsets with relative-difference
energy \(O(K^2)\).

Therefore:

\[
\boxed{
\text{the existing }(\zeta,\nu)\text{ joint label can be optimally dispersed}
\text{ and still exactly saturate the C08 cell-count lower.}
}
\]

It is not legitimate to multiply the matching-cover \(p^{-1}\) and the
rooted joint-label \(p^{-1}\) as if they were independent spectral gains.
They are two manifestations of delocalization in the same
\(p(p-1)\)-state relative-label space.

A strict contradiction requires information beyond the cardinality and
bounded rooted fibre of \((\zeta,\nu)\), for example:

1. a third already-physical label which is genuinely independent on the
   critical book;
2. a theorem that the physical cubic image
   \[
   \{(\zeta_i,\nu_i)\}
   \]
   cannot be a near-Sidon set of size \(\asymp p\);
3. an additive/multiplicative relation forced by the simultaneous \(J\)-rich,
   exact-level, full-series return structure;
4. a stability theorem showing that near-Sidon relative-label energy forces
   one of the already-paid affine/reflection/low-height carriers.

This identifies the exact equality mechanism left after the latest
critical rooted joint-label theorem.

---

## 1. Relative-label energy

For a finite set
\[
A\subset G
\]
define the ordered difference multiplicity
\[
r_A(h)
=
\#\{(a,b)\in A^2:ab^{-1}=h\}.
\tag{3}
\]
Its relative-label energy is
\[
\boxed{
E_G(A)
=
\sum_{h\in G}r_A(h)^2
=
\#\{(a,b,c,d)\in A^4:ab^{-1}=cd^{-1}\}.
}
\tag{4}
\]

For equal leaf weights \(\beta\), the physical weighted energy is simply
\[
\beta^4E_G(A).
\]

Because
\[
\sum_h r_A(h)=|A|^2,
\]
Cauchy gives
\[
\boxed{
E_G(A)\ge \frac{|A|^4}{|G|}.
}
\tag{5}
\]

There is also the unavoidable diagonal contribution
\[
r_A(e)=|A|,
\]
so
\[
\boxed{
E_G(A)\ge |A|^2.
}
\tag{6}
\]

Thus universally
\[
E_G(A)\ge
\max\!\left(
|A|^2,\frac{|A|^4}{|G|}
\right).
\tag{7}
\]

At
\[
|A|=K\asymp |G|^{1/2},
\]
the two lower bounds have the same size:
\[
\boxed{
E_G(A)\gtrsim K^2.
}
\tag{8}
\]

---

## 2. Random square-root-size sets attain the lower scale

Let
\[
N=|G|
\]
and choose independently
\[
X_1,\ldots,X_K
\]
uniformly from \(G\), with
\[
K\le c\sqrt N
\]
for a fixed constant \(c\).  Repetitions are allowed temporarily.

Define
\[
\mathcal E
=
\#\{(i,j,k,\ell):
X_iX_j^{-1}=X_kX_\ell^{-1}\}.
\tag{9}
\]

Split index quadruples according to coincidences.

### Generic quadruples

If the four ordered slots do not force an identity relation by index
coincidence, then after fixing three random variables the fourth is uniquely
determined.  Hence the equality in (9) has probability
\[
\frac1N.
\]
There are at most \(K^4\) such quadruples, so their expected contribution is
\[
\le \frac{K^4}{N}.
\tag{10}
\]

### Forced diagonal quadruples

The equality is automatic for
\[
(i,j,k,\ell)=(i,j,i,j)
\]
and for
\[
(i,i,k,k).
\]
All index patterns with a forced identity are bounded by
\[
O(K^2)
\tag{11}
\]
in total; the remaining partial-coincidence patterns have probability at
most \(1/N\) and are smaller than (10)+(11).

Therefore
\[
\boxed{
\mathbf E\,\mathcal E
\ll
K^2+\frac{K^4}{N}.
}
\tag{12}
\]

When
\[
K\asymp\sqrt N,
\]
\[
\boxed{
\mathbf E\,\mathcal E\ll K^2.
}
\tag{13}
\]

The expected number of repeated sample pairs
\[
X_i=X_j,\qquad i<j,
\]
is
\[
\binom K2/N=O(1)
\tag{14}
\]
at this scale.  Delete one element from every repeated value.  With positive
probability this removes only \(O(1)\) samples while (13) remains
\(O(K^2)\).

Hence there exists a genuine set
\[
A\subset G,
\qquad
|A|\asymp K,
\]
such that
\[
\boxed{
E_G(A)\ll K^2
}
\tag{15}
\]
whenever
\[
K\asymp\sqrt{|G|}.
\]

Together with (8),
\[
\boxed{
E_G(A)\asymp K^2
}
\tag{16}
\]
is sharp.

No special algebraic structure of \(G\) is required for this probabilistic
construction.

---

## 3. Apply the scale to the physical joint label group

For the actual C02/C01 rooted label,
\[
G=\mathbf F_p\times\mathbf F_p^\times,
\qquad
N=p(p-1).
\tag{17}
\]

At the critical first-prime scale,
\[
p=n^{2+o(1)},
\qquad
N=n^{4+o(1)}.
\tag{18}
\]

The critical matching-cover book has
\[
K=n^{2-o(1)}
=p^{1-o(1)}
=N^{1/2-o(1)}.
\tag{19}
\]

Therefore a maximally dispersed label family can have
\[
\boxed{
E_G(A)=n^{4+o(1)}
}
\tag{20}
\]
while carrying
\[
K=n^{2-o(1)}
\]
distinct leaves.

For equal leaf weights \(\beta\),
\[
P=K\beta
\]
and (20) becomes
\[
\beta^4E_G(A)
\asymp
K^{-2}P^4
\quad\text{at the exact square-root scale.}
\tag{21}
\]

C02's current general Young bound
\[
\sum_h\rho(h)^2
\ll
K^{-1}P^4
\tag{22}
\]
is not sharp for a true Sidon-like set, but even improving (22) all the way
to the optimal
\[
K^{-2}P^4
\tag{23}
\]
would only reach the unavoidable joint-cell Cauchy scale
\[
\frac{P^4}{|G|}
\asymp
K^{-2}P^4.
\tag{24}
\]

Thus **even an optimal Sidon theorem for the same two-coordinate label would
not by itself give a strict contradiction** at \(K\asymp\sqrt{|G|}\).

This is the key normalization point.

---

## 4. Why no second p^{-1} may be claimed from the same label

The edge-uniform matching-cover route already reaches a genuine
first-prime-scale delocalization before the critical-line inverse.

After saturation, the rooted book theorem again sees the same physical
relative coordinates
\[
(\Delta\zeta,\Delta\nu)
\in G.
\]

A second application to the same group cannot be multiplied as an
independent
\[
p^{-1}\times p^{-1}.
\]

The sharp model above shows why: the final cell space itself has only
\[
|G|\asymp p^2
\]
states, and a \(K\asymp p\) set can already occupy that space at the optimal
Sidon scale.

Any proof which obtains a strict extra \(p^{-1}\) from the same
\((\zeta,\nu)\) without an additional physical restriction would contradict
the abstract model (15).

---

## 5. The exact new inverse target

The critical book is not an arbitrary subset of \(G\).  It also retains:

- one fixed exact nonzero scalar level;
- one fixed physical source/center chord;
- original row provenance;
- near-linear ordinary-defect / \(J\) diversity;
- exact B03/C02 turn and lift data;
- a near-maximal family of distinct full two-edge correspondences.

Therefore the next falsifiable theorem is not another fibre estimate for
\((\zeta,\nu)\).  It is:

> **Physical anti-Sidon theorem.**  
> Prove that a critical physical leaf set of size \(K\asymp p\) carrying the
> simultaneous exact-level and \(J\)-rich/full-series constraints satisfies
> \[
> E_G(A)\ge p^\eta K^2
> \]
> for some fixed \(\eta>0\), unless a power fraction lies in an already-paid
> affine/reflection/low-height/resonant carrier.

Equivalently, show that the actual cubic map from critical leaves to
\[
(\zeta,\nu)
\]
cannot realize a near-Sidon subset of \(G\) at square-root density.

A successful anti-Sidon theorem turns the C08 lower from a merely
cardinality-sharp statement into a structural contradiction.  A failure
would identify a genuine new extremal geometry.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
