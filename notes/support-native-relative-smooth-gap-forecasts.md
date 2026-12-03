# Support — smooth two-direction gap forecasts, including the native gap norm

This is a second (Bertini and genuine gap-pole) version of
the [implicit gap forecast](support-native-relative-implicit-gap-direction-forecast.md).
It does not impose regular infinity asymptotes. Instead
the proposed actual closing-gap curve \(F(r,t)=0\) is a
smooth geometrically irreducible affine plane curve,
finite of degree at least two over **each** gap
coordinate. All degrees are bounded, the prime is large
relative to these fixed degrees, and the native source is
score-clean with its original nonzero exact carry, positive
weights, and true residue injectivity. The projection
condition is met, for instance, by an irreducible \(F\)
monic in each variable of respective degrees at least two.

As before the forward freeze \(q,q_0,d\) and exceptional
freeze \(q,d_0\) must both read the same actual certificate
from short menus. The outcome is a genuine target-scale
relative \(H,W\) upper (with those menu lengths charged).
No forecast supplier follows just from this theorem.
For example it covers one proposed value of the **native
gap norm \(D=r^2+t^2\)**, not just actual affine slopes.

## 1. Native forecast surface and its potential image

Write \(u,v\) for true closing midpoints. Over the
forecast curve the native surface has the affine conic
\[
 3r u^2-3t v^2+C(r,t)=0,\qquad
 C(r,t)=(r^3-t^3)/4+\kappa(r-t).
 \tag{1}
\]
Require \(C\) not identically zero on \(F\) (exclude the
two possible factors of this particular native cubic
degeneracy). Then its generic conic is geometrically
irreducible. On the chart \(r\ne0\) the family is monic
in \(u\) after dividing by a unit; each affine conic
fibre has dimension one, and the generic component
gives the unique irreducible total surface there.
One can see flatness over the forecast curve by the
monic polynomial in \(u\) over its polynomial ring
in \(v\); no vertical-only component occurs.
The same argument over \(t\ne0\) includes the geometric
boundary where one gap is zero (if needed for a pole).
All counted native target points themselves still have
unit gaps. The surface is geometrically irreducible
on the live open.

The potential map has two-dimensional image. To check it,
fix a generic pair \(r,t\) on the actual forecast curve.
The two midpoint infinity slopes are \(v/u\to\pm\sigma\),
\(\sigma^2=r/t\). Here \(r,t,r+t\ne0\), since an axis or
the anti-diagonal line cannot be the stated forecast.
For the two slopes the potential expression
\((A-B)^2/(A+B)\) has the limits
\[
        L_\pm=\frac{6(r\mp t\sigma)^2}{1+r/t}.
\]
If the image of the whole surface were a curve, these
limits would belong to a fixed finite set: they are values
at infinity places of that one potential curve.
But on the algebraic double cover of the gap curve,
\[
 L_++L_-=12rt,\qquad
 L_--L_+=\frac{24rt(t\sigma)}{r+t}.
\]
If both were constant, \(rt\ne0\) would be constant,
\(t\sigma\) would be a fixed choice of \(\sqrt{rt}\),
and \(r+t\) would be constant. This permits only
finitely many \((r,t)\), a contradiction. This proof
uses two actual native midpoint branches on each generic
geometric fibre, not an independence hypothesis on the
physically selected roots.

As in the
[isotropic nonzero-offset proof](support-native-relative-isotropic-zero-offset-ratio.md),
project the Segre image \([AB:A:B:1]\) from the actual
potential point of \(d_0\). On the complement of its
base fibre the image still has dimension two. The
morphism Bertini theorem over the algebraic closure
gives a generic irreducible target curve in the actual
matrix plane through \(d_0\). A possible separate component
in the base fibre has constant potentials and the
[physical 84 argument](support-native-inert-all-potential-fibres-including-equality.md)
cuts relative \(H\) properly on it. The ambient target
locus before the relative voltage is a curve: for fixed
unit \(r,t\) the nonaffine \(B=M_D(A)\) relation has finite
midpoint fibre, as in Section 1 of the implicit forecast note.
The affine matrix plane is paid separately.
The bounded-degree matrix exception that does not contain
the plane through \(d_0\) follows by the same finite-type
constructibility argument as in Section 4 of the
isotropic note. Bertini here is over the infinite
algebraic closure, not a native finite-field density
assertion.

## 2. See a genuine unmatched source pole on each good curve

