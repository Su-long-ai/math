# Rational triple curves with fixed boundary images

**An absolute collision deletion without supplying any list of curves.**
Keep a polynomial-height primitive depressed cubic \(P(X)=\alpha
X^3+\beta X\), \(\alpha\ne0\), and let \(A\) have \(n\) actual integer
roots of height \(M^{O(1)}\). For any fixed degree bound \(d\), discard
every eight-distinct-root collision in which a given three-role signed
subtuple lies on a geometrically rational curve of degree \(\le d\)
on its actual triple score surface, provided all but at most one
**distinct image** of its geometric branches at infinity belong to
a supplied fixed finite subset of the common boundary. The whole cut
is \(O_{\eta,d,S}(M^\eta n^5)\), with constant in the geometric cutoff
depending on the size of that subset, not on its height. In particular
all geometrically rational curves whose distinct infinity images are
**rational** can be cut globally, including those with multiple
infinity branches. A short list of curves, or a parametrization
over \(\mathbb Q\), is not assumed.

This extends the [one-place deletion](one-place-triple-surface-record-cut.md)
by using the residues of a log two-form at the true infinity images.
It does not assert that a large score fiber forces the required
boundary condition.

## 1. Fixed images at infinity produce no moving logarithmic residue

Absorb the three signs in the coordinates \(X,Y,Z\) (the depressed
cubic is odd) and divide the score and lower coefficient by \(\alpha\);
write \(k=\beta/\alpha\). The projective family is
\[
 S_{k,L}:\quad X^3+Y^3+Z^3+k(X+Y+Z)T^2=L T^3 .
\]
The common boundary
\(E=\{T=0,\ X^3+Y^3+Z^3=0\}\) is a smooth plane elliptic curve.
The surface is smooth at every boundary point by the same partial
derivatives. The exceptional affine critical levels \(L\) are
uniformly finite: each of \(X,Y,Z\) must satisfy \(3X^2+k=0\)
with the other two analogous equations. We may pay for all triples
on those finitely many level surfaces.

At a smooth level the log canonical sheaf is
\(K_{S_{k,L}}(E)\simeq\mathcal O_{S_{k,L}}\), giving a nonzero
logarithmic two-form \(\omega\), nonvanishing on the affine surface,
with residue \(\eta_E=\operatorname{Res}_E(\omega)\) a nowhere-zero
regular one-form on \(E\). Consider any algebraic family of rational
maps
\(\Phi:B\times\mathbb P^1\longrightarrow S_{k,L}\) whose maps on
fibres are nonconstant, parametrizing the curves in question. Work
on a smooth dense open of one irreducible component of the parameter
space, with the geometric preimages of \(E\) as pairwise distinct
labelled sections \(t_i(b)\) of constant positive multiplicities
\(m_i\). Such labels will be included explicitly in §2, rather than
assumed for an arbitrary base.

Near one section use a coordinate \(z\) vanishing on the section.
A local equation \(x\) of \(E\) pulls back to \(z^{m_i}u\) with
\(u\) a unit. Write the log form locally as \(d x/x\wedge\eta\)
plus a regular two-form, with \(\eta|_E=\eta_E\). The pullback
is logarithmic along \(z=0\) and has residue
\(m_i(\Phi|_{z=0})^*\eta_E\) there. For a tangent vector \(v\) of
\(B\), contract the pullback and restrict to a fibre \(\mathbb P^1\).
This meromorphic one-form thus has at most simple poles, with residue
at the \(i\)-th point equal to
\[
                   -m_i\,\eta_E\bigl(dP_i(v)\bigr),
           \qquad P_i(b)=\Phi(b,t_i(b))\in E .
\]
The value is independent of the locally chosen extension of \(v\)
by a vertical vector: such a difference has zero alternating
pairing with the fibre tangent. In particular a **moving preimage**
whose image \(P_i\) is fixed has zero residue; it contributes no
pole to the contracted form.

If all but at most one distinct target point are selected from a
fixed finite subset \(S\subset E\), their maps on an irreducible
family are constant after fixing the discrete assignments. All
remaining sections, if several, have the same variable target
point \(P(b)\). By the residue theorem on \(\mathbb P^1\), summing
the remaining residues yields
\[
              -\Big(\sum_{\{i:\,P_i=P\}}m_i\Big)
                      \eta_E(dP(v))=0.
\]
In characteristic zero this forces every remaining residue to
vanish. The resulting one-form is regular on \(\mathbb P^1\) and
therefore zero. The fibre differential is nonzero at its generic
point in characteristic zero; since \(\omega\) is nondegenerate
on the affine surface, the differential of the evaluation morphism
does not have rank two. The total family image cannot dominate
\(S_{k,L}\). The closure of the image on this irreducible family
of nonconstant maps has dimension one.

