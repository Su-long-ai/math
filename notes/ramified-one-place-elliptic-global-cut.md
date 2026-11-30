# A global cut for ramified one-place elliptic images

Fix a degree limit \(D\). On the fixed cubic signed-score
surfaces, the **whole** family of geometric one-place
genus-one images whose normalization map is nonimmersive
at **any** point is contained in a proper bounded-degree
algebraic locus of signed source triples, across all
actual scores. Thus every such source triple is removed
at the absolute sixth scale \(O(M^\eta n^3)\), even if
its mate is on a different curve or has no prime-square
contact. The analogous eight-root cost is
\(O(M^\eta n^5)\). No rationality, fixed modulus \(j\),
2-division field or short forecast list is needed.
An ordinary node with immersed branches is **not** a
nonimmersive point of the normalization, and is not
removed merely by this theorem.

This strengthens the moving-domain
[one-place elliptic incidence argument](one-place-elliptic-triple-incidence.md)
on the ramified stratum. For instance it cuts the **entire**
degree-nine \((s,z,t)\)-pole pattern \((3,7,9)\) of
[the actual pole classification](one-place-elliptic-degree-nine-poles-and-cyclic-cut.md),
not just its cyclic subcase. The other degree-nine
pattern \((6,8,9)\) is immersive at the pole, so this
particular infinity argument does not apply to it.

## 1. The contact boundary point is fixed at a fixed smooth score

Write
\[
 S_{k,L}=\{X^3+Y^3+Z^3+kT^2(X+Y+Z)=LT^3\},\qquad
 D_\infty=S_{k,L}\cap\{T=0\}.
\]
The boundary is always a smooth elliptic plane cubic.
Work first on any fixed smooth \(S_{k,L}\) over
\(\mathbb C\). Let a smooth connected stratum \(B\)
parametrize maps from a smooth family of pointed
elliptic curves \(\pi:\mathcal E\to B\), with the
origin section \(O\) and universal map
\(\varphi:\mathcal E\to S_{k,L}\). Every source fibre
has boundary pullback \(mO\) for one fixed \(m>0\),
and the affine part does not meet the boundary.

The target contact point \(R=\varphi(O)\) is locally
constant on this stratum. To see this, take the
image **cycle** \(\varphi_{b*}[E_b]\) with its actual
pushforward multiplicity. Its homology class is locally
constant by local smooth triviality of the proper
source family. On a smooth cubic surface,
\(\operatorname{Pic}^0(S)=0\) (for example, use
\(0\to\mathcal O_{\mathbb P^3}(-3)\to
\mathcal O_{\mathbb P^3}\to\mathcal O_S\to0\)
to show \(H^1(S,\mathcal O_S)=0\)).
Thus the cycle's effective divisor line class is locally
constant by the exponential sequence. Its restriction
class on \(D_\infty\) is \(m[R]\) by the projection
formula and the unique source contact. Multiplication
by \(m\) on the boundary elliptic curve has finite
fibres, so the moving \(R\) must be locally constant.
There is no assumption that the possible fixed points
are rational, nor a hidden fixed-domain assumption.

## 2. The contraction must vanish on the ramified stratum

There is a nowhere-vanishing logarithmic two-form
\(\omega\) on \((S_{k,L},D_\infty)\), since
\(K_{S_{k,L}}+D_\infty\sim0\).
For any tangent vector \(v\) to the parameter base,
lift \(v\) along the source and contract the pullback
of \(\omega\) against a vertical tangent. The resulting
one-form along the elliptic fibre is independent of
the lift (a two-form pairs two vertical vectors to zero).
The fixed-score argument of the linked note shows it
is holomorphic: the only possible pole is at most a
simple pole at \(O\), and a meromorphic one-form cannot
have just one simple pole on a complete curve.

Suppose first that the differential of the normalization
map vanishes at some affine source point. There the
vertical image tangent is zero and the target form is
regular, so the holomorphic contraction has a zero at
that point. A nonzero holomorphic one-form on an
elliptic curve has **no** zeros. Thus the contraction
vanishes identically, for every parameter tangent.
No marked section for that affine ramification point
is needed in this argument.

