# Four independent ramification directions, not four copies of one receiver surface

This is a function-field statement for a true four-cube level. It
does not assert independence of local values under the arithmetic
point-counting measure. For an actual integer block, each of its
four **different signed corners** supplies a complementary triple
and at most one composite rational equation of its own level as
in the [explicit reciprocity note](signed-triple-brauer-reciprocity-and-fresh-conductor.md).
A corner from another block does not give another equation on a
fixed receiver triple unless its signed cube is the same.

Fix \(d\ne0\), let \(k\) be an algebraic closure of
\(\mathbb Q(\zeta_3)\), and let
\[
 X_d:\quad x_1^3+x_2^3+x_3^3+x_4^3=d .
\]
This smooth affine cubic threefold is geometrically integral:
the homogenized polynomial \(x_1^3+\cdots+x_4^3-dt^3\)
defines a smooth projective hypersurface over \(k\), hence
is integral. For each \(i\) choose any two distinct indices
\(j_i,k_i\ne i\) and put
\[
 L_i=d-x_i^3,\qquad
 r_i=\frac{x_{j_i}+\zeta_3x_{k_i}}{x_{j_i}+\zeta_3^2x_{k_i}},
 \qquad {\cal A}_i=(r_i,L_i)_{\zeta_3}\in\operatorname{Br}(k(X_d))[3].
\]
These are field symbols; they are **not** asserted unramified
Brauer elements of the full threefold \(X_d\).

Choose any \(u\in k\) with \(u^3=d\). The divisor
\[
             D_i:\quad x_i=u,\qquad \sum_{\ell\ne i}x_\ell^3=0
\]
is the irreducible affine cone over the smooth Fermat plane
elliptic curve \(E\). In the smooth ambient \(X_d\) its generic
point has a discrete valuation. The element \(x_i-u\) defines
the reduced irreducible divisor and has order one; the other
two factors in \(d-x_i^3\) are units there since \(u\ne0\)
and characteristic is zero. Thus \(\operatorname{ord}_{D_i}L_i=1\).
Both numerator and denominator of \(r_i\) are units at the
generic point, and the residue of \({\cal A}_i\) is its ratio
on the cone modulo cubes (or the inverse with the other residue
convention).

On \(E\), the line \(x_{j_i}+\zeta_3x_{k_i}=0\) cuts the curve
at one flex \(P\) with multiplicity three: substitution leaves
the cube of the remaining coordinate. The conjugate line cuts
it at a different flex \(Q\) with multiplicity three. Hence
\(\operatorname{div}_E(r_i)=3P-3Q\). If it were a cube in
\(k(E)\), the cube root would have the degree-zero divisor
\(P-Q\). This divisor is not principal: a nonconstant function
with just one simple pole defines a degree-one map from a
smooth genus-one curve to \(\mathbb P^1\), a contradiction.
Adjoining the transcendental cone scaling parameter does not
change the cube status of this constant element of \(k(E)\):
\(k(E)\) is algebraically closed in \(k(E)(t)\) (or directly
factor numerator and denominator of a proposed rational cube
root in \(k(E)[t]\)). Thus the residue is nonzero.

For every \(\ell\ne i\), both arguments of \({\cal A}_\ell\)
are units at the generic point of \(D_i\). Indeed \(x_\ell\)
varies along the cone, so \(d-x_\ell^3\) does not vanish
identically there. Likewise each linear form defining the
ratio is either a nonzero homogeneous linear form on the
three cone coordinates, or combines one of the varying
coordinates with the fixed nonzero \(u\). In neither case
does it vanish identically on the cone, which is not
contained in any plane. Their residues as Hilbert symbols
are therefore zero at \(D_i\). Testing one such divisor for
each \(i\) gives a diagonal nonzero residue matrix; the four
moving classes are linearly independent modulo constants in
this function field. There is no generic unramified
cancellation relation among them that would exchange their
different moving conductors.

This algebraic independence must not be substituted for
independence on actual integer residues. For instance,
at an inert \(p\ne3\) with \(p\nmid d\) dividing both \(L_i,L_j\),
the two **signed** coordinates satisfy \(x_i^3\equiv
x_j^3\equiv d\bmod p\), which forces \(x_i\equiv x_j\bmod p\).
If both local evaluations are active, choose the same ordered
pair of the other two coordinates in the corresponding
complementary triples. The primitive projective reductions
then coincide (the third, interchanged coordinate is a unit).
The normalized tame characters agree after dividing each
exponent by its own nonzero \(v_p(L_i)\) or \(v_p(L_j)\) mod3.
This concrete local overlap goes in the opposite direction
from independent sampling.
