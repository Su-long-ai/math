# A full fifth-scale payment for the raw residual-quadric pencil

**Unrestricted cubic eighth moment OPEN.** This is a genuinely nonlinear subclass of the remaining whole raw surfaces. Both the rational pencil member and all affine coefficients can vary freely with the exact original score and with the selected carrier. The result does not assert that arbitrary degree-six raw carriers belong to this pencil.

Use the true signed raw coordinates \((x,y,z,w)\) of one four-root row, \(f(X)=X^3+\kappa X\), and work at the actual nonzero \(C=f(x)+f(y)+f(z)+f(w)\). The known opposite-score and true cancellation exceptions are paid in the original weight. Write
\[
 U=x+y,\quad V=z+w,\qquad A=x^2-xy+y^2+\kappa,\quad B=z^2-zw+w^2+\kappa .
\]
Then \(C=UA+VB\). Let an actual assigned substock of rows lie on a rational raw quadric of the form
\[
                b A-a B=(aU+bV)\,\Lambda(x,y,z,w),                 \tag{1}
\]
where \([a:b]\) is any rational pencil direction and \(\Lambda\) is an arbitrary rational affine linear form. This includes either coordinate axis of the pencil. It allows a fixed permutation to identify the two genuinely signed binary blocks; the finite number of permutations does not change the bound. For each such actual carrier and \(C\), the true row count is \(O(Ln)\), uniformly without an assumed coefficient height. Therefore \(J\) supplied carriers at each \(C\) cost \(O(LJn^5)\) in the original positive opposite-weighted normalization, by \(\sum_C m_C\ll n^4\).

## 1. Recover small exact coefficients if necessary, not an extra name

Normalize \(b\ne0\) and put \(\lambda=a/b\). On the actual finite set of selected rows, (1) is a consistent linear system for the five affine coefficients of \(\Lambda\) with one auxiliary parameter:
\[
     (\lambda U_i+V_i)(1,x_i,y_i,z_i,w_i)\,h=A_i-\lambda B_i .
\]
All raw data have polynomial height. For any \(\lambda\) outside the actual set of ratios \(-V_i/U_i\) with \(U_i\ne0\), the coefficient matrix has the same rank \(r\le5\) as the ordinary raw affine evaluation matrix (inactive zero rows, if any, are the already paid simultaneous cancelling pairs). If a supplied solution's \(\lambda\) is one of those ratios, it already has polynomial height. Otherwise consistency is vanishing of all augmented \((r+1)\)-minors.

Each such minor is a fixed-degree integer polynomial in \(\lambda\) with polynomial-height coefficients. If one of them is nonzero as a polynomial, a rational root has polynomial height by the rational root theorem, allowing the harmless zero root separately. If all are identically zero, choose any integer of size \(O(1+n^4)\) avoiding the finitely many exceptional ratios: it has the same rank and is itself a valid parameter for all selected rows. Now a maximal independent subsystem and Cramer's rule give a rational consistent \(h\) of polynomial height (put free variables to zero). If the supplied \(\lambda\) was exceptional, do the same Cramer step at that exact rational value, using the lower actual rank. When \(b=0\), fix \(a=1\) and solve the one plain rational linear system; equivalently swap the two pairs. This produces a bounded-height certificate of (1) on the whole assigned physical substock, not merely on the interpolation rows.

## 2. The exact score has a divisor of a real two-gap linear form

For \(b\ne0\), normalize the recovered \(a,b\) as primitive integers and write \(D\) for an integer clearing the five affine denominators. The literal integer score satisfies
\[
              bC=(aU+bV)\,\big(B+U\Lambda(x,y,z,w)\big).             \tag{2}
\]
Thus \(aU+bV\ne0\) and divides the known nonzero polynomial-height integer \(D b C\). For \(b=0\) swap the pairs and apply the corresponding identity with nonzero coefficient \(a\). There are only \(L\) possible values \(\rho=aU+bV\) at this exact \(C\) and carrier.

Fix such a \(\rho\ne0\). The equation \(aU+bV=\rho\) is an actual affine line in the two signed gap coordinates, covered by the [true affine gap-line bound](https://github.com/Su-long-ai/math/blob/23722718f6098e3c002c9313eaf813733c9fe781/notes/support-fixed-C-affine-gap-lines-and-bilinear-gauge-pricing.md#1-affine-gap-lines-at-a-fixed-nonzero-c). Here one can also see the whole arithmetic directly. Take \(a\ne0\) after swapping if necessary, fix the actual \(x\), and put \(F_x(t)=f(x)+f(t-x)\). Since \(V\mid f(z)+f(w)\) and \(aU\equiv \rho\bmod V\), polynomial reduction after clearing \(a^3\) gives
\[
                  V\mid a^3\big(C-F_x(\rho/a)\big).
\]
There is no inversion of \(a\) modulo \(V\). The right side as a polynomial in \(x\) is quadratic with nonzero leading coefficient since \(\rho/a\ne0\), so at most two true \(x\)'s make it zero. For every other \(x\), \(V\) is in a divisor menu, then \(U\) and \(y\) are read, and the remaining true pair with specified sum \(V\ne0\) and specified cubic score has at most two ordered lifts by its product. An exceptional \(x\) allows \(n\) actual second roots, with a nonzero complementary cubic score then giving at most \(L\) actual pairs. The zero complementary scores on the signed injective tail are already paid true cancellations. This is \(O(Ln)\) per line and hence \(O(Ln)\) per quadric by (2), as asserted. No order of the real roots or sign change of the original total is needed.

## 3. Concrete subfamilies and the exact boundary of this argument

For \(a=b=1\), \(A-B=(U-V)(U+V)-3(xy-zw)\). Thus every true adaptive quadric
\[
                         xy-zw=(U+V)\,\ell(x,y,z,w)
\]
with rational affine \(\ell\), no matter its originally fitted height, is covered. In particular the genuine translated equal products
\((x+p)(y+p)=(z-p)(w-p)\) for any rational \(p\) fit it with \(\ell=-p\). On the ordinary-sum plane \(U+V=0\), the restriction \(xy-zw\) splits into two actual signed cancellation factors \((x+z)(y+z)\). The full pencil (1) allows any rational linear combination of the two binary sums, not just this symmetric case.

Geometrically \(\{U=V=0\}\) is the genuine balanced cancellation plane of the zero-score cubic, and (1) restricts on the pencil member \(aU+bV=0\) to the residual quadratic of that cubic. The unconstrained affine term times \(aU+bV\) does not change this restriction. Opposite translations and variable ratios are therefore included, while an arbitrary quadratic whose restriction is unrelated to this residual factor is not. In particular a generic raw \((2,3)\) complete intersection is not treated by this identity.

[Exact regression](../experiments/check_raw_residual_quadric_pencil.py) verifies the factor equations, actual nonzero two-gap divisors on varying rational pencil members and affine terms, and genuine translated equal-product examples.
