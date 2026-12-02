# Pure switch W/Z degree transport and a full finite-field specialization example

This is a supplement to [endpoint primitivity by an exposed product](support-b04-endpoint-primitive-unique-infinity-product.md). It records the exact coordinate-degree transport and calibrates the need for the exposed-product argument with a full three-step tower whose leading fields are all the same. The fixture is an algebraic correspondence, not a positive-measure source or a true integer cycle.

## 1. One-step ratios are recoverable from cube endpoints

For a pure B04 edge put \(r=W'/W\), \(Z=W^3\), \(Z'=(W')^3\), and \(P(T)=(T-1)q(T)\) with \(q(T)=aT^2+bT+c\) as before. Work over algebraically closed characteristic-zero constants. The equations in the generic chart are
\[
                         P(r)=u/Z,\qquad r^3=Z'/Z.
\]
Here \(u\ne0\) and \(Z\) is nonconstant. There cannot be two distinct roots shared by \(P(T)-u/Z\) and \(T^3-Z'/Z\). Otherwise they are \(r,\zeta r\) with \(\zeta\) a nontrivial cube root of unity, and
\[
             0=P(r)-P(\zeta r)
               =(b-a)(1-\zeta^2)r^2+(c-b)(1-\zeta)r.
\]
If at least one coefficient on the right is nonzero, then \(r\) is constant (or the equation has no nonzero solution), contradicting \(P(r)=u/Z\). If both vanish, \(a=b=c\) and \(P(T)=a(T^3-1)\), excluded by the nontorsion leading gate. Thus the gcd has degree one, and \(r\in k(Z,Z')\). The argument is over the actual step function field and uses no choice of cubic root of either endpoint.

On a full pure path the ratio at every step is therefore rational in its two cube coordinates, and globally its physical field \(K_W\) is \(K_Z(W_0)\). If the full geometric degree was shown in \(W\), the complete path is irreducible and the simultaneous scaling \(W_i\mapsto\zeta W_i\) acts on that field, fixes \(K_Z\), and is nontrivial. This gives \([K_W:K_Z]=3\), and tower comparison with \(k(W_0)/k(Z_0)\) proves equal relative path degrees. Conversely if the full geometric degree was shown in \(Z\), the local cube-coordinate Hensel branches of the previous note give an embedding of \(K_Z\) into \(k((1/Z_0))\), in which \(Z_0\) has pole order one. It cannot be a cube in \(K_Z\). Adjoining \(W_0^3=Z_0\) is therefore cubic, reconstructs the physical path by the ratios, and again gives equal relative path degrees. This identifies the full-degree hypotheses, not the individual physical and cube variables themselves.

## 2. A full three-step common-leading-field example

Take the same pure correspondence at every step:
\[
 H(W,Y)=(Y-W)(55Y^2-77WY+25W^2)=2.
\]
It is the B04 shape \((\alpha,L_0)=(2,2)\), with distinct slot directions \(W,W+R,W+2R,W+4R\). Its two non-unit leading rates are \((77\pm\sqrt{429})/110\), both strictly between zero and one and distinct. Their ratio is not a root of unity. All leading quadratic fields are literally the same. Thus leading products commute, and in two and three steps one sees repeated products just from permuting different edge choices.

Nonetheless the full path has degree \(3,9,27\) at the first three stages. To verify this without asserting irreducibility on faith, define the monic endpoint resultants over \(\mathbb Z[1/55][W_0]\), starting with \(F_0(T)=T-W_0\):
\[
 F_{i+1}(Y)=\operatorname{Res}_T\bigl(F_i(T),(H(T,Y)-2)/55\bigr).
\]
The auxiliary specialization \(W_0=1\bmod7\) makes all three \(F_i\)'s irreducible over \(\mathbb F_7\), as checked by the [exact reproducible calculation](../experiments/check_support_full_cube_path_specialization.py). A generic factorization into monic factors over \(\mathbb Q(W_0)\) would descend to the integrally closed ring \(\mathbb Z[1/55][W_0]\) because the factors' coefficients are integral over it. Reducing would preserve positive monic degrees, contradicting the finite-field certificates. This is just irreducibility at a specialization **away from the carry**; it does not treat a native prime that divides \(u\).

The distinct rates are nonzero and in a fixed quadratic field, so the coprime-constant-field argument in the previous note makes these irreducible characteristic-zero towers geometric. The relative degrees also hold in cube coordinates by §1. Thus repeated leading products are compatible with a full exact tower: the single exposed product, not independence of all leading roots or fields, is the discriminating feature. The fixture is not part of the true cycle supplier.
