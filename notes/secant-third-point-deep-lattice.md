# Third-point secant integrality in a true deep triple fibre

**A fixed-source, fixed-prime divisor bound under an extra true
secant condition.** At a real signed cubic triple score, fix the
source triple \(P\) and a derivative-separated genuine square
prime \(q\). A distinctly deeper *third secant point* makes the
actual primitive direction lie in at most two rational planes.
On each plane, a polynomial-height divisor obstruction and a
binary cubic norm give only \(O(M^\eta)\) true completions,
even when no step size is known. The third point need not be
in the root set, but its reduced denominator must come from a
short supplied menu and its displacement must lie in the same
\(q^2\)-lattice in the \(q\)-adic sense. The original depth-two
contacts alone do **not** force this condition.

## 1. An exact denominator obstruction from the source

Use monic depressed \(f(x)=x^3+kx\) and whole triple score
\(F(x_1,x_2,x_3)=\sum_i f(x_i)\). Source and target are integer
triples of polynomial height, with coordinates of size \(O(M)\)
in the box considered below. Fix \(P\), \(F(P)=L\), and write
\(Q=P+g v\) with primitive integer direction \(v\), \(g\ne0\),
where \(F(Q)=L\). Put
\[
     A(v)=\sum_i v_i^3,\qquad
     B(v)=3\sum_i P_i v_i^2,\qquad
     C(v)=\sum_i(3P_i^2+k)v_i.
\]
Then \(F(P+t v)-L=t(A t^2+B t+C)\). On the genuine nonzero
direction branch \(A\ne0\) the third line-intersection
\(R=P+s v\), with multiplicity allowed, has
\[
                 s=-B/A-g,\qquad B=-A(g+s),\qquad C=A g s .
\]
In the six-distinct pure or depressed setting with all matched
differences nonzero, \(A=0\) is excluded by Fermat's theorem for
exponent three applied to \(v\). Alternatively impose \(A\ne0\)
explicitly. If \(d_s>0\) is the reduced denominator of \(s\), then
\[
              \gcd(A,B,C)=\gcd(A,B)=|A|/d_s ;
\]
indeed \(C=-A g^2-Bg\).

Assume \(P\) lies on no affine line contained in its actual
triple-score surface. Then the homogeneous forms \(A,B,C\) have
no common projective zero: any such direction would make the
whole corresponding line have exact score \(L\). For each affine
chart \(v_i=1\) take a constant Bezout identity for the three
dehomogenized polynomials. Effective algebraic Nullstellensatz at
their **fixed degrees**, then bounded-size coefficient comparison
and denominator clearing, supplies a nonzero integer constant of
polynomial height in \(M\). Homogenizing the identity makes its
right side that constant times a power of \(v_i\). Since \(v\)
is primitive, each prime has at least one unit coordinate.
Consequently there is a fixed polynomial-height nonzero
integer \(J(P)\) such that every actual \(v\) above has
\[
                |A(v)|/d_s\mid J(P).
\]
In particular when a denominator \(d_s\) is supplied, \(A(v)\)
belongs to a signed divisor menu of \(d_s J(P)\).
Without the source line assumption this conclusion is not used.
Such line-source triples can be handled separately on total counts:
a line is a one-place curve, so all relevant true sources are
\(O(n^2)\) by the [global triple-locus bound](one-place-triple-surface-record-cut.md).
A fixed signed triple score has \(O(M^\eta n)\) true partners,
as in the [two-place incidence completion](two-place-triple-incidence-exceptional-locus.md).

## 2. A lattice of covolume \(q^6\) forces two actual planes

Suppose \(q>3\), \(q^2\mid g\), \(s\in q^2\mathbb Z_q\), and
a polynomial-height reduced denominator \(d_s\) is supplied.
Then
\[
                        q^2\mid B(v),\qquad q^4\mid C(v).
\]
Assume the three true derivatives \(3P_i^2+k\) are pairwise
distinct modulo \(q\); in particular some coefficient of \(C\)
is a unit. Also assume the quadratic \(B=0\) on the projective
line \(C=0\) over \(\mathbb F_q\) has simple roots. This regularity
can be tested by the usual binary quadratic discriminant; with
coefficient vector \(c=(3P_i^2+k)\), away from fixed factors it
is the nonvanishing of
\(c^T\operatorname{adj}(\operatorname{diag}(P_i))c\).
In pure cubes, if \(q\) is prime to the three \(P_i\)'s, this
last condition reduces to \(q\nmid L\). For general \(k\) it
is a genuine nonzero polynomial in \(P\) (its top homogeneous
part is independent of \(k\)). At a generic fixed \(P\), only
boundedly many polynomial-size band primes divide it; this
is a local regularity distinction, not an unconditional
total count on those exceptional primes.

