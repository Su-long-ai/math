# Two-place rational triple curves: a bounded-degree exceptional locus

Fix a degree bound \(D\) and put \(f_k(x)=x^3+kx\). Consider the
exact triple surfaces
\[
 S_{k,L}:\quad X^3+Y^3+Z^3+kT^2(X+Y+Z)=LT^3.
\]
A place at infinity means a point over \(T=0\) on the geometric
normalization. The point of the surface itself may have several
branches there. Curves below are geometrically integral, rational,
not contained in \(T=0\), and of geometric degree at most \(D\).

For each \(k\in\mathbb Q\), there is a nonzero polynomial \(E_k\)
in the three affine coordinates, of degree bounded solely in
terms of \(D\), with the following properties.

* Off \(E_k=0\), at most \(O_D(1)\) geometric curves with at most
  two places at infinity pass through \(P\) on its actual surface
  \(S_{k,f_k(P_1)+f_k(P_2)+f_k(P_3)}\).
* No geometric one-place curve passes through such a point, and
  the actual surface there is smooth.

This does not assert that survival outside the exception forces
any curve. It gives a finite list only when a curve exists.

## 1. Construction of the map to actual image curves

Work over \(\overline{\mathbb Q}\). For \(1\le m\le D\) and
\(0\le a\le m\), use projective homogeneous parametrizations
\[
 [t:s]\longmapsto
 [X_m(t,s):Y_m(t,s):Z_m(t,s):t^a s^{m-a}]
\]
with all entries of degree \(m\). Impose the triple surface
identity on their coefficients and require no common zero of
the entries. A common zero could occur only at a zero of the
fourth form, so this is an open condition at the one or two
fixed parameter points. The construction includes the birational
normalization map of every curve under consideration: move
its one or two poles to the displayed positions and rescale
the projective forms to make the fourth entry monic. Conversely,
any displayed nonconstant map has a rational image by Lüroth.
It lifts to the normalization of the image, and the lifted
nonconstant projective curve morphism is surjective. Since
the given preimage of infinity has at most two points, the
image curve has at most two places. The geometric degree of
the image is at most \(m\).

Let \(V_D\) be the finite-dimensional space of homogeneous
degree-\(D\) forms in four variables. The linear substitution
map from \(V_D\) to binary forms of degree \(mD\) has a matrix
whose entries are polynomial in the parametrization coefficients.
On every fixed-rank locus its kernel \(W\) gives a morphism
to a Grassmannian, using minors. It is exactly \(I_C(D)\), the
degree-\(D\) piece of the ideal of the image curve \(C\).
Moreover \(W\) cuts out \(C\) set-theoretically. Indeed, for a
projective point \(P\) off \(C\), project from a general centre
in \(\mathbf P^3\) outside the join of \(P\) with \(C\). The
projection of \(P\) does not lie on the plane image of \(C\),
whose degree is at most \(\deg C\le D\). Pull back the plane
equation and multiply by a form of the needed complementary
degree not vanishing at \(P\). This gives an element of \(W\)
which does not vanish at \(P\). Thus the different points \(W\)
index actual distinct geometric image curves, even when
parametrizations are not birational.

## 2. At a fixed smooth score the image-curve moduli have dimension at most one

