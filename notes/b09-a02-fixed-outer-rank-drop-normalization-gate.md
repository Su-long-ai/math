# B09/A02 fixed-outer rank-drop normalization audit — raw \(n^{-1}\) occupancy does not control the common-boundary square

**Status: PROVED normalization no-go + exact localized successor. Scalar eighth remains OPEN.**

Main now proves a strong global algebraic fact for the fixed-outer center map:
the Jacobian rank-drop / denominator-degenerate raw seven-root carrier has
occupancy
\[
O_P((1+M/p)n^6),
\]
hence \(O_P(n^6)\) on the historical critical scale \(p\asymp M\asymp n^2\).

This is a genuine full Cartesian power saving relative to the \(n^7\) raw
ambient.

However the positive scalar source is not raw seven-root counting.  It is a
**common-boundary square** with the original reciprocal-row walk weights.
The \(L^1\) raw occupancy saving therefore does not automatically pay the
broad-label critical branch.

This checkpoint gives the exact conversion and a sharp abstract obstruction.

No denominator is frozen and no row population is replaced.

## 1. Physical walk weight and boundary square

Use the real synchronized two-port walk
\[
W=(r;s,u)
\]
with center record \(r\), actual outer records \(s,u\), and original weight
\[
\boxed{
\omega(W)
=
\frac1{N_{g(r)}^2N_{g(s)}N_{g(u)}}.
}
\tag{1}
\]

For one physical ordered boundary \(b\), let
\[
\mathcal W_b
\]
be the retained walks and let
\[
\mathcal W_b^{\rm crit}
\subseteq
\mathcal W_b
\]
be those whose seven-root realization lies on the rank-drop / degenerate
carrier.

Put
\[
P_b=\sum_{W\in\mathcal W_b}\omega(W),
\qquad
C_b=\sum_{W\in\mathcal W_b^{\rm crit}}\omega(W).
\tag{2}
\]

The true positive common-boundary source and its critical part are
\[
\boxed{
\mathcal C_{\rm pos}
=
\sum_bP_b^2,
\qquad
\mathcal C_{\rm crit}
=
\sum_bC_b^2.
}
\tag{3}
\]

The raw Schwartz--Zippel theorem controls a first moment of physical tuples.
Equation (3) is a second moment after projection.

## 2. Dyadic synchronized book

On a dyadic root-private synchronized \(K\)-book,
\[
N_{g(R)}\asymp G
\]
for every leaf record.  Hence every three-leaf walk has
\[
\omega(W)\asymp G^{-4}.
\tag{4}
\]

Let
\[
m_b=\#\mathcal W_b,
\qquad
c_b=\#\mathcal W_b^{\rm crit}.
\]
Then
\[
P_b\asymp m_bG^{-4},
\qquad
C_b\asymp c_bG^{-4},
\]
and
\[
\boxed{
\mathcal C_{\rm pos}
\asymp
G^{-8}\sum_bm_b^2,
\qquad
\mathcal C_{\rm crit}
\asymp
G^{-8}\sum_bc_b^2.
}
\tag{5}
\]

In a root-private \(K\)-book one boundary fixes the two outer leaves, so
\[
m_b\le K-2
\]
and likewise
\[
c_b\le K-2.
\]

If
\[
T_{\rm crit}:=\sum_bc_b
\]
is the raw number of critical walks in this book, then
\[
\boxed{
\mathcal C_{\rm crit}
\ll
G^{-8}K\,T_{\rm crit}.
}
\tag{6}
\]

This is the strongest universal conversion from a raw \(L^1\) count to the
boundary square using only the book size.

## 3. Scale on the complete synchronized book

For the canonical complete root-private \(K\)-book, there are
\[
\asymp K^2
\]
ordered outer boundaries and
\[
m_b\asymp K
\]
center choices on each.

Therefore
\[
\boxed{
\mathcal C_{\rm pos}
\asymp
K^4G^{-8}.
}
\tag{7}
\]

Combining (6)--(7),
\[
\boxed{
\frac{\mathcal C_{\rm crit}}{\mathcal C_{\rm pos}}
\ll
\frac{T_{\rm crit}}{K^3}.
}
\tag{8}
\]

Thus the critical branch is paid at the positive-square level only if one
proves a **book-local** saving
\[
\boxed{
T_{\rm crit}
\le
K^{3-\eta}
}
\tag{9}
\]
for some fixed \(\eta>0\), or a stronger weighted analogue.

A global \(n^6\) raw bound does not imply (9).

## 4. Why the global \(n^6\) theorem is insufficient for one book

A root-private synchronized book has at most
\[
O(K^3)
\]
three-leaf walks.