A primitive \(v\) has a unit coordinate modulo \(q\).
The simultaneous conditions \(B=C=0\bmod q^2\) then place it in
at most two projective lines through the origin in
\((\mathbb Z/q^2\mathbb Z)^3\). Indeed solve the exact linear
equation for a fixed unit coefficient and apply simple-root
Hensel lifting on its projective parameter line. Each such
line defines a full additive inverse-image lattice of index
\(q^4\) in \(\mathbb Z^3\). On this lattice the linear
form \(C\) is already zero mod \(q^2\). Its image modulo
\(q^4\) is all of \(q^2\mathbb Z/q^4\mathbb Z\), since the
lattice contains \(q^2 e_i\) and one coefficient \(c_i\)
is a unit. Imposing the true deeper condition \(q^4\mid C(v)\)
therefore gives a lattice of index \(q^6\).

Because \(|g|\ge q^2\), all actual \(v\)'s are of coordinate
size \(U\ll M/q^2\). If \(q^6>6U^3\), then for any three
directions in the same branch their determinant is an integer
multiple of \(q^6\) with absolute magnitude \(<q^6\).
It vanishes. Thus in each branch all true \(v\)'s lie in one
rational plane through the origin, or a lower-dimensional
linear space. The inequality has strict slack when \(M\asymp
n^2\) and \(q\asymp n^{1/2+\beta}\) for any fixed \(\beta>0\).
This plane is a derived constraint on actual integer directions,
not merely a plane over the finite ring.

## 3. Fixed binary cubic values finish the local count

A rank-one branch has at most two primitive vectors. In a
rank-two branch, use two independent actual \(v\)'s to give a
plane equation of polynomial height by cross product. Select
two of the true coordinate projections giving an invertible
rational coordinatization of this plane. All projected integer
values have size \(O(U)\), and restricting \(A(v)\) gives a
nonzero homogeneous binary cubic of polynomial-height rational
coefficients. It is nonzero because the smooth Fermat cubic
curve in the projectivized direction space contains no line.
For each nonzero fixed signed divisor value of \(A\), clear
denominators in this binary form. If it has at least two
different geometric linear factors, the [binary form norm
count](five-anchor-multipole-rational-curves.md#1-a-bounded-height-multi-pole-lemma)
gives only \(M^{o(1)}\) possibilities, for varying coefficients:
either two rational linear divisors suffice, or use the
bounded-degree field norm, ideal divisors and log-unit packing.

If the binary cubic has a single geometric linear factor,
its unique intersection point with the Fermat boundary is
rational and the plane's projective line is tangent there.
The rational points of the Fermat plane cubic have a zero
coordinate and opposite other coordinates, by Fermat for
exponent three. Their tangent lines are \(v_i+v_j=0\).
On that plane \(A(v)=v_k^3\) for the remaining coordinate.
A fixed \(A\ne0\) fixes \(v_k\); now \(C(v)\equiv0\bmod q^4\)
is a single congruence in \(v_i\) with coefficient \(c_i-c_j\)
a unit by derivative separation, hence at most one \(v_i\)
in the box. This also handles the flex directions with a
stronger ordinary congruence rather than an artificial generic
irreducibility assumption.

For each resulting primitive \(v\), the two scalar roots
of \(A g^2+B g+C=0\) give at most two actual displacements
\(g\), so \(Q\) is completely determined. Thus there are
\(O_\eta(M^\eta)\) actual targets per fixed regular \(P,q,d_s\)
under the conditions above. A list of \(J\) supplied denominators
costs \(O_\eta(JM^\eta)\); the integer-third case
is \(d_s=1\). The true third intersection need not lie in
the actual root set, and \(s=0\) or \(s=g\) as a tangent
multiplicity is allowed when the other conditions hold.

The original depth-two contacts alone provide \(q^2\mid g\),
not \(s\in q^2\mathbb Z_q\) or a short denominator list.
The [actual fixed-\(5\) depth-two identities](actual-depth-two-hexagon-fixed-five.md)
already show this distinction: their primitive direction
is \((1,4,-20)\), and \(B\equiv3\cdot5668\,T\bmod q\)
is nonzero outside a fixed finite prime set. For these genuine
six-root scalar equalities \(A=-7935\) is a \(q\)-unit and the
third secant parameter is a \(q\)-adic unit. This established
local cap does not sum over every \(q\) at the target scale;
the count would need a forced short prime/denominator menu or
a genuinely different source exposure.

[Lean algebra](../GoldbachResearch/TripleSecantAlgebra.lean) and the
[exact regression](../experiments/secant_deep_lattice_checks.py)
check the tangent polynomial identities, prior genuine depth-two
fixtures failing the extra condition, and the determinant
divisibility of one explicitly constructed additive lattice.
