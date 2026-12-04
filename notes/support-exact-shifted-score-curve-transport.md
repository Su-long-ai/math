# Exact shifted score-curve transport, and the native affine-regular sector

The scalar eighth-moment problem remains **OPEN**. This is an arithmetic receiver
for specific state transport, not a production of state transport from the old
principal tests or the original positive weights. In particular a finite-field
rational chart with poles on the affine part, and a double cover with zero
Jacobian trace, require separate analysis.

## 1. A uniformly finite exact isogeny palette in the non-pure case

Work in the integer depressed coordinates \(f(x)=x^3+\kappa x\), with integer
\(\kappa\) and polynomial height in \(M\). Write \(C_s:f(x)-f(y)=s\)
for the plane chord curve, and fix an **exact nonzero** displacement \(t\).
The following hold.

* If \(\kappa\ne0\), there is an absolute number of smooth exact scores \(s\)
  for which \(C_s\) and \(C_{s+t}\) are geometrically isogenous, independent
  of \(t,\kappa,M\) and the degree of an isogeny. Here isogenous means that
  their elliptic curves with their rational infinity origins are isogenous.
* If \(\kappa=0\) and \(s(s+t)\ne0\), there is a nonconstant rational
  map over \(\mathbb Q\) between the two smooth projective curves if and
  only if \((s+t)/s\) is a rational cube. There are \(M^{o(1)}\) such
  integer scores \(s\) when \(t\ne0\) has polynomial height.
  The geometric version is false in this pure case: all nonsingular
  members have \(j=0\).

In particular a nonconstant exact one-port map, or an actual algebraic
correspondence inducing a nonzero homomorphism on the two elliptic Jacobians,
can only carry \(M^{o(1)}\) physical ordered chord pairs on the smooth exact
score slices. This holds even when the degree and the map vary with the
score. For the pure case the map or induced homomorphism must be rational
over \(\mathbb Q\).

### Weierstrass map and pole argument

Set \(h=x-y,\ q=x+y\). The equation of \(C_s\) is
\(4s=h(h^2+3q^2+4\kappa)\). For \(s\ne0\) the rational change
\(X=12s/h,\ Y=36sq/h\) gives
\[
 E_s:\quad Y^2=X^3-12\kappa X^2-432s^2.
\]
The inverse is \(h=12s/X,\ q=Y/(3X)\). The infinity
\([1:1:0]\) is rational and smooth; the three infinity points are distinct
and smooth in characteristic different from \(2,3\). Completing the cube
gives \(A=-48\kappa^2,\ B=-128\kappa^3-432s^2\). Thus
\[
 4A^3+27B^2=186624\,s^2(16\kappa^3+27s^2),\qquad
 j(E_s)=\frac{-4096\kappa^6}{s^2(16\kappa^3+27s^2)}.
\]
This also characterizes the exceptional singular scores, together with \(s=0\);
alternatively check the simultaneous affine critical points of \(f\).

For non-CM elliptic curves over \(\mathbb Q\), a nonzero geometric
\(\operatorname{Hom}\) has rank one, so Galois acts on its generator by sign.
Its kernel is Galois-stable. More generally, from a stable finite kernel
abstractly \(\mathbb Z/a\mathbb Z\times\mathbb Z/b\mathbb Z\), \(a\mid b\),
first strip \(E[a]\) via \([a]\); the residual cyclic kernel of order \(b/a\)
is still Galois-stable. The resulting quotient is defined over \(\mathbb Q\)
and has the target \(j\), without a requirement that it be the same rational
twist as the target. By Mazur--Kenku the cyclic degrees belong to the finite
set \(1,\ldots,19,21,25,27,37,43,67,163\). For each such \(N\) we therefore have
\(\Phi_N(j(E_s),j(E_{s+t}))=0\). The classical modular polynomial is monic in
each variable and parametrizes geometric cyclic \(N\)-isogenies (for \(N=1\)
use the diagonal equation). This composition is **not identically zero**:
the two rational functions have distinct finite pole sets, since a nonempty
finite set in characteristic zero cannot be invariant under translation by
\(t\ne0\). At a pole of just one function, the leading power in that variable
has strictly smaller valuation than every other term, by monicity and
integrality of the other argument. Clearing the two quartic denominators
bounds the numerator degree absolutely for each \(N\), uniformly in \(t\)
and \(\kappa\). Finally, the CM case has at most 13 possible rational \(j\)'s
and at most four exact \(s\)'s for each when \(\kappa\ne0\). This proves the
uniform claim without a degree bound on the geometric map.

