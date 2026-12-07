# A uniform exact ordinary-moment curve receiver on a true cubic lag

**Unrestricted scalar eighth moment OPEN.** Every bounded-degree exact curve in the plane of the two true lower ordinary defects pays only \(L n\) rows at each exact nonzero old cubic lag. The curve may change with the lag, or with a whole **already read** source quadruple at that lag. This gives an \(Ln^5\) terminal for such forecasts. It does not assert their supply on the high raw-\(D\) population, nor allow replacing a modular curve by a rational one.

Let \(f(X)=aX^3+bX^2+cX+e\in\mathbb Z[X]\) with \(a\ne0\). Let \(A\subset[-M,M]\cap\mathbb Z\), \(n=|A|\), and permit coordinate-specific sign palettes of cardinality \(O(n)\) and height \(O_f(M)\). For an actual private lag quartet \(P=(x,y;u,v)\) (its four roots are pairwise distinct), put
\[
 h=x-y-u+v,\qquad g=x^2-y^2-u^2+v^2,\qquad
 t=f(x)-f(y)-f(u)+f(v).
\]
For every fixed \(D\) and \(\epsilon>0\), any nonzero plane polynomial of degree at most \(D\) cutting out a real or complex curve has
\[
 \#\{P:\ t(P)=t_0,\ F(h(P),g(P))=0,\ P\text{ private}\}
                      \ll_{D,f,\epsilon}M^\epsilon n
                   \qquad(t_0\ne0).                       \tag{1}
\]
Uniformity includes a curve initially described by coefficients with no known height bound.

## 1. Two physical polynomials and the only common curve

Put \(S=x+v\) and \(K=(x-y)(x-u)(v-y)(v-u)\). Once one actual source head \(x\) is fixed, let
\[
 \begin{split}
 A_x(h,g)&=g+h^2-2xh=2(v-y)(v-u),\\
 H_x(h,g)&=a h^3+3a hg-6a hx^2+2(t_0-bg-ch).
 \end{split}
\]
The exact identities are
\[
              3a A_x(h,g) S=H_x(h,g),\qquad
 R_{t_0}(h,g):=a h^4+3a g^2+4b h g+4c h^2-4t_0 h=12aK.   \tag{2}
\]
For the first, write the positive pair sum and product as \(S,P=xv\), the negative ones as \(S-h,Q=yu\). Then \(P-Q=hS-(h^2+g)/2\), and the difference of cubes is
\[
 (t_0-bg-ch)/a=h^3-3h Q+\tfrac32(g-h^2)S.
\]
Substituting \(P=x(S-x)\) gives the first identity of (2). The second is the standard quartic resultant identity for two monic quadratics (or direct expansion); the same \(K\) occurs in the [public fixed-\((t,K)\) fibre](https://github.com/Flatseafly/CubicMomentResearch/blob/f318a425e69944d691bdf23b08a985293f305c02/CMR_Community_Release_20261202/02_DK_Fiber.md). The purpose here is different: we do not fix \(K\) or either exact ordinary coordinate, and the real curve may vary arbitrarily. On every private quartet \(A_x\ne0\) and \(R_{t_0}\ne0\), so the entire shared resultant curve can be discarded without discarding any target.

We may choose an integer \(F\) of degree at most \(D\), coefficient height \(M^{O_{D,f}(1)}\), vanishing on all the physical points under consideration and sharing no absolute component with \(R_{t_0}=0\). In detail, the evaluation equations on the integer \((h,g)\) points have integer entries \(M^{O_D(1)}\). Rational or real nullity is the same, and Cramer's rule on maximal independent minors gives an integer basis of solutions with coefficient height \(M^{O_D(1)}\). There exists a rational vanishing polynomial coprime to \(R_{t_0}\): start with any nonzero rational nullspace element and divide out all common rational irreducible factors, with multiplicity where necessary. Each removed factor is nonzero at all actual private points. A shared absolute component of two rational polynomials gives a shared rational factor by taking its conjugates. Thus divisibility by any one rational prime factor of \(R_{t_0}\) is a proper linear subspace of the evaluation kernel. A bounded integer combination of that basis avoids their union (each proper subspace occupies at most one coordinate hyperplane's worth of a finite box). This proves the asserted uniform height choice. If there are no genuine points, there is of course nothing to bound.

## 2. Nonzero univariate resultant at all but boundedly many actual heads

