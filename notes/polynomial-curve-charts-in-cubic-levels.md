# Polynomial charts of degree at most three in a cubic level

The [Fano bound for rational parabolas](all-parabolic-fibres-via-fano-and-quartic-height.md)
does not cover general points of a fixed score. There is nevertheless
a further restriction on proposals to generate too many such points
by low-degree affine polynomial parametrizations. This note proves
two geometric restrictions and a separate arithmetic cut for a
twisted-cubic stratum, with the exceptional conditions stated below.

Work with a smooth level
\[
 X_{k,d}:\quad \sum z_i^3+kT^2\sum z_i=dT^3,\qquad d\ne0
\]
over \(\mathbb Q\); \(k=0\) gives the pure cube. An actual point has
\(T=1\), two positive and two negative signed roots, four distinct
absolute values in \(A\subset[1,M]\), \(n=|A|\). The coefficients
and \(d\) can have any fixed polynomial height; spans equal to the hyperplane at infinity are irrelevant to affine points. A polynomial patch
means a map with affine coordinates in \(\mathbb Q[u_1,\ldots,u_r,t]\)
(or with coefficients rational in the \(u_i\), polynomial in \(t\))
which lies identically on the one exact level.

## 1. A moving polynomial quadratic cannot sweep a surface

Suppose the patch generically has a nonconstant \(t\)-curve and
its coordinate degrees in \(t\) are at most two. If the generic
curve is a line, its image gives a rational map from the remaining
parameter space to the Fano surface of \(X_{k,d}\). This map is
constant: compose with the Albanese embedding of a smooth cubic
threefold's Fano surface, and use that an abelian variety has no
nonconstant rational maps from projective space (restrict to
general lines, then use properness and no rational curves).

Otherwise the leading and linear coefficient vectors in \(t\)
are independent, so the generic image is a geometrically integral
parabola with double infinity point. Its plane cuts the smooth
threefold in this conic and a residual line; this line is again
constant by the same Fano argument. It cannot be at infinity.
Indeed the rational Fermat infinity lines are precisely the
two-pair cancellations, including over the purely transcendental
coefficient field. In a plane through such a line the two signed
pair sums \(h,j\) are constant, and the residual affine quadratic
has top part \(3h v^2+3j w^2\). If one coefficient vanishes,
the corresponding signed pair cancels **identically** and the
residual curve is a polynomial in the other coordinate alone,
geometrically reducible or of degree less than two. When neither
vanishes the conic is not parabolic.

