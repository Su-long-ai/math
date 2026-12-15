# Conditional larger palette and early algebraic receivers

2026-12-15 UTC · **Quantitative conditional receivers only.**

## Six genuine marks relax the absolute-Fourier threshold

Let \(I_6(\mathcal A)=\int|\sum_{x\in\mathcal A}e(x\vartheta)|^6\,d\vartheta\) for genuine \(y\)-smooth roots, and consider six pairwise coprime genuine factors \(q_i=X^{1/7+o(1)}\), one per actual root, with \(P=\prod_i q_i=X^{6/7+o(1)}\). Use the literal cofactor ranges \(U_i\), optionally intersecting them with the appropriate unit class and palettes if those restrictions were needed in the original sector, and \(|U_i|\le N_i=X^{2/7+o(1)}\). For the frequency \(a/P\) of exact conductor \(d\mid P\), set \(d_i=(d,q_i)\), \(\Delta_i=d/d_i\), and let \(F_i\) denote the transformed cofactor sum with the actual sign and \(q_i\) multiplier.

The missing hypothesis is the native, near-square-root estimate including unit bias,
\[
 |F_i(a/P)|\ll X^{o(1)}\big(\sqrt{N_i}+N_i/\Delta_i\big).
\]
One can replace \(\Delta_i\) by \(\varphi(\Delta_i)\) at subpower cost. This was a hypothesis on the actual cofactor stocks in the counts. It is **false uniformly for the full genuine stocks**: the [reciprocal-dilate Fejér obstruction](polylog-friable-energy-reciprocal-dilate-peaks.md) proves a larger true high-conductor coefficient. The calculation below remains a conditional budget, not a pointwise route that can hold without excluding or paying exceptional frequencies.

With this hypothesis, an integer equality is positively covered by its congruence modulo \(P\). There are at most \(X^{2/7+o(1)}\) six-mark tuples. For each actual native modulus, the all-square-root term costs \(\prod_i\sqrt{N_i}\), hence \(X^{8/7+o(1)}\) after the mark banks. For a term with bias on \(J\) lanes, \(|J|\ge2\), at a conductor \(d\) the frequency fraction times all bias denominators is at most
\[
 \frac{d}{P}\prod_{i\in J}\frac{d_i}{d}\le P^{-1},
\]
since \(\prod_i d_i=d\). The total stock size \(\prod_i N_i\) divided by \(P\), summed over the banks, is also \(X^{8/7+o(1)}\). For a term with one bias lane the coefficient is at most \(q_i/P\), and its extra factor \(\sqrt{N_i}\) is more than paid. The grids count only \(X^{o(1)}\) conductor choices. Consequently the full target would follow if appropriate positively dominating stocks or a paid joint exception gave this budget on a constant or subpower fraction of the hypothetical energy-bearing sextuples:
\[
 I_4 \le I_2^{1/2}I_6^{1/2}\ll X^{31/42+o(1)}.
\]
A covering at the \(I_6\) extremal height can use six distinct prime colors: trim large single prime-power factors by the fixed-cutoff \(L^6\) envelope, then each root has enough assigned prime log mass with positive probability since \(1/6>1/7\). If removing shared actual gcds for unit filtering, the \(I_6\) envelope with exponent near \(8/7\) gives the pair tail \(d^{-\beta_6/3}\), summable over smooth \(d\) beyond a threshold at a strict exponent. Do not interpret this mark supply as a Fourier estimate for the retained stocks.

The four-mark generic square-function approach cannot merely replace its missing \(L^3\) correlations by conditional \(L^2\) profiles. For balanced pairwise-coprime marks let \(D_i=P/q_i\); in real offsets \(t\),
\[
 G_i(t)=\frac{1}{D_i}\sum_{a\bmod D_i}|F_{U_i}((a+t)/D_i)|^2
       =\sum_h r_{U_i}(D_i h)e(th).
\]
After averaging all other label choices, the squared \(L^2_t\) deviation from \(N_i\) is at most \(X^{o(1)}E(U_i)\) divided by the number of complementary label tuples, by charging true nonzero gaps. But even pointwise equality \(G_i=N_i\) would not prove a tetrahedral \(L^2\) inequality. In a synthetic cyclic no-carry model, put each lifted value at
\[
 bP+2\sum_{j\ne i}(P/q_j)t_{ij},\quad 0\le t_{ij}<H\ll\min q_j ,
\]
with \(bP\) near \(3X/4\). Each cofactor lies in a short injective range mod \(D_i\), so \(G_i\equiv H^3\); yet the exact signed four-slot equation has \(\asymp H^8\) integer solutions from \(H^2\) no-carry choices per coordinate, exceeding the \(H^6\) product of square-root scales. Marks may be genuine; the invented cofactors depend on all the other marks and **are not asserted to be smooth**. This rules out the suggested abstract replacement, not a bound for the genuine stock.

## Early bounded-degree curve in two unseen marks

Let the true four roots be \(x_i=q_i u_i\) with signs in \(u_i\), all \(q_i\asymp D=X^\gamma\), \(|u_i|\asymp H=X^{1-\gamma}\), and \(\sum_i q_i u_i=0\). Choose the two known roots \(x_1,x_2\) on the same side, together with their actual markings; put \(c=-x_1-x_2\ne0\) with the corresponding signed convention. Suppose a polynomial-height, bounded-degree polynomial \(F(q_3,q_4)=0\) comes from an \(X^{o(1)}\) menu **based only on the two known roots and marks**, rather than the unseen cofactors. Discard factors that are the literal affine line \(q_3u_3+q_4u_4=c\); such a line would give no extra restriction.

For a rational linear factor \(v_3q_3+v_4q_4=b\), choose \(v_4\ne0\) after swapping if needed. Then
\[
 q_3(v_4u_3-v_3u_4)=v_4c-bu_4 .
\]
Fix \(u_4\). The remaining determinant must be nonzero by independence (parallel distinct lines do not meet), so the nonzero right side pays the \(q_3\) choices by divisors. Then \(q_4,u_3\) are fixed.

For a nonlinear rational-irreducible factor of degree \(d\), its polynomial \(F(0,Y)\) is not identically zero. From \(q_4u_4\equiv c\bmod q_3\) comes the exact integer divisibility
\[
 q_3\ \big|\ u_4^d F(0,c/u_4).
\]
When nonzero, pay the \(q_3\) choices by divisors; each admits only boundedly many \(q_4\)'s because the curve has no rational vertical line. Then \(u_3\) is known. If the tested integer is zero, there are only boundedly many possible nonzero \(u_4\): \(c/u_4\) is a nonzero root of the fixed nonzero polynomial \(F(0,Y)\). In that case fix \(u_3\) instead, and use the bounded intersection of the literal remaining affine line and the nonlinear factor. Polynomial coefficient height is retained after bounded-degree rational factorization. Thus fixed early data cost \(H^{1/3+o(1)}\); the true two known roots and their marks cost \(X^{2/3+o(1)}=D^{2/3}H^{2/3}X^{o(1)}\). This pays
\[
 D^{2/3}H X^{o(1)}=X^{1-\gamma/3+o(1)}<X^{3/4-\epsilon}
\]
when \(\gamma>3/4\) by a fixed margin. There is no claim of a supplied curve. In particular knowing the actual later cofactor pair and then choosing its literal affine relation is not admissible.
