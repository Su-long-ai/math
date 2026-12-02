# A pre-q algebraic catalogue for coincident modular arc source covers

This supplies a specific originally weighted two-cycle mask,
not a claim that a shared secondary color forces the mask.
It combines the
[bounded source-cover decoder](support-modular-source-cover-shape-decoder.md)
with a characteristic-zero catalogue formed **before** the
actual crossing prime \(q\) is seen. It uses no promotion
of an arbitrary finite-field component to characteristic
zero and no substitution for the
[four original row pads](support-weighted-two-colour-trace.md).

Use the balanced oriented exact record notation for the
normalized cubic \(P(W)=W^3+\kappa W\) (pure or non-pure).
Let \(a_e\ne0\) be the first exact graph chord score of \(e\),
and \(\tau\ne0\) the shared signed exact native level, with
its consistent companion orientation. The actual native
\(p\) divides \(\tau\). If the crossing prime \(q\ne p\)
is used, its genuine condition is the same absolute
secondary row \(a_f\equiv a_e\pmod q\) on the other record,
with \(a_f\ne a_e\). The standing root uniqueness and
affine scale masks are those on the original eligible
\(q\)-clean support. The algebraic argument below uses
no alternate chosen prime.

Assume each reference record \(e\) has at most \(J\)
preselected exact arcs of bounded length \(j\), starting
at its first graph root and beginning with \(e\), chosen
before \(q\). A fixed edge-disjoint native packing gives
one such oriented arc per edge. Use only genuine arcs
with full geometric degree and endpoint primitivity
at their exact profile. The crossing mask is that a
partner arc beginning with \(f\) has a good geometric
source cover at its actual \(q\) **isomorphic to one of
those reference arc source covers over the pinned \(W\)
line**. It need not have the same modular word. Result:
this entire marked mask costs \(J n^{5+o(1)}\) actual
atoms, with the original multiplicity convention, and
is paid whenever that loss fits the witnessed power
surplus. **It is enough to know that all finite branch
values of the first partner edge belong to the zero
set of the reference endpoint discriminant**; in fact
any preselected bounded-degree, polynomial-height branch
support polynomial works (§4). A shared absolute \(q\)
row alone is not enough to invoke the result.

## 1. Compile the possible first edge before reducing

For a fixed exact reference arc let \(R_j(W,Y)\) be its
monic endpoint eliminant of degree \(m=3^j\) in \(Y\).
Full geometric degree and primitivity make \(R_j\)
absolutely irreducible on the generic \(W\) field; the
function field is
\[
                    K=k(W)[Y]/(R_j(W,Y)), \quad k=\overline{\mathbb Q}.
\]
The bounded-degree polynomial coefficients have height
\(M^{O_j(1)}\). The same construction gives a field
after reduction for good \(q\) (absolute irreducibility
and degree), and \(q>m\) suffices for separability.

An embedded first-edge field in \(K/k(W)\) has a generator
\(h\) satisfying the actual edge equation
\[
 A_2h^3+3A_1Wh^2+3(\alpha-1)W^2h+
                         \kappa(\alpha-1)h-\tau=0 .
\]
All required smoothness and distinct-physical-direction
conditions are polynomials in its bounded shape data.
Include their inverses as extra variables, so zero gates
are not solutions. The leading \(A_2\ne0\) is constant
in \(W\). Hence \(h\) is integral over \(k[W]\).
At any place above infinity its pole order is at most
the pole order of \(W\): a strictly larger order would
make the leading \(h^3\) term uniquely dominant.
The same conclusion holds for the exact terminal
coordinate \(Y\), by induction along all old edge
equations, using their monic leading coefficients and
the same pole comparison. These assertions hold also
on the good modular reference field. Therefore
\[
             b_\ell(W)=\operatorname{Tr}_{K/k(W)}(hY^\ell)
                 \in k[W],\qquad \deg b_\ell\le\ell+1 .
\]
Indeed there are no finite poles under trace, and every
conjugate has relative pole at most \(\ell+1\) at
infinity. This does not assert that the trace specializes
to a sum of distinct literal true roots at a branch point.

Let \(V_{\ell r}=\operatorname{Tr}(Y^{\ell+r})\) for
\(0\le\ell,r<m\). Newton identities compute this fixed
matrix in \(k[W]\), and its determinant \(\Delta(W)\)
is nonzero by separability of the power basis.
The coefficients of \(h\) in \(1,Y,\ldots,Y^{m-1}\)
are exactly \(V^{-1}b\). Introduce the coefficients
of the bounded-degree polynomials \(b_\ell\) as
unknowns, and impose the true edge equation in
\(K\): substitute the adjugate formula for \(h\),
clear \(\Delta\) and take the monic remainder
modulo \(R_j\). Equating the finitely many \(W,Y\)
coefficients gives a bounded-size polynomial system,
with coefficients of height \(M^{O_j(1)}\).
Conversely every solution of that system reconstructs
the specified element \(h\) of the field, with its
true trace coordinates; it is not an independent
formal choice of all its conjugates.

