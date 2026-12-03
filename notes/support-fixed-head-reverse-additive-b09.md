# Reverse completion on a fixed physical boundary: quadratic Gauss and cubic Airy cancellation

This gives a polynomial **pure-additive** saving on literal B09 one-port matrices when the true center shore has size \(>p^{1+\epsilon}\) and, at one actual boundary, the true target mates have size \(>p^\epsilon\). It is the reverse of the [previous fixed-head completion](support-fixed-head-b09-witnesses.md), which required \(>p^{1/2+\epsilon}\) mates. The improvement uses a genuine completed sum over the raw **center plane**, not an introduced second port frequency. It covers the chord voltage and the actual graph voltage with principal Mellin character; the mixed nonprincipal problem is not claimed.

## 1. The complete source sum is \(O_k(p)\) with an isolated mate

Fix \(a\), the actual first target root. Write the source as \((x,x-j)\), target as \((a,a-r)\), their directed scores \(G_j(x)=f(x)-f(x-j)\), \(D_r=G_r(a)\). At a fixed additive \((\xi,\eta)\) the original phase is
\[
 W(j,x;r)=\frac{[\xi r+\eta(a-x)]\,[G_j(x)-D_r]}{j-r}.
\]
Consider a signed sum of \(2k\) such phases (the signs are those of a moment), with a nonzero gap \(r_*\) occurring in exactly one position. The coefficient functions of
\[
 F(j,x)=\sum_i\varepsilon_i W(j,x;r_i)
\]
are rational functions of \(j\) of degree \(O_k(1)\). At \(j=r_*\) its simple pole residue, up to a sign, is exactly
\[
 3r_*(x-a)(x+a-r_*)[\xi r_*+\eta(a-x)].
 \tag{1}
\]
No other term changes that residue.

If \(\eta=0,\ \xi\ne0\), \(F\) is quadratic in \(x\), with quadratic coefficient \(A(j)\) having a simple pole at \(r_*\). Outside a bounded number of \(j\)'s, completing the square makes the full \(x\)-sum a fixed Gauss factor of magnitude \(\sqrt p\) times \(\chi_2(A(j))e_p(D_0(j))\) for a rational \(D_0\) of bounded degree. Its tame quadratic inertia at \(r_*\) cannot be canceled by the Artin–Schreier twist. The completed \(j\)-sum is therefore \(O_k(\sqrt p)\) by the classical mixed Weil bound. The omitted \(O_k(1)\) slices cost \(O_k(p)\), so the completed **two-dimensional** source sum has magnitude \(O_k(p)\).

Suppose \(\eta\ne0\). Put \(h=2a-r_*\) and \(c=\xi r_*/\eta\). After the constant translation \(x\mapsto x+a\), the residue (1) is a nonzero scalar times
\[
 x(x+h)(x-c).
\]
Its cubic leading coefficient is nonzero, and its depressed linear coefficient is a nonzero scalar times \(-\tfrac13(h^2+hc+c^2)\). Assume this last quantity is nonzero at the isolated gap. For the literal graph gauge \(\xi=0\), this just deletes the one possible mate with \(r_*=2a\). For the combined additive gauges, the same nonzero condition deletes at most two gaps unless the quadratic in \(r\) is identically zero; that can only occur when \(a=0\) and \((\xi/\eta)^2-(\xi/\eta)+1=0\), not in the inert prime class \(p\equiv2\bmod3,\ p>3\).

Write the generic fully depressed polynomial as
\[
  F=A(j)u^3+L(j)u+L_0(j).
\]
The residue calculation gives a simple pole at \(r_*\) for both \(A\) and \(L\): the depressing translation has a finite limit there, and its operation on the residues is the usual cubic depression. In particular \(L^3/A\) has a pole. On the finite Kummer cover \(w^3=A(j)\) the change \(v=wu\) identifies the \(x\)-sum sheaf with the rank-two Airy sheaf for \(v^3\), pulled back along \(L(j)/w\), tensored with the rank-one additive character of \(L_0(j)\). This is a statement about the sheaf after base change, so it does not require each \(A(j)\) to be a cube in \(\mathbf F_p\).

