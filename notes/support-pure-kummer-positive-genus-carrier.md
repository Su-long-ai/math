# An exact carrier inverse for the pure common-Kummer exception

This sharpens the remaining exception in the
[original-score normal-closure result](support-pure-score-endpoint-primitivity.md).
It is on the same true native \((p,t)\) canonical graph, same distinct
exact first scores \(a_e\), same original \(q\mid a_e-a_f\ne0\) and
same four reciprocal pads. No denominator prime is promoted to a
native label. The new conclusion is an explicit genus-one/genus-two
**necessary** carrier, not that all such carriers are payable.

Take \(P(X)=X^3\), \(M=n^{2+o(1)}\), \(E\ge n^{1+\gamma-o(1)}\),
and retain \(\alpha=m/h\), with \(h=Y-X,\ m=A-B\) for the same
original block \((X,Y,A,B)\). Thus \(a=X^3-Y^3\) and
\(t=a+A^3-B^3\ne0\), and
\[
       h\mid a,\qquad m\mid a-t,\qquad (h,m)\mid t.
\]
All these scores and gaps are genuine and the indicated two scores
and gaps are nonzero. The common Kummer point at the original q
is exactly \(\alpha_e\equiv\alpha_f\pmod q\), in addition to
\(a_e\equiv a_f\pmod q\). We stay on the original whole-q clean
support, with \(q\nmid t\,h_eh_f\).

## 1. Abundant original aliases force an exact curve at both corners

Fix small \(\eta>0\), say \(\eta<\gamma/20\).
If the original marked alias triples are
\(\gg E^2 n^{-\eta}\), apply the
[actual-prime roster inverse](support-collective-rational-branch-virtual-fibre.md)
to the exact rational labels \((a_e,\alpha_e)\).
There is one label per true edge, of projective height \(O(M^4)\).
At fixed tested edge and q, only \(O(n)\) true reference edges
can have that original absolute q-colour. At fixed distinct
edges there are \(O(1)\) actual q labels, by divisors of their
nonzero polynomial-height score difference. A roster of
\(r\asymp n^{3\eta}\) genuine reference edges therefore hits
\(\gg E n^{-\eta}\) actual targets at \(\gg n^{2\eta}\) distinct
original labels apiece; the conditional duplicate probability
is \(O(r^2n/E)=o(1)\). Interpolation in degree \(d_0=O(\sqrt r)\)
and height \(M^{O(d_0)}\) then vanishes **exactly** on those targets:
each attached original q divides the same evaluated numerator.
This applies to the chosen slope itself, not to a different
root of an exact branch polynomial.