Suppose the actual source first gaps satisfy \(j\ne j'\).
Consider the pole \(r=j\) of the original \(q\)-bracket.
The degree-at-least-two finite projection of \(F\) to \(r\)
has a fibre at \(r=j\).

If it has at least two distinct values of \(t\), choose
one \(t_0\ne s'\). The other source now has no denominator
pole at these target points. If it has just one value
\(t_0\), even if \(t_0=s'\), smoothness and the degree
condition force total ramification in \(r\):
\(r-j\) vanishes to order at least two while \(t-t_0\)
has order one on that gap-curve branch. These orders
scale by the same factor upon passage to the actual
nonvertical target curve. Thus a nonzero first-port
residue dominates every other-port pole. This argument
uses finiteness over the entire affine coordinate line,
not a generically finite map that may omit the needed
gap value.

For any such \((j,t_0)\), on at least one component of
the true midpoint conic there are geometric points with
a nonzero residue for the first source. At \(r=j\) the
active factor \(g-h\), times the midpoint numerator,
vanishes only at the prescribed \(u=\pm m\) on a
nonconstant midpoint component. If \(t_0=0\) then
\(h=0\), and \(g\ne0\) also makes the relevant
midpoint factor nonzero, as in the isotropic proof.
If the first source's own other label also appears
(\(t_0=s\)), any unequal denominator orders make one
port dominant with nonzero residue; in the equal-order
case the combined numerator is a nontrivial linear
combination of \(u,v\) with constant shifts. It cannot
vanish identically on every component of the conic:
the two leading directions are distinct. This
chooses a good geometric component without testing an
unobserved condition on the other source. The symmetric
argument uses \(t=s\) for unmatched second gaps.

Both potentials are nonconstant on each midpoint
component used here. If both gaps are nonzero and
their sum is nonzero, they have common quadratic
poles; when their sum is zero, \(A+B\) is constant
and \(A-B\) varies. If one gap is zero, both are
nonconstant quadratics in the free midpoint.
Projection from the fixed \(d_0\) therefore does not
contract these potential curves, since it contracts
only the two Segre rulings (a fixed \(A\) or \(B\)).
A generic matrix in the plane through \(d_0\) meets
each of the finitely many required curves at a good
point of its projected open. This is a pole on the
generic irreducible nonconstant-potential component,
not on a separately inserted fixed-potential fibre.

For the source \(q\) create the finite bad-matrix menu
for **all** relevant choices of \(t_0\) at \(r=j\) and of
\(r_0\) at \(t=s\), before using \(q_0\) to choose among
them. The failures of existence of good geometric
intersections are constructible (eliminate geometric
existence in the bounded-degree equations); their
proper closures in the plane through \(d_0\) have
bounded-degree equations by the same universal-family
argument as in the isotropic note. Thus those matrix
exceptions are genuinely prescribed by \(q,d_0,F\),
not by the other source. After their payment, if either
native source gap differs, at least one actual
relative pole of \(H_q-H_{q_0}\) survives. If both
gaps agree, the native fixed-gap midpoint conic puts
\(q_0\) in a prescribed proper potential curve from
\(q\), already paid by the coefficient-surface method.

Consequently after the same two legal freezes and
matrix payments, all relative levels cut properly;
the cubic, cleared quartic, degree-\(\deg F\) forecast
and cleared relative level of degree at most seven
give \(84\deg F\) actual closing records. The weight
is the original positive relative trace weight.
Nothing here assumes absolute \(H\), an extra
Mellin coordinate, or a re-tagged native exact carry.

For \(F=r^2+t^2-D\), every \(D\ne0\) satisfies the
hypotheses. \(D=0\) has no unit solutions if \(-1\)
is nonsquare in the native field, and otherwise
splits into the two
[already paid zero-offset isotropic ratios](support-native-relative-isotropic-zero-offset-ratio.md).
Thus an actual predicted **small menu of gap norms**
can be used even at zero norm; the reverse menu reads
the actual closing norm from its own four roots.
This is not a deduction that the original excess
has any such short menu.

The [finite test](../experiments/check_support_native_relative_smooth_gap_forecasts.js)
checks the two midpoint infinity identities and genuine
native norm and smooth cubic forecast fibres on pure and
non-pure residue records; the latter use \(r^2+t^3=D\).
It does not assert a fixed nonzero common integer carry
in the finite fixtures, or translate small-prime
displacement directions into this native gap forecast.
The scalar eighth remains open.