## 2. A proper bounded-degree set of actual signed triples

For completeness these families form a bounded-complexity
constructible locus without supplying any of their curves. For a
degree \(m\le d\) use four binary forms of degree \(m\) for the
homogeneous normalization map, requiring no common projective zero
and nonconstant image (open conditions in the coefficient
parameters). A genuine degree-\(m\) geometrically rational curve is
represented by such a map from its normalization because the pullback
hyperplane degree is \(m\). Identity in the cubic surface imposes
coefficient equations of degree at most three on the forms at fixed
\(k\) (allow \(L\) as another variable; this increases the degree
bound to four). Specify a multiplicity partition of \(m\) for the
cutting denominator \(T\), writing that form as a nonzero constant
times the product of the labelled linear forms to those powers.
Allow all finite chart choices of the labelled points and require
them to be distinct. At each preimage specify its projective target
point in \(S\), or the same additional point \(P\in E\). These
assignments are equations in the coefficients and the labelled
preimages. All patterns are finite for bounded \(m,|S|\). For
evaluation append one parameter point and the three affine image
coordinates, with the denominator required to be nonzero; two
charts cover the parameter point.

For each fixed smooth \(L\), §1 gives image dimension at most one.
Allowing \(L\) to vary gives dimension at most two in the actual
affine triple coordinates with their score. This follows from
constructibility of the evaluation image and the dimension-of-fibres
inequality; the score is the given polynomial in \(X,Y,Z\).
Adding the finitely many singular full level surfaces costs no
higher dimension. Consequently all such signed triples lie in a
proper algebraic subset of affine three-space. Its defining
hypersurface can be chosen of bounded degree uniformly in the
actual \(k\) and the locations of points in \(S\): for each pattern
the parameter/graph equations have \(O(m)\) variables and
equations of degree \(O(m)\); affine Bézout bounds the sum of
component degrees, including the retained open components.
Projection closure does not increase degree. A proper affine
subvariety of dimension at most two lies on a hypersurface of
degree at most its total component degree (for each component
make a generic linear projection to dimension one more than
its dimension). There are at most exponentially many chart,
multiplicity and label choices in \(m\) and \(|S|\). This even
gives \((C(2+|S|)d)^{C d}\) as a safe rough degree bound for
absolute \(C\), but no quantitative improvement over the
one-place degree bound is meant.

Now expose this actual triple **first**. A nonzero polynomial
of degree \(D\) vanishes on at most \(D n^2\) points in the
Cartesian product of the three actual signed sets of size \(n\),
by the elementary grid polynomial bound. After choosing three
of the remaining five roots, leave a pair with opposite signs
(which is possible in every three-role orientation).
The pair has a fixed exact binary score. A nonzero score
has divisor-many completions by factoring the true nonzero
difference and solving the remaining quadratic. A zero score
on two distinct roots divides through their difference to give
\(\alpha(u^2+uv+v^2)+\beta=0\): this is a fixed positive
definite binary norm when the target is positive, and gives
no distinct roots at zero target. Its target has polynomial
height and hence divisor-many representations. This proves
the stated \(O_{\eta,d,S}(M^\eta n^5)\) absolute cut.
The proof works unchanged for the normalized coordinates of
a fixed integral cubic or a moving polynomial-height affine
record, provided the actual roots remain in their true set.

## 3. An intrinsic split-boundary instance

For the common Fermat boundary \(E\), its rational points are
the three points with a zero coordinate and the other two
opposite, by Fermat's theorem for exponent three. Taking
these points as \(S\) proves the claimed split-boundary instance.
In particular if a rational parametrization over \(\mathbb Q\)
has all its poles rational (or has only a single exceptional
boundary image besides these three), it is in this sector;
no coefficient height for that parametrization is imposed.
The all-one-place case follows as well with \(S=\varnothing\).
Rational curves with multiple distinct moving nonrational
infinity images can instead have a nonzero logarithmic
contraction whose residues cancel. They are not covered by
this argument. Nor does a genus-one projection meet the
rational normalization requirement.
