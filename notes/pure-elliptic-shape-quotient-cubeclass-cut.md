# Positive-genus elliptic shape quotients are cube-class thin

Fix a degree bound \(D\). Consider actual pure-cube
six-root equal-score records with common nonzero exact
score \(L\), actual signed roots of size \(O(M)\), and
at most \(n\) choices in each signed role. Suppose
both triples lie on one shared degree-\(\le D\)
geometric genus-one curve with one place over infinity
on the pure score surface. Normalize the score to one
and classify the actual image shape in the fixed
moduli of such curves on the Fermat surface.

All these records cost \(O_{D,\eta}(M^\eta n^3)\) if the
normalized shape belongs to a component moved by the
cubic score action, or to a component preserved by
that action whose normalized **quotient** has positive
genus. Zero-dimensional shapes and the finite shape
intersection menu are also included. There is no
coefficient-height restriction on the individual
shared chart and no need to fix a matching prime.
The only moving shape components not paid by this
argument are the cubic-invariant components with
genus-zero quotient. No containment of the generic
cubic residual in these geometric families is claimed.

## 1. The fixed curve of shapes and its free cubic action

Write \(S_L:X^3+Y^3+Z^3=LT^3\). The
[logarithmic incidence argument](one-place-elliptic-triple-incidence.md)
gives a finite-type constructible image parameter space
\(\mathcal B\) for geometrically integral one-place
genus-one curves of degree at most \(D\) on \(S_1\).
Use the true bounded-degree ideal slice in a finite
union of Grassmannians, not a moduli of parametrizations.
Its geometric dimension is at most one. The score
action \(\tau\) multiplies the three affine roots by a
primitive cube root \(\zeta\), thus preserves this
shape space and its projective closure.

On the actual elliptic shape points the action is free.
If a nontrivial power preserved one image, its lift to
the smooth normalization preserves the unique pole \(O\).
If the lift were the identity, the affine image would
be fixed under scalar multiplication by \(\zeta\), which
has no affine fixed point on \(S_1\). Otherwise the lift
is an order-three automorphism of an elliptic curve
fixing \(O\). Such an automorphism has three fixed
points: over \(\mathbb C\) it acts on the uniformizing
torus by multiplication by \(\zeta\) or \(\zeta^2\),
so its difference from 1 has degree 3. At least one
fixed point is not \(O\) and must map to an affine
fixed point of \(\tau\), again impossible. This uses
one pole on the normalization; merely one boundary
image point would not suffice.

Choose a fixed number field \(K\) containing \(\zeta\)
and fields of definition of all geometric components
of the shape closure, their finite intersections and
singular loci, and all isolated actual shapes.
On each one-dimensional component discard the fixed
finite set where passing to its smooth projective
normalization is not one-to-one. Treat these actual
shape points as isolated in the argument below. A
component preserved by \(\tau\) has a descended
cyclic degree-three quotient
\[
                        \pi:B^\nu\longrightarrow B^\nu/\langle\tau\rangle .
\]
This is its smooth projective curve quotient; the
genus criterion is on this quotient, not on the
upstairs shape curve.

## 2. Descent at a varying actual score

Suppose first that the shared curve \(C\subset S_L\)
is defined over \(\mathbb Q\). Choose \(\theta^3=L\)
and transport \(C\) to \(C_1\) on \(S_1\) by multiplying
the fourth homogeneous coordinate by \(\theta\).
For every \(\sigma\in\operatorname{Gal}(\overline{\mathbb Q}/K)\),
write \(\sigma\theta=\zeta^j\theta\). Rationality of \(C\)
gives
\[
                           \sigma C_1=\tau^{-j} C_1 .
\]
If \(\tau\) moves the component containing its
nonintersection point \(C_1\), \(\sigma C_1\) still lies
on its original component. Thus \(j=0\). The same
conclusion for the fixed finite shape menu follows by
enlarging \(K\) to define it and using freeness. Hence
these cases give \(\theta\in K\) and only finitely
many rational cube classes of \(L\): a prime appearing
to nonmultiple-of-three valuation in \(L\) must ramify
in \(K\).

