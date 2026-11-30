# Bounded-height integral points on any genuine multi-pole rational curve

**Uniform in the given curve, without a supplied equation or height
of a parametrization.** Fix a degree bound \(D\) and an ambient
dimension \(r\). A geometrically integral rational projective curve
of degree at most \(D\) in \(\mathbb P^r\), not contained in the
affine chart's boundary, has only \(O_{D,r,A,\eta}(M^\eta)\) affine
integer points of coordinate sizes \(\le M^A\) when its normalization
has two or more distinct **geometric** places over that boundary.
The curve may initially be defined over \(\overline{\mathbb Q}\),
not necessarily over \(\mathbb Q\). It is not a statement about
the union over an arbitrary infinite family of curves.

The proof eliminates the coefficient-height hypothesis in the
[rational multi-pole forecast lemma](five-anchor-multipole-rational-curves.md)
by recovering a parametrization from enough actual small points.
This requires neither a smallest-point estimate on an unknown
curve nor an effective parametrization over a field extension.

## 1. Many bounded actual points determine a normalized map

Let \(C\) have degree \(m\le D\) and geometrically rational
normalization. It has \(O_{D,r}(1)\) singular points, e.g. by
a general birational projection to a plane and the arithmetic
genus bound for its degree-\(m\) plane model. (The normalization
of the plane model also dominates \(C\), so its genus defect
bounds the number of singular points of \(C\).) If there are
at most \(D^2+1\) smooth points in the box the desired bound
is immediate. Otherwise pick \(D^2+1\) distinct **smooth**
actual integral points \(P_j\), with \(j=1,2,3\) among them
when \(D\ge2\). The degree-one case does not have two places;
if needed one can always use \(\max(3,D^2+1)\) marks.

Over the algebraic closure a normalization map \(\mathbb P^1\to C\)
is represented by binary forms \([F_0:\cdots:F_r]\) of degree \(m\)
without a common projective root. Choose its Möbius coordinate to
send \(\infty,0,1\) to \(P_1,P_2,P_3\) and normalize one nonzero
coefficient of the forms to one. These choices fix the entire
map with no remaining scaling or projective reparametrization.
For each remaining mark include a finite affine parameter \(t_j\)
as an unknown, and impose the coefficient equations
\[
        F_i(t_j,1)=(P_j)_i F_0(t_j,1)
       \quad(1\le i\le r),
\]
and the analogous equations at the three fixed parameters.
All other preimages are finite because the genuine normalization
maps the point \(\infty\) to \(P_1\) alone among these smooth marks.

We can impose no common projective zero by one extra inverse
equation of bounded degree. At the genuine map choose a nonzero
coordinate form \(F_a\). Its at most \(m\) projective roots each
have some other coordinate nonzero. A linear combination of the
coordinate forms with integral coefficients from \(\{0,\dots,m\}\)
can avoid vanishing at all those roots: each of the at most \(m\)
bad linear hyperplanes omits a prescribed grid point in one
direction, and their union cannot fill that grid. Freeze one such
combination \(F_b^*\), and require
\[
                    z_*\,\operatorname{Res}(F_a,F_b^*)=1.
\]
This ensures no base points, with \(z_*\) uniquely fixed at any
solution. The system also includes the chosen coefficient pivot
equation. The number of variables, all degrees, and any fixed
integer constants are bounded in terms of \(D,r\). Every input
coefficient is of polynomial height in \(M\), since the supplied
marks are the actual small points.

Any solution over the algebraic closure gives a nonconstant
morphism of degree-\(m\) coordinate forms, whose image curve has
degree at most \(m\) and contains all \(D^2+1\) marked points.
Its image must equal \(C\): two distinct irreducible curves of
degrees at most \(D\) in projective space have at most \(D^2\)
intersection points, by a general plane projection preserving and
separating the finite intersection. Since this common image has
degree exactly \(m\), the morphism has degree one onto its image
(\(\Phi^*\mathcal O(1)\) has degree \(m\)), and so is a
normalization map. The first three smooth marks fix it uniquely,
and the pivot fixes its coefficients. All other marked preimages
and the inverse variable are unique as well. In particular this
bounded-equation system has one algebraic solution and all its
coordinates are rational by Galois invariance. This also explains
why a non-rational field of definition is harmless with fewer
points; it cannot produce more marks without descending.

## 2. The unique coefficients have polynomial height

Here is the needed basic bounded-system elimination step. Introduce
a fresh transcendental scalar \(\mathfrak t\) and add an equation
\(u-\mathfrak t=0\) for any chosen coordinate \(u\) of a bounded
degree, bounded-size zero-dimensional system as above. Over the
algebraic closure of \(\mathbb Q(\mathfrak t)\) the augmented
equations have no common zero. The algebraic effective
Nullstellensatz gives an identity \(1\) in the ideal of these
equations with auxiliary polynomial degrees bounded solely in the
number of variables and original degrees. One may use the usual
effective degree bound, as in the introduction of
[Krick–Pardo–Sombra](https://arxiv.org/abs/math/9911094);
no effective height bound for the output points is assumed here.

Solve for the auxiliary polynomial coefficients via coefficient
comparison, a bounded matrix over \(\mathbb Q(\mathfrak t)\).
After denominator clearing the entries are integer polynomials
in \(\mathfrak t\) of bounded degree and polynomial height in
\(M\). Cramer's rule on a nonzero rank minor gives an identity
with a common nonzero denominator \(Q(\mathfrak t)\) of the same
bounded-degree, polynomial-height type. Multiply the identity
by \(Q\), insert the actual solution and set \(\mathfrak t=u\).
This gives \(Q(u)=0\). Since \(u\) is rational, the rational root
theorem (after stripping a possible monomial factor) bounds its
numerator and denominator by \(M^{O_{D,r,A}(1)}\). Apply this
to the finitely many pivoted form coefficients.

The recovered genuine parametrization therefore has the height
required in the earlier uniform multi-pole lemma. Distinct
geometric boundary places are precisely the distinct poles of
its joint affine coordinate functions, since there are no
base points. The homogeneous two-chart resultant and the
bounded-degree norm/units argument now count \(O(M^\eta)\)
possible primitive actual parameters. Adding the bounded
singular points completes the claim.

In particular a supplied list of fixed-degree geometric multi-pole
rational curves after real root anchors needs no separately supplied
height bound. The effectivity here is for a **fixed degree**; the
logarithmically growing degree in the separate [one-place geometric
deletion](one-place-triple-surface-record-cut.md) must not be
inferred for this norm and reconstruction bound.
