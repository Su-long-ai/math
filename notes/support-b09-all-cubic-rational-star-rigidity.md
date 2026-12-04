# All-cubic rational-head star concentration via rigid cubic-surface sections

**Proved in the rational-head same-curve subclass, for every fixed
cubic and all sufficiently large good native primes.** Keep the
original marked fixed-double-anchor private C4 panel. If the
selected true star curve is birational to its actual variable head
and has bounded-degree rational witness coordinates, then outside
\(O_D(n)\) actual anchor pairs its original crossed
\(H_1/H_2\) has a private simple mixed divisor on the same curve
squared. This yields the **fixed-character** complete one-curve
\(S_4^4\ll_D p^3\) bound and the original diffuse positive
product-weight transfer with full-support holes. The proof also
replaces the earlier separate pure-inert/split CM classifications.
It does not supply measure concentration on such a rational
branch, a bridge for head covers of degree \(>1\), or
cross-curve block coherence. The unrestricted eighth remains OPEN.

## 1. Literal geometry and true role assumptions

Use the original
[crossed fixed-left-anchor phase](https://github.com/Su-long-ai/math/blob/736c8509ab0de7943266b04913fa92a4612789a1/notes/support-b09-crossed-star-target-image-rigidity.md).
Depress and divide the leading coefficient of the fixed polynomial
over its original good native field, so \(f(z)=z^3+\kappa z\),
\(Q(z,w)=z^2+zw+w^2+\kappa\).
The field coordinates preserve the actual root/score dictionary.
For the fixed true anchors \(r,s\), let
\[
 K=s-r,\quad g=f(s)-f(r),\quad q=g/K^2=Q(r,s)/K .
\]
These are nonzero on the old score-private chart. For each anchor
\(c\), the real affine witness lane on the concentrated chart is
a pair of rational functions \(d_c(x)=(U_c(x),V_c(x))\) of
bounded degree at most \(D\) over \(\mathbf F_p\), at the
original \(p\mid t\), with
\[
 f(U_c(x))-f(V_c(x))=\epsilon[f(x)-f(c)],\qquad \epsilon=\pm1 .       \tag{1}
\]
The same physical orientation is used on the two lanes; this
identity concerns their native reductions, not a change in the
nonzero true exact increment. Both raw functions on each lane
may be assumed nonconstant: otherwise injectivity of the actual
raw dictionary forces one fixed physical witness root in all
rows, which precludes two private rows for that anchor.

After the two actual separate vertical units the crossed field
phase is
\[
 R(x,y)=-S_{r,s}(x,y)\,
 \frac{\phi(d_s(x),d_r(y))}{\phi(d_r(x),d_s(y))}.
\]
The literal source factor has a simple mixed zero on
\[
 \Gamma:\quad Q(x,y)=q(y-x),\qquad f(y)-f(x)=q(y-x)^2.              \tag{2}
\]
The other source determinants do not contain this conic by the
explicit source expansion: its infinity slopes are the two
primitive slopes, where the other leading ordinary form
\(xy(y-x)\) is nonzero. Its switched conjugate can intersect it
only at \(x=y\) and a critical point. Exclude \(q^2=\kappa\):
that conic-degeneration condition gives at most two \(q\)'s, and
for fixed \(r,q\), \(Q(r,s)=q(s-r)\) is quadratic in \(s\).
So it contributes only \(O(n)\) original anchor pairs.
Off it, \(\Gamma\) is nonsingular and absolutely irreducible.

## 2. Bounded rational witness sections form finitely many families over an anchor

This is the key input making a parameter degeneration legitimate.
For a fixed geometric anchor \(c\), projectively close (1) as
the cubic surface in \([U:V:x:W]\)
\[
 U^3-V^3-\epsilon x^3+
     \kappa(U-V-\epsilon x)W^2+\epsilon f(c)W^3=0.                 \tag{3}
\]
It is smooth outside a uniformly bounded \(c\)-list.
There are no singularities at infinity in good characteristic
\(>3\), and in the affine chart a singular point requires all
three cubic derivatives to vanish, so only finitely many
\(f(c)\)'s and then \(c\)'s are possible.

On the smooth surface the \(x/W\)-pencil has three simple base
points on \(x=W=0\). In the chart \(V=1\) at those points \(U\) is
solved by a nonzero derivative and \(x,W\) are local parameters.
Blow up the three points to get an actual fibration
\(Y_c\to\mathbf P^1_x\) of fibre class
\(F=H-E_1-E_2-E_3\).
Adjunction for the cubic and the blow-up formula give
\(K_{Y_c}=-H+\sum E_i=-F\).
Each rational solution \((U,V)\) in (1) extends, by properness
over the smooth parameter line, to a section \(\Sigma\) of
this fibration. The section is a smooth rational curve with
\(F\cdot\Sigma=1\) and hence
\[
                  -2=(K_{Y_c}+\Sigma)\cdot\Sigma=-1+\Sigma^2.
\]
So \(\Sigma^2=-1\). In particular these sections are rigid:
their normal bundle on \(\mathbf P^1\) has degree \(-1\);
equivalently distinct members of an algebraic family would
be algebraically equivalent and have nonnegative mutual
intersection, contradicting this self-intersection. This
applies to the pure case as well as to \(\kappa\ne0\);
no uniform elliptic Mordell–Weil classification is needed.

For exact finiteness and the later boundary exclusions,
parameterize each raw witness rational function by its
coprime numerator and monic denominator, with fixed actual
degrees \(\le D\), and clear denominators in (1).
The equations and open flags (including degree and coprimality)
have bounded complexity in the coefficients and \(c\).
The geometric fibres over every smooth \(c\) are
zero-dimensional by rigidity: a positive-dimensional coefficient
component would give a family of distinct sections, after
shrinking to its flat locus. Therefore these fibres have
\(O_D(1)\) points by degree. The degree-bounded parameter locus
consists of finitely many horizontal curve families and isolated
points over the smooth anchor line. On projective
normalizations of the horizontal families the map to the
anchor line is finite. Outside a bounded anchor set, every
specialization of any such family remains in its prescribed
affine coefficient chart with leading coefficients and
coprimality intact: the excluded boundary is finite in each
family, and its degree is bounded by the defining open
conditions. This uniform assertion is about the family of
allowed charts, not about assuming arbitrary coefficients
specialize regularly.

## 3. Head and ordinary target equations

On \(\Gamma\) put \(X=x+q,\ Y=y-q\). Then
\(X^2+XY+Y^2=q^2-\kappa\). As in the
[pure mixed-conic argument](https://github.com/Su-long-ai/math/blob/83604fadc6a97842da7c4607a176f7ebcad59dcf/notes/support-b09-pure-rational-star-concentrated-character.md),
the two coordinate involutions permute \(X,Y,-X-Y\).
Thus their common rational field is generated by
\[
 g_q(x)=(x+q)^3-(q^2-\kappa)(x+q)
       =(y-q)^3-(q^2-\kappa)(y-q)
\]
on the respective axes. In particular, a target head
coincidence identically on \(\Gamma\) makes the nonconstant
rational head score \(f(U_r(x))\) descend to the corresponding
shifted cubic field (use the opposite sign of \(q\) when the
row/column roles are exchanged). This determines \(q\) from
this one genuine section: at \(x=\infty\), any rational
function of \(g_q\) has a first pole term \(a x^m\) or first
nonconstant bounded term \(a x^{-m}\), \(m>0\) a multiple
of three. The next coefficient is respectively
\(m q a\) or \(-m q a\), since the next base Laurent term
changes the raw exponent by at least three. For \(p\) above
the fixed degree bound the coefficient of \(q\) is nonzero.
By §2 there are only boundedly many head functions for
each original \(r\); for any resulting \(q\) at most two \(s\)'s.
So both possible target head identities cost \(O_D(n)\)
native pairs, with no assumption on Fermat sections.

A normalized ordinary target cofactor is
\(\epsilon[f(x)-f(c)]/(U_c-V_c)^2\).
Exclude anchors \(c\) with \(f(c)\) a critical value
(a bounded set). Its finite odd-order divisor places are
exactly the three roots of \(f(x)-f(c)\), regardless of the
witness gap. If it descended to \(g_q\), over a finite
unramified value with odd order it would contribute an
entire three-point fibre, and over a finite critical value
only the simple companion can have odd order.
There are only two finite critical values of \(g_q\).
So the three odd places must form one full unramified fibre.
This is impossible, as that fibre cubic has quadratic
coefficient \(3q\ne0\), whereas \(f(x)-f(c)\) has none.
This excludes either ordinary target identity.

## 4. The target switch identities do not dominate the two true anchors

We claim each of the two possible literal target-switch equations
in the crossed ratio defines a proper projected locus in
\((r,s)\) for the degree-bounded families. It suffices to
exclude dominance. The identity is algebraic of bounded
complexity: clear the rational witness denominators and
reduce the switch polynomial modulo the monic-in-\(y\)
conic (2). On its live chart this is exactly vanishing of
the finitely many polynomial coefficients of the remainder.
It does not pretend the two witness families are independent
physical samples.

Suppose a dominating component existed. Freeze a geometric
generic \(r\) and one allowed \(r\)-section, which is fixed
over an algebraic closure of its coefficient field (only
finitely many choices by §2). Then \(s\) varies on a
horizontal parameter curve of \(s\)-sections. Specialize
\(s\to r\) at a place on its proper normalization. The
generic \(r\) avoids all boundaries in §2; thus the
limiting \(s\)-section is still a valid affine rational
section with the same degrees and nonconstant required
coordinates. This also guarantees stable leading terms
as its variable tends to infinity. If we assumed an
identity on the whole conic, it must hold at this place
and on either branch over it.

As \(s\to r\), \(q=Q(r,s)/(s-r)\) has a pole, because
\(Q(r,r)=f'(r)\ne0\). Keep \(x\) algebraically
transcendental of order zero. The conic equation divided
after setting \(Y=y/q\) has leading \(Y^2-Y=0\),
so on one genuine branch
\[
                               y\sim q .
\]
Thus in either target switch one witness chord is
evaluated at a variable tending to infinity, and the other
is a fixed finite generic chord. The latter either is
the fixed \(r\)-section at \(x\) or specializes to the
regular \(s\)-section at \(x\); both raw coordinates are
nonconstant in \(x\), and their exact reduced score is
a nonzero function there.

We use only the literal switch
\[
 B=(Z-A)Q(W,B_0)-(W-B_0)Q(Z,A)
\]
for the large pair \((Z,W)\), finite pair \((A,B_0)\).
Its vanishing is symmetric after exchanging these two
pairs (the determinant changes sign).
The large-pair score has growth \(\epsilon y^3\) by (1).
All possibilities are as follows.

* If both raw coordinates grow with nonparallel leading
  coefficients, they have the same pole order, and the
  first switch term is \(ZW(W-Z)\) of that full cubic
  order, nonzero. Indeed a higher unequal-order pole
  could not cancel in their score; if one order-one
  coordinate is bounded, use the third case instead.
* If both grow with the same leading coefficient, the
  common pole order is \(d\ge2\): at \(d=1\) their
  leading cubic difference would vanish rather than
  yield \(\epsilon y^3\).
  Between center \(N=(Z+W)/2\) and gap \(\delta=Z-W\),
  their exact score factor gives
  \(\delta=O(y^{3-2d})\). The switch at \(\delta=0\)
  has leading term \(2(B_0-A)N^2\), of order
  \(y^{2d}\) with \(B_0-A\) a nonzero fixed function.
  The gap corrections have order at most \(y^3\),
  strictly smaller. Hence no vanishing.
* If one coordinate grows and the other is bounded,
  its pole order must be one. The order-two switch
  coefficient is the difference between the bounded
  coordinate's limiting constant and the corresponding
  finite-pair coordinate (up to a nonzero growing
  leading coefficient and sign). The bounded
  coordinate's limit is independent of the fixed
  variable \(x\); that finite-pair coordinate is a
  nonconstant function of \(x\). This coefficient
  is nonzero.

All leading terms persist under the prescribed specialization
because the two real section charts have stable coefficients
and leading degrees by §2. The parallel versus primitive
distinction in the second case cannot change by specialization:
when growth has common degree \(d>1\) the leading ratio is
a cube root of unity throughout the family; when \(d=1\)
the leading cubic score is the same nonzero \(\epsilon\).
This contradicts a dominant switch identity. It applies
separately to the two switched witness comparisons, so
there is no overlooked order-two Kummer cancellation.

The bounded algebraic projection is therefore proper in
the two anchor coordinates. Its closure has bounded degree
(elimination from the bounded-degree coefficient equations,
or the usual degree bound for linear projection).
Slicing a proper plane set on the native injective anchor
dictionary gives \(O_D(n)\) actual pairs, including boundedly
many vertical exceptional slices. Combine these with the
ordinary/head/critical-anchor exclusions. No all-\(s\) target
family has been frozen without the preceding rigidity proof.

## 5. Original signed consequence in a supplied concentrated block

Outside this anchor menu none of the target factors modifies
the simple mixed conic divisor of the literal \(R\).
For generic fixed \(x\) it supplies a simple private
\(y\)-point, avoiding bounded horizontal exceptions.
A competing row \(x'\) can hit that point in any other
literal zero/pole factor for only \(O_D(1)\) choices, by
the bounded rational degrees. For every fixed nonprincipal
character the corresponding complete \(y\)-curve row
correlations are \(O_D(\sqrt p)\) by the same
[normalized-curve Artin bound](https://www.normalesup.org/~tibouchi/papers/welldistributed.pdf#page=8).
Thus the full same-curve matrix has \(S_4^4\ll_D p^3\)
before physical compression. True row/column restrictions
and separate endpoint unit rotations preserve the upper.

On the actual fixed anchors, true stars already certify
both cross edges independently per row.
The old full-original witness pools and shadow cuts remove
only \(M^{o(1)}\) conflicting second rows per star, as in
[the original same-curve weight ledger](https://github.com/Su-long-ai/math/blob/83604fadc6a97842da7c4607a176f7ebcad59dcf/notes/support-b09-pure-rational-star-concentrated-character.md#5-fixed-character-on-the-actual-same-curve-signed-roster).
For old physical product weight \(w_xw_y\), setup uses
\(w_x\) as the original two edge weights at that star.
The removed weight is \(M^{o(1)}w_{\max}\sum w_x\),
and the remaining original fixed-character signed
quadratic form is \(O_D(p^{3/4}w_{\max}\sum w_x)\)
plus that removal. This is a genuine \(p^{-1/4+o(1)}\)
normalized gain when the actual one-curve roster has
diffuse mass \((\sum w_x)/w_{\max}\asymp p\).
No arbitrary extra per-box mask or an inter-curve
character comparison is justified.

The exceptional native anchor pairs contribute at most
\(M^{o(1)}n^3\) true boxes at one original \(p,t\);
this is negligible versus the high C4 lower for
\(U>n^{7/4+\eta}\) if the rational same-curve mass is
actually supplied. Lack of such a supplier is unchanged.

[Nonpure exact field regression](https://github.com/Su-long-ai/math/blob/8a80ddb0e581eefdb5ff35d9971b39df5178b7ef/experiments/check_support_b09_noncubic_rational_star_family.js):
65512 actual field evaluations of elliptic multiples of the
tautological rational section, over eight good primes and
three nonzero depressed coefficients, including 576 nonconstant
sampled charts and 198 crossed private field pairs. It does
not stand in for the geometric dominance proof or for a
true integer counterexample.

## 6. Finite rational-chart unions: the inter-chart blocks need no new theorem

Neither the cofactor/head argument nor the switch degeneration
required that the rational \(x\)-chart and rational \(y\)-chart
be the same. In each target phase there is one allowed
bounded-degree \(r\)-section from one chart and one allowed
\(s\)-section from the other. Section 4 already treats the
entire product of these bounded-degree section parameter
spaces, including both orders, when projecting the exceptional
anchor pairs. Irreducibility and the source mixed divisor
depend only on the original two anchors and the variable
heads. Thus every **rational-to-rational** block has the
same fixed-character \(S_4^4\) bound, even when the two
true sides are different rational witness charts.

By §2 there are only \(J=O_D(1)\) possible full rational
star charts for fixed good \(r,s\), since each combines
two of their rigid finite witness sections. Assign an
actual star occurring on more than one chart to one
chart only. Do not alter its true original weight.
For original star weight vectors \(w^{(a)}\) on these
disjoint parts, the fixed-character sum on their whole union
is bounded before the genuine full-pool deletions by
\[
 O_D(p^{3/4})\left(\sum_{a\le J}\|w^{(a)}\|_2\right)^2
 \ll_D p^{3/4}\sum_a\|w^{(a)}\|_2^2 .
\]
All true cross-chart boxes here still use one old anchor pair
and the same \((p,t)\). The old full-pool conflict estimate
is on these true rows themselves and needs no completion
outside their union. Thus the previous weighted gain works
on any supplied diffuse union of the bounded-degree
rational charts, not just on a selected single chart.
Blocks involving a chart whose head projection has degree
greater than one remain outside this argument.
