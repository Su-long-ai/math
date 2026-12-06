# Polynomial-height escape of actual pure reciprocal marks from prescribed carriers

**Unrestricted scalar E8 OPEN.** The pure-cube obstruction in [the jointly marked Plücker note](support-cm-joint-plucker-hensel-counterfamily.md) can avoid every specified finite proper algebraic carrier, with **polynomial height independent of its coefficients**. In particular the coprime-prime valuation lattice and all three reciprocal marks remain actual even outside every real ordinary raw relation with coefficients in \(\{-1,0,1\}\). This is a statement about one marked true scalar record, not an excess-size family in an arbitrary \(A\).

## 1. Integral tangent parametrization and the extra local seed

Write \(F(x)=\sum_{i=0}^7 \sigma_i x_i^3\) with four plus then four minus signs, and take the positive actual pure CRT starting record \(x\) from the joint Hensel construction. Denote its congruence modulus by \(Q\). Preserve its exact raw residues mod \(Q\). The projective Fermat cubic is smooth over characteristic zero and over each of the three native primes.

For the tangent hyperplane \(L_x(v)=\sum \sigma_i x_i^2 v_i=0\) put
\[
   Q_x(v)=\sum_i\sigma_i x_i v_i^2,\qquad C(v)=\sum_i\sigma_i v_i^3 .
\]
With \(w\in\mathbb Z^7\), the following homogeneous linear chart has exact integral tangent vectors:
\[
 v_j=x_7^2w_j\quad(j<7),\qquad v_7=\sum_{j<7}\sigma_jx_j^2w_j .
\]
The sign of slot 7 is negative. The last term is determined by the exact raw \(x\), not another residue copy. When \(C(v)\ne0\), the real rational point
\[
             \Psi_x(v)=x-3Q_x(v)v/C(v)                      \tag{T}
\]
is on the pure scalar cubic and in the same tangent hyperplane: indeed \(F(x+t v)=3t^2Q_x(v)+t^3 C(v)\).

For the pure seeds of the previous note the following \(w\)'s give \(Q_x(v)\equiv0\), \(C(v)\) a unit and \(\partial Q_x(v)/\partial w_0\) a unit. The exact derivative difference at step \(p\) used in the runnable regression is valid modulo \(p\).

| \(p\) | \(w\) | \(C(v)\bmod p\) | \(\partial_{w_0}Q_x(v)\bmod p\) |
|---:|---|---:|---:|
| 59 | \((2,2,1,1,0,0,0)\) | 16 | 11 |
| 71 | \((2,2,1,0,0,0,0)\) | 57 | 69 |
| 83 | \((2,3,2,0,0,0,0)\) | 36 | 74 |

The \(x\) from any depth or any allowed CRT change to \(T\) has the same seed mod \(p\). Lift just \(w_0\) at each prime to the exact desired precision of \(Q\), and CRT across the three primes, obtaining an affine integral lattice \(w=w^{(0)}+Q\mathbb Z^7\). On this entire lattice \(Q\mid Q_x(v)\) and \(C(v)\) is a unit at all the native primes. Thus (T) itself is \(p\)-integral and congruent to the starting real \(x\) through the full fixed precision. Its primitive matrix of actual \(R_1,R_2,R_3\) valuations is unchanged.

## 2. Choosing the starting tangent section outside finitely many carriers

From each given proper closed algebraic carrier on the pure scalar variety choose a defining polynomial that is not identically zero on that variety, and one of its homogeneous components with the same property. Existence of that component follows since the scalar cubic is homogeneous. Ignore constant nonzero components. Let \(D\) be the sum of the degrees of the chosen homogeneous polynomials and of the original defining polynomials chosen for final avoidance.

For any positive \(x\) with all coordinates distinct, the projective tangent section \(F=0,L_x=0\) is irreducible. Otherwise its defining cubic **on the tangent hyperplane** has a linear factor over the algebraic closure (or vanishes on the entire hyperplane), so the smooth ambient cubic contains a projective \(5\)-plane. This is impossible: on that plane all tangent derivatives along it vanish, and the remaining two normal derivatives are quadrics having a common projective zero over the algebraic closure, which would be a singularity. Thus each tangent section is a geometrically integral cubic hypersurface in its hyperplane, and spans that hyperplane.

A proper homogeneous degree-\(d\) cut on the projective scalar cubic has at most \(3d\) irreducible components, by the degree of this proper complete intersection. Any contained tangent section must be an entire maximal-dimensional component. Its tangent hyperplane is determined by its span. Therefore a finite list of at most \(3D\) tangent hyperplanes need to be avoided. We can change the PTE centre \(T\) by consecutive multiples of \(Q\) before starting the tangent construction, preserving all raw prime digits and original norm identity. Its eight offsets are distinct, and these choices give distinct tangent hyperplanes at positive \(T\): the positive ratio \((T+a_i)^2/(T+a_j)^2\) is strictly monotone for two distinct offsets. With \(3D+1\) choices after \(T\) is large enough, choose a starting tangent section not contained in any of the finite proper cuts. The eight raw starting coordinates are \(O_D(Q^3)\); by taking the initial \(T\) larger than twice every absolute offset, \(x/T\) is in the compact positive box \([1/2,3/2]^8\).

