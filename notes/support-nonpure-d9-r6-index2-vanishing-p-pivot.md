# The nonpure D9 quadratic subfield's vanishing \(p\)-pivot is paid

**Unrestricted cubic eighth moment OPEN.** This closes a new branch with all three \(C_0,\eta,12d+\eta\) nonzero on the fixed-head nonpure D9 degree-six-sum index-two shape. If the third residual's \(p\)-coefficient vanishes, the original physical eight-root records have the absolute \(M^{o(1)}n^4\) price. The proof uses a genus-two *fixed shape* projection and a conic's two infinity branches, not an unsupported elimination over complex characteristic alone. The opposite nonzero pivot and index one remain open.

## 1. Fixed genus-two projection

Use the [earlier quartic-square setup and scaling](https://github.com/Su-long-ai/math/blob/2d05863c66db53cc15a9ded6de2cf08ea98310e1/notes/support-nonpure-degree-nine-r6-index2-zero-C0.md), now with scaled \(c=C_0/(12d+\eta)^2\ne0\), scaled \(h=\eta/(12d+\eta)\ne0\), \(m=(12d+\eta)^{-1}\) and \(v=m^3\). These are rational on a true rational chart: the quadratic invariant is the centered square of the rational affine involution, depressing the cubic \(r\) is rational, and common scaling \(a^{-3}\) together with \(s\mapsto a s\) changes the nonzero leading \(Z/r\) coefficient by \(a\), so fixing it at \(-3\) needs no root extraction. The last scaling also preserves the original ratio \(l^2/k^3=\ell^2/\kappa^3\). Write
\[
 r=s^3+p s+q,\qquad Z=(-3r+b)s+c(s^2+2p/3)-hr/4 ,
\]
and \(X^3+kX-l=\operatorname{Res}_s(r,X-Z\bmod r)\). Use the true normalized equation
\[
 (s-(1-h)/12)Q_4(s)^2=\frac{4(l-Z^3-kZ)-v r^3-4mk r}{108r}.
\]
As before, the four highest comparisons determine monic \(Q_4\); the next residual \(F_4\) solves \(q\) with coefficient \(1/192\). Denote the remaining \(s^i\) residuals by \(g_i\). The exact certificate linked below gives
\[
  g_3=\text{an affine expression in }p,\qquad
  [p]g_3=-K/3981312,\qquad
  K=-110592c^2+196608cv-768c+65536v^2-3584v-5 .
\]
We are on \(K=0\). Its discriminant as a quadratic in \(c\), with \(v=m^3\), is
\[
 147456(458752m^6-12800m^3-11).
\]
The nonzero factor in parentheses has degree six and six simple roots. Hence all genuine rational pairs \((c,m)\) on \(K=0,\ v=m^3\) lift to the fixed smooth genus-two normalization of \(Y^2=458752m^6-12800m^3-11\). By [Faltings' finiteness theorem](https://geodesic.mathdoc.fr/item/IM_1983__73_143051/) there are only finitely many such pairs, even without a polynomial-height bound. This alone would not bound \(h,b,p\).

## 2. There is no positive-dimensional remaining fibre

Fix one such rational \(c,m\), put \(v=m^3\), and view \(P(h,b)=g_3\) at \(K=0\). It has total degree two, with constant \(b^2\) coefficient \(1/12\). It is geometrically irreducible for **all** such rational \(c,v\): the resultant with \(K\) in \(v\) of \(\operatorname{disc}_h(\operatorname{disc}_b P)\) has primitive degree 12, leading coefficient a unit mod 41, and no root mod 41. A rational zero of that primitive polynomial would have denominator prime to 41 (by its unit leading coefficient), then reduce to a root mod 41. Thus the \(b\)-discriminant is a nonsquare in \(\overline{\mathbb Q}(h)\). This also checks that there is no reducible conic carrying just one of the infinity directions.

On \(K=0\), \(g_1\) is quadratic in \(p\) with fixed leading coefficient \(-c^2/36\ne0\). Therefore any positive-dimensional component above \(g_3=0\) would dominate the integral conic. Take an infinity place above the conic branch
\[
 b/h\longrightarrow z_2=(288c-256v+1)/3456 .
\]
Indeed the leading equation at infinity is
\[
 \big[c+12(b/h)\big]\big[-288c+256v+3456(b/h)-1\big]=0,
\]
with its two roots distinct: \(256v=576c+1\) in \(K=0\) leads to the irreducible rational quadratic \(36864c^2-384c-1=0\). At any such place above the conic, \(p/h^2\) cannot have a pole, since the fixed \(p^2\) term in \(g_1\) would strictly dominate all other terms. More explicitly \(g_1(b=z h,p=w h^2)\) has degree at most 4 in \(h\); hence the coefficient of \(p\) grows at most \(h^2\), and its constant part at most \(h^4\) along \(b=O(h)\).

With finite residue \(w=p/h^2\), the \(h^4,h^5\) coefficients of \(g_1,g_0\), respectively, must vanish at \((z_2,w)\). Their exact resultant in \(w\) is a nonzero rational constant times
\[
          c^3(-576c+256v-1)^4(-144c+256v-1).
\]
The last factor would instead give \(1152c^2-96c-1=0\) from \(K=0\); this also has no rational root. The resultant is nonzero at every admitted \(c,v\), a contradiction. Thus the residual fibre is zero-dimensional, so altogether we get finitely many \(h,b,p,q\) and finitely many ratios \(l^2/k^3\). The Faltings argument does not enumerate those ratios.

## 3. Original price and scope

For each fixed original nonzero \(\kappa\), each ratio gives at most two true integer levels \(\ell\). On the inherited regular fixed-head gate, choose the actual head and one more actual root, and use the signed binary exact-score divisor bound; the opposite real level is then determined. This is the same \(M^{o(1)}n^4\) original physical price as in the earlier [degree-nine theorem](https://github.com/Su-long-ai/math/blob/a59e5a68b40a0f50d2d8ab42e5714edd7d806695/notes/support-nonpure-degree-nine-r3-shape-finite.md#4-real-count-and-limits), uniform even in a varying polynomial-height \(\kappa\). The standing zero-score/repeat gates are unchanged. No signed edge stock is replaced, and neither a positive carrier supply nor a signed lower is inferred.

**Exact evaluation certificate:** [f378cffc: experiments/check_support_d9_r6_index2_vanishing_p_pivot.py](https://github.com/Su-long-ai/math/blob/f378cffc40f8a01a4e896578b888e2b008272a21/experiments/check_support_d9_r6_index2_vanishing_p_pivot.py).
