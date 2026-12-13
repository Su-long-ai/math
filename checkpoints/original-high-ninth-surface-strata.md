# The ninth-scale transfer: supplied surfaces collapse to class three or four

**Proved reduction, not a scalar eighth-moment bound.** Keep the true
signed \(g(x)=x^3+\kappa x\) words, weights \(r_H\), moment \(T\), and
notion of substantial stock of
[the quadric-colour transfer](original-quadric-anchor-colours.md).
Take \(M\le n^{2+o(1)}\), \(\delta>1/12\) fixed and \(T\ge n^{5+\delta}\).
If a choice of one nonredundant polynomial cut per true level of degree
\(n^{o(1)}\) captures \(T/n^{o(1)}\) weighted mass, then **already**
rational geometrically integral surfaces of class three or four in
the smooth four-score threefolds capture such a stock. Each surviving
surface must have at least one geometrically connected degree-nine
head fibre. This gives a uniform reduction to cubic and quartic cuts,
not a proof that a cut is supplied. As before the statements tolerate
sufficiently small fixed powers in place of the subpower losses by
the sequence argument in that transfer.

## 1. Four genuine heads, now including degree nine

All reductions use the same original dyad \(R\ge T/(Ln^4)\),
\(Q_0=T/R^2\), keeping \(\ge T/(LR)\) true words, and at least \(R/L\)
per retained level. Here \(L=n^{o(1)}\) changes between occurrences.
After eliminating one variable by a resultant if necessary, §1
of the linked transfer removes the exceptional surfaces and leaves
a rational geometrically integral \(W_H\subset X_H\) with all six
raw pairs algebraically independent. None of those reductions uses
the earlier \(1/9\) threshold. Let \(t\) be the homogenizing variable,
\(x_i=X_i/t\), and denote the Fermat cubic at infinity by
\({\cal F}\). At head \(i\), let \(B_i\) be the smooth projective
Stein base of the normalized pencil, \(b_i\) its degree over the
\(x_i\)-line, \(d_i\) the geometric generic degree of a single
connected movable component, and \(v_i\) the fixed order along
\(E_i=\{X_i=t=0\}\cap X_H\).

By [the two-crossing calculation](original-signed-four-pencils.md),
if the chosen head has degree at least twelve, its true ternary
multiplicity dyad \(r\) satisfies
\[
                  T^2\le Lr n^{10},\qquad r\le L M^{1/12},
\]
impossible for \(\delta>1/12\). As in the earlier transfer, a rich
rational component on a good ternary level has degree a multiple of
three by the Picard calculation, and singular plane-cubic heads are
already paid. The integer-anchor determinant in
[the bounded-divisor calculation §§1–2](original-bounded-four-head-surface-divisor.md)
applies verbatim for \(d_i\le9\) (all signature subset counts there
are still bounded by a fixed power of the initial degree). Its
per-level word cap is \(LM^{1/b_i+1/d_i}\), apart from the already
paid \(Ln\) exceptional stock. Hence the only possibilities are
\[
 (d_i,b_i)=(3,\le4),\quad(6,\le2),\quad(9,\le2).
\]
Indeed for \(b_i=5,3,3\) respectively the exponents in \(n\) are
at most \(16/15,1,8/9\), below \(1+\delta\).

