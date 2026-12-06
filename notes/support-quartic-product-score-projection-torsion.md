# Quartic raw projection collapse and the torsion-boundary elliptic receiver

This concerns the **exact** two-surface alternative of the [native whole-helper envelope](support-native-whole-helper-algebraic-envelope.md) and the main [rational product-gap/score receiver](https://github.com/Su-long-ai/math/blob/eb3701f64b117f85957eaebb453fec8eb7e24c03/notes/original-rational-product-score-receiver.md). It does not assume that an arbitrary actual surface projects to a curve. For the projection-collapse branch it proves that raw carriers of degree \(\le3\) yield only rational images; degree four yields only one new elliptic form. For that form, **every rational torsion marked boundary** is divisor-paid on the actual rows. Infinite-order elliptic boundary and dominant surface images remain open.

## 1. Exact fibre geometry in the physical product-gap and score

Fix the true nonzero level \(t\), and write \(j=x-y,\ k=u-v,\ m=x+y,\ n=u+v,\ Z=jk,\ g=f(x)-f(y)\). Thus \(g-t=f(u)-f(v)\). Work on the actual unit locus \(Zg(g-t)\ne0\); omitted exact zero-score rows are the familiar repeated/binary-degenerate branches, not a change of format. On a fibre of \((Z,g)\) one has
\[
k=Z/j,\qquad
 m^2=(4g/j-j^2-4\kappa)/3,\qquad
 n^2=(4(g-t)j/Z-Z^2/j^2-4\kappa)/3 .
\]
Over an algebraic closure of the field of the two coordinates, the first rational function has odd pole at \(j=0\) and even pole at infinity; the second has those parities exchanged. Thus both squareclasses, and their product, are nonsquare. This gives the genuine geometrically integral degree-four cover of the open \(j\)-line, with basis \(1,m,n,mn\) over its function field, for **every** specified unit projected point (and also generically over a curve in the image). Monic quadratic elimination realizes this cover on the true affine unit locus, not just at one branch. A true two-dimensional component with one-dimensional image must contain the entire generic physical algebraic fibre, by dimension and its irreducibility. A fixed image point already has divisor-boundedly many true rows.

In particular a nontrivial raw affine hyperplane cannot contain a one-dimensional unit fibre: its equation would give \(\gamma m+\eta n+\alpha j+\beta Z/j=h\); basis independence forces all coefficients and \(h\) to zero. Thus affine-hyperplane scalar surfaces on this open project dominantly to the two-dimensional \((Z,g)\) plane, not to a missing rational curve.

For any raw polynomial \(P\) of degree \(\le3\) not identically zero on the true cubic level, reduce it in the above basis. Each Laurent-\(j\) coefficient is at most linear in \(g\) over \(\mathbb Q(Z)\), since at most one \(m^2,n^2\) substitution occurs in an original monomial. At least one coefficient is nontrivial (over the generic \((Z,g)\)-plane, irreducibility and the same basis identify the original function field). On a collapsed image it must vanish. A nonzero such rational-coefficient linear equation in \(g\) gives only vertical components or rational graphs \(g=R(Z)\), after clearing denominator powers of the unit \(Z\). Thus all collapsed degree-\(\le3\) surfaces are priced by the main rational-curve receiver.

## 2. The degree-four boundary is one elliptic model

At raw degree four an odd parity term (coefficient of \(m,n,mn\)) still has at most one square substitution and gives only linear coefficients in \(g\). Write the even part using
\[
C_1=(3m^2+j^2+4\kappa)/4=g/j,\qquad
C_2=(3n^2+k^2+4\kappa)/4=(g-t)/k.
\]
Assign weights \(1,1,2,2\) to \(j,k,C_1,C_2\). The polynomial has shape
\[
P_4(j,k)+P_2(j,k) C_1+Q_2(j,k) C_2+a C_1^2+b C_1 C_2+c C_2^2.
\]
Only Laurent exponents \(-2,0,2\) in \(j\) can have a coefficient quadratic in \(g\). For exponent \(-2\) the full coefficient is
\[
 a g^2+b_1 Zg+a_1Z^2+a_2 Z^3.
\]
On \(Z\ne0\), put \(v=g/Z\); the equation is linear in \(Z\) or univariate in \(v\), so every irreducible image component is rational if this coefficient is nonzero. The \(+2\) coefficient is the mirror with \(g-t\). Therefore a positive-genus curve image must come from exponent zero: all nonzero linear-\(g\) coefficients, and both mirrored pure-square coefficients, have been excluded by genus. Its sole remaining nontrivial relation, after clearing \(Z\), has the form
\[
                 g(g-t)=Z(A Z^2+B Z+C+Dg).                     \tag{1}
\]
A genuine genus-one geometric image is precisely a smooth plane cubic of this form; if \(A=0\) the curve is at most conic, and singular integral cubics are rational. The affine coefficients are of polynomial height when \(P\) is a bounded-minor helper-envelope equation. For a separately supplied model of arbitrarily large height, either there are \(O(1)\) actual image points, already paid by the fixed score divisor bound, or its degree-three rational projective equation has polynomial height by the usual unique-evaluation-kernel Bézout argument from the main rational-curve note. All field computations above are characteristic zero; they do not require a measured prime to have unramified or full affine fibre.

## 3. Boundary zeros and all rational torsion boundaries

For a true row put \(a_1=g/j,\ a_2=(g-t)/k\); these are actual integers. On (1),
\[
                  a_1 a_2=A(jk)^2+Bjk+C+Dg.
\]
For \(C=0\), clearing fixed coefficient denominators and reducing this physical equation after multiplication by \(k\) modulo the literal \(j\) gives \(j\mid L_0 t f'(x)\), for a fixed nonzero integer coefficient denominator \(L_0\). Here \(a_1\equiv f'(x)\) and \(g-t\equiv-t\bmod j\). Thus fixing one true upper head permits divisor-many \(j\), then \(g\) and the lower exact score give only divisor-many real lifts. The finitely many exact derivative-zero heads each cost at most \(Ln\) by directly choosing the actual upper mate. Mirrored argument at \(k\) handles \(C+Dt=0\). This is a scalar fifth-power cut. Hence assume \(C(C+Dt)\ne0\) below.

For the smooth cubic (1), the unique infinity is \(O=[0:1:0]\) in coordinates \([Z:g:W]\), smooth with \(\operatorname{ord}_O Z=-2,\operatorname{ord}_O g=-3\). Its two distinct marked points \(P_0=(0,0)\), \(P_1=(0,t)\) satisfy \(P_1=-P_0\) with this origin since \(\operatorname{div}(Z)=P_0+P_1-2O\). If \(P_0\) is torsion, its order \(r\) is bounded by 12 over \(\mathbb Q\) by [Mazur, *Modular curves and the Eisenstein ideal*, III (5.1)–(5.2)](https://www.numdam.org/item/PMIHES_1977__47__33_0.pdf#page=125). The argument works for any fixed bounded \(r\).

Here is a uniform polynomial-height certificate for the [boundary-unit theorem on main](https://github.com/Su-long-ai/math/blob/52ba683d/notes/original-boundary-unit-product-score.md). The set
\[
\{Z^i:2i\le r\}\ \cup\ \{Z^i g:2i+3\le r\}
\]
is a basis of \(L(rO)\) by distinct pole orders and genus-one Riemann–Roch dimension. For each marked point impose the first \(r\) Taylor coefficients at that point to vanish in local parameter \(Z\). The implicit equation recursively calculates \(g(Z)\) with denominators powers of the nonzero coefficient \(-t\) or \(t\) at the two points. The finitely many needed coefficients have polynomial height. Torsion gives precisely one nonzero projective solution at each point, with divisors \(r(P_0-O)\) and \(r(P_1-O)\). Bounded-size minors produce integral polynomial functions \(U,V\), of polynomial coefficient height and bounded degree, with precisely those divisors.

Now \(UV=h Z^r\) as rational functions on the cubic, because the divisors agree. The scalar \(h\) is nonzero rational and of polynomial height: compare the coefficient of the unique leading pole term at \(O\) in each chosen basis polynomial with the leading pole term of \(Z^r\), using the local chart at \(O\) where \(W/g_{\rm proj}\sim A (Z_{\rm proj}/g_{\rm proj})^3\). This uses only the fixed exponent \(r\), the two bounded-height leading coefficients and the bounded-height nonzero coefficient \(A\) of (1). Multiplying \(U\) by the denominator of \(h\) gives the integral polynomial certificate with integer nonzero scalar in the main theorem. Its two cross-evaluations \(V(P_0),U(P_1)\) are nonzero because the divisors are distinct. Thus the main actual-row boundary-unit receiver applies unconditionally to the entire rational-torsion branch; it gives \(\ll L n\) actual four-root rows per true \(t\) and \(L n^5\) original scalar records for a subpower per-level menu. This step supplies explicit bounded-height witnesses; no qualitative statement that a varying torsion function is small is being used.

## 4. Exact obstruction and residual

If \(P_0\) has infinite order, a divisor \(aP_0+bP_1-(a+b)O\) is principal only when \(a=b\), because its Abel–Jacobi class is \((a-b)P_0\). There is therefore no rational function supported only on these marked points and infinity that separates the two physical gap valuations. In the equal-order case the function is a scalar multiple of a power of \(Z\), which rereads \(jk\), not \(j\). This is an obstruction to this particular S-unit argument, not a general point-count lower bound.

For the explicit 3-torsion subcase \(B=C(C+Dt)/t^2\), putting \(c=C/t,\ e=D+c\) gives
\[
                    (g+cZ)(g-t-eZ)=A Z^3,
\]
so \(h=g+cZ\) is a tangible tangent function with triple zero at \(P_0\). The [physical regression](../experiments/check_support_native_product_score_torsion.js) verifies this model and a genuine infinite-order model on the same two real pure-cubic rows. It also checks the finite field good-reduction counts certifying the latter has no rational torsion at all. The main unrestricted scalar estimate remains open.
