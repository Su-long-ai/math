# A shifted elliptic score forbids the remaining constant-square section

This settles the remaining constant-square norm in the [original two-boundary section test](https://github.com/Su-long-ai/math/blob/b627ff959a0e91109ef5c62ea54ba2e49fc998a5/notes/support-two-boundary-section-norm.md). It applies to genuinely variable-coefficient bidegree-\((2,2)\) carriers with two physical Newton slopes on each boundary, all fixed \(\kappa\), and one fixed true nonzero \(t\). It excludes the *geometrically split raw fixed-head curve* on a genuinely rich carrier, not all possible carriers of this bidegree.

## 1. No finite rational section of a generic directed cubic score

For an indeterminate \(H\), complete the genuine directed score \(f(u)-f(v)=H,\ f(z)=z^3+\kappa z\). In gap and midpoint coordinates \(k=u-v,\ m=u+v\), it is \(k^3+3km^2+4\kappa k=4H\). Its smooth projective curve is the elliptic curve
\[
 E_H:\quad Y^2=X^3-3\kappa X^2-\tfrac{27}{4}H^2,\qquad
             X=\frac{3H}{k},\quad Y=\frac{9Hm}{2k}.         \tag{1}
\]
The rational origin is at infinity. Every finite raw solution for \(H\ne0\) has \(k\ne0\) and gives an affine point of (1).

For \(\kappa=0\), any finite pair of functions \(u(H),v(H)\in\mathbb Q(H)\) would give the map \(w\mapsto(u(w^3)/w,v(w^3)/w)\) from \(\mathbf P^1\) to the fixed Fermat elliptic curve \(A^3-B^3=1\). The map is constant. A nonzero constant coordinate contradicts invariance of \(u(w^3)\) or \(v(w^3)\) under \(w\mapsto\omega w\). Thus there is no finite raw rational section.

For \(\kappa\ne0\), the elliptic surface is rational over \(\overline{\mathbb Q}\): the finite \((u,v,H)\) system is the graph of the polynomial \(H=f(u)-f(v)\), birational to (1). In short Weierstrass form,
\[
 a_4=-3\kappa^2,\quad a_6=-2\kappa^3-\tfrac{27}{4}H^2,\quad
             \Delta=-729H^2(16\kappa^3+27H^2).
\]
At \(H=0\) the minimal model has \(c_4\) a unit and discriminant order two (type \(I_2\)); the other two finite singular fibres are \(I_1\). At infinity \(w=1/H\), the scaling \(X_{\rm short}=w^{-2}X'\), \(Y=w^{-3}Y'\) gives \(v_w(a_4)=4,\ v_w(a_6)=4,\ v_w(\Delta)=8\). It is minimal since \(v(a_6)<6\) and is type \(IV^*\) by the characteristic-zero Kodaira/Tate table. The reducible root lattice is \(A_1\oplus E_6\). [Oguiso–Shioda, Theorem 3.1 and Proposition 3.5(i)](https://www.researchgate.net/profile/Tetsuji-Shioda/publication/240320684_The_Mordell-Weil_lattice_of_a_rational_elliptic_surface/links/5704b7fe08ae44d70ee06790/The-Mordell-Weil-lattice-of-a-rational-elliptic-surface.pdf) give geometric rank \(8-(1+6)=1\), and no torsion since the square of its order divides the squarefree determinant \(2\cdot3\). The visible nonzero section \(P=(0,3\sqrt{-3}H/2)\) is therefore nontorsion. Complex conjugation sends it to \(-P\), hence acts as \(-1\) on the rank-one group tensored with \(\mathbb Q\). Thus \(E_H(\mathbb Q(H))\) consists only of the origin, proving the no-section claim for \(\kappa\ne0\) as well.

## 2. The two original shifted score curves are not isogenous

Over \(\overline{\mathbb Q}(G)\), \(E_G\) and \(E_{G-t}\) are not isogenous when \(t\ne0\). For \(\kappa\ne0\) the finite bad places of \(E_G\) are \(0\) and the two roots of \(16\kappa^3+27G^2\). For \(\kappa=0\) its only finite bad place is \(0\): the minimal model has discriminant order four and \(a_6\) of order two. In both cases the corresponding set for \(E_{G-t}\) is its translate by \(t\), and a nonempty finite set in characteristic zero is not fixed by nonzero translation. Isogenies preserve good reduction by rational Tate modules and the Néron–Ogg–Shafarevich criterion. A nonconstant morphism \(E_G\to E_{G-t}\), after subtracting its value at the origin, would be a nonzero isogeny.

## 3. The third rational gap is forced over the correct original base

Let \(F(J,K,G)\) be the genuine irreducible quadratic carrier of the earlier note, \(B=\mathbb Q(J,G)\), and \(L=B(K)\) its quadratic row field. The **actual** raw midpoint squares are
\[
          D_+=\frac{4G-J^3-4\kappa J}{3J},\qquad
          D_-=\frac{4(G-t)-K^3-4\kappa K}{3K}.             \tag{2}
\]
The true upper-head extension is \(L(\sqrt{D_+})\); the earlier Newton discriminant gate gives \([L(\sqrt{D_+}):L]=2\). These are not freely selected square roots exposed after the count.

In the residual constant-square norm case the prior regular constant-base descent makes \(D_-\) a square in \(L(\sqrt{D_+})\). The square-class kernel for a quadratic extension gives \(D_-=d(a+bK)^2\) with \(a,b\in B\) and \(d=1\) or \(D_+\). Substitute into the true lower equation:
\[
        K^3+3d(a+bK)^2K+4\kappa K-4(G-t)=0.              \tag{3}
\]
The polynomial is genuinely cubic over \(B\): \(1+3db^2\ne0\), by formal reality for \(d=1\), and for \(d=D_+\) by evaluating on a real open set with \(J>0,\ 4G>J^3+4\kappa J\) and away from poles. The genuine minimal quadratic of \(K\) divides (3), hence its third root \(r\in B\) is rational and nonzero. Put \(m_3=\sqrt d\,(a+br)\). The auxiliary pair with gap \(r\) and midpoint \(m_3\) satisfies the exact lower directed score \(G-t\); it is an algebraic obstruction, not an original row added to the measure.

If \(d=1\), this is a rational map \(\mathbf P^1_J\to E_{G-t}\) over \(\mathbb Q(G)\), hence constant. The constant is \(\mathbb Q(G)\)-rational (evaluate the extended map at a rational point of the domain), and is finite raw at the generic parameter. This contradicts §1. If \(d=D_+\), the domain with coordinates \((J,\sqrt{D_+})\) is exactly the upper score curve \(E_G\), by (1). A nonconstant map contradicts §2; a constant map can again be evaluated at the rational upper origin and contradicts §1. There is no change of level in either argument.

## 4. Effect on the original remaining carrier

If any leading boundary norm is nonconstant modulo squares, the earlier test pays only \(M^{o(1)}\) actual revealed heads, hence \(O_D(M^{o(1)}n)\) original rows. An odd boundary order forbids the section; a constant nonsquare cannot be evaluated at a smooth true row outside the paid exceptions. Constant square, the only remaining category, is impossible by §§1–3. Thus for **every fixed cubic**, a truly rich rational carrier with genuine two slopes in both gap directions has generic fixed-actual-head raw curves geometrically irreducible of degree **four** over the true first mate, in both orientations. The nonsplit degree-four curves and the unrestricted eighth moment stay open.

[Exact regression](https://github.com/Su-long-ai/math/blob/1d6dde9284997e176d2705d0d86ef584dfc2a8a7/experiments/support-two-boundary-shifted-elliptic.js) gives 11,366 original score/model identities, 361 discriminants and 3,888 exact third-gap factorizations. It does not replace the elliptic-surface theorem or establish original integer richness.