The very same infinity-divisor identities give a surface equation
of bounded degree \(d\):
\[
            3(d-v_i)=b_i d_i,\qquad \sum_i v_i\le d,\qquad d\le8 .
\]
The movable classes \(d-v_i\) are \(1,2,3,4,6\); six occurs only
for a doubled ninth. On the actual good levels the class of a
degree-nine component is three hyperplanes by the same Picard
calculation; the restriction sequence expresses it as a cubic
section of the ternary cubic surface. For a doubled ninth the
other component has the complementary class three, so both are
cubic sections. Genericity follows **after** the bound \(d\le8\)
by the bounded coefficient-system argument in
[the specialization check](original-quadric-anchor-colours.md#1-reduction-to-one-common-surface-on-each-actual-level),
now with two ternary cubics modulo the score, normalized by deleting
one pure cube. If the generic factorization fails, only a bounded
number of anchors can admit it. The same proof applies to doubled
sextics; the plane-section case was already handled. The bounded
degree gives polynomial heights on the true stock by evaluation
minors. As in the previous arithmetic transfer, a rich rationally
defined component at a good integer anchor yields a rational lift
to its base; other components and bounded exceptional anchors cost
only \(Ln\) words per level.

If no ninth head occurs, the earlier bounded-divisor proof from
§3 onward and the [quadric resolution](original-quadric-anchor-colours.md)
already pay this configuration: their \(1/9\) restriction was solely
for discarding the larger component degrees. Hence a ninth remains.

## 2. Exhaustion of the high classes

* At \(d=8\) all four heads are doubled ninths with order two.
  Use the [boundary and parity analysis](original-seventh-eighth-double-ninth-footprints.md),
  the [non-invariant elliptic discriminant](original-d8-noninvariant-elliptic-boundary-divisors.md)
  and the [two-clean-head bilinear contradiction](original-d8-invariant-elliptic-two-clean-heads.md).
* At \(d=7\) at least three heads are doubled ninths. The
  [first normal calculation](original-seventh-eighth-double-ninth-footprints.md#1-seventh-stratum-all-mixed-footprints-and-an-exact-residual-top)
  leaves only four stationary doubled ninths with a square-free
  residual cubic. The [stationary argument](../notes/support-astra63-d7-multiple-stationary-ninth-heads.md)
  excludes both multiple nonzero coefficients and a single one.
* At \(d=6\) at least one doubled ninth is necessary by the sum of
  the orders. The three proofs are [one](original-d6-one-double-ninth.md),
  [two](original-d6-exactly-two-double-ninths.md), and [three or four](original-d6-simultaneous-branch-grid.md).
  The new grid uses simultaneous *algebraic branch roots*, not
  additional input roots; its singular binary fibres are not
  assumed irreducible. The rational finite-branch payment, used
  before the grid, applies to any genus of the quadratic base and
  is on the original signed words.
* At \(d=5\) a ninth head \(u\) has \(v_u=2,b_u=1\) and the
  other three heads must have \(v_i=1\), by \(\sum v_i\le5\).
  They are doubled sextics or quadrupled planes. Two quadrupled
  plane heads are impossible: on a connected component of one,
  the other raw coordinate would have degree at most three but
  factor nontrivially through a degree-four cover. Choose a doubled
  sextic \(i\). The infinity section is \(X_u^2 X_i X_j X_k\).
  Its first \(X_i\)-normal coefficient on \(E_i\) is
  \(X_u^2 X_j X_k\), with six simple zeros. A stationary boundary
  would be even by conjugacy, so the first normal graph is
  nonconstant over \(\mathbb Q\). This is exactly
  [the degree-five Fermat argument](original-three-five-divisor-and-double-plane-payment.md#2-all-d5-surfaces):
  genus one gives rank zero and genus zero is paid by the genuine
  quadratic profile estimate.

This leaves \(d=3,4\), where any ninth is connected since a doubled
one would require \(d\ge6\). No assertion that excess forces
low-degree surfaces, or that arbitrary sparse input has moment
\(O(M^\epsilon n^5)\), follows.

**Verification scope.** The linked geometric pieces were reviewed
on the actual signed transfer, including the distinction between
a geometric and a rational elliptic map. The
[finite regression](../experiments/original_high_ninth_surface_strata.py)
checks class enumeration, branch-grid ranks (including a sharp
two-block bad pattern), Fermat quotients, binary sign ranks, and a
fifth-scale true integer ledger. These are arithmetic calibrations,
not a computational substitute for the proofs.