Fix \(k,L\) with \(S_{k,L}\) smooth. Work on a smooth dense
stratum \(B\) of any irreducible piece of a fixed-rank
parametrization locus. The universal morphism is
\(\Phi:B\times\mathbf P^1\to S_{k,L}\), and the pullback of
the anticanonical boundary \(T=0\) is supported on the fixed
one or two pole sections. The surface has the nowhere-vanishing
logarithmic two-form of the
[one-place argument](bounded-degree-one-place-fermat-triple-cuts.md#1-the-finite-geometric-inventory-on-a-fixed-surface).
Its pullback is logarithmic along these sections, since the
equation of the target boundary pulls back to a unit times
a fixed pole coordinate to a power.

For a tangent vector \(v\in T_b B\), contract the pulled-back
form with \(v\) using the product splitting and restrict to the
parameter fibre. This gives a linear map
\[
 T_b B \longrightarrow
 H^0\bigl(\mathbf P^1,\Omega^1_{\mathbf P^1}(\log\Sigma)\bigr),
 \qquad |\Sigma|\le2 ,
\]
to a vector space of dimension at most one. If the resulting
section vanishes, the image-base derivative of \(\Phi\) is tangent
to \(C\) at a general parameter point. Indeed it pairs to zero
with the nonzero fibre derivative under a nondegenerate
two-form; the generic point of \(C\) is smooth, and the fibre
derivative spans its tangent line in characteristic zero.

Such a \(v\) is in the kernel of the derivative of \(b\mapsto W_b\).
For \(F\in W_b\) extend \(F\) locally as a section \(F_{b'}\) of
the kernel bundle. Differentiate the identity
\(F_{b'}(\Phi(b',t))=0\) along \(v\), taking affine coordinates
at a general point of \(C\) (or homogeneous lifts). The term
\(dF\) on the derivative of \(\Phi\) is zero because that
derivative is tangent to \(C\). Thus \(\dot F\) vanishes on
a dense subset of \(C\), so \(\dot F\in W_b\). The differential
of the Grassmannian map, viewed as an element of
\(\operatorname{Hom}(W_b,V_D/W_b)\), is therefore zero on \(v\).

The generic rank of \(b\mapsto W_b\) is at most one.
Characteristic zero identifies generic rank with image dimension
on any irreducible smooth stratum. Taking finitely many such
strata (or iterating on the closed complement) proves that the
constructible image of all parameters in the finite disjoint union
of the relevant Grassmannians has dimension at most one for
every fixed smooth \(k,L\). The same proof gives dimension zero
in the one-pole case, because the fibre target is then \(0\).

## 3. Exceptional triples, including nondominant families

Let \(\mathcal I\) consist of quadruples \((k,L,W,P)\) with
smooth fibre \(S_{k,L}\), where \(W\) is obtained by one of the
displayed parametrization maps and \(P\) is an affine point
vanishing on \(W\). This is constructible: the coefficient
scheme and rank strata are finite type, the Grassmannian kernel
condition uses minors, Chevalley's theorem gives a constructible
image, and incidence with the vanishing of \(W\) is closed
in each Grassmannian chart. The fibre \((k,L,W)\) is the true
image curve. At fixed \(k,L\) the dimension of \((W,P)\) is
at most two, and at fixed \(k\) the total dimension of \((L,W,P)\)
is at most three. Also \(L=f_k(P_1)+f_k(P_2)+f_k(P_3)\), so
nothing is lost by projecting directly to \((k,P)\).

The locus of \((k,P)\) where this constructible projection has
a positive-dimensional fibre is constructible and, for each
fixed \(k\), has dimension at most two. This follows from the
constructible fibre-dimension formula and the bound three on
the source slice. More explicitly one can decompose into
locally closed irreducible pieces and stratify their images by
fibre dimension; any piece over a stratum with fibre dimension
at least one has image dimension at most its source dimension
minus one. In particular no dominance hypothesis is used:
nondominant components are either already over an image of
dimension at most two or considered by the identical formula.
A curve indexed twice in different parametrization charts has
no effect (one uses the union of the Grassmannian images).

Add to this exceptional locus all affine triples on a one-place
curve of degree at most \(D\), and all affine triples whose
surface is singular. The former locus is constructible by the
same incidence, and has fixed-\(k\) dimension at most two
([one-place proof](one-place-triple-surface-record-cut.md)).
For the latter, at fixed \(k\) there are at most eight singular
values of \(L\), obtained from \(3X^2=3Y^2=3Z^2=-k\);
each level is a surface. The boundary introduces no further
singularities, since its Fermat cubic is smooth.
Thus the total exceptional locus is constructible with
fixed-\(k\) dimension at most two.

Here is a simple uniform degree argument. The total exceptional
locus is in \(\mathbb A^4_{k,X,Y,Z}\) and has dimension at most
three, so its closure admits a nonzero vanishing polynomial
\(E(k,X,Y,Z)\). All spaces in this construction depend only on
\(D\). This polynomial specializes identically in \((X,Y,Z)\)
for only finitely many \(k\), because any one nonzero coefficient
as a polynomial in \(k\) has finitely many roots. For each of
those finitely many \(k\), use a nonzero equation of the closure
of the exceptional slice of dimension at most two. The maximum
of these finitely many degrees and the degree of \(E\) gives the
uniform bound. No height bounds or effective degree constants
are claimed. Outside the exceptional locus, the constructible
fibres are zero-dimensional and uniformly bounded in cardinality
in terms of \(D\). To see uniformity, stratify the constructible
source over the zero-dimensional-fibre part into finitely many
locally closed finite-type pieces. Each has uniformly bounded
finite fibres, by the generic-degree bound and Noetherian
induction on the base, or the standard degree bound for fibres
of a fixed finite-type constructible family in affine charts.
A rational \(k\) therefore has the asserted exceptional
equation \(E_k\).

## 4. The genuine six-root same-curve cut

Use the [height-free multi-pole count](height-free-multipole-rational-curve-count.md):
each degree-\(D\) geometric rational curve with at least two
geometric places over infinity contains \(O_{D,\eta}(M^\eta)\)
integer points of affine coordinate sizes bounded by a fixed power
of \(M\), uniformly in the curve, even if it was not initially
defined over \(\mathbb Q\). In the latter case one can also just
intersect it with a distinct Galois conjugate.

Take two actual signed triples with equal \(f_k\)-subtotal
\(L\), and count those lying on one and the same genuine curve
as above. Each role may have its own integer value set of size
at most \(n\) and polynomial height in \(M\); \(k\) is an integer
of polynomial height, as in the usual affine depression.
The first triple outside \(E_k=0\) costs at most \(n^3\), and
selects only \(O_D(1)\) actual two-place curves on its true
surface. Their second triples cost \(O_{D,\eta}(M^\eta)\) by
the height-free count.

The first triple on \(E_k=0\) costs \(O_D(n^2)\) by the grid
bound for a nonzero polynomial. Its exact level \(L\) now
permits only \(O_\eta(M^\eta n)\) second triples even without
a curve condition. Indeed, choose the first signed value \(w\)
in the second triple in at most \(n\) ways and factor
\[
 f_k(x)+f_k(y)=
 (x+y)(x^2-xy+y^2+k)=L-f_k(w).
\]
If the right side is nonzero, the first factor is an integer
divisor of a fixed nonzero polynomial-height value and the
second equation is a nonconstant quadratic after \(x+y\)
is prescribed. If the right side is zero, there are at most
three choices for \(w\) in total, and at most \(3n\) choices for
\(x,y\) for each \(w\) just by the degree of \(f_k\). This also
covers signed role sets crossing zero and the singular levels.
The total six-root count is \(O_{D,\eta}(M^\eta n^3)\).

## 5. Unequal actual scores and the pure-cube eighth moment

For pure cubes there is a genuine unequal-score analogue. Count
eight-distinct exact collisions of two signed four-root blocks
with common score \(d\), after designating one corner in each
block. The remaining actual triples have scores \(L,L'\), both
nonzero: all their signed roots are nonzero and Fermat's theorem
for exponent three excludes a zero triple subtotal. Impose the
following geometric condition, without supplying curves: after
transporting the two triple surfaces to \(S_{0,1}\) by scaling
their affine coordinates by cube roots of \(1/L,1/L'\),
respectively, the two normalized triples lie on one and the
same degree-\(D\) geometric rational curve with at most two
places at infinity. Equivalently the true triples lie on
\(C\subset S_{0,L}\) and \(\theta C\subset S_{0,L'}\) for some
such \(C\) and some \(\theta\) with \(\theta^3=L'/L\).
All three possible complex choices may be allowed.

If the first triple is outside \(E_0=0\), choose the whole
first block in at most \(n^4\) ways. This fixes \(d,L\) and
leaves only \(O_D(1)\) possible curves \(C\), each genuinely
two-place. Choose the true corner in the second block in at
most \(n\) ways. It fixes \(L'\), and each of the at most three
\(\theta\) gives an actual two-place curve \(\theta C\); scaling
preserves the degree and the normalization places. By the
height-free count of §4 its integral completions are
\(O_{D,\eta}(M^\eta)\), even when \(\theta C\) is not defined
over \(\mathbb Q\). No height estimate for the scaled curve is
needed.

If the first triple is on \(E_0=0\), choose it in
\(O_D(n^2)\) ways and its own corner in at most \(n\) ways.
At each now-fixed block score \(d\), the entire second block
costs \(O_\eta(M^\eta n^2)\) without any curve condition:
choose one root of each sign, leaving one root of each sign
in a binary difference of cubes. The binary right side
cannot be zero on an eight-distinct collision. The same
argument covers even \(d=0\) if it is allowed. In total this
is \(O_{D,\eta}(M^\eta n^5)\) at the original unnormalized
eighth-moment scale. One-place curves belong entirely to
the exceptional slice. The equality of the two scalar block
scores does not force this common-curve condition on the
normalized triple shapes.