References checked: Kenku, *On the number of Q-isomorphism classes of elliptic
curves in each Q-isogeny class*, J. Number Theory 15 (1982), Theorem 1
([original paper](https://core.ac.uk/download/pdf/82233672.pdf)); the summarized
list in the later original research on [3-Selmer companions, Theorem 4.4 and
Lemma 4.6](https://link.springer.com/article/10.1007/s40993-025-00647-5);
classical modular polynomial conventions in [Sutherland's computed tables](https://math.mit.edu/~drew/ClassicalModPolys.html)
and [Lecture 19, Definition 19.15](https://math.mit.edu/classes/18.783/2023/LectureNotes19.pdf);
the 13 rational CM \(j\)'s and their class-number-one derivation in
[*The density and distribution of CM elliptic curves over Q*, §1](https://arxiv.org/html/2411.13526v1#S1).

For \(\kappa=0\), put \(s'=s+t\), let \(\lambda^3=s'/s\), and set
\(\iota_\lambda(X,Y)=(\lambda^2X,\lambda^3Y)\). All geometric
endomorphisms of \(E_s\) are defined over \(K=\mathbb Q(\zeta_3)\):
the automorphism \((X,Y)\mapsto(\zeta_3X,Y)\) generates the full maximal
order \(\mathbb Z[\zeta_3]\). Any geometric isogeny to \(E_{s'}\) equals
\(\iota_\lambda\circ\alpha\) for a nonzero endomorphism \(\alpha\).
If defined over \(\mathbb Q\), then its \(G_K\)-invariance and the
surjectivity of \(\alpha\) force \(\sigma(\lambda)=\lambda\) for
\(\sigma\in G_K\) (the ratio is a cube root of unity). Thus \(\lambda\in K\),
so \(X^3-s'/s\) is reducible over \(\mathbb Q\) and has a rational root.
The converse follows from the displayed isomorphism. A nonconstant map
of projective genus-one curves induces an isogeny after translating the
image of the origin, so this criterion applies to maps as well.
Put \(\lambda=u/v\) in lowest terms; then \(s=dv^3,\ s'=du^3\),
\(t=d(u^3-v^3)\). Fix the integer divisor \(d\) of \(t\), then the
integer divisor \(u-v\ne0\) of \(t/d\), and solve a quadratic for \(v\).
There are at most \(M^{o(1)}\) choices.

For the physical bound, any given nonzero exact signed score \(r\) has
\(L=M^{o(1)}\) ordered chords: \(h\mid r\), then \(x\) satisfies a
quadratic. The two score slices together have at most \(L^2\) pairs.
There are only \(O(1)\) exceptional singular scores with one side nonzero
and hence divisor-thin; if the other side is zero it has at most \(3n\)
actual chords by fixing \(x\). The combined singular/zero-score sector costs
at most \(nL\), with the exponent in \(L\) allowed to absorb fixed products.
Any pre-existing vertex masks or pair restrictions only decrease this count;
no new matching, factor weight, or signed lower is inferred.

## 2. Native regular maps of the affine one-port curve

Let \(p>3\) be a good original prime, \(p\mid t\), and assume the actual
bank \(A\) has injective \(f(a)\bmod p\). Retain the original transport
condition \(f(u)-f(v)=f(x)-f(y)+t\) over the integers. Suppose a proposed
native receiver provides at most \(B\) maps **per native score** \(s_0\),
each a morphism from the whole smooth *affine* \(C_{s_0}\) to itself over
\(\mathbb F_p\). There is no degree or height cap on the morphisms.
Their physical pairs cost at most
\[
 O\bigl(nL+B\min(p,n^2)L\bigr).
\]
A bounded or subpower menu is thus paid at root-scale \(p\asymp n\).
This does not apply to a map defined only on a sparse subset, or to a
rational map which is not regular on the whole affine curve.

Proof: extend a nonconstant map to the smooth projective models. Over the
perfect field \(\mathbb F_p\) it factors into a power of Frobenius and a
separable map, by taking the maximal \(p\)-power subfield containing the
pulled-back target function field. Frobenius leaves \(\mathbb F_p\) points
unchanged, and its surjection on geometric affine points ensures that the
separable map still sends the whole affine curve to the affine curve.
The separable map of genus-one curves is unramified by Riemann--Hurwitz.
All preimages of the three target infinity points lie among the three source
infinity points, so its degree is one. It preserves the infinity divisor,
the hyperplane section of the plane cubic. The complete linear system of
that divisor is exactly the three-dimensional space of plane linear
coordinates (restriction is injective and Riemann--Roch gives dimension
three). Hence the isomorphism extends to a projective linear map preserving
the line at infinity, and in affine coordinates is affine linear.

The linear part permutes the three root lines of \(x^3-y^3\). Over the
algebraic closure their permutations are exactly the six generated by
multiplying \(x/y\) by a cube root of unity and inverting it, so the linear
part is diagonal or antidiagonal. The quadratic coefficients of the plane
cubic equation force the translations to vanish. Since a smooth score is
nonzero, the constant terms then force the equation's scalar multiplier
to be \(1\). Thus the only possibilities have on **scores** either
\((f(u),f(v))=(f(x),f(y))\) or
\((f(u),f(v))=(-f(y),-f(x))\) modulo \(p\). More explicitly, for nonzero
\(\kappa\bmod p\) the maps are identity or \((x,y)\mapsto(-y,-x)\).
For \(\kappa=0\bmod p\) the coordinates also admit their respective
cube-root scalings, which change none of these score pairs.

By bank injectivity the first possibility is the identical actual chord,
incompatible with exact \(t\ne0\). For the second define the partially
defined unique actual mate \(\rho(a)\) by
\(f(\rho(a))\equiv -f(a)\bmod p\), and let
\(S(a)=f(a)+f(\rho(a))\) over \(\mathbb Z\). The transport equation is
\(S(y)-S(x)=t\). Any nonzero pair sum \(v\) has at most \(L\) ordered
representations: if \(g=a+b\), then
\(4v=g(g^2+3(a-b)^2+4\kappa)\), so \(g\mid4v\).
Choose \(x\); if \(S(x)+t\ne0\) there are at most \(L\) choices of \(y\).
If \(S(x)+t=0\), there are at most \(L\) choices of \(x\) and then \(n\)
choices of \(y\). This is \(O(nL)\) globally, not per native score or map.
For a constant map, the target residue chord has at most one actual
representative, which fixes the source exact score and allows \(L\)
completions, or \(O(n)\) for source exact zero. Exact zero forces the two
source scores congruent and hence equal actual roots, so it lies only in
the already excluded singular native slice \(s_0=0\). There are \(O(1)\)
singular native slices; for each, choosing the first actual endpoint fixes
the second by native score injectivity. Then the exact score of the other
chord is fixed and divisor-thin, except when it is zero, where instead the
first chord has exact score \(-t\ne0\). This gives their \(O(nL)\) cost.

## 3. Sharp distinction: zero-trace (2,2) correspondences

Let \(D\) be the normalization of a geometrically integral curve in
\(E_s\times E_{s+t}\) whose two projections each have degree two.
Outside the non-pure palette in §1, the induced homomorphism between the
elliptic Jacobians is zero. Let \(\sigma\) be the deck involution over
the first elliptic curve and \(\tau\) the one over the second. Vanishing
Jacobian transport says the sum of the two images of a fibre on the
opposite curve is constant (subtract one fibre and use the Abel map).
Hence on the embedded generic pair \((x,y)\)
\[
 \sigma:(x,y)\mapsto(x,c-y),\qquad
 \tau:(x,y)\mapsto(d-x,y).
\]
They commute because the two projection function fields generate the
function field of \(D\), form a Klein four group, and their common
quotient is the genus-zero quotient of either elliptic curve by the
indicated signed involution. Consequently \(D\) is the normalized fibre
product of the two double covers over one projective line, with the
quotient coordinates related by one fractional-linear transformation.
If all data are defined over \(\mathbb Q\), the trace centres and
quotients are defined there, and each quotient has the image of a rational
origin as a rational point. In the pure case, the same conclusion holds
for \(\mathbb Q\)-defined \(D\) outside the rational cube palette; it
need not hold from geometric nonisogeny, which is false there.

There are actual zero-trace correspondences even between nonisogenous
members: use the two ordinary-gap maps \(h=x-y\) to the same projective
line. The quadratic extensions have branch at \(h=0\) and at the
nonzero roots of \(h^3+4\kappa h-4s\) and
\(h^3+4\kappa h-4(s+t)\), respectively. When both curves are smooth and
both scores are nonzero these nonzero branch sets are disjoint, so the
quadratic extensions are distinct and the fibre product geometrically
integral. The deck involution negates \(q\), giving zero Jacobian trace.
For a truly private example take \(\kappa=2\), \((x,y)=(2,1)\),
\((u,v)=(5,4)\), with \((s,s+t)=(9,63)\). The two curves are
geometrically nonisogenous: at the prime 5 the first \(j\) has a pole and
the second is integral, impossible for any geometric cyclic isogeny by
monicity, and an arbitrary isogeny can first have its full torsion stripped.
Thus even an all-private exact integer pair can lie on a genuine nonisogenous
zero-trace correspondence.
For the **specific exact equal-gap chart**, subtract the score equations:
\(4t=3h(q'^2-q^2)\). Then \(h\mid t\) and the two factors
\(q'-q,\ q'+q\) give a divisor-many count of all physical pairs over all
exact scores. For a single prescribed true gap chart
\(h'=(Ah+B)/(Ch+D)\) with \(C\ne0\) and invertible matrix, likewise
\[
  (Ch+D)(Ch'-A)=BC-AD.
\]
Primitive coefficients have polynomial height as soon as any three
distinct actual pairs determine the chart (solve the three homogeneous
linear equations by minors); fewer than three input gaps are immediately
\(O(nL)\). Thus the divisor bound gives subpower many gap pairs, and
choosing one original endpoint and then using the exact score of the
other chord costs at most \(nL\) in total. The same \(nL\) bound for a
single prescribed chart \(h'=(u/v)h\) follows from
\(h=dv,\ h'=du,\ d\mid t\). This does not pay arbitrary translated affine
gap charts; it also does not bind double covers with moving involution
centres to the ordinary gap quotient. Neither a short modular graph nor
a large original positive trace is known to imply any receiver in this
note.

## Regression

Run `python3 -B experiments/verify_exact_shifted_score_curve_transport.py`.
It checks the invariants and actual divisor identities, a geometric
zero-trace fibre product with an all-private integer pair, pure exact
cube accounting, and native affine/Frobenius score identities.
The test does not replace the modular, CM, or curve arguments above.