Since root privacy gives
\[
K\le n,
\]
we have
\[
K^3\le n^3\ll n^6.
\]

Therefore the global rank-drop bound
\[
T_{\rm crit}^{\rm global}\ll n^6
\]
is completely compatible with
\[
\boxed{
T_{\rm crit}=K^3
}
\tag{10}
\]
on one selected synchronized book.

In that case every walk of the book is critical and
\[
\mathcal C_{\rm crit}
=
\mathcal C_{\rm pos}.
\]

So the raw full-power saving
\[
n^7\to n^6
\]
does not transfer to the scalar common-boundary square merely by inserting
the reciprocal row weights.

## 5. Sharp abstract concentration model

The mismatch is not an artifact of the estimate (6).

Take \(B=K^2\) boundaries and \(K\) equal-weight walks on each boundary:
\[
m_b=K.
\]
Give every walk weight \(G^{-4}\).

Then
\[
\mathcal C_{\rm pos}
=
K^4G^{-8}.
\]

Declare every one of these \(K^3\) walks critical.  The critical raw count is
only
\[
K^3,
\]
but
\[
\mathcal C_{\rm crit}
=
K^4G^{-8}
=
\mathcal C_{\rm pos}.
\]

For every \(K\le n\),
\[
K^3\le n^3<n^6.
\]
Hence an \(O(n^6)\) global raw carrier theorem cannot rule out this
concentration pattern.

This is an operator-normalization countermodel, not a claim that the cubic
rank-drop polynomial actually contains such a book.

## 6. The exact weighted theorem that would pay the critical branch

The needed successor is a **boundary-square weighted rank-drop estimate**:
for some fixed \(\eta>0\),
\[
\boxed{
\sum_b
\left(
\sum_{W\in\mathcal W_b^{\rm crit}}
\frac1{N_{g(r)}^2N_{g(s)}N_{g(u)}}
\right)^2
\le
n^{-\eta+o(1)}
\sum_b
\left(
\sum_{W\in\mathcal W_b}
\frac1{N_{g(r)}^2N_{g(s)}N_{g(u)}}
\right)^2.
}
\tag{11}
\]

Any of the following would suffice on a dyadic \(K\)-book:

1. a uniform local critical-center bound
   \[
   c_b\le K^{1-\eta};
   \]
2. the book-local first-moment bound (9);
3. a weighted incidence theorem directly proving
   \[
   \sum_bc_b^2\le K^{4-\eta};
   \]
4. an arithmetic inverse showing that a boundary with
   \(c_b\ge K^{1-\eta}\) lies in an already-paid repeated-score / repeated-root
   carrier.

The global seven-root Schwartz--Zippel theorem supplies none of these by
itself.

## 7. Interaction with the broad-label branch

The double-nontrivial-or-broad-label dichotomy localizes more than half of the
positive square source onto boundaries with effective joint support
\[
R_b\ge L
\]
when the signed transfer is small.

On a root-private synchronized book such a boundary fixes the actual outer
pair and varies only the center record.

The generic fixed-outer rank theorem already gives bounded
\[
(\tau,Z,Q)
\]
fibres away from the critical locus.

Therefore the genuinely unresolved broad branch is now exactly:

\[
\boxed{
R_b\ge L
\quad\text{and}\quad
\text{a polynomial fraction of the boundary mass lies on the critical
fixed-outer center locus}.
}
\tag{12}
\]

Equation (11), not the global raw \(n^6\) count, is the normalization needed
to remove this branch.

## 8. Next arithmetic target

The rank-drop polynomial should now be studied **after fixing the actual
outer boundary**, not only globally in seven roots.

Write the cleared Jacobian numerator as a polynomial in the three center
variables:
\[
\mathcal F_{s,u}(X,j_1,j_2).
\]

There are two cases.

### Non-identically-critical outer pair

If
\[
\mathcal F_{s,u}\not\equiv0,
\]
one may seek a root-private/product-set incidence estimate for the actual
center leaf set that beats \(K\), ideally
\[
O_P(K^{1-\eta})
\]
rather than the ambient \(O(n^2)\) Schwartz--Zippel bound.

### Identically-critical outer pair

If
\[
\mathcal F_{s,u}\equiv0
\]
as a center polynomial, then all of its center-variable coefficients vanish
at the four actual outer roots.  Those coefficient equations define a
bounded-degree exceptional carrier purely in the **fixed outer pair**.

This is a lower-dimensional algebraic successor and is the correct place to
use a second Schwartz--Zippel / exact-lift argument.

The outer-specialization split is therefore the next local refinement.  It
targets the boundary-square normalization directly rather than repeating a
global raw count.
