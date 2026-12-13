# Row-adaptive true retunes and the square-lift receiver

**Proved sampling, and proved conditional receivers. The actual extra-\(Q\) phase is not paid.** This separates an exact source-adaptive two-digit phase, which can be selected without a power loss from a relative-density high bank, from the genuinely mixed \(Q\)-coordinate, which cannot be discarded. The argument uses original integer owners and true slot score retunes throughout. This is not a closure of the near-sixth model or the unrestricted scalar estimate.

## 1. An exact adaptive selection on the same signed book

Suppose the exact same native book and real base displacement give tests
\(I_{b,c}=\sum_P S_{b,c}(P)\) whose real part is at least \(H/L\) on a bank \(\mathcal B\subset\mathbb F_p^2\) of size at least \(p^2/L\). The units/higher digits may be chosen per global \((b,c)\) beforehand. Let \(R_1(P),R_2(P)\) be any two selected functions of the genuine source owner, and choose desired nonzero \(\lambda_1,\lambda_2\).

Take independent uniform \(d_1,d_2\bmod p\) and choose on each actual source
\[
 b(P)=\lambda_1R_1(P)+d_1,\qquad
 c(P)=\lambda_2R_2(P)+d_2 .
\]
Keep only sources whose chosen pair belongs to the bank. The expectation of the resulting genuine signed test is
\[
 \frac1{p^2}\sum_{(b,c)\in\mathcal B}\sum_P S_{b,c}(P).
\]
In particular some pair of offsets retains real part at least \(H/L^2\), even for completely signed individual rows. This is exact before taking an absolute value. The mask depends only on the source owner, so it can subsequently be a source coefficient; no target-dependent mask or positivity assumption on an individual row is used. The corresponding one-digit version is identical. This does not turn a graph with only one high point per bottom digit into a two-digit-dense graph.

## 2. One retune can make a full square-lift Fourier matrix

At critical height let \(|k f(A)|\le n^{2+o(1)}\) for every fixed \(k\). Let \(n^{1/2+\epsilon}\le p\le n^{2/3-\epsilon}\), with all the relevant fixed-power score kernels typical. On the genuine integer owners use true \(z\) and two individually marked slot scores modulo \(p\), a total \(\le p^2\) mark alphabet. The first such slot can carry a real high retune \(+\eta\), and the second a real retune \(-\eta\). Equivalently the true four-slot pattern \(+,-,+,-\) can be replaced, inside a true integer total cell, by retuning the two positive slots with the same sign and adjusting a common total-score phase. The two marked slots need not be in the same original half for this last identity; they are literal slots from the same actual owner.

Write a marked source as \(x_j=x_{j,0}+p\xi_j\bmod p^2\), with \(\xi_j\bmod p\). Use §1 to assign \(b\equiv \xi_1+d_1\), \(c\equiv \xi_2+d_2\); these two digits identify the two source first lifts once the field base pair is fixed. Let the retuning displacement be
\[
       \eta_{b,c}=\frac{b+pc+p^2 e_{b,c}}{p^3} +\frac{u_{b,c}}Q ,
\]
with \(Q\) coprime to \(p\). Fixing the two marked field score residues fixes the base raw pair to at most nine values. On target heads in such a residue cell, write
\[
       W_Q=\frac{f(y_1)\pm f(y_2)-r_1\mp r_2}{p},
\]
with \(r_j\) representatives of the two marked scores and the corresponding choice of sign; use the identical convention for the source signed score. Across shores this is a true integer difference. The \(e_{b,c}/p\) phase vanishes on that difference before dividing by \(p\). The pure \(p^3\) part is consequently, after a source-only coefficient,
\[
                             e_{p^2}(-(b+pc)W_Q).
\]
Here \(W_Q\bmod p^2\) is the **actual** deeper target score quotient, not a formal function of only its first raw lift. Its alias collisions are priced next. If \(u_{b,c}/Q\) is constant within each source field-base block, its target effect is a fixed unit multiplication in that block. Then the universal \(\ell^2\) norm of the full Fourier matrix modulo \(p^2\) is \(p\), and restriction to actual source and target coordinates cannot increase it. Because each fixed score pair has only finitely many raw field-base pairs, summing the corresponding blocks changes constants only.