Now restrict the parameter stratum to maps whose
differential vanishes at \(O\). On the target near its
fixed point \(R\), choose coordinates \((x,y)\) with
\(D_\infty=\{x=0\}\), \(y(R)=0\).
Locally in the source use a parameter \(\tau\) cutting
out the origin section. The actual expansions are
\[
        x=\tau^m U(b,\tau),\qquad y=\tau^2 V(b,\tau),
                       \quad U(b,0)\ne0 .
\]
The second-order vanishing persists **throughout this
stratum** because the target contact is fixed and each
parametrized map is ramified there. Up to a unit,
\(\omega=(dx/x)\wedge dy\). Its horizontal-vertical
coefficient along a fibre is a multiple of
\[
 \frac{\partial_v x}{x}\partial_\tau y
        -\frac{\partial_\tau x}{x}\partial_v y .
\]
The terms are respectively \(O(\tau)\) and \(O(\tau)\):
the log derivative \(\partial_\tau x/x\) has at most a
simple pole, and \(\partial_v y=O(\tau^2)\).
Thus the holomorphic contraction vanishes at \(O\),
and hence identically. One cannot use this extra zero
for a deformation that leaves the ramified stratum:
then \(\partial_v y\) may only be \(O(\tau)\).

On either smooth parameter stratum all horizontal
image derivatives are therefore collinear with the
vertical image derivative at general affine points,
by the nondegenerate target form there. Nonconstant
maps have a nonzero vertical derivative generically
in characteristic zero. The universal evaluation
map has differential rank at most one on each such
stratum, so its fixed-score evaluation image has
dimension at most one. This is stronger than merely
having bounded curve ambiguity through one point:
it is the whole affine geometric union at that score
that has dimension at most one. It is not claimed for
immersed maps with a transverse node.

## 3. A uniform algebraic source locus and the actual counts

For clarity, the ramified parameter families used
above are of bounded algebraic complexity at fixed \(D\).
As in the linked incidence proof, for each \(m\le D\)
write an elliptic curve in short Weierstrass form
\(v^2=u^3+A u+B\) with nonzero discriminant, and express
the three affine coordinate functions in the fixed basis
\(u^j,u^jv\) of \(\mathcal O_E(mO)\).
Require at least one leading pole coefficient nonzero,
and impose the score identity as polynomial equations
by Weierstrass reduction.

Ramification at an affine source point is a constructible
condition: add a witnessed point \((u_0,v_0)\) of that
elliptic equation, and set all three derivatives along
\((2v_0,3u_0^2+A)\) to zero. This is a nonzero affine
tangent vector since the curve is nonsingular.
Ramification at the pole is polynomial too: expand
\([\tau^m F_1:\tau^m F_2:\tau^m F_3:\tau^m]\) through
the first coefficient in an exact Weierstrass pole
parameter and require the leading vector wedged with
the first derivative vector to vanish. Those two
coefficients of a bounded pole basis are polynomial
(in this standard leading basis just the two top
pole coefficients), and the leading vector is nonzero.
No inverse analytic branch choices are added to the
evaluation scheme. Ordinary constructible open
conditions can also be represented by inverse
variables. One can stratify these bounded families
over \(\mathbb C\) into smooth parameter pieces and
apply §§1–2 on each fixed-score fibre.