The tangent map (T) is Zariski dominant onto that affine tangent section: for \(z\) on the section take \(v=z-x\), and if \(C(v)\ne0\) then \(3Q_x(v)+C(v)=0\) gives \(\Psi_x(v)=z\). This open is nonempty; otherwise the irreducible cubic section would be contained in the nonzero quadratic zero locus \(Q_x(z-x)=0\) in its hyperplane. Each chosen nonzero homogeneous carrier polynomial of degree \(d\) therefore pulls back, after multiplication by \(C(v)^d\), to a nonzero polynomial in the \(w\)'s of degree \(3d\). In particular there is no need for a coefficient bound on those carrier equations.

## 3. Quantitative positive grid and exact integer readout

For every normalized positive \(X\) in the compact box above with \(F(X)=0\), the quadratic \(Q_X\) restricted to the tangent hyperplane has one-dimensional radical spanned by \(X\) and nondegenerate signature \((3,3)\). Indeed the original diagonal form has signature \((4,4)\), \(X\) is isotropic, and its orthogonal hyperplane for this form is precisely \(L_X=0\). The cubic \(C\) on this hyperplane is not divisible by the irreducible rank-six quadratic, or its complementary linear factor would again give a projective \(5\)-plane inside the smooth Fermat cubic. The real smooth quadratic cone is Zariski dense in its complex quadratic, so it admits a real tangent direction with \(Q_X=0\) and \(C\ne0\). At such a direction (T) leaves the positive vector fixed. By continuity there is a real product box of \(w\)-directions and a neighbourhood of \(X\) on which (T) is defined and all output roots are still positive. (The chart \(v_j=X_7^2 w_j\) is invertible onto the real hyperplane; its dependence on \(X\) is continuous.)

The normalized positive \(X\)'s in question form a compact set, so finitely many such pairs of neighbourhoods and product boxes cover it. There is therefore a bounded region and a uniform positive width for the finitely many possible direction boxes. The rational output normalized by \(T\) is unchanged by scaling \(w\): its correction \(Q_x(v)v/C(v)\) is homogeneous of degree zero in \(w\). For a sufficiently large constant integer \(K=K(D)\), the normalized affine lattice \((w^{(0)}+Q\mathbb Z^7)/(KQ)\) supplies a Cartesian grid in the appropriate box with at least \(3D+1\) entries per coordinate. Clear the cubic denominator and avoid all the genuine pulled-back carrier polynomials by the elementary polynomial grid bound, applied to their product. This selects an integer \(w=O_D(Q)\) in the right congruence class and gives a positive rational \(\Psi_x(v)\), still outside the chosen homogeneous components.

Now \(|v|=O_D(Q^7)\), \(|C(v)|=O_D(Q^{21})\), and the **positive integer** numerator vector \(|C(v)|\Psi_x(v)\) is \(O_D(Q^{24})\). The common denominator \(|C(v)|\) is a unit modulo \(Q\). Multiply this vector by an integer in \(|C(v)|^{-1}\bmod Q\) to retain exactly the starting raw residues. If any original defining polynomial is nonhomogeneous, along the selected ray it is not identically zero by the component already avoided. There are at most \(D\) excluded multipliers, so one of the first \(D+1\) admissible positive multipliers works, with size \(O_D(Q)\). This yields actual positive integer roots of height \(O_D(Q^{25})\) preserving all measured digits, hence the shared reciprocal depths and the primitive integer valuation lattice.

The constants can depend on the finite degree budget, but not on the carrier coefficients or the chosen depth. For instance avoid the finitely many nonzero ordinary additive forms with each coefficient in \(\{-1,0,1\}\): each such form cuts a proper subset of the pure scalar cubic. This produces a single actual true eight-root scalar record with **all 256 ordinary subset sums distinct**, while all three shared deep reciprocal marks and the exact unit valuation determinant survive. It rules out a purely local inference of an ordinary raw relation even from arbitrarily deep joint marks. It says nothing about how many such points the original arbitrary root set contains.

[Regression](../experiments/check_support_cm_joint_plucker_tangent.js) takes the true pure CRT rows, lifts the extra tangent \(Q_x\)-digit, uses the actual rational secant and integerizing scalar, verifies every raw digit and the cubic equation anew, and checks the 256 subset sums at four prescribed depths.