[Katz, *On the monodromy groups attached to certain families of exponential sums*, Duke Math. J. 54 (1987), Theorems 17 and 19, especially printed p.55](https://web.math.princeton.edu/~nmk/old/monofam.pdf) gives geometric \(\mathrm{Sp}_2=\mathrm{SL}_2\) for this odd cubic with zero quadratic coefficient when \(p\ge7\). The map \(L/w\) is nonconstant (its cube has the displayed pole) and has bounded degree. Pullback on a nonempty curve open has finite-index geometric image for the separable part, and purely inseparable parts preserve the étale fundamental group. The connected group \(\mathrm{SL}_2\) thus stays the geometric group on the cover. A rank-one additive twist leaves its derived group acting by the standard irreducible rank-two representation. In particular there are no geometric coinvariants on the cover, and hence none for the original \(j\)-line sheaf either.

The resulting sheaf on the \(j\)-line is lisse away from \(O_k(1)\) points after removing poles and zeros of the coefficients: on this open the Kummer cover is tame and the pulled-back Airy description gives uniform conductor (bounded rational degrees for the pullback and twist). Descent through the bounded tame cover keeps Swan conductors bounded. Its Frobenius weights are at most one, since it is the degree-one compactly supported pushforward of this family of Artin–Schreier curves. With no \(H_c^2\), the Euler characteristic formula and [Deligne Weil II, §§3.3.1, 3.3.4](https://pmihes.centre-mersenne.org/item/10.1007/BF02684780.pdf) give the \(O_k(p)\) completed source sum. As before, the bounded number of missing \(j\)-slices cost \(O_k(p)\) outright.

These estimates also allow the original bare local chart restrictions: for each fixed real target chord the discarded raw-source subset defined by repeated roots, nonzero score/gap, and true quotient numerator/denominator failures has \(O(p)\) points by the [two-sided polynomial ledger](support-b09-lex-sparse-switch.md) on the complete source plane. The same is true for P-integer exact crossed zero failures on an actual source set, since they imply the corresponding modular zero. Inserting these standard flags into the \(2k\)-tuple changes the complete sum by \(O_k(p)\). An arbitrary hidden edge mask is not covered.

## 2. Moment and physical root-scale application

Fix the frequency and use either pure additive gauge separately, or the combined one with its bounded mate exceptions just listed. Let \(K(s;a,b)=e_p(W(j,x;a-b))\) on the genuine chart. For arbitrary complex coefficients \(v_b\) on actual mates, expansion over the complete source plane gives
\[
 \boxed{\displaystyle
 \sum_{(j,x)\in\mathbf F_p^2}
 \left|\sum_b v_b K(s;a,b)\right|^{2k}
 \ll_k p^2\|v\|_2^{2k}+p\|v\|_1^{2k}.}
 \tag{2}
\]
Indeed tuples with a singleton use §1; every other tuple has at most \(k\) distinct mates, each appearing at least twice, so the sum of their absolute weights is \(O_k(\|v\|_2^{2k})\) by grouping equal positions and using \(\ell^m\le\ell^2\) for \(m\ge2\). The bounded target mate exceptions can be paid as their actual absolute coefficients instead of entering this estimate.

On an independent actual source support, Hölder tests (2) against \(\|u\|_{2k/(2k-1)}\). In particular for \(|u|,|v|\le1\) with \(N,M\) physical sources and mates, the normalized bound, besides the bounded target deletion cost \(O(1/M)\), is
\[
 N^{-1/(2k)}p^{1/k}M^{-1/2}+(p/N)^{1/(2k)}.
\]
This is power-small when \(N\ge p^{1+\epsilon},\ M\ge p^\epsilon\) for sufficiently large fixed \(k\). For a single actual boundary row of the [global exact-code \(XY\) recut](support-global-exact-code-port-recut.md), collect the old physical target weights and source lift weights into \(v,u\) exactly as in the previous fixed-head theorem. The resulting estimate also tests an arbitrary center \(\ell^2\) vector, using \(\|u\|_{2k/(2k-1)}\le N^{1/2-1/(2k)}\|u\|_2\) on that support before old source weights. Thus a comparable-weight populated p-root-scale shelf can gain on nonzero additive frequencies of the principal-Mellin branch even at polynomially light target boundaries. This estimate does not force such a shelf in the old \(p\asymp n^2\) regime, sum across arbitrary choices of local spectrum, or give a nonprincipal-character lower.

## 3. Why this is not a mixed-quotient theorem

At the isolated gap \(j=r=a-b\), the source denominator \(B\) and numerator \(N\) of the true quotient both vanish at \(x=-b=r-a\), the *simple* root of the graph residue when \(2a-r\ne0\). In fact on that line in the center plane \(B=G-D\), \(N=-(G-D)/r\). Their derivatives in the transverse \(j\)-direction at \((j,x)=(r,-b)\) differ after scaling:
\[
 \partial_j B-(-r\,\partial_j N)=4ab,\qquad
 \partial_x B=-r\,\partial_x N.
\]
So the nearby Kummer numerator and denominator zeros can have genuinely different first-order slopes. In the scaling \(x+b\asymp j-r\) they survive together with a nonconstant linear additive local phase. One cannot treat the entire Mellin factor as a source-only rank-one twist of the Airy pullback. This is a missing mixed calculation, not an obstruction to every mixed cancellation theorem.

[Regression](../experiments/check_support_fixed_head_reverse_additive_b09.js): 1,278 genuine two-dimensional numerical comparison sums, 5,076 singleton pole verifications, including 3,348 cubic depressed-pole checks. The largest tested completed magnitude divided by \(p\) was 3.032. As usual the external monodromy theorem and the proved coefficient comparison, not the finite census, supply the uniform bound.