Now fix \(k\) and let \(L\) vary in this same evaluation
scheme. At every smooth \(L\) the image fibre has
dimension at most one. The singular scores of \(S_{k,L}\)
are finite (an affine singular point requires
\(3X^2=3Y^2=3Z^2=-k\)), and their union lies in
finitely many two-dimensional fixed-score slices.
Therefore the projection to signed actual affine
triple space has dimension at most two. It is the
projection of a bounded polynomial construction,
uniformly for each fixed \(D\) and arbitrary \(k\).
Affine Bézout, the degree bound for linear projections,
and generic projection of each component to a
hypersurface, as in the
[one-place rational record cut](one-place-triple-surface-record-cut.md#1-uniform-algebraic-constraint),
give a nonzero polynomial in the three actual
signed roots, of bounded degree depending only on \(D\),
vanishing throughout this ramified genus-one union.
No bound on the coefficients of this hypersurface
is needed.

For any actual source sets with at most \(n\) values
per signed coordinate, the bounded-degree polynomial
has \(O_D(n^2)\) zero tuples by the product-set root
bound. For the normalized integral depressed cubic
\(f_k(x)=x^3+kx\), a prescribed nonzero binary signed
sum is divisor-thin: switch signs in the roots if
necessary and use \(u+v\mid f_k(u)+f_k(v)\), then
the remaining quadratic determines the roots.
All integers here have polynomial height at the
original scale. For a fixed target triple score, choose
one remaining actual target root; a nonzero complementary
binary score has \(M^\eta\) mates, and a zero one can
occur for at most three choices of the first target
root and has \(O(n)\) binary mates. Thus each source
has \(O(M^\eta n)\) actual target triples. This proves
the absolute six-root cut \(O(M^\eta n^3)\), without
any shared curve, genuine prime-square condition,
or hypothesis of equal whole ordinary sums.
Genuine \(p,q\) marks, if wanted, still attach after
the actual roots along their nonzero matched gaps.

For the analogous eight-root count, after exposing
the \(O_D(n^2)\) actual exceptional signed triples,
select three additional roots and leave an opposite
binary pair. Nonzero complement gives the same
divisor completion. For the zero complement, after
choosing two of the three further roots the third
has at most three choices, and the last binary pair
has \(O(n)\) possibilities. Both are
\(O(M^\eta n^5)\). The fixed affine depression from
any fixed integral cubic preserves these statements
up to constants and transformed signed coordinate
sets. This does not prove that a generic scalar
collision contains such a source triple.

In the true degree-nine small-centroid pole pattern,
near the flex use projective affine ratios with
denominator \(t\): \(z/t,\ s/t,\ 1/t\) have respective
positive vanishing orders \(2,6,9\).
All derivatives at \(O\) vanish, so this **whole**
pattern is removed by the theorem, including its
noncyclic charts. The large-centroid pattern has
\(z/t\) of order one, so it instead needs either a
finite affine ramification point or genuinely new
arithmetic.

## 4. The natural extra label for an immersed contact

There is a precise related selector at an **immersed**
infinity contact. Choose target coordinates \(x,y\) as
above, with \(y\) a local coordinate along \(D_\infty\)
and \(y(R)=0\). For the immersed maps write
\[
 x=u_0\tau^m+O(\tau^{m+1}),\qquad
 y=v_0\tau+O(\tau^2),\qquad v_0\ne0.
\]
The genuine contact label
\(\lambda=u_0/v_0^m\) is independent of a choice of
source parameter. When \(m\ge2\), it is also unchanged
by extending the same \(y\) off the boundary via
addition of a multiple of \(x\); the cubic elliptic
maps here have \(m\ge3\). The value of the holomorphic
contraction at the origin, in the \(\tau\) coordinate
and up to the value of a target unit, is
\[
                 v_0\, \partial_v\log(\lambda).
\]
Indeed substitute the two leading expansions into the
same horizontal-vertical coefficient. Thus at fixed
score the image differential vanishes along any family
on which the genuine contact label is fixed. More
precisely, the differential of the map to the space
of distinct image curves has kernel containing the
kernel of \(d\lambda\), and any such fixed-label
family has zero-dimensional image-curve parameter.

Consequently, choose a fixed finite coordinate
convention (for example one around each rational flex),
and a bounded-degree nonzero equation \(F(L,\lambda)=0\).
The **entire** resulting collection of immersed curves
again lies in a bounded-degree two-dimensional
source locus across all scores: for each nonexceptional
\(L\) the possible values \(\lambda\) are finite, forcing
the contraction's zero at \(O\) and evaluation rank
at most one. There are only finitely many \(L\) at
which \(F(L,\cdot)\) is identically zero, and these
full score slices already have dimension two.
The label is algebraic in the first nonzero
coefficients of the actual pole expansion; bounded
complexity follows as in §3, so the resulting sixth
and eighth counts are again \(M^\eta n^3\) and
\(M^\eta n^5\) respectively. This is a supplied
algebraic relation, not a relation inferred from
generic actual collisions.

For example at the pure degree-nine \((6,8,9)\) rational
flex use \(x=1/t,\ y=z/t,\ w=s/t\). On the real
score surface,
\[
                         4y^3+w(3+w^2)=4Lx^3
\]
so \(w=-(4/3)y^3+\) higher pole-vanishing terms.
Let \(A_t\ne0\) be the true \(t^2\)-coefficient in the
normalized affine equation \(s^3+F_2(s,t,z)=0\), with
\(s^3\)-coefficient one. Multiply by \(x^3\); the
leading terms at the pole are \(w^3+A_t x\).
Hence here \(\lambda=64/(27A_t)\). Any fixed
bounded-degree relation between the actual \(L\)
and this single genuine relative coefficient therefore
gives the absolute geometric record cut on this
immersed infinity pattern. Nothing forces the
relation in the general degree-nine family.

[Local exact regression](../experiments/ramified_log_contraction_checks.py)
checks the vanishing order and the moving-stratum
warning, not the global algebraic degree argument.
