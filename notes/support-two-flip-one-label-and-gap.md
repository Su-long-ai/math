# A single exact two-flip ratio plus one ordinary gap is a subpower code

**The unrestricted scalar theorem remains OPEN.** The [two physical matching flips](support-matching-two-live-flips.md) have a two-exact-label decoder from the old source row alone. This note replaces one of the exact rational labels by a different datum, **one actual ordinary flipped gap**. The ratio proof is an integer divisibility of a linear denominator, with a product/Pell alternative. The genuine positivity can keep the needed arithmetic charts. There is still no granted short menu for the surviving ratio or gap.

Keep the exact old \(E,t,D,s\) unit matching and narrow palettes, and the same \(H_a,H_b\). Write \(r=d-b,\ u=c-a,\ G=f(d)-f(b)\), \(Z=2G-t\), \(W=2g-t\), \(P=jk\), and take \(H_a,H_b\ne0\). Both displayed rational denominators of the old phases are exact nonzero. Positive \(t\)-row breaks ensure \(r,u\ne0\) exactly (distinct true physical matching edges). The reader is given the one **fixed actual integer** \(r\), not just its projection at some unknown prime.

## 1. Exact ratio and ordinary divisors

Let \(\rho=H_a/H_b\) be given exactly. From the literal two physical orientations,
\[
 Z=W\frac{(k+r)(j+u)-\rho(j-r)(k-u)}
           {(k+r)(j+u)+\rho(j-r)(k-u)} .                     \tag{1}
\]
If \(j+k\ne0\), its two affine linear forms in \(u\) are not proportional: \(W,\rho,k+r,j-r\) are nonzero and \(j+u,k-u\) have distinct roots. The actual denominator in (1) is nonzero since \(W\ne0\) and both label numerators are nonzero. If the denominator slope \(c=(k+r)-\rho(j-r)\ne0\), clear the polynomial-height label denominator and write \(Z=(a_0u+b_0)/(c_0u+d_0)\) in fixed integer coefficients. Exact \(Z\in\mathbb Z\) forces the integer \(c_0u+d_0\) to divide \(a_0d_0-b_0c_0\), a fixed nonzero polynomial-height integer. Hence there are only \(L\) possible \(u\). The fixed exact \(r,u,t\) [norm/line receiver](support-dual-flip-product-norm-and-determinant.md) then gives \(L\) actual targets. No condition lies on the size of the target's field residue, only on the exact ratio and one real gap.

## 2. Exact product alternative

If \(\Lambda=H_aH_b\) is the supplied rational value instead, then
\[
 Z^2(P-ru)^2
  = W^2(P-ru)^2-4\Lambda(j-r)(k+r)(k-u)(j+u).                 \tag{2}
\]
For fixed true \(r\), the right side is quadratic in \(u\), with leading coefficient \(W^2r^2+4\Lambda H_r\) where \(H_r=(j-r)(k+r)\). Its discriminant is exactly
\[
                  16\Lambda H_r^2\,[\,\Lambda(j+k)^2-W^2P\,].
\]
When both leading coefficient and discriminant are nonzero, clear \(\Lambda=m/n\) and replace the left square by \([nZ(P-ru)]^2\), multiplying the cleared right side by \(n\) as necessary. Completing the square gives a nonzero fixed quadratic norm in two integers of bounded height, with subpower solutions by the same uniform quadratic ideal-/unit-count argument. Then (1) of the cited norm note reads the true target given \(r,u,t\). This product route is a different sufficiency condition, not a claim that either chart always follows from the other.

## 3. The required exact conditions can be kept on the actual positive stock

At a selected native raw-profile prime, with source matching edges \(A=(x,v),B=(u_0,y)\), let \(d_A=x-v,d_B=u_0-y\), \(Q_A=Q_f(x,v),Q_B=Q_f(u_0,y)\) use the **difference** cofactor. The original two diagonal labels are \(H_a=Q_A d_B,\ H_b=Q_B d_A\) in the field, and \(r=v-y\), so
\(c=d_B(1-Q_A/Q_B)\). Exclude \(Q_A=Q_B\) and \(j+k=d_A+d_B=0\); with either fixed real matching edge these are proper bounded-degree equations on the other actual native \(C_s\), hence bounded menus in both directions. For the product route, letting \(p_0=f(x),q_0=f(u_0)\), the determinant \(W^2P-\Lambda(j+k)^2\) on the same profile is
\[
  [(j+k)(p_0-q_0)-g(j-k)]\,
  [(j+k)(p_0-q_0)+g(j-k)] .
\]
With \(A\) fixed and \(B=(u_0,y)\) varying on its integral native cubic, at geometric infinity \(y/u_0\to\zeta\), \(\zeta^3=-1\), the two factors have leading terms \(2\zeta u_0^4,-2u_0^4\); not identically zero. The leading coefficient of (2) on the profile is \(4g^2(v-y)^2+4Q_AQ_B d_A^2 d_B^2\), whose first term has pole order eight with nonzero coefficient and second at most four. The same conclusion holds with \(B\) fixed and \(A\) varying, by its nonzero \(v\)-slope at infinity. All these excluded conditions therefore give bounded native menus in both directions. The original exact matching-energy Schur bound and common positional Jensen, **before** raw matching, keep a simultaneous good \(R\) at only subpower cost. The two actual calibrated horizontal lower and physical repeat ledger remain the same \(R^{-2}\) scale. These native exclusions guarantee the exact nonvanishing conditions whenever the two ordinary words are observed on that selected profile.

Thus the new chart does not charge more positive width, but neither an exact \(\rho,\Lambda\) nor the exact flipped gap \(r\) comes free from a primitive signed lower. In particular a local residue of \(r\) from another actual prime is not the supplied integer \(r\).

[Exact check](../experiments/check_support_two_flip_ratio_or_product_gap.js) verifies both integer divisibility routes and their native nondegeneracy on true pure and nonpure private \(D=253\) matching fixtures.