This parameter system has finitely many geometric
solutions in characteristic zero. Indeed there are
\(O_j(1)\) degree-three subfields of a degree-\(m\)
separable field (pass to its finite Galois closure).
For each, the actual first-edge source-cover calculation
allows at most six shapes: in the physical genus-one
model use \(L((W)_\infty)\), compare the cubic and
linear coefficients after \(h'=a h+bW+c\); the
resulting fixed coefficient ratios give the indicated
quadratic in \(\alpha-1\). In the pure physical model the remaining shift is
one of three known simple directions at infinity, leading
to the same quadratic; the optional cube-coordinate
decoder is not needed here. The degenerate quadratic solution
forces two physical directions to coincide and has
already been inverted away. At a given shape/subfield
there are at most three choices of its embedding
and hence of \(h\). Each inverse variable is fixed
by that solution. This counting only uses a finite
field-extension subgroup lattice and the exact
local source classification.

## 2. Effective specialization, with primes attached to the reference arc

For the finite parameter scheme, take univariate
annihilators for \(\alpha\) and \(L\) from its
finite rational quotient algebra (or from bounded
Gröbner elimination). They have bounded degree,
rational coefficients of height \(M^{O_j(1)}\), and
bounded-degree ideal membership certificates.
One precise height argument is to use the uniform
fixed-variable degree bounds of
[effective ideal membership](https://arxiv.org/abs/math/0305172)
to obtain a bounded monomial basis and then solve
the finite multiplication-table systems by integer
minors. The characteristic polynomial of multiplication
by a coordinate annihilates it in the quotient;
clear denominators in the resulting bounded-degree
membership certificate. The empty-scheme case is
the usual bounded-degree arithmetic Nullstellensatz.
Include in one nonzero integer the two certificate
denominators, leading coefficients, graph/smooth
denominators, and a witness to good reduction of
\(R_j\). Everything has height \(M^{O_j(1)}\).

At every other \(q\), any solution in the **actual
good modular reference field** has \(\alpha,L\)
among the reductions of the two finite pre-\(q\)
algebraic root lists. In particular this holds for
an embedded first edge of a partner modular source
cover isomorphic over the literal \(W\) coordinate.
One may take the Cartesian product of the two lists:
we need an upper forecast, not ordinary identifications
between different complex points. All list coordinates
can be realized in a bounded-degree number field
and reduced at its places over \(q\), away from fixed
integrality denominators. A recombination which itself
has an identically colliding physical shape cannot
reduce to an admissible q-clean partner and is dropped.
Thus there is no assumption that the exact partner
is in the reference characteristic-zero field.

The exceptional integers attach only \(O_j(1)\)
primes of a polynomially large bank per fixed exact
reference arc. This **finite algebraic bad-prime list**
is not the \(O(nM^{o(1)})\) list for failure of
physical-root residue uniqueness; the latter remains
the separately licensed q-clean mask. The proof does
not claim to pay it as a finite list. No hypothesis
that every subfield of a wildly reduced curve has
lifted was used: the explicit bounded trace system
makes the specialization issue testable.

## 3. The actual tied-q first-edge budget

Fix \(e,p,\tau\) and one forecast shape
\((\alpha,L)\) from the finite algebraic catalogue.
Use \(W,Y\) for the unknown partner's two real
endpoint roots. Its existing q mark requires both
\[
 F_1(W,Y)=P(Y)-P(W)+a_e\equiv0\pmod q,\qquad
 F_2(W,Y)=H_{\alpha,L}(W,Y)-\tau\equiv0\pmod q ,
\]
where \(H\) is its normalized oriented switch polynomial,
including the depressed linear term. Sign the graph
and companion roles consistently in both equations.
The first polynomial is geometrically irreducible:
an affine linear factor cannot be vertical/horizontal,
and substitution \(Y=sW+b\) first gives \(s^3=1\),
then \(b=0\) from the quadratic term, then impossibility
from \(a_e\ne0\). The infinity line is not a component.
The two cubics have a common component only if
\(F_2\) is proportional to \(F_1\). Its two mixed
cubic terms must vanish, giving
\(A_1=A_2=\alpha-1\). As in the source calculation,
this forces a constant-zero/degenerate switch or
literal repeated physical direction
(\(\alpha=0\), or \(\alpha=\pm1\) with the relevant
\(L\)); it cannot be a genuine q-clean forecast.
Thus the resultant \(\mathcal R(W)=\operatorname{Res}_Y(F_1,F_2)\)
is nonzero and of bounded degree.

Choose one actual \(W\) of the partner. When
\(\mathcal R(W)\ne0\) as an algebraic number,
its cleared field norm is a fixed nonzero
polynomial-height integer, and every tied \(q\)
must divide it. For each \(q\), the monic cubic
\(F_1\) gives at most three possible \(Y\)-residues;
the shape gives the companions, and actual root
uniqueness inside the cleaned q support gives
only boundedly many true lifts. The bounded field
degree allows any place above \(q\).
When the exact resultant is zero there are only
boundedly many such true \(W\); choose the other
actual endpoint \(Y\) in \(n\) ways, then attach
the original \(q\) from \(a_e-a_f\ne0\) and use
the same companion reconstruction. Thus the count
per catalogue is \(n^{1+o(1)}\), with the actual
existing prime \emph{not} summed freely.

For an algebraic bad prime attached to the reference
arc, use the same \(n^{1+o(1)}\) fallback at that fixed
\(q\): choose one actual partner graph root, then
the q row fixes its mate at bounded cost, and the
exact nonzero other chord score \(a_f-\tau\) has only a
divisor-size actual fibre. No new q is chosen.
Now choose the actual first four-root record in
\(n^4\) ways; its nonzero native level attaches
divisor-many original \(p\). Summing the \(J\)
pre-q reference arc menus proves the raw
\(J n^{5+o(1)}\) marked count. Each atom still has
its **four ORIGINAL** reciprocal pads, so multiplying
by their valid upper bounds gives at most
\(J(PQ)^2 n^{-3+o(1)}\) before the outside \(n^{-4}\).
For \(J=n^{o(1)}\) this is the target fifth-scale
error on this mask; it does not replace any pad
on the complement.

## 4. A weaker, already payable branch mask

Let `D(W)` be any nonzero polynomial of bounded degree
and polynomial height supplied before q. Suppose that
every finite geometric branch value of just the partner's
first edge belongs modulo its actual q to the zero set
of `D`. The same budget holds for this larger mask.
In particular take `D=disc_Y R_j` for a preselected
reference arc: this zero set contains all its finite branch
values and may include additional terminal-coordinate
collisions. An isomorphism of full pinned covers implies
the new criterion, since the first-edge function field
is intermediate in the partner's whole cover and any
place ramified in the intermediate extension ramifies
in the whole one. No identification of the covers or
even a second partner edge is required for the new mask.

For the geometric shape family `G(W,h)=0` of §1,
let `d_G(W)` be the discriminant of its normalization
to monic in h, made monic in W. On the smooth simple-infinity
physical gates its degree is six: the three slopes at
infinity are distinct, so the squared product of pairwise
root differences has leading term of degree six. The affine
cover is finite flat, with algebra the monic plane
coordinate ring. It is already normal by smoothness,
so the zeros of its discriminant are exactly the finite
geometric branch values (not just an arbitrary upper
bound). The three simple poles of W mean the cover is
unramified at infinity. In characteristic zero the
polynomial constraints given by the remainder
\[
                       D(W)^6 \bmod d_G(W) = 0
\]
and all the previously inverted gates describe precisely
the allowed shapes. Their degrees and coefficient heights
are bounded as before, upon clearing only inverted denominators.
These equations are necessary for the true modular branch
criterion at every q off the attached denominators and
coefficient-height exceptional integers. The exponent six
also handles branch values with multiplicity or repeated
zeros of D.

The shape scheme is finite: over the complex numbers,
a connected degree-three covering of the pinned line
whose branch values are contained in a prescribed finite
set has finitely many topological monodromies. The
punctured sphere has a finitely generated fundamental
group; a cover is determined by its permutation
representation into `S_3`, with unique completion across
punctures, and agrees with the original algebraic cover
there. Each possible pinned cover has at most six shapes
by the decoder. Therefore the same finite-scheme
certificate and pre-q algebraic catalogue apply directly
to the branch constraints. The §3 original crossing
resultant then gives the same `J n^{5+o(1)}` payment.
There is no need to posit a characteristic-zero cover
having the modular branch set except through this
explicit polynomial certificate.

Arbitrary q-dependent arc choices, unrelated branch
support at a common absolute q row, non-affine source
changes of coordinates, and original root-uniqueness
exceptions are not priced by this statement.
[Exact regression](../experiments/check_support_pre_q_arc_catalogue.py)
checks the trace Gram coding on a two-step tower,
a smooth non-pure shape catalogue, finite branch-support
containment under the exact two-step reduction, and the
true q-row resultant. It is not an assertion that the new mask
has positive density in the unrestricted operator.
