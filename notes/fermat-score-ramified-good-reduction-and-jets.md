# Good elliptic reduction and integral physical jets at score primes

Consider a pure fixed score \(X^3+Y^3+Z^3=L\ne0\),
a genus-one one-place degree-nine chart with rational marked pole \(O\),
and an original primitive cubic section
\[
       \Phi=\alpha s^3+TQ_2(X,Y,Z)+T^2L_1(X,Y,Z)+dT^3 .
\]
Here \(\alpha\ne0\), and \(s=0\) restricts to the tangent at the
prescribed Fermat flex \(F\) on the boundary. The normalized target below
is \(S_1:X^3+Y^3+Z^3=T'^3\), whose boundary \(D\) is smooth
for \(p>3\). The following statements concern any score prime \(p>3\);
no size lower bound for \(p\) is used.

For an actual signed integer triple \(P=(X,Y,Z)\) not all divisible by
\(p\), write \(R=[\bar X:\bar Y:\bar Z:0]\in D\) for its normalized
reductions at \(p\). Then:

* If \(R\ne F\), the normalization elliptic curve \(E\) has good
  reduction over the **original** \(\mathbf Q_p\). In particular this
  holds whenever all three true signed roots are \(p\)-units.
* If, additionally, \(R\) misses the residual boundary support defined
  below, the physical coordinate functions \(X,Y,Z\) have integral
  formal jets at \(P\) in an original minimal smooth parameter. There
  is no jet denominator contribution from this score-scaling prime.
* If \(v_p(L)\not\equiv0\pmod3\), the reduced residual is pure.
  For its \(r=1\) flex-supported branch, the original coefficients
  of \(s^3\) and of at least one monomial of \(Q_2\) are \(p\)-units
  at any true all-unit point. The same conclusion in the non-flex
  sextactic branch requires that the actual \(R\) differ from that
  conic's contact direction.

These are local assertions, not a global jet-height bound.

## 1. Normalized reduction and descent in the twisted target

Let \(e=v_p(L)>0\) and choose \(\theta^3=L\). After adjoining \(\theta\)
the original generic target maps to \(S_1\) by \(T'=\theta T\).
The actual point becomes \([X:Y:Z:\theta]\); original primitivity
at \(p\) gives its special reduction \(R\) as above.
Take the normalized section
\[
 \Phi^\natural=
 \alpha\theta^3s^3+T'\theta^2Q_2+(T')^2\theta L_1+d(T')^3,
 \qquad
 \widetilde\Phi=\Phi^\natural/(\text{its local content}).
\]
Its image closure is the flat section of the good target \(S_1\)
given by the primitive \(\widetilde\Phi\): the reduction is not a
multiple of the cubic score equation, since the term of \(T'\)-degree
zero, if present, is a multiple of \(s^3\), not of the Fermat
cubic. If that term vanishes, the score cubic is still not a
factor because it is integral and is not divisible by \(T'\).
If the leading coefficient of \(\widetilde\Phi\) is a unit,
its special boundary is supported at \(F\) only. Thus \(R\ne F\)
forces positive depth \(A\) of this coefficient. Write
\[
        \overline{\widetilde\Phi}=(T')^r B,\qquad
        1\le r\le3,\qquad B|_D\ne0.
\]
The support in question is the reduced support of \(B|_D\);
for \(r=3\) it is empty. In fact the leading coefficient has
finite valuation, because \(\alpha\ne0\) in characteristic zero.

Choose a finite Galois extension containing \(\theta\) that admits
the pointed stable-map model, and its regular semistable resolution.
The original points, image, and pointed map are rational over
\(\mathbf Q_p\); after normalization the Galois action on the target
is twisted by the diagonal automorphism \(T'\mapsto\zeta T'\)
for some \(\zeta^3=1\). In particular this twist fixes \(D\)
**pointwise**. The generic equivariant pointed isomorphisms extend
uniquely by the proper diagonal of stable maps; after composing
with this target automorphism they compare two maps to the same
model. Uniqueness gives the cocycle. This is the same proper Isom
argument as in
[pointed good-reduction descent](elliptic-normalization-good-reduction-descent.md),
but not the same (untwisted) action on the ambient surface.

The pushforward of the special map cycle contains \(rD\). Since
a rational curve cannot dominate \(D\), there is one smooth genus-one
source component \(E_D\) of degree \(r\) over \(D\), and the dual
graph of the regular semistable source is a tree. Forgetting the
map and stabilizing gives the smooth \(E_D\), with the projection
of the mark as origin. Inertia fixes this origin and commutes
with \(E_D\to D\) even under the twisted action, because the twist
is the identity on \(D\). After specifying an origin on \(D\)
this map is an isogeny, with \(r\le3<p\). A pointed automorphism
commuting with an isogeny differs from the identity by a morphism
to a finite kernel, hence is the identity. Equivariant torsion
specialization and Néron–Ogg–Shafarevich now give good reduction
over the original field, exactly as in the linked descent theorem.
Thus ramification of the *target change* does not leave an inertial
twist on this elliptic component.

In particular a bad reduction prime \(p>3\) dividing \(L\) must,
for every actual point of this chart, divide both \(s(P)\) and a
third-coordinate linear form vanishing at \(F\). Indeed if not all
coordinates are divisible by \(p\), bad reduction forces \(R=F\);
if all are divisible the two congruences hold anyway. When
\(F=[1:-1:0]\), the latter form is \(Z\).
Also whenever \(R\ne F\), over the geometric residue field the
\(j\)-invariant of \(E_D\) is one of
\[
                          0,\quad 54000,\quad -12288000 .
\]
For clarity this follows by viewing \(E_D\) as a quotient of \(D\)
by the dual isogeny. For a model \(y^2=x^3+b_0\) of \(D\), one
2-torsion point has \(x=r_0\), \(r_0^3=-b_0\), and its quotient
has coefficients \((-15r_0^2,22b_0)\). For 3-torsion the pair
with \(x=r_0\) has either \(r_0=0\) (quotient still \(j=0\)) or
\(r_0^3=-4b_0\) (quotient \((-30r_0^2,253b_0)\)). Substitution
in the short Weierstrass \(j\) formula proves the menu, including
possible coincidences after reduction.

## 2. True boundary valuation and absence of bad jet factors

Work on the regular source over an admissible extended DVR,
with uniformizer \(\pi\), ramification index \(E_{\rm ram}\), and
orders in the original normalization \(v_p(p)=1\) unless an
integral \(\pi\)-order is specified. The divisor of \(T'\) on the
source has horizontal part \(9\bar O\). For its vertical coefficient
\(a_{E_D}\) in \(\pi\)-orders, the Cartier computation in
[leading-drop tail depth, §1](fermat-leading-drop-adelic-tail-depth.md)
gives
\[
          r a_{E_D}=E_{\rm ram} A .
\]
The same proof applies: on the flat image intersect with \(T'=0\),
where the restricted section is the leading coefficient times
\(s^3\); the original score of the good normalized target is
now one. Other vertical boundary components push to points.

Assume \(R\ne F\) and \(B(R)\ne0\). The actual section \(P\)
specializes either to \(E_D\) or to a contracted branch over a
point \(x\in E_D\) with image \(R\). No nonconstant component
other than \(E_D\) can meet a branch over this \(x\): along the
first such component its node would map to \(R\); its image is
a residual curve and would force \(B(R)=0\). This also verifies
the assertion about the projected point \(x\) if \(P\) initially
maps to a contracted branch.

Let \(\mathcal E\) denote the smooth pointed stabilization
and \(f:\mathcal C\to\mathcal E\) the proper birational
stabilization of the regular source. The pulled-back target
hyperplane line bundle is
\[
    f^*\mathcal O_{\mathcal E}(9\bar O)
                   \otimes\mathcal O_{\mathcal C}\Big(\sum_i b_iE_i\Big),
           \qquad b_{E_D}=0
\]
after a common vertical rescaling. This follows from generic
agreement of the two line bundles and regularity of the source;
their ratio has a vertical divisor. On any subtree over \(x\),
all its hyperplane degrees are zero. Intersecting the displayed
line bundle with each outward sub-subtree gives
\(0=b_{\rm parent}-b_{\rm child}\): the pullback term has zero
degree on contracted components and the internal vertical
intersections cancel against the reduced principal fibre.
Starting at \(b_{E_D}=0\) proves every such vertical twist
coefficient is zero. The integral sections therefore descend
over the smooth model near \(x\), and have no common zero there.
Equivalently they are the primitive stabilized sections in
\(H^0(\mathcal E,\mathcal O(9\bar O))\) with unit common
base factor near \(x\). To see descent directly, on this open
set the line bundle is the pullback and \(f_*\mathcal O_{\mathcal C}
=\mathcal O_{\mathcal E}\) by normality; generation upstairs implies
generation downstairs.

Write these sections as \(\mathsf X,\mathsf Y,\mathsf Z,c\sigma\),
where \(\sigma\) is the canonical section of
\(\mathcal O_{\mathcal E}(9\bar O)\) with divisor \(9\bar O\),
and \(c\) is a constant. The generic \(T'\)-section has divisor
\(9O\), so this equality holds identically, and the vertical
order along \(E_D\) gives
\[
                           v_p(c)=A/r .
\]
Here \(\sigma\) is a unit near \(x\). Indeed the marked pole maps
to \(F\); the branch containing the mark maps into the boundary
along its positive-order path, all its components other than
\(E_D\) being contracted there. Thus the projected mark on \(E_D\)
maps to \(F\), whereas \(R\ne F\). One can also see this by the
connected positive-order subtree and the constancy of each
contracted boundary component.

Choose any coordinate among \(X,Y,Z\) that is a \(p\)-unit at
the true \(P\). On the smooth-model neighborhood of \(x\), its
stabilized homogeneous section is a unit at \(x\): the
nonvanishing sections give the same projective-special image
\(R\). Consequently the target ratio of \(T'\) to that coordinate
has valuation \(A/r\) at \(P\). In the original physical
coordinates this ratio is \(\theta/X\), \(\theta/Y\), or \(\theta/Z\),
so its actual valuation is \(e/3\). Hence
\[
                               A/r=e/3 .                    \tag{1}
\]
Equivalently, the true boundary order \(a_{E_D}/E_{\rm ram}\)
is exactly \(e/3\) here. This avoids assuming that the
particular coordinate \(s\) is a unit at \(R\).

The physical affine functions are
\[
       \frac{\theta}{c}\,\frac{\mathsf X}{\sigma},\qquad
       \frac{\theta}{c}\,\frac{\mathsf Y}{\sigma},\qquad
       \frac{\theta}{c}\,\frac{\mathsf Z}{\sigma}.
\]
By (1) the scalar \(\theta/c\) is a unit, and the functions are
integral in the smooth local ring around the stabilized residue
of \(P\). Expand in an original integral smooth parameter at the
rational point \(P\) on the good model over \(\mathbf Q_p\).
Over the extended field the expansion is integral, hence its
original coefficients in \(\mathbf Q_p\) are integral as well.
The original good model base-changes to this smooth elliptic
model by uniqueness. If invariant-time coordinates are used
instead, changing a formal smooth parameter to time and back
loses at most factorials of the fixed jet order: the invariant
differential has integral coefficients with unit constant
term, integration divides only by the order, and inversion
of a series with unit linear term is integral over that
factorial localization. Thus no loss at primes larger than the
jet order. At a contact direction \(B(R)=0\), this argument
does not assert the same fact.

## 3. Exact original coefficients when the normalized residual is pure

Put
\[
   a=v_p(\alpha),\quad b=v_p(\operatorname{cont}Q_2),\quad
   c_1=v_p(\operatorname{cont}L_1),\quad d_1=v_p(d),
\]
allowing \(+\infty\) for a zero lower term. Original primitivity
means \(\min(a,b,c_1,d_1)=0\).
The valuation of the normalizing content is
\[
          m=\min(a+e,\ b+2e/3,\ c_1+e/3,\ d_1),\qquad
          A=a+e-m .                                       \tag{2}
\]
If \(3\nmid e\) and \(R\ne F\), the first entry strictly exceeds
\(m\), and the other three have distinct fractional parts whenever
finite. Exactly one is minimal, giving the pure residual
\((T')^r B_{3-r}(X,Y,Z)\). This is not a statement about general
leading drops. If \(R\) misses its boundary support, (1) and (2)
give
\[
              a=b\ (r=1),\qquad
              a=c_1\ (r=2),\qquad
              a=d_1\ (r=3).
\]
In the first case the strict lower-term comparisons are
\(c_1>b+e/3\) and \(d_1>b+2e/3\). Thus primitivity forces
\(a=b=0\). In the second case \(d_1>c_1+e/3\) and
\(b>c_1-e/3\); one cannot in general conclude \(a=0\), since
\(b\) may be the unique original unit. This is why the unit
refinement is stated only for \(r=1\).

By the
[pure reduced residual menu](fermat-pure-reduced-residual-flex-sextactic-menu.md),
\(r=2\) has only flex boundary support, and the flex-supported
\(r=1\) branch also misses any true all-unit direction. The
other \(r=1\) branch may meet a true all-unit sextactic direction.
Here the actual point reduces **onto the boundary** of the normalized
target; the score-unit residue-cube conclusion of that linked
note does not apply to this ramified setting.