Now fix the affine residual line. For a support-four infinity
direction, its possible parabolic planes are parametrized, up to
finitely many excluded directions, by the integral branch quartic
of geometric genus \(1,2\) or \(3\)
[in the projection calculation](all-parabolic-fibres-via-fano-and-quartic-height.md#2-a-fixed-residual-line-needs-no-a-priori-height-bound).
Only the common Fermat infinity surface is used there, so the
same curve applies to \(k\ne0\). A rational map from the remaining
parameters to a curve whose normalization has genus at least one
is constant by restriction to general lines and Riemann–Hurwitz.
For support two, the doubled point of a genuine parabola has
form \(V=(1,1,a,b)\) after permutation, on the fixed elliptic
cubic \(2+a^3+b^3=0\), by [the sparse calculation](depressed-cubic-parabolic-residual-lines.md#2-all-sparse-infinity-directions-at-once).
If \(V\) equalled the residual sparse direction, triple contact
would force the signed pair sum to vanish on the plane; the
problem again becomes a binary score in one varying coordinate
after this pair cancels and yields no geometrically integral conic.
The geometric direction therefore varies only through the
displayed genus-one chart. In every case the plane, and hence the
conic, is fixed. Thus the image closure of the polynomial patch
is one fixed curve, not a surface. This restriction is at one
exact \(d\); varying the score is not covered.

## 2. Polynomial twisted cubics in one smooth hyperplane section

Now consider an irreducible smooth twisted cubic in \(X_{k,d}\)
whose intersection with \(T=0\) is one point of length three.
In particular a polynomial \(t\)-curve of degree three with
independent cubic, quadratic, and linear coefficient vectors
has this property: after homogenizing, its four independent
linear forms in the Veronese coordinates embed \(\mathbf P^1\)
as a twisted cubic and \(T\) pulls back to a scalar times \(v^3\).
A general degree-three curve in a plane is **not** a twisted
cubic and is outside this argument.

**Fixed smooth span bound.** For any one rational hyperplane
\(H\) for which \(Y=X_{k,d}\cap H\) is smooth, the union of all
such twisted cubics with span \(H\) has \(O_\eta(M^\eta n)\)
actual points, without supplying the curves.

Indeed twisted cubics on the smooth cubic surface lie in 72
linear systems; for each divisor class \(D\), its linear system
is the pullback of the lines under a blowdown
\(\pi:Y\to\mathbf P^2\) of six disjoint lines. This is the usual
classification of twisted cubics on a del Pezzo surface
([Bayer et al., Remark 2.3](https://www.maths.ed.ac.uk/~abayer/cubic-theta.pdf)
describes the blowup system). A smooth integral member pulls
back a plane line not passing through a blowdown point: the
total transform of a line through such a point is reducible.

The boundary \(B=Y\cap\{T=0\}\) is a reduced plane cubic.
Otherwise a repeated line \(L\) appears (it has degree at most
one), but \(B\cdot L=1\), \(L^2=-1\), and a different line meets
\(L\) at most once; \(2L+L'\) or \(3L\) gives negative
intersection instead. Its pushforward \(\bar B\) is a reduced
plane cubic in the blowdown plane: its degree is \(D\cdot B=3\);
components not contracted map birationally to distinct reduced
curves. An image line of the twisted cubic avoids the six
blowdown points, so it meets \(\bar B\) set-theoretically in
just one point. It is not a component of \(\bar B\).

There are only boundedly many lines meeting a reduced plane
cubic in one point unless it consists of three distinct
concurrent lines. For an irreducible cubic, at a smooth point
such a line is a flex tangent; these are finite of bounded
degree by the Hessian or the separable Gauss map in
characteristic zero. At a singular point the multiplicity is
two (multiplicity three would make the cubic a product of
lines), and only the finitely many tangent directions can
carry all three intersections there. For a line and an
irreducible conic, the point must be in their finite
intersection and the test line tangent to the conic there.
Three nonconcurrent lines have no such line. These arguments
also give bounds depending only on degree. In every finite
case the actual points, being on a bounded number of
degree-three curves, number \(O(n)\) by choosing one
nonconstant actual coordinate on each curve and slicing.

In the concurrent case all three boundary components survive
the blowdown; the concurrency point must not be a blowdown
point for any contributing test line to exist. Thus the
original \(B\) itself consists of three lines concurrent in
its plane in the Fermat infinity surface. Its unique vertex
is rational, since the plane and \(B\) are rational. It is
a rational Eckardt point of the Fermat surface: the plane
is the tangent plane at the vertex and its section is a cone.
The polar form there is diagonal \(3\sum v_i z_i^2\),
which must be divisible by the tangent plane equation;
rank at most two gives support exactly two. Rationality
then forces a signed cancellation direction \(e_i-e_j\).
Consequently the fixed hyperplane \(H\) prescribes one
signed affine pair sum \(z_i+z_j=c\).
Choose one actual entry in that pair in \(n\) ways and
recover the second; the other two roots solve a binary
depressed-cube score \(u^3+v^3+k(u+v)=d_0\).
For \(d_0\ne0\), factor
\((u+v)(u^2-uv+v^2+k)\), choose the first factor by
divisors, then solve a quadratic. If \(d_0=0\),
\(u+v=0\) is excluded by distinct absolute values;
\(u^2-uv+v^2=-k\) is a fixed Eisenstein norm and
has only divisor-many representations (or none for
nonpositive \(-k\) except the excluded zero pair).
Thus also this special whole hyperplane has
\(O_\eta(M^\eta n)\) actual points at the exact score.

## 3. A polynomial family of twisted cubics has a fixed span

For completeness, the span cannot be made a new rational
parameter in a polynomial patch of the smooth twisted-cubic
type. The open Hilbert locus of smooth twisted cubics has
an Abel–Jacobi morphism to the intermediate Jacobian, with
image in the theta divisor away from the origin. For a
smooth twisted cubic the tangent hyperplane of its theta
point, translated to the origin, is precisely its span
under the cotangent identification with the ambient
\(\mathbf P^4\). This follows directly from the dual
differential in [Bayer et al., Lemma 2.5](https://www.maths.ed.ac.uk/~abayer/cubic-theta.pdf):
the dual differential factors as restriction of the five
ambient linear forms to the four sections on the curve,
followed by an injection, and the annihilator is exactly
its unique vanishing hyperplane form. The image is in
the smooth theta locus by their Proposition 7.2 and
Lemma 7.4. See also the original
[Clemens–Griffiths Gauss interpretation](https://mathweb.ucsd.edu/~eizadi/207A-2016/ClemensGriffiths.pdf).

For the polynomial patch, the family is a rational map to
the smooth Hilbert locus over an open parameter set.
The Abel–Jacobi composition is constant since the target
is abelian and the parameter space rational; hence the
span is fixed. Thus if this fixed span is smooth, the
fixed-hyperplane bound of §2 applies. If its boundary
does not consist of three concurrent surviving lines in
one of the blowdowns, the curves are actually constant in
each family. If the fixed span is singular, constancy of
the **span** is still valid, but the fixed-surface proof
of §2 does not apply. For rational curves, §6 extends the bound to this case.

## 4. An arithmetic cut for pure cubes outside theta cosets

There is also a fixed-level bound with no supplied span
for a restricted **genuine** arithmetic stratum. Use \(k=0\),
and restrict rational smooth polynomial twisted cubics
to smooth spanning sections and to Abel–Jacobi points
outside the union of all positive-dimensional abelian
cosets in the theta divisor. These points contribute
\(O_\eta(M^\eta n)\) at each fixed \(d\ne0\).

To see rationality of the required theta point, on its
smooth rational spanning cubic surface a twisted divisor
class minus the hyperplane class is the difference of
two geometric skew lines, as in [Bayer et al., Remark 2.3](https://www.maths.ed.ac.uk/~abayer/cubic-theta.pdf).
Every Galois-conjugate pair represents the same class
and hence has the same image under the Fano Albanese
difference map; a rational line at infinity can be
used to normalize the Fano embedding. Thus its theta
point translates under the pure-cube twist into a
\(K=\mathbb Q(\zeta_3,\sqrt[3]{d})\)-point on the fixed
Fermat theta divisor. The [rank computation](all-parabolic-fibres-via-fano-and-quartic-height.md#1-at-most-subpower-many-rational-lines-outside-the-eckardt-families)
gives Albanese rank \(O(1+\omega(d))\) over this \(K\).
Uniform Mordell–Lang of
[Gao–Ge–Kühne](https://arxiv.org/pdf/2105.15085)
therefore bounds the number of such points outside the
cosets by \(M^\eta\). Each determines one spanning
hyperplane by §3, then §2 gives the actual \(M^\eta n\)
bound after rescaling \(\eta\).

The coset restriction is real: the difference of two
Fermat Fano elliptic curves already gives positive-
dimensional cosets in theta. No classification or bound
for the contributing coset stratum is given here.
Singular spans are addressed in §6; plane polynomial cubics, higher-degree
curves and generic unstructured points are also left
untouched. These results are mathematical partial bounds
and restrictions on possible examples, not a proof of
the unrestricted fourth-fibre or eighth-moment target.

## 5. All theta strata if the smooth span has polynomial height

For pure cubes the coset restriction in §4 can also be dropped
whenever the smooth hyperplane \(H\) has projective coefficient
height at most \(M^C\) for any fixed \(C\). This includes every
such curve with **four actual integral points of box height**,
which need not all belong to \(A^4\): four distinct points on a
twisted cubic are linearly independent in its span (a plane
cannot meet it in four points). The signed pair-sum spans of
the concurrent case of §2 also have polynomial height from
just one actual point. These strata together have
\(O_\eta(M^\eta n)\) actual \(A^4\) points at each fixed nonzero \(d\).

Here is a useful elementary height refinement for the fixed
Fermat Albanese \(B_0\). Fix an embedding using a symmetric ample
line bundle. For a field \(K\) of bounded degree, assume
\(\operatorname{rank} B_0(K)=o(\log M)\) uniformly in the
fields considered. Then the number of \(K\)-points of height
\(\le M^{C'}\) is \(O_\eta(M^\eta)\) for every fixed \(C',\eta\),
**including all positive-dimensional subgroups**. Indeed the
logarithmic projective height differs from the corresponding
canonical height by a bounded constant on this fixed variety.
Torsion over all bounded-degree fields has bounded size by
Northcott. For a fixed integer \(m\ge2\), there are at most
\(O(m^r)\) classes modulo \(mB_0(K)\) for rank \(r\). Choose one
point \(R\) of the required height in each occupied class. Any
\(Q\) in that class can be written \(Q=R+mP\), and the triangle
inequality for the square root of canonical height gives
\(\hat h(P)\le4(C'\log M+O(1))/m^2\). For an algebraic point
of bounded degree and logarithmic height \(h\) in a fixed
projective space, elementary counting of minimal polynomials
of affine coordinates gives at most \(\exp(O(1+h))\) possible
points, with constant depending only on that degree and space.
Thus there are \(M^{O(1/m^2)}\) possibilities per class. Taking
\(m\) sufficiently large and fixed gives the claim since
\(m^r=M^{o(1)}\). No assumption on curve ranks beyond the
stated uniform sublogarithmic bound is hidden here.

For a polynomial-height smooth rational \(H\), its 27 lines
are isolated solutions of the constant-degree line equations
with polynomial-height coefficients. In Plücker coordinates
fixed-degree elimination gives bounded algebraic degree and
polynomial height for every line. Transporting them to the
fixed Fermat cubic via \(\sqrt[3]{d}\) preserves polynomial
height. The Abel–Jacobi difference of any two lines is the
value of the fixed projective Fano Albanese difference
morphism, so has polynomial height by functoriality of heights.
In the rational twisted-cubic case the difference point is in
\(B_0(K)\) by §4. Its rank satisfies the required hypothesis by
the pure-cube Kummer bound. The preceding height argument
therefore counts all such AJ points, even inside theta
cosets, in \(M^\eta\). Each pins its hyperplane by §3, and the
fixed-span estimate finishes.

Before the singular-span extension below, this leaves smooth high-height spans with only one to three
box points inside theta cosets, as well as the singular-span
and higher-degree cases. It is not a height bound on such a
hyperplane from a single unspecified actual point; applying
the fixed-variety height count to this last stratum without
further work would not be justified.

## 6. Singular spans also admit the fixed-section bound

For a **rational** smooth polynomial twisted cubic, the
bound for one supplied hyperplane and the two pure-cube AJ
cuts extend to singular spanning cubic surfaces as well.
The extra point that matters is the rationality of the
unique point at infinity, not smoothness of its span.

Let \(Y=X_{k,d}\cap H\). It is geometrically irreducible
because a reducible cubic surface in its own hyperplane
would have a plane component, forbidden in a smooth cubic
threefold. It has isolated singularities: they lie in one
fibre of the Gauss morphism of \(X_{k,d}\), which is finite
since its pullback of \(\mathcal O(1)\) is the ample
\(\mathcal O_X(2)\). Hence \(Y\) is normal. By the standard
[classification of normal cubic surfaces](https://sites.lsa.umich.edu/idolga/wp-content/uploads/sites/1334/2024/08/EnriquesOne.pdf)
(Theorem 0.5.5 and Proposition 0.7.1), either \(Y\) is a
cone over a smooth plane elliptic cubic or its minimal
resolution \(\widetilde Y\) is a rational weak del Pezzo
surface with crepant resolution. The cone case has no
twisted cubic: projecting a rational curve from the
vertex to the elliptic base is constant, leaving a
generator line.

In the other case the strict transform \(C\) of a smooth
twisted cubic is isomorphic to the original curve: this is
a proper birational nonconstant map of integral curves
onto a smooth one, hence finite and an isomorphism. Let
\(D=[C]\). Then \((-K_{\widetilde Y})D=3\), and adjunction
gives \(D^2=1\). As before there are only boundedly many
possible classes: \(D-(-K_{\widetilde Y})\) is a norm \(-2\)
root in the negative definite orthogonal \(E_6\) lattice
of the degree-three weak del Pezzo. There is a blowdown
\(\pi:\widetilde Y\to\mathbf P^2\) from each eligible class.
Indeed the section defining \(C\) eliminates base points
off \(C\); the restriction sequence onto
\(\mathcal O_C(C)=\mathcal O_{\mathbb P^1}(1)\) is
surjective since \(H^1(\mathcal O_{\widetilde Y})=0\).
Thus \(|D|\) is base point free with three sections, and
\(D^2=1\) makes its morphism birational onto the plane.
An integral member again maps to a line avoiding every
point where \(\pi\) is not an isomorphism: the total
transform of any line through a blowdown point contains
an exceptional component.

Let \(\widetilde B\) be the total pullback of the infinity
boundary. Its nonexceptional components are reduced since
the original \(B\) is a plane section of the **smooth
Fermat infinity surface**, and is reduced by the repeated
line argument of §2 applied on that surface. Only
exceptional components above the curve's unique rational
infinity point \(P\) could matter: those over any other
point are disjoint from \(C\), so are contracted by \(\pi\).
If \(P\) is smooth in \(Y\), none remain. If it is singular,
\(H\) is the tangent hyperplane of \(X_{k,d}\) at \(P\).
A rational Fermat point at infinity has support two or four,
by exponent-three Fermat. At support two this tangent
section is the cone on the binary cubic score, already
excluded. At support four write \(P=[\ell:0]\), use
\(B_\ell(w)=0\), and take a two-dimensional complement in
that tangent space modulo \(\ell\). In this chart the
surface equation is
\[
 3Q_\ell(w)+F(w)+kT^2\Bigl(\sum_i\ell_i+\sum_i w_i\Bigr)-dT^3=0 .
\]
The quadratic \(Q_\ell\) on these two \(w\)-coordinates is
nondegenerate. The analytic Morse splitting with the
parameter \(T\) fixed gives a form \(u v+g(T)\), where
\(g(T)=k(\sum_i\ell_i)T^2-dT^3+O(T^4)\): the critical
\(w(T)\) starts at \(T^2\). Since \(d\ne0\), this is
\(u v=T^m\) times a unit preserving \(T\), with \(m=2\)
or \(3\). Blowing up the origin resolves these \(A_1,A_2\)
germs. The total divisor of \(T\) is reduced with
simple normal crossings: for \(m=2\) the exceptional conic
has multiplicity one and meets the two strict branches
at distinct points; for \(m=3\) the chart
\(u=T u',v=T v'\) has \(u'v'=T\), giving two multiplicity-one
exceptional components, and the two other charts put the
strict branches at the chain ends. In particular there
is no triple intersection in this total divisor over \(P\).

Therefore the pushforward \(\pi_*\widetilde B\) is a
**reduced** cubic (degree \(D\cdot\widetilde B=3\)); any
nonreduced component above other singularities was
contracted. For any actual integral test curve in the
class, its image line avoids the blowdown points,
so meets this cubic in just one point. For this argument
the preceding reasoning can be applied to one member
of the class first; the pushforward boundary depends
only on the fixed blowdown, not on the member. The finite
plane-line argument of §2 applies unchanged except when
its three lines are concurrent. If the concurrency
is not blown down, it lifts to a triple intersection
of the total boundary. It cannot be over a singular
point of \(Y\) lying on a contributing curve, by the
normal-crossing result just proved. Hence it is again
a rational Fermat concurrence of the original boundary
lines. The same fixed pair-sum bound applies. This gives
\(O_\eta(M^\eta n)\) for **any supplied rational span**.

For the arithmetic pure-cube cuts, use the
[Galois-equivariant algebraic intermediate Jacobian](https://arxiv.org/abs/1611.07471)
of the level (the algebraic representative agrees with
the Fano Albanese). The rational cycle of a twisted
cubic minus the square of the hyperplane class gives a
rational theta point, also for a singular span; this
uses the same algebraic Abel–Jacobi morphism and
normalization as in §3. Moreover every nonzero theta
point is an Albanese difference of two distinct
geometric Fano lines, by the surjective difference map.
Both lines lie in its Gauss hyperplane even if they
intersect: the assertion is the identity of the Gauss
and span maps on the dense skew-line locus
([Clemens–Griffiths, diagram (13.6)](https://mathweb.ucsd.edu/~eizadi/207A-2016/ClemensGriffiths.pdf)),
and containment of each line is closed wherever the
Gauss map is defined, namely away from the theta origin.
A noncone normal cubic surface has a bounded
finite set of lines, also seen because their strict
transforms have self-intersection \(-1\) and degree one
on the weak del Pezzo, so belong to the finite
degree-one lattice classes. Each effective such class
has at most one curve since two distinct effective curves
cannot have intersection \(-1\). Thus polynomial height
of the span makes these geometric Fano lines polynomial
height even in the singular case. The §5 fixed-variety
height count then works unchanged. The §4 cut outside
theta cosets uses no height assumption, and now also
includes singular spans by the fixed-section bound.

The remaining **twisted-cubic** stratum consists of
rational curves with one to three actual box points,
uncontrolled high-height spans, and a theta point in a
positive-dimensional abelian coset. Neither these
arguments nor counting low-degree curves supplies a
cover of the generic unstructured cubic fibre.


**Subsequent pure-cube result.** The high-height theta-coset
stratum mentioned above is covered in
[the full polynomial twisted-cubic cut](all-pure-cube-polynomial-twisted-cubics.md)
by a separate moving-surface height argument. The limitations
to the smooth twisted-cubic (not plane-cubic) family and to
pure cubes for that arithmetic claim are unchanged.