For a fixed real integer \(x\) put \(g_0(h)=2xh-h^2\) and form
\[
                  \mathcal R_x
                    =\operatorname{Res}_h\!\left(F(h,g_0(h)),H_x(h,g_0(h))\right).
\]
Notice \(H_x(h,g_0(h))=2[t_0-(f(x)-f(x-h))]\), a genuine cubic in \(h\) with nonzero leading coefficient. A common geometric root has \(h\ne0\), since at \(h=0\) it equals \(2t_0\). Eliminating \(x=(g+h^2)/(2h)\) at such a root gives precisely \(R_{t_0}(h,g)=0\). Since the two plane curves have no common component, Bézout gives \(O_D(1)\) candidate \((h,g)\), hence \(O_D(1)\) possible exceptional \(x\). In particular if \(F(h,g_0(h))\) vanishes identically it is included among these exceptions. The argument works with nonreduced curves and singular intersections; distinct intersection points are bounded by the usual projective degree product.

For a good actual \(x\), \(\mathcal R_x\ne0\) is an integer of height \(M^{O_{D,f}(1)}\). At a true row on \(F=0\), its nonzero signed integer \(A_x=g-g_0(h)\) divides \(H_x(h,g)\) by (2), hence divides both \(F(h,g_0(h))\) and \(H_x(h,g_0(h))\) by polynomial congruence. The exact resultant Bézout identity gives \(A_x\mid\mathcal R_x\). Thus its possible signed values are \(M^{o(1)}\) uniformly. For one such value \(A_0\) the possible \(h\) lie on
\[
                       F(h,2xh-h^2+A_0)=0 .
\]
This has \(O_D(1)\) roots unless it vanishes identically. The latter possibility requires the parabola \(g=2xh-h^2+A_0\) to be a component of the **same fixed** plane curve \(F=0\); as \(x\) varies, these are distinct irreducible parabolas, at most \(D\) of them. Add their \(x\)'s to the bounded exceptional pool. For a generic head and each such \(h,g\), identity (2) determines \(S\) and hence \(v\); the negative pair sum and product are then fixed, with at most two orders. This proves \(M^{o(1)}\) rows per ordinary head.

## 3. Pay exceptional heads using the actual binary chord, not an unrestricted plane count

For one of the \(O_D(1)\) exceptional heads \(x\), choose \(v\) among the \(n\) actual roots. Then \(f(y)+f(u)=f(x)+f(v)-t_0\) is fixed. The usual depressed-cubic identity
\[
 27a^2f(z)=(3az+b)^3+(9ac-3b^2)(3az+b)+C_f
\]
makes its binary sum a product of the depressed-root sum and its quadratic cofactor, so the number of possible pairs is divisor-many away from the single resonant target \(27a^2(f(y)+f(u))=2C_f\). At most three actual \(v\) have that target; there even choosing \(y\) and solving a cubic for \(u\) only costs \(O(n)\). This handles signed palettes and the exact resonance; no hidden sign-tail restriction is used. Sum the costs over all actual heads to obtain (1).

Consequently on the original scalar octets split into two true private lag quadruples \(P,P'\) with the same \(t\ne0\), assigning to **each already fixed \(P\)** any menu of at most \(J\) curves of bounded degree for the actual \((h(P'),g(P'))\) pays \(O_{D,f,\epsilon}(JM^\epsilon n^5)\): there are at most \(n^4\) actual initial quartets, and each of the selected curves has the stated same-\(t\) receiver. No \(t\), prime-vector or second-shore labels are added independently of that first quartet. This terminal is available to any cross-prime inverse theorem which genuinely supplies such an exact curve. A finite-field relation on one prime, or a sparse curve in a different native gap chart, is not that supply.

Quantitatively, if the coprime receiver polynomial already has coefficient height \(M^{O(D)}\), the same resultant argument has log-height \(O_{f}(D\log M)\) (up to degree-log terms); divisor loss should not be claimed subpower at arbitrary growing degree. The unconditional assertion here keeps \(D\) fixed.

[Finite regression](../experiments/ordinary_curve_integer_resultant.js): 3,711 private physical quartets, 14,844 exact resultant divisibility tests (including three different leading/sign choices), 99 private \(h=0\) cases, 3,711 exceptional parabola checks, and one actual nontrivial common-root head. The uniform theorem is by the height and Bézout argument, not fitted to these examples.
