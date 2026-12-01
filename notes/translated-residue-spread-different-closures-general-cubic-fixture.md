# Different real closures with the same score and spread residues: a variable-polynomial fixture

The [pure-cube two-axis obstruction](common-score-two-axis-residue-coupling-obstruction.md)
has the same ordinary closure in both blocks. If the
linear coefficient of a depressed cubic is allowed to
vary with height, there is a genuine two-family version
with **different** ordinary closures, still with both
named axes, exact derivative separation, and polynomially
many distinct score residues. Each actual finite example
uses one fixed integral polynomial for every root.
**Its coefficients are not fixed along the infinite
scale family**, so this is not an asymptotic obstruction
for a fixed polynomial, and it is not a pure-cube example.

Use distinct primes \(p,q,L\), \(q,L\asymp N^{1/2}\),
\(N=Lq\), with \(p\equiv1\bmod4,\ p>17\),
and \(p/q\to0\). One can instead take the tested finite
\(p=13,q=1009,L=1013\).
Choose \(\iota^2=-1\bmod p\). Put
\[
       K=(p^2+3q^2)(3p^2+q^2),\qquad
       k=-21 L^4 K,\qquad f(x)=x^3+kx .
\]
Use the integer Vieta root formulas of the previous note
twice, with \(L_1=L\) and \(L_2=2L\);
for family \(i\), let
\[
      L_i q/16\le j_i\le L_i q/15,\qquad
  j_1\equiv2\iota Lq\pmod p,\quad
  j_2\equiv\iota Lq\pmod p .
\]
Write \(h_i=8pq L_i^2\) for its exact closure and
\(D_i^0=8pq L_i^6 K\) for its pure cube defect.
The two actual \(f\)-defects are equal:
\[
                       D_i^0+k h_i=-20 D_1^0\ne0 ,
                 \qquad h_2=4h_1\ne h_1 .
\]
Indeed \(D_2^0=64D_1^0\) and \(k h_1=-21D_1^0\).
This common exact score has native depth one at \(q\)
outside the fixed primes \(2,3,5\), and is divisible
by the same independent modulus \(d=L^6\asymp N^3\).

For clarity let \(t=j_i/(L_iq)\) and \(e=p/q\).
The normalized root formulas are of the form
\[
 (L_iq)^2(1+e^2-t^2\ \pm2e\ \pm et\ \pm t)
\]
with their displayed Vieta signs. Thus for small \(e\)
all roots are positive, the two families have disjoint
root intervals, and the largest root is less than
\(4.4 N^2\). Since \(k\le-63N^4\),
these roots are in a genuine strictly decreasing
piece of \(f\), with \(f'(x)<0\) and \(f(x)<0\).
This ensures score injectivity; positivity of the
root variables themselves is retained.

The own \(p\)-rows are equally explicit. They are the
same for the two entire families:
\[
                        L^2q^2(5\pm2\iota)\pmod p .
\]
Substituting the displayed \(j_i\bmod p\) into
\(L_i^2q^2-j_i^2\pm qL_i j_i\) proves this directly.
Their respective derivatives are
\(\pm60\iota L^4q^4\bmod p\), both distinct units.
The two own gaps are exactly at depth one, since
\(j_i\not\equiv\pm2q L_i\bmod p\).
For the second family the only additional fixed-prime
exception in this test is \(p=17\), when \(\iota=\pm4\).
The analogous native q row check uses
\(L_i^2p^2-j_i^2\pm pL_i j_i\).
To make both actual derivatives distinct units and
both native gaps exact depth one, remove a bounded
number of \(j_i\bmod q\) classes: two nonzero quartics,
three row-equality classes, and two depth classes.
All genuine lightness claims then proceed as for
the original Vieta example; padding can lie between
the two root intervals in the same monotone piece.
It keeps \(n\asymp N,\ M\asymp N^2\), and the required
light bounds at the genuine named \(p,q,pq\) labels.

The first directed native score satisfies
\(v_i/L\equiv6q(L_i/L)j_i^5\bmod L\)
since \(k\) is divisible by \(L^4\).
The actual second directed score has the same
residue modulo \(d\) by the exact fixed difference
computed above. Each family therefore has \(\gg L\)
possible distinct residues. Distinct fifth powers
modulo \(L\) and bounded collisions of degree-two
root maps let us keep \(\gg L\) pairwise disjoint
squares in each family. The two residue sets can
also be made disjoint, by removing at most a fixed
fraction (retain subsets of size one third the
smaller original residue support).

Every cross-family pair has real nonzero whole
ordinary defect. Its square defects and its
resultants also differ. In fact, in these
normalized coordinates the square defect is
\(16e(1+e^2-t^2/2)(L_iq)^4\), and the resultant is
\(16e^2(4-t^2)(4e^2-t^2)(L_iq)^8\).
The fixed \(t\)-interval is too narrow for their
variation to offset the scale factors \(16\) and
\(256\). All directed native gaps have full
physical scale \(N^2\), but the own gaps remain
at size \((p/q)N^2\), a genuine additional
limitation if nearly full-height own gaps are required.

Even exact \(2+2\) ordinary or square-sum
comparisons can be avoided on almost every
cross-family pair, if desired. Each sum comparison
is a nonzero bounded-degree polynomial in \(j_1,j_2\).
If the number of roots from a family differs,
their common leading quadratic root coefficient
does not cancel (for squares the same argument
uses the leading fourth power).
If the numbers from both families match and are
one each, each corresponding root difference is
nonconstant linear, since the four slopes in
each family are distinct. For square differences
multiply by the nonconstant quadratic root sum.
If both roots lie in one family the nonzero
ordinary or square defect of that family applies.
A nonzero bivariate polynomial of bounded degree
has only \(O(|J_1|+|J_2|)\) zeros in the actual
parameter grid, by the usual fixed-pivot root bound.
The cross-family edge set stays dense after deleting
these pairs. This is not an assertion about all
other stronger private cuts.

The conclusion is again a genuine high-degree
coupling graph for one \(D\)-level, here with
different real closures. Its total is not a
fourth-benchmark lower, and the explicit
\(k\asymp M^2\) growth prevents substituting it
for a fixed-\(f\) asymptotic example.

[Exact numerical regression](../experiments/general_cubic_different_closures_residue_checks.py)
checks positive actual roots, derivative separation,
depths, light models, distinct defects, and an
explicit two-family residue grid.
