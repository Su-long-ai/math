# Pure reduced residuals at leading drop: a flex–sextactic menu and a local cube condition

Work at a score-unit place of residue characteristic \(p>3\)
in the
[degree-nine stable boundary setting](fermat-boundary-stable-leading-reduction.md).
The exact genus-one one-place normalization has a primitive
cubic section whose leading \(s^3\) coefficient drops.
Consider the **pure reduced residual** subclass: its entire
reduced form is
\[
                 T^r Q_{3-r}(X,Y,Z),\qquad r=1,2,3,
\]
with no remaining terms involving higher powers of \(T\).
This qualification is essential. A general leading drop
may have residual form \(Q_2+TL_1+dT^2\) or \(L_1+dT\),
to which the main classification here does not apply.

In this pure subclass the normalized score-one sections
have a menu of at most \(82\) geometric possibilities
over \(\mathbb Q(\zeta_3,\sqrt[3]{2})\), and their reductions
away from the indicated small primes. If the original
score \(L\) is a unit and there is a genuine integral affine
point at the place, **\(L\) is a cube in the residue field**
(for the prime-field application over \(\mathbb F_p\)).
A separate final remark treats the nonpure plane case \(r=2\).

## 1. The pure residual factors

The stable boundary theorem shows that each nonboundary
geometric special image is rational and has one geometric
boundary place. For a line or irreducible conic factor
\(Q_0(X,Y,Z)\) of \(Q_{3-r}\), intersecting the score surface
with this pure factor produces the cyclic cubic cover of
the plane curve \(Q_0=0\) by
\[
                         L T^3=X^3+Y^3+Z^3 .
\]
Over an algebraically closed field this is either connected
or splits into three copies of the rational base at the
function field level. The connected case is impossible:
it would be an invariant rational one-place image under
\(T\mapsto\zeta_3 T\). On its normalization \(\mathbb P^1\)
the induced nontrivial automorphism of order three fixes
the unique boundary place and has another fixed point.
That point would be affine, whereas scalar multiplication
by \(\zeta_3^{-1}\) of all three affine roots has no fixed
point on a nonzero score surface.

In the split case each component maps birationally to
\(Q_0\). Its boundary places therefore lie above all points
of \(Q_0\cap D_\infty\), which must be a single point.
For a line this means a flex tangent (contact order three).
For a smooth conic it means contact order six at one point
\(R\) of the Fermat cubic. With one flex as origin,
\(6R\sim 6O_D\), so \(R\) belongs to \(D_\infty[6]\).
It cannot be a flex: the double flex tangent already has
the same restriction divisor and is the unique conic
section up to scalar. Uniqueness follows since restriction
from plane quadrics to \(D_\infty\) is injective and two
sections with the same divisor differ by a constant.
Thus \(R\in D_\infty[6]\setminus D_\infty[3]\).

Consequently \(r=2\) gives only the nine flex tangents.
For \(r=1\), there are the \(45\) unordered products of two
flex tangents (including equal factors) and the \(27\)
sextactic conics. For \(r=3\), there is just the pure
boundary support and no affine component. This is the
count \(9+45+27+1=82\), only in the pure residual subclass.

## 2. An explicit sextactic conic

The Fermat coordinate permutations and cube-root scalings
preserve the ternary cubic and act transitively on its
flexes. For any nonflex \(R\in D_\infty[6]\), the point
\(4R\) is a flex and \(R-4R=-3R\) is nonzero two-torsion.
Choose such a monomial automorphism sending \(4R\) to
\(O_D=[1:-1:0]\). After subtracting its value at the origin,
an automorphism of this elliptic curve preserves group
differences, so the image of \(R\) is nonzero two-torsion.
The three such points have coordinates
\([1:1:-\rho]\) with \(\rho^3=2\): the tangent to the
Fermat cubic must pass through the origin flex, which
gives \(X^2=Y^2\), and the alternative \(X=-Y,z=0\)
is the origin itself. This description is valid in
characteristic greater than three.

Let \(s=X+Y,\ t=X-Y,\ z=Z\), and put \(r_0=-\rho/2\).
Then \(4r_0^3=-1\), and the unique sextactic conic at
the above point is
\[
                        z^2-r_0 s z-r_0^2t^2=0 .
\]
Indeed it is smooth, \(s-z/r_0=0\) is tangent to it at
\([s:t:z]=[1:0:r_0]\), and on this conic the exact
heterogeneous cubic identity is
\[
 4(X^3+Y^3+Z^3)=s^3+3s t^2+4z^3=(s-z/r_0)^3 .       \tag{1}
\]
Its restriction meets the Fermat boundary exactly with
order six there, by tangency of the linear factor to
the conic. This also identifies all sextactic conics
over the fixed field in the introduction.

## 3. The local cube condition

If \(p\equiv2\bmod3\) the conclusion is automatic.
Otherwise the cube roots of unity are already in
\(\mathbb F_p\), so the Fermat flexes and the monomial
automorphisms used above are defined over the base.
In a flex tangent case, at any affine actual point
on the residual component two of the ordinary
cubes cancel and the remaining one is \(L\).
This also works for line factors defined only
geometrically: it is an equality of the three
actual ordinary cube values, which are in the
base field.

For a smooth conic factor the conic is the unique
quadric factor of the base residual and hence is
defined over \(\mathbb F_p\). Its sole boundary point
\(R\) is therefore rational over the same field.
The preceding monomial change over \(\mathbb F_p\)
makes \(\rho\) rational, so \(2\) and \(1/4\) are
cubes in the field. Identity (1) applied to the
integral point with \(T=1\) shows \(L\) is a cube.
In the \(r=3\) case there is no true affine point.
This argument needs no assumption that \(p\)
splits an unspecified rational-image inventory.

## 4. Nonpure \(r=2\): the remaining cusp plane

Suppose instead the reduced form is
\(T^2(L_1+dT)\), with an arbitrary lower \(dT\);
assume \(L\) not a residue cube and a true affine
point exists. The residual plane cubic cannot be
a line plus conic: its unique geometric line would
be defined over \(\mathbb F_p\), whereas the lines
of this diagonal score surface require a cube
root of \(L\) for the coordinate pair involving
\(T\). Nor can it be supported on three lines,
or on repeated lines: every affine base-field
point on any geometric line would have \(L\)
equal to the surviving ordinary cube. Thus the
plane cubic is geometrically irreducible and
has one boundary place, making its infinity
line tangent at a flex. A monomial change over
\(\mathbb F_p\) puts it in \(s=cT\).

Here \(c\ne0\), or the section would consist
of lines. The resulting plane cubic is
\[
             4z^3+3ct^2T+(c^3-4L)T^3=0.
\]
For \(c^3\ne4L\) it is smooth in characteristic
greater than three, directly by the three
partials. This contradicts rational normalization.
Hence \(c^3=4L\) and the residual is its cusp
plane. In particular in this nonpure \(r=2\)
case with noncube \(L\), the local cubeclass is
that of \(1/4\), equivalently \(2\). No general
nonpure \(r=1\) assertion is made.

[Exact sextactic identity check](../experiments/fermat_sextactic_residual_conic_checks.py).