The source aggregation, on its actual raw residue pair modulo \(p^2\), has sum of squared owner norms at most
\(T_4(\sum_r |A\cap(r+p^2\mathbb Z)|^2)^2\le Ln^4\), by the [raw all-grid bound](original-critical-all-grids-and-raw-square-lifting.md). On the target, an alias at \(W_Q\bmod p^2\) within fixed raw bases means the two actual \(p\)-chord score differences, say \(h_1,h_2\), satisfy \(h_1\pm h_2\equiv0\bmod p^3\). The total inventory of nonself raw \(p\)-chords is \(\le Ln^2/p\) and each score residue modulo \(p^3\) has at most \(Ln^2/p^3\) actual nonself chords, by the [typical score kernel](original-exact-mixed-combs-and-true-high-digit-supply.md#1-sharp-mixed-windows) and the true binary divisor bound. The cases with a self chord cost \(\le L(n^3/p^3+n^2)\). Thus the target head alias square is at most
\[
                        L(n^4/p^4+n^3/p^3+n^2)\le Ln^2.
\]
For each alias pair the true tail score difference is fixed, and its convolution is at most \(T_4\le Ln^2\), so the target aggregated squared owner norms also sum to \(\le Ln^4\). Cauchy across exact integer score cells proves the conditional receiver \(Lpn^4\).

A genuine bank with each original two-slot-marked square at least \(n^6/(Lp^2)\) would, after adaptive sampling, contradict that receiver because \(p^3<n^{2-\Omega(1)}\). Positivity of each globally retuned test enters only before §1, for Cauchy in the \(p^2\) original mark cells. Nothing in this comparison assumes independent true high shifts for the two signed slots.

There is also a **single retuned slot**, requiring only the real three-peak supply. Keep the same two individual slot marks and the same affine source assignment. Then \(W_Q=(f(y_1)-r_1)/p\). Target aliasing means one literal root score agrees modulo \(p^3\), and the other only in its marked residue modulo \(p\). The first collision square is \(\le Ln\) and the second \(\le Ln^2/p\), so the target squared owner norms sum to \(\le Ln^5/p\). The resulting upper bound is \(Ln^{9/2}\sqrt p\). This defeats \(n^6/(Lp^2)\) for \(1/2<\log p/\log n<3/5\), again conditional on the full two-digit bank and a quiet \(Q\)-phase.

## 3. Why freezing the genuine \(Q\)-coordinate is not available

For the genuine four-angle square write
\(G(v)=|F(v)|^2|F(v+d)|^2\) and \(I(\eta)=\int G(v)G(v+\eta)\,dv\); a shift of the center realizes the opposite retunes about the midpoint. On any one fixed coset \(\eta=u/Q+a/p^3\), the positive comb and the actual \(2S-2S\) kernel yield
\[
         \mathbb E_{a\bmod p^3} I(u/Q+a/p^3)
                 \le L(n^2/p^3) T_4^2\le Ln^6/p^3
\]
in the indicated subcritical range. Thus each fixed \(u\) supports only a subpower number of true \(n^6/L\)-high numerators. A full two-digit bank necessarily has \(p^{2-o(1)}\) *different genuine \(Q\) labels*, and may be trimmed to such an injective label graph. For the single-retune square use instead its fine slot average bounded by \(Ln\) and the true \(T_6\le Ln^4\): each \(u\) supports at most \(Lp^3/n\) high numerators. Either way, treating the \(Q\)-label as a small arbitrary error or a common phase is invalid.

After the actual slot match, the omitted factor is
\[
 e_Q(-p\,u_{b,c}W_Q)
\]
up to a source-only factor, since the \(Q\)-tag and \(W_Q\bmod p^2\) are reductions of the *same integer* \(W_Q\). The missing estimate is therefore a Fourier restriction estimate on genuine cubic score rows, at the graph frequencies \((b+pc)/p^2+p u_{b,c}/Q\); not an abstract arbitrary matrix claim. A direct completion bound is too weak: fixing \(b\), the \(c\)-difference factor is linear in the actual raw quotient \(y=y_0+p v\) modulo \(p\), while the fixed \(Q\)-difference is cubic in \(v\) modulo \(Q\). For prime \(Q\) and different \(u\)'s, full-interval completion yields the usual \(\sqrt Q\) off-diagonal bound with logarithms, but the full interval has length \(Q\asymp n^2/p\), far larger than its actual row occupation \(n/p\). Arbitrary incomplete root rows do not inherit the complete cancellation. Likewise the raw chord catalogue size \(n^2/p\) times a two-digit graph size \(p^2\) is the complete modulus \(p^2Q\); a bare uncertainty-product argument is at its exact critical size. This identifies a remaining arithmetic comparison, not a proof that it must fail.

## 4. Related robustness of the genuine swap operator

The [actual \(p^2\) swap sparse operator](original-p2-sparse-fourier-swap-operator.md) tolerates a source-field-dependent primitive low digit \(a_0(P)=\lambda r(P)+\mu\) and an arbitrary high digit depending only on the source base. Discarded zero-low-digit rows may be masked. The row Fourier condition is still an affine line for the target. At fixed target base and column frequency the source equation is
\((\lambda r+\mu)r(d_L-u d_r)=\beta\) on the original cubic, with \((d_r,d_L)=v'_y\ne0\). If \(d_r=0\) it is nonconstant in \(r\); if \(d_r\lambda\ne0\) its top degree term is proportional to \(u r^2\), not the original \(u^3+3u r^2\); and for \(\lambda=0\) the nonconstant equation has degree at most two. Bézout gives bounded column degree in every case. The upper digit is a base-block phase. Thus the sparse \(\ll p\) norm remains genuine in this adaptive case. It is a swap receiver, whereas the Fourier kernel in §2 tests a differently constructed actual score retune; the two should not be identified.

The [literal integer regression](../experiments/original_p2_sparse_native_swap.py), run only in the repo Actions, independently checks the exact source-adaptive lift expansion on real matched words and the affine probability identity on signed rows. It does not test a hypothesis of asymptotically high `Q`-phase graphs.


## 5. Injective mixed labels alone cannot give the remaining bound

Let \(P=p^2\), let \(Q\) be coprime to \(P\) with \(Q/P\to\infty\), and set
\(u_a=-\lfloor Qa/P+1/2\rfloor\bmod Q\) for \(0\le a<P\). The \(Q\)-labels are all distinct. Yet every graph frequency \(a/P+u_a/Q\bmod1\) has a representative of magnitude at most \(1/(2Q)\). The matrix
\[
                    \big(e((a/P+u_a/Q)W)\big)_{0\le a,W<P}
\]
has all entries within \(O(P/Q)=o(1)\) of one, and hence operator norm \((1-o(1))P\), as tested by the constant unit vector on each side. It respects both **full** \(P\)-projection and label injectivity. This is an arithmetic finite-group obstruction to an abstract graph-frequency estimate, not a construction of an actual cubic near-sixth input. The variable \(W\) is an arbitrary short integer interval here, not the literal normalized cubic score row required in §3.

For arbitrary fixed deeper depth, the same accounting shows that increasing the number of lower digits alone does not remove this issue. With coarse modulus \(pQ\asymp n^2\), a fine modulus \(p^{r+1}Q\) has a high-bank size on the order of \(p^r\); assigning these \(r\) digits to the two source raw-lift coordinates balances literal collision cost only when \(p^{r+2}\asymp n^2\). The complete mixed Fourier scale is then \(\sqrt{p^r Q}\asymp n^2/p^{3/2}\). After the true two-slot mark (cost \(p^2\)) and an owner alias budget \(Ln^4\), it still loses a factor \(\sqrt p\) against a hypothesized \(n^6/(Lp^2)\) positive square. The head-row cardinality at this same balance already gives that missing \(\sqrt p\) by the trivial rectangular Hilbert–Schmidt bound. To get a further gain one must distinguish genuine score geometry from matrices like the coherent example above.
