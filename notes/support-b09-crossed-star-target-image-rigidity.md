# Crossed true double-anchor stars: three relative references and the pure target-image obstruction

**Local result.** In the original true double-anchor crossed
\(H_1/H_2\) panel, three eligible complete physical reference stars
and two prescribed relative field values give a bounded-complexity
full-space receiver of dimension at most one. For all but \(O(1)\)
candidate head residues, there are only \(O(1)\) complete
**algebraic** target pairs at that head. This uses both literal
crossed phases; the pure \(f=x^3\) case is not left to a generic
\(j\)-invariant argument. True candidates at a fixed actual head
were already divisor-thin, so this supplies geometry, not a
standalone extra power in the original weighted C4 count.

## 1. Preserve the exact original crossed phase

Use the original literal phase of the [all-prime B09
theorem](https://github.com/Su-long-ai/math/blob/4b2d4a7b012c1b126b2217c822dd206d030f794a/notes/b09-all-prime-irreducible-residue-curve.md)
and the true fixed-double-anchor two-star panel. Let \(r,s\) be the
two fixed **left** anchor roots, with left variable renamed if
orienting in the opposite convention. Each real star has a right
root \(x\) and two actual witness chords \(d_r(x),d_s(x)\)
(consistent physical orientation left to right), satisfying the
two original exact levels with the **same** switched increment.
The other true star uses \(y,e_r,e_s\).
Keep the original p-mark, so \(p\mid t\); the exact nonzero score
difference of the two target chords within a right star is the
fixed anchor score difference. Its residue \(g\) is nonzero by
the original native score injection. No new mark on \(g\) is asserted.

The literal \(H_1/H_2\), after its two genuine vertical gauges
(each dependent on only one complete star), is
\[
 -\, S_{r,s}(x,y)\,\frac{\phi(d_s(x),e_r)}{\phi(d_r(x),e_s)},\qquad
 S_{r,s}(x,y)=
       \frac{\phi((x,s),(y,r))}{\phi((x,r),(y,s))}.                  \tag{1}
\]
For fixed left anchors the source ratio is originally
\(\phi((r,y),(s,x))/\phi((r,x),(s,y))\); reversing both raw
chords in each phase gives two opposite head-difference signs
and then antisymmetry, leaving \(S_{r,s}\) exactly. The target
minus sign is the swap of the two genuine phase arguments.
Both disappear only in the stated relative order; this is not
a reassociation of a closed word or a new pair of samples.

Explicitly put \(J=y-x,\ K=s-r,\ A=x+y,\ B=r+s\) and
\[
 F=A^2+AB+2\kappa-2rs,\qquad G=2xy-AB-B^2-2\kappa .
\]
Writing \(Q(u,v)=u^2+uv+v^2+\kappa\), expansion of the two
ordinary determinants gives their difference \(-KF\) and sum
\(JG\). The head factor cancels and the two switched determinants
are \(JQ(r,s)\mp KQ(x,y)\). Hence
\[
 S_{r,s}(x,y)=
 \frac{JG-KF}{JG+KF}
 \cdot\frac{JQ(r,s)-KQ(x,y)}{JQ(r,s)+KQ(x,y)}.                    \tag{2}
\]
This also gives a true geometric private divisor on the unrestricted
star surface. At generic fixed \(x\), the numerator switch
\(JQ(r,s)-KQ(x,y)\) has simple \(y\)-roots. The two switches
can meet only at \(x=y\) and a derivative-critical value.
Neither ordinary determinant shares a component with this
conic: the switch's leading locus at infinity has the two
primitive slopes, but the ordinary leading form \(xy(y-x)\)
is nonzero on both (including the reducible-conic case).
Thus only boundedly many \(x\)'s fail this simple-divisor test.
At a chosen nonexceptional \(y\) root, a second source row
violates privacy for only \(O(1)\) candidate roots \(x'\)
before the actual score lift (explicit quadratic cuts at fixed
\(y\), excluding finitely many \(r,s\) hits). On the ambient
star at this \(y\) the two target score cubics are independent
geometric axes, so their literal factors are generically
units along the source private divisor. This is genuine
ambient Kummer non-power, not a character estimate on a
hand-picked integer subset of the surface.

## 2. Birational two-ratio images on one original directed target-score curve

Let \(C_D:d(u,v)=D\ne0\), \(d=f(u)-f(v)\),
\(f(u)=u^3+\kappa u\). Work over the geometric field with good
\(p>8\) or characteristic zero. In this subsection \(D\) is
variable and only boundedly many values may be excluded.
Fix three genuine directed source chords \(a_i=(x_i,y_i)\);
assume their head scores are distinct regular values of \(f\),
their endpoints derivative-regular, and their chord gaps and
scores nonzero. For each \(i\) denote by \(U_i,O_i,P_i\) the
finite geometric head-zero divisor, ordinary-zero divisor, and
switch-pole divisor of the same literal \(\phi(a_i,\cdot)\).
Their generic degrees are
\[
                      \deg U_i=9,\quad \deg O_i=4,\quad \deg P_i=8.
                                                                    \tag{3}
\]
Here \(U_i\) is \(f(u)=f(x_i)\), with three distinct \(u\)'s
and three \(v\)'s over each, after bounded singular-score exclusions.
For \(O_i\) put \(k_i=d(a_i)/(x_i-y_i)^2\ne0\). Its equation is
\(Q(u,v)=k_i(u-v)\), so \((u-v)^2=D/k_i\) and then the midpoint
is quadratic. Same \(k_i\) gives exactly the same ordinary divisor.

For \(P_i\) the switch divisor is the fibre product of the two
degree-two maps
\[
 Q(u,x_i)/(u-x_i)=Q(v,y_i)/(v-y_i).
\]
Their branch pairs have different means, so the divisor is
absolutely irreducible. They are unramified at both simple
poles, and the four places above common parameter infinity
are \((\infty,\infty),(\infty,y_i),(x_i,\infty),(x_i,y_i)\).
At the first \(d(u,v)\) has pole order two, since the raw gap
tends a nonzero constant; at the next two it has pole order
three. Thus the score function on this divisor has degree eight
and is separable. Over generic \(D\) the eight finite
intersections are simple. Distinct actual source chords have
distinct switch cubics, from their two quadratic coefficients
after the common cubic leading form. All sets in (3) for all
three sources are disjoint away from the described equal \(k_i\)
ordinary divisors and generic bounded exclusions: non-identical
plane factor curves meet only finitely (the head lines and
ordinary conics cannot be switch components).
Do not assume true target chords are independent merely because
the geometric cubic fibre is integral.

Let \(P_0\) be the parallel infinite point \([1:1:0]\) of the
smooth score cubic, and \(H\) its plane hyperplane class.
The line \(u=v\) shows that \(P_0\) is a flex, so \(H\sim3P_0\).
The head divisor has class \(3H\sim9P_0\) (no intersection at
infinity). The ordinary conic has its other two intersections at
the primitive infinite points, so \(O_i\sim2H-(H-P_0)\sim4P_0\).
The switch cubic has its one remaining intersection at \(P_0\)
and therefore \(P_i\sim3H-P_0\sim8P_0\).
The literal phases have equal orders at all three infinite
branches (pole order three at \(P_0\), one at each primitive
branch). So there is no infinity divisor in their ratios.

Consider \(F_2=\phi(a_1,\cdot)/\phi(a_2,\cdot)\) and
\(F_3=\phi(a_1,\cdot)/\phi(a_3,\cdot)\).
For the common zero and common pole divisors of that pair,
the degree pair is \((13,8),(9,8)\), or \((13,12)\):
common zeros are \(U_1+O_1\), with \(O_1\) removed if it
cancels in either ratio; common poles are \(P_1\), plus the
shared \(O_2=O_3\) only when this ordinary divisor differs from
\(O_1\). Both divisors have class equal to their degree times
\(P_0\), by the calculation above.
If the map to the two-ratio image had degree \(m>1\), the
common divisor of zeros (taking the pointwise minimum of
positive orders) and similarly the poles would each pull back
from the image normalization. Their degrees would thus both
be multiples of \(m\). All three degree pairs are coprime:
**the original two-ratio map is birational onto its image**.
This also proves that if two such images are related by
nonzero coordinate scalings, the induced isomorphism of score
curves sends \(P_0\) to its counterpart. Indeed the two shared
divisors are invariant under those scalings; their degrees
must agree, so both coprime multiples of the difference of the
two flex classes vanish. A degree-one point class distinguishes
each point on a smooth genus-one curve.

## 3. No persistent alignment of the two crossed target axes

Fix three original physical star rows satisfying the preceding
head/endpoint flags on **both** witness sides. They need not
have distinct normalized cofactors. Fix two new relative values
of crossed \(H_1/H_2\) with respect to the first row, and let the
new actual head \(y\) vary. At a fixed live head, (1) gives two
scaled relative comparisons: one true target chord \(e_r\) on
score \(D\) and one \(e_s\) on score \(D+g\). The scaling
coefficients include the literal \(S_{r,s}\) and vertical
row units; they are simply field constants once \(y\) is fixed.
If the two irreducible torus images just proved birational
are distinct, their intersection is bounded by degree, and
each point has bounded algebraic target lifts. If they coincide,
their normalized score cubics are isomorphic sending \(P_0\)
to \(P_0'\).

For \(\kappa\ne0\), the score cubic has
\[
 j(C_D)=-4096\kappa^6/[D^2(16\kappa^3+27D^2)] .
\]
For example take raw gap \(r_0\) and total \(s_0\):
\(3s_0^2=4D/r_0-r_0^2-4\kappa\); using \(1/r_0,s_0/r_0\)
and rescaling gives \(Y^2=X^3-4\kappa X^2-16D^2\).
The equality of the two \(j\)'s cannot hold identically under
the nonzero shift \(D\mapsto D+g\) (compare cubic terms in the
denominator quartic). It permits only boundedly many \(D\)'s.

For the **pure cubic**, both curves are Fermat elliptic and
\(j=0\) gives no separation. But the flex-preserving isomorphism
respects \(H\sim3P_0\), hence is induced by a projective linear
map. The Hessian of the diagonal homogeneous cubic is the
coordinate triangle, so this linear map is monomial. Fixing the
parallel flex fixes the infinite coordinate and makes the other two
scales equal, up to their possible swap. In affine coordinates it
is therefore precisely
\[
 (u,v)\mapsto(\lambda u,\lambda v),\quad
 \lambda^3=(D+g)/D,
 \quad\text{or}\quad
 (u,v)\mapsto(\lambda v,\lambda u),\quad
 \lambda^3=-(D+g)/D .
\]
The nine head zeros of a given source are carried to a nine-point
head divisor on the new curve; under swapping directions its head
score gains the additive shift \(D+g\). The image shared zero set
contains the designated target head divisor and at most four
ordinary points. Distinct head score divisors are disjoint,
so the two true source head scores \(A,B\) on the two witness
axes must obey respectively
\[
 B=(D+g) A/D,\qquad
 B=(D+g)(1-A/D).                                                  \tag{4}
\]
The first has at most one solution in \(D\) for a nonzero \(A\);
one may use any reference with nonzero head score by rewriting
the two torus ratios with that reference first (the three head
scores on a leg are distinct). The second is monic quadratic
after multiplying by \(D\). Thus pure target-score coincidences
also occur only for boundedly many \(D\), preserving all actual
source labels. No nonsplit restriction on cube roots is needed.

The variable head-to-score readout is a nonconstant cubic,
so only boundedly many exceptional head residues have arisen.
Even at those heads the first relative comparison is nonconstant
on both live score axes by the
[all-score fixed relative lemma](https://github.com/Su-long-ai/math/blob/f7deef935798ce17e86e1e16fafcbab684887ebf/notes/support-b09-adjacent-generic-projection-separation.md),
hence has at most a one-dimensional algebraic receiver there.
Overall the full crossed-star receiver is a bounded-complexity
union of curves and points. For the actual integer star, once
\(y\) is read both exact target scores were already fixed,
hence only \(L^2\) physical witness choices. One cannot count
the new finite **field** fibres as another power of saving.
Likewise, in the original true fixed-left orientation a single
frozen witness head forces a fixed exact difference of \(f(y)\)
and its companion score; the zero-difference case is removed
by original score-injectivity and privacy. Thus one cannot create
a free complete curve merely by freezing that witness head.

The conditional direct fixed-character test on the **full**
geometric receiver before either relative value is imposed is
also straightforward: for each head \(y\) the relative factor is
a scalar depending only on \(y\), times the literal ratios on
two independent score curves. For any fixed nonprincipal
character and fixed two distinct regular source heads per side,
each such fixed-score ratio has a private simple head zero
outside boundedly many **target scores** (choose the first
reference head and one companion, discarding the finite zeros
of all other factors on that head line). Completing both axes
therefore sums \(O(\sqrt p)\cdot O(\sqrt p)\) per good head and
\(O(p^2)\) total over all summation heads, a true \(p^{-1}\) gain
against the full \(p^3\) bulk. The actual selected star has only
divisor-many true targets per head; replacing its physical
subset by the complete receiver is not valid for this signed
sum. Completing only one target already introduces a \(\sqrt p\)
cost against one actual value.

[Exact regression](https://github.com/Su-long-ai/math/blob/0a894d94d28346c2e9cfaa7ef1e6a13789c1bc2d/experiments/check_support_b09_crossed_star_target_images.js)
uses the integrator's true 27-root \(p=521,t=9899\) five-row
panel. It checks the actual fixed-left orientation and
exact physical edge scores, verifies all \(30\) disjoint
oriented four-column box values are nonidentity and distinct
in that one example, and checks (2) on 1,272,700 live
finite-field four-root tuples. The uniform image obstruction
above is geometric, not an inference from that sample.