On a preserved component, the quotient point
\(b=\pi(C_1)\) is \(K\)-rational. Its lifts have fields of
definition of degree at most three over \(K\), and those
in the actual free locus have degree 1 or cyclic degree
3. More importantly, every \(\sigma\) fixing \(C_1\)
fixes \(\theta\) by the same freeness. Thus
\(\theta\in K(C_1)\). For a given lift field \(K'\),
at most three elements of \(K^\ast/K^{\ast3}\) can have
cube roots in \(K'\): if \(K'=K\), there is only the
identity class; for cyclic cubic \(K'/K\), its Kummer
subgroup has order three. Equivalently the three
eigenspaces of a generator on \(K'\) are each
one-dimensional over \(K\), and two roots in the same
one differ by a factor in \(K^\ast\).
The kernel of
\(\mathbb Q^\ast/\mathbb Q^{\ast3}\to K^\ast/K^{\ast3}\)
is finite by the same fixed ramified-prime argument.
Consequently each \(K\)-rational quotient point allows
a bounded number of rational score cube classes,
**uniformly in its variable lift field**.

There is a useful additional rational descent. Before adjoining
\(\zeta\), the normalized shape \(C_1\) is already defined over
\(\mathbb Q(\theta)\) by the original scalar change. Outside
the finite component intersections, any Galois automorphism
fixing this field fixes its unique geometric component.
The fixed field of definition of that component is therefore
contained in \(\mathbb Q(\theta)\). At a noncube rational score
this is a degree-three field. A nontrivial fixed component
field would have to equal it, giving only finitely many
score cube classes by ramification in that one field.
Thus for the genuinely variable-scorecase it suffices to
keep components defined over \(\mathbb Q\). Their invariant
cyclic quotient descends over \(\mathbb Q\) (using the
\(\mu_3\) action before choosing \(\zeta\)); the actual
quotient point is then \(\mathbb Q\)-rational. This does
not remove genus-zero invariant components.

## 3. Uniform height of the genuine selected shape

Remove the \(O_D(n^2)\) actual source triples lying on
the fixed bounded-degree incidence-exceptional locus in
the linked incidence result. Their partners cost the
elementary fixed-score \(O_\eta(M^\eta n)\) each, with
prime labels recovered after the actual nonzero gaps.
For every remaining source \(P\), the chart selection
from \(P\) on its score surface is a bounded finite
set. On \(S_1\) the normalized actual point has affine
coordinates \(P/\theta\) of logarithmic height
\(O(\log M)\) and algebraic degree at most 3.
The finite shape incidence at this point has bounded
complexity. Bounded-degree elimination gives
\[
                         h(C_1)\ll_D \log(2M)
\]
in its fixed projective ideal-slice coordinates.
For precision, one can choose a pivot chart of the
shape Grassmannian and encode its auxiliary Weierstrass
parameters and rank conditions by polynomial equations
and inverse variables as in the incidence proof.
Only the projected shape coordinates need have finite
image, not the redundant parametrizations. Replace
one projected coordinate by an indeterminate and
use a bounded Nullstellensatz to show the resulting
fiber has no point over the algebraic closure of
the field of that indeterminate. Clearing its
bounded-size linear-system minors gives a nonzero
univariate equation for that shape coordinate with
coefficients of bounded degree and logarithmic
height \(O_D(\log M)\). The usual algebraic root-height
bound gives the assertion; allowing finitely many
pivot choices preserves it. Fixed finite maps or
rational coordinate maps on the fixed compact
normalizations then give \(h(b)\ll_D\log(2M)\).

On a quotient of genus at least two,
[Faltings' theorem](https://geodesic.mathdoc.fr/item/IM_1983__73_143051/)
gives a fixed finite set of \(K\)-points. On a
genus-one quotient with a \(K\)-point, use that
point as origin. The fixed Mordell--Weil lattice
of rank \(r_0\), cut by a positive definite canonical
height \(O_D(\log(2M))\), has at most
\(O_D((1+\log M)^{r_0/2})\) points up to torsion.
The comparison of a fixed ample height to this
canonical height is uniform on that one curve.
If there is no \(K\)-point, there are no actual
quotient points. Thus in all positive-genus cases
there are \(O_{D,\eta}(M^\eta)\) quotient points,
and hence that many actual score cube classes
by §2. This count is made **before** the unknown
third actual root is exposed.

## 4. The actual sixth-scale payment and the remaining geometry

For a fixed allowed rational cube class write
\(L=\kappa a^3\) with \(\kappa\) positive cube-free
integer and \(a\) signed integer. For any two exposed
distinct signed roots \(x,y\), if \(x^3+y^3\ne0\),
the equation on the third actual root \(z\) is
\[
                       z^3-\kappa a^3=-x^3-y^3 .
\]
Its fixed nonzero right side has uniformly
\(O_\eta(M^\eta)\) bounded-height solutions
by the [actual pure-cubic norm argument](native-ternary-star-cubeclass-and-polynomial-degree-cut.md).
The true \(\kappa,a\) have polynomial height since
the actual \(L\) does. Exact cancellation of the
first two roots already leaves \(O(n^2)\) sources.
The result is \(O_{D,\eta}(M^\eta n^2)\) first
triples for the whole subpower menu. Each then
costs \(O_\eta(M^\eta n)\) partners at its fixed
score by one root exposure and binary divisors.
An actual prime mark attaches from the nonzero
gap after the roots are known.

A geometric shared chart not defined over
\(\mathbb Q\) has only \(O_D(1)\) rational points,
since those are in the intersection with a
distinct conjugate. It therefore costs \(O_D(1)\)
partners per one of the bounded curves through
a nonexceptional point, independently of the
cube-class argument. This covers the rationality
qualification without assuming the initial
geometric chart is supplied over \(\mathbb Q\).

For the next geometric question, \(\tau\) is the
deck rotation of the map \(S_1\to\mathbb P^2\)
forgetting \(T\). An actual shape is not invariant,
so its projection to the plane is generically
one-to-one onto its image, of the same degree.
The Fermat plane cubic pulls back to the cube of the
unique-pole section \(T\), hence has contact \(3D_C\)
at \(O\), where \(D_C=\deg C\). The invariant shape
quotients thus admit a description through these
maximally tangent plane curves, with the additional
cube-section lift condition. This observation does
not determine their genus. In particular the argument
does not rule out a cubic-invariant genus-zero
quotient carrying genuine nonzero shear.