By [Binyamini--Cluckers--Kato, Theorem 1](https://arxiv.org/pdf/2401.03982#page=2),
factors of sufficiently large fixed degree account for at most
\(n^{1/2+3\eta+o(1)}\) of those rational points. Hence some
bounded-degree irreducible factor \(F(a,\alpha)\) contains
\(\gg E n^{-5\eta/2}\) distinct exact labels. Its coefficient
height is \(M^{O(1)}\) by bounded-size minors of the actual point
evaluations, as in the cited inverse. The same estimates apply
up to subpowers on the dyadic, so this is a necessary sector
on the original local weighted source rather than a new trace.

Homogenize \(F\) only in \(\alpha\) to degree \(e\), calling
the resulting polynomial \(F^*(a,m,h)\).
On the exact zero set, reduction modulo \(m\) gives
\[
            m\mid h^e F^*(t,0,1).
\]
If \(F^*(t,0,1)\ne0\), the true \((m,h)\mid t\) implies
\(m\mid t^e F^*(t,0,1)\). This is a divisor-size list of
actual gaps; for each gap choose one actual endpoint in
at most \(n\) ways, and the opposite exact nonzero cubic
score has subpower fibre. The whole carrier then costs
\(n^{1+o(1)}\), too small. Similarly reduction modulo \(h\)
forces \(F^*(0,1,0)=0\) for a rich carrier. Thus the two
compulsory projective corners are
\[
                          (a,\alpha)=(t,0),(0,\infty).
\]
A carrier vertical in \(a\) is excluded by canonical
exact-score uniqueness. A constant slope is an affine-gap
line, treated below.

## 2. Every genus-zero carrier is payable

Here is a uniform argument; neither smoothness of the plane
model nor bounded parametrization height by fiat is needed.
An irreducible curve with more than a bounded number of
rational points is geometrically irreducible (otherwise
its rational points are intersections of conjugate components).
If its normalization has genus zero and any nonsingular
rational point, it is \(\mathbb P^1_\mathbb Q\).
Write \(a=A(s),\ \alpha=R(s)\) for its two rational functions.
There is a parametrization of bounded degree and
polynomial height, for the following concrete reason.

Normalize the parameter by sending \(0,1,\infty\) to three
distinct actual smooth rational points. Represent \(A,R\)
as two ratios of homogeneous polynomials, of the exact
degrees of the two projections, and invert their nonzero
binary resultants. The finite set of coefficient equations
\(F(A,R)\equiv0\) and the three values, together with
one coefficient normalization in each ratio, has just
one geometric solution. Indeed the degrees force map
degree one onto the normalization, and three smooth
images fix its parameter uniquely. These are equations
in boundedly many unknowns of bounded degree and height
\(M^{O(1)}\). A zero-dimensional system with such
bounds has coordinate elimination polynomials of bounded
degree and height \(M^{O(1)}\); for instance perform
degree-order Gröbner reduction then use the multiplication
matrices of its finite quotient. In fixed degrees and
dimension the number of Gröbner operations is bounded:
each new leading exponent is not above any earlier one
componentwise, each successive new degree is at most
twice the previous maximum, and the resulting finitely
branching tree has bounded depth by Dickson's lemma.
Thus the fixed number of rational arithmetic operations
keeps polynomial height. The rational-root theorem
gives coefficient height \(M^{O(1)}\) for the unique
rational normalized parametrization. The same theorem
applied to \(A(s)=a\) gives parameter height \(M^{O(1)}\)
for each actual point. The finite exceptional/singular
points and a possible \(s=\infty\) cost subpower.
This is only an existence/height argument; no
parametrization is presumed to have short coefficients.

Write \(s=u/v\) primitive and represent \(A\) by coprime
binary forms \(N_A,D_A\) of the same degree, at the allowed
polynomial height. The nonzero homogeneous resultant
shows
\[
                 \gcd(N_A(u,v),D_A(u,v))
                    \mid |\operatorname{Res}(N_A,D_A)| .
\]
One may use its two affine elimination identities, with
powers of \(u\) and \(v\) respectively, and primitivity
prime by prime. Since \(a\) is integral, \(D_A(u,v)\)
itself divides that fixed resultant whenever finite.

* If \(A\) has at least two geometric poles, the denominator
  either has two distinct rational linear factors, or has
  an irreducible binary factor of degree at least two.
  In the first case the two factor values have a divisor-size
  list and pin \((u,v)\). For an irreducible factor of degree
  at least three use the
  [uniform primitive Thue bound of Stewart](https://uwaterloo.ca/pure-mathematics/sites/default/files/uploads/documents/s0894-0347-1991-1119199-x_0.pdf)
  for its fixed nonzero factor value: \(O_D(D^{\omega(k)})\),
  uniformly in the form, is subpower here. For an irreducible
  quadratic \(A_0u^2+B_0uv+C_0v^2=k\), use the norm of
  \(2A_0u+(B_0+\sqrt{\Delta})v\), namely \(4A_0 k\).
  There are divisor-many ideals of this norm; in each real
  quadratic unit coset the \(M^{O(1)}\) two-conjugate bounds
  give \(O(\log M)\) units (the fundamental absolute real
  unit is uniformly bounded away from one); in the imaginary
  case there are at most six. This proves a subpower count
  even at varying polynomial-height coefficients.

* If \(A\) has exactly one geometric pole it is rational.
  By a polynomial-height rational Möbius transform move it
  to \(s=\infty\), so \(A\) is a polynomial. Write
  \(A(s)=C^{-1}\sum_{i=0}^j A_i s^i\) in integers with
  \(A_j\ne0\). The integrality of \(A(u/v)\) implies
  \(v\mid A_j\), hence a divisor-size denominator list.
  Write \(R(s)=G(u,v)/H(u,v)\) using coprime same-degree
  binary forms of degree \(D\ge1\), and let
  \(g=\gcd(G(u,v),H(u,v))\). The same binary resultant shows
  \(g\) is also drawn from a fixed divisor-size list.
  For fixed \(v,g\), use the one of \(G,H\) with exact
  \(u\)-degree \(D\), call it \(Q(u,v)\).
  This is possible because the homogeneous forms are coprime.
  Its value divided by \(g\) is, up to common sign, one of
  the primitive true gaps and therefore has absolute value
  \(O(M)\).

  The congruence \(g\mid Q(u,v)\) is a union of at most
  \(D^{\omega(g)}\) full arithmetic progressions (moduli
  may differ). To see this at a prime power, factor the
  polynomial over \(\overline{\mathbb Q}_\ell\).
  Assign each solution residue a nearest algebraic root.
  Among residue representatives assigned to one root,
  take one of minimal proximity valuation \(R_0\).
  Every integral point of proximity at least \(R_0\)
  to that root is still a solution: the valuation of
  its distance to every other root is at least the
  minimum of \(R_0\) and the distance of those roots,
  precisely the corresponding lower-distance profile
  for the chosen nearest representative. The ball is
  one full ordinary \(\ell\)-adic congruence class.
  If its exponent exceeds the tested exponent, replace
  it by the full original solution residue class.
  This also handles a residue representative that is
  an exact root. There are at most \(D\) classes per
  prime, and CRT combines them. No unit leading
  coefficient or simple root assumption is present.

  On each progression \(Q(u,v)/g\) is an integer-valued
  polynomial of exact degree \(D\) in the progression
  variable. Its leading coefficient has absolute value
  at least \(1/D!\) by finite differences. For any \(N_0\)
  integer positions at which its absolute value is
  \(O(M)\), choose \(D+1\) of them at mutual separation
  \(\gg_D N_0\) and apply the leading-coefficient formula
  by divided differences. It gives \(N_0\ll_D M^{1/D}+1\).
  Thus for \(D\ge2\) the total is \(M^{1/2+o(1)}\)
  points, hence at most \(n^{1+o(1)}\) true edges even
  without canonical uniqueness (fixed \(a\) has
  subpower fibre for each binary score).

  If \(D=1\), the two independent linear forms \(G,H\),
  fixed \(v,g\), and the actual common gap factor
  \((h,m)\mid t\) impose one of divisor-many literal
  affine lines on the actual gap pair \((h,m)\).
  Any one such line costs \(O(nM^{o(1)})\) at fixed \(t\):
  a fixed gap is immediate. Otherwise write it
  \(k h-\ell m=b\) with \(k\ell\ne0\).
  Every true completion has
  \[
               m\mid k^3\{P(X)-P(X+b/k)-t\}.
  \]
  This follows by multiplying the exact score equation
  by \(k^3\) and replacing \(kh\) by \(b\) modulo \(m\).
  The displayed polynomial is nonzero, of degree at
  most two in \(X\) (constant \(-k^3t\) when \(b=0\)).
  For generic actual \(X\), choose \(m\) by divisors,
  then \(h\), then the actual companion by its fixed
  nonzero score. At the at most two exceptional \(X\)'s,
  choose \(Y\) instead and \(m\) is fixed. The same
  proof handles a supplied constant \(\alpha\).
  
Every genus-zero curve is therefore strictly below the
superlinear true carrier threshold.

## 3. An optimized mixed-height bidegree cut

Put \(d=\deg_a F,\ e=\deg_\alpha F\), both positive.
The following uniform exact-curve estimate refines the
[one-strip mixed determinant bound](support-mixed-integral-rational-branch-carrier-bound.md):
\[
\#\{F=0:\ a\in\mathbb Z,\ |a|\ll M^3,\ H(\alpha)\ll M\}
 \ll_\varepsilon M^{\rho(d,e)+\varepsilon},\qquad
 \rho(d,e)=\inf_{0\le z\le1}
           \left(\frac{3z^2}{e}+\frac{2(1-z)}{d}\right).
\]
For the proof move \(\alpha\) by a bounded rational Möbius
transform whose zero and pole avoid the roots of the top
\(a\)-coefficient. Both reciprocal affine charts then
have nonzero \(a^d\alpha^e\)-coefficient. Use the rectangle
of monomials \(a^i\alpha^j\), \(0\le i\le A,\ 0\le j\le B\),
omitting those with \(i\ge d\) and \(j\ge e\).
Its size is \(r=e(A+1)+d(B+1)-de\).
The sum of the \(i\)'s is
\(eA(A+1)/2+(B+1-e)d(d-1)/2\).
Clear each row by the rational denominator to power \(B\).
Its determinant has archimedean exponent at most
\[
          3\sum i+Br+O_{A,B}(1/\log M).
\]
At any smooth residue point of either available chart the
same analytic \(\ell\)-adic calculation as in the one-strip
lemma gives valuation at least \(\binom r2\) at an auxiliary
prime \(\ell\). For large fixed \(A,B\) in prescribed
proportion and \(z\sim eA/(eA+dB)\), the exponent ratio is
\(3z^2/e+2(1-z)/d+o_{A,B}(1)\).
Use finitely many primes at a slightly larger exponent;
exact smooth points fail at only boundedly many of them
since their chart derivative numerators have polynomial
height. Thus every residue class supplies an auxiliary
polynomial in those rectangle monomials. It cannot be a
multiple of \(F\) (its leading rectangle corner
\(a^d\alpha^e\) and all its multiples were excluded).
Bézout gives bounded points per class, and there are
\(O(\ell)\) classes. This proves the estimate.
The cases \(z=0,1\) follow by fixing one rectangle side
or by limits with positive proportions.

At critical height the bound pays \(\rho\le1/2\), with
arbitrarily small exponent slack. This includes all
\(d\ge4\), all \(e\ge6\), and \((d,e)=(3,5)\) with
\(\rho=13/27\). After the genus-zero deletion,
the only bidegrees not yet paid are
\[
 (2,2),(2,3),(2,4),(2,5),(3,2),(3,3),(3,4).
\]

## 4. The remaining curve is an integral low-degree quadric section

There is a further unconditional filter from the **actual
cubic gap divisibility**, not just the rational point heights.
Set
\[
          U=a\alpha,\qquad V=(a-t)/\alpha .
\]
Both are integers of absolute size \(O(M^3)\), since
\(a/h\) and \((a-t)/m\) are literal cubic cofactors
of size \(O(M^2)\). They satisfy the split smooth quadric
\[
                    UV=a(a-t)
\]
including after projective closure, since \(t\ne0\).
The map to \((a,U,V)\) is birational onto its curve image
(invert with \(\alpha=U/a\) off the already excluded scores).
Its degree can be read on the normalization. Let \(C_t\)
be the total minimum of the orders of zero of \(\alpha\)
and \(a-t\) at their common zeros; let \(C_0\) be the
total minimum of the pole orders of \(\alpha\) and the
zero orders of \(a\) at their common points.
At a pole of \(a\), the pole contribution of the three
coordinates equals its order plus the absolute order
of \(\alpha\). At a finite \(a\) only a zero/pole
of \(\alpha\) contributes, except the respective
cancellations at these corners. Thus the image degree is
\[
                         D_{\rm sh}=e+2d-C_t-C_0 .
\]
If \(D_{\rm sh}\ge6\), a bounded-coefficient generic linear
projection of this affine curve to a plane is birational
and preserves degree, and
[Bombieri--Pila](https://people.maths.ox.ac.uk/pila/Ovals.pdf)
in the integer box of side \(O(M^3)\) gives
\(O_\varepsilon(M^{3/D_{\rm sh}+\varepsilon})\) points
(up to bounded exceptional fibres). This is payable.
Here the integer-coordinate curve is a consequence of
true original integer gaps, not a replacement bound on
points of rational height \(M^3\).

For the affine projection choose its kernel direction
in the projective plane of directions, outside the
bounded-degree exceptional locus. Indeed send distinct
pairs of affine curve points to their difference direction;
the pair variety has dimension two, so a generic direction
has at most finitely many such pairs, or none when the map
is not dominant. The exceptional conditions have bounded
degree by elimination in bounded dimension, so a bounded
coefficient grid gives an integral projection. Its center
at infinity can also avoid the curve; the pullback of a
generic projective line then has exactly the original
degree.

On the quadric, the two ruling ratios can be written
\(\alpha=U/a\) and \(\beta=V/a\), so
\(\alpha\beta=(a-t)/a\).
The two degrees from the normalization sum to
\(D_{\rm sh}\), and the first one is \(d\).
Positive genus requires both at least two.
Thus for \(D_{\rm sh}\le5\) the only possibilities
are rulings of degrees \((2,2),(2,3)\) or \((3,2)\).
Their geometric genus is at most the respective
arithmetic genus \((r-1)(s-1)\), hence one or two.

These conditions are not vacuous or already contradicted
by the two corners. For the genuine marked blocks
\((13,5,18,51),(6,3,4,50)\) at \(t=-124747,\ p=251,\
q=269\) from the leading-score note, set
\[
 J(a)=a^2-2276a+383397,\qquad
                 a\alpha^2+J(a)\alpha+(a-t)=0 .
\]
Both distinct true labels satisfy this curve. Its genus
is one because \(J(a)^2-4a(a-t)\) is a squarefree quartic
(see modulo 5 in the regression). Each virtual corner
has simple cancellation since \(J(0)J(t)\ne0\), and
the actual integer image is the quartic
\(U+V+J(a)=0\) on the same quadric.
This finite example validates the residual class and
both original prime marks, not a superlinear count.

In short: an abundant common-Kummer sector forces a
low-degree **positive-genus** exact carrier on the
actual primitive-gap quadric. A remaining task is a
uniform true-root bound on these integral quartic and
quintic sections, or a weight-preserving way to avoid
the common-Kummer sector. Neither the branch-disjoint
bulk nor the original scalar eighth is proved here.

[Exact local congruence, bidegree, and true elliptic-shell regression](../experiments/check_support_pure_kummer_carrier.js).
