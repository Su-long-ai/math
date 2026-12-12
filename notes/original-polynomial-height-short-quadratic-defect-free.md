# Real polynomial-height sets with no short nontrivial quadratic equality

**Proved obstruction to a prescribed short order, not a near-sixth-moment
example.** For each integer \(l\ge3\) and real
\(C>(2l-1)/3\), for all sufficiently large \(m\) there is a genuine
integer \(H\subset[1,\lfloor m^C\rfloor]\) of size \(m\) such that
every exact matched first and second moment equality with at most \(l\)
roots on either shore is a multiset permutation. In particular
\(V_l(H)=\{0\}\) for the
[integer cubic-defect test](original-finite-order-cubic-defect-existence-and-twists.md).
This shows the proposed universal witness order must depend on the
height exponent \(C\). For example \(C=4,\ l=6\) is already an
obstruction; it says nothing about existence at a larger fixed order.

When \(C>3\), \(H\) can simultaneously be chosen to be a strict raw
Sidon set. These examples do not assert low additive doubling for
the image \(f(H)+f(H)\), and so do not furnish the strong low-fold
core required by the original eighth-moment contradiction.

## 1. Supports and repeated roots

Cancel common copies from the two sides of a putative moment equality.
If a nontrivial equality remains, combine repeated identical roots
within each side. Its reduced support comprises \(t\le 2l\) distinct
integers \(x_i\) with nonzero signed integer weights \(a_i\),
\[
 \sum_i a_i=\sum_i a_i x_i=\sum_i a_i x_i^2=0,\qquad
                    1\le |a_i|\le l .
\]
There are only \(O_l(1)\) weight patterns. For a fixed pattern
and roots from \([1,N]\), subtract the genuine anchor \(x_t\)
from the other roots and write \(y_i=x_i-x_t\), \(i<t\). The two
moment conditions reduce to
\[
                 \sum_{i<t} a_i y_i=\sum_{i<t}a_i y_i^2=0 .
\]
The rational diagonal form \(q(y)=\sum_{i<t}a_i y_i^2\) is nondegenerate
on \(\mathbb Q^{t-1}\). The linear condition is the orthogonal complement
of \((1,\ldots,1)\), whose norm is \(-a_t\ne0\), so the restricted form
has rank precisely \(t-2\), including sign-indefinite cases.
Solving the linear equation and applying a fixed nonsingular rational
change of variables diagonalizes the restriction. Clear fixed
denominators; the new integer variables still have size \(O_l(N)\)
and the map is injective. All transformations depend only on the fixed
pattern.

For \(t\ge5\) the rank \(r=t-2\) is at least three, so at least two
diagonal entries have the same sign. Fix all but those two coordinates.
The last equation is a fixed definite binary norm with prescribed
integer value of size \(O_l(N^2)\). Zero admits only the zero pair;
a nonzero value has \(O_{l,\eta}(N^\eta)\) representations for each
\(\eta>0\). This is the elementary fixed quadratic norm divisor bound:
after multiplying to obtain \(u^2+Dv^2\), count integral ideals of
that norm in the fixed imaginary quadratic order (or its maximal
order), with only finitely many units. Thus the number of supported
root tuples \(x\) is \(O_{l,\eta}(N^{t-3+\eta})\), including the \(N\)
anchor choices. For \(t=4\), fixing one of the two residual variables
gives \(O_l(1)\) choices for the other; the bound is \(O_l(N^2)\)
after the anchor. This exceptional term need not vanish, as seen in
the true raw pair of triples \((0,3,3)\), \((1,1,4)\), whose lower
readings are \((6,18)\) and cube readings \(54,66\). For \(t=3\), the
rank-one equation forces a zero vector, not distinct roots; \(t=2\)
already forces equality in the linear equation.

## 2. Sample and delete

Take \(N=\lfloor m^C\rfloor\) and retain each integer independently
with probability \(2m/N\). The expected number of supported bad
patterns is
\[
 O_{l,\eta}\left(m^4N^{-2}+\sum_{t=5}^{2l}m^tN^{-3+\eta}\right)=o(m)
\]
by the assumption and suitably small fixed \(\eta\). If there is
a repeated root, only its distinct occurrence is charged here;
treating its multiple occurrences as independent would give a
false stronger estimate. With positive probability the sample
has at least \(3m/2\) points by binomial concentration and fewer
than \(m/2\) offending patterns by Markov. Delete one root per
offending support and trim to \(m\); deleting cannot create a new
relation.

If \(C>3\), simultaneously delete every genuinely nontrivial
two-against-two raw sum relation, including repeated entries.
The four-distinct patterns are \(O(N^3)\), and the three-distinct
ones \(O(N^2)\), by fixing all but one root in the nonzero linear
equation. Their additional expected count is
\(O(m^4/N+m^3/N)=o(m)\). This preserves the same conclusion and
makes \(H\) strict Sidon.

Conversely if *all* first-two readings of \(\ell\)-subsets of \(H\)
were distinct, the number of possible integer reading pairs would
give \({m\choose\ell}\ll_\ell N^3\). This simple upper constraint for
complete absence of quadratic equalities is not an upper constraint
for mere absence of nonzero cubic defects: equal quadratic readouts
could coincide also in their cube reading. The construction above
does not address that weaker property at larger fixed order.
