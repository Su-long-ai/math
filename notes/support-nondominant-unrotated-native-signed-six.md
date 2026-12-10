# Unrotated signed native six-reading subboard from nondominant near-full excess

The input is one fixed genuine alphabet \(A\subset[-M,M]\), \(|A|=n\), a fixed integral cubic \(f\), and one specified genuine **symmetric** real amplitude band \(\Omega\) on that very alphabet. Nothing is rotated and no subalphabet or substitute band is chosen. This is a strengthening of the scope of the [compact unrotated signed subboard at 0d26a5f](https://github.com/Su-long-ai/math/blob/0d26a5f96530e895ed6c1794d16051be6ad7d24c/checkpoints/original-unrotated-native-digit-on-the-frozen-high-band.md), not of the [whole-stock nonnegative theorem at 08612e60](https://github.com/Su-long-ai/math/commit/08612e60).

Write \(F(\theta)=\sum_{x\in A}e(f(x)\theta)\), \(V\le |F|<2V\) on \(\Omega\), \(\mu=|\Omega|\), and
\[
 T_\Omega^*=\mu V^8\ge n^{5+\sigma},\qquad \sigma>0\text{ fixed},\qquad
 c_d=\mu^{-1}\int_\Omega e(d\theta)\,d\theta .
\]
The \(c_d\) are real and even; these are the original normalized band readings, with **no extra lag evaluation, sign-screening of \(c_t\), or angle shift**. “Unnormalized board” below means that physical occurrences are summed without division by their count. \(T_\Omega^*\) is comparable to the eighth mass of this band, but it need not be comparable, even up to subpower loss, to \(T=\int|F|^8\). We assume polynomial score height; \(L=n^{o(1)}\) throughout. One of the following hypotheses suffices:

* \(V=n^{1-o(1)}\);
* there is a symmetric actual nonzero chord dyad \(D\), with \(c_d\asymp\tau>0\) on \(D\), \(\tau=n^{-o(1)}\), whose true mass satisfies \(\tau\sum_{d\in D}r(d)\ge V^2/L\), where \(r(d)\) counts real ordered raw-root differences \(f(x)-f(y)=d\).

The second is a first-mass hypothesis on actual chord readings, not on an artificial label table. The first implies it: \(r(d)\ll L\) for \(d\ne0\), \(r(0)\ll n\), and \(\sum_d r(d)c_d=\mathbb E_\Omega|F|^2\ge V^2\). Dropping negative values, the \(d=0\) term, and coefficients below a sufficiently small inverse power, a positive dyad has mass \(V^2/L\). Since \(\sum r=n^2\), for near-full \(V\) its \(\tau\) is necessarily subpower. Even in the more general second case, \(\mu V^4\le T_4\ll Ln^2\) and \(T_\Omega^*\ge n^{5+\sigma}\) imply \(V^4\ge n^{3+\sigma}/L\).

## Corollary on the same true signed board

Fix \(p\asymp P=n^\rho\), \(1<\rho<1+\sigma\), with fixed margins. For all but a vanishing fraction of primes of this size, there is a physical subboard of matched actual rows \(E=(x,y,z,w)\), \(E'=(x',y',z',w')\) with
\[
 U=f(x)-f(y),\ R=f(z)-f(w),\ C=U-R=U'-R'\ne0,\quad
 t=U-U'=R-R',\quad p\mid t.
\]
Its fixed chord dictionary, exact \(C\)-layer and raw slot palettes are selected before the bank prime or digit; the actual congruence match and the usual score-injection deletions come afterward. All six readings \(c_U,c_R,c_{U'},c_{R'},c_C,c_t\) are genuine readings of the universal \(c\) on the originally specified \(\Omega\). The first five factors are positive on the board; \(c_t\) is kept with its exact sign, whether positive, zero, or negative.

For some nonprincipal \(a\bmod p^2\) the true signed physical sum is real and satisfies
\[
 \sum_{\text{selected matched }E,E'}
 c_Uc_Rc_{U'}c_{R'}c_Cc_t\,
 e\!\left(\frac{a(t/p)}{p^2}\right)
 \ \ge\ \frac{T_\Omega^*}{P\, n^{o(1)}}\ \gg\ Ln^4 .
\]
The comparison with the complete unweighted original \(t=0\) stock is by a fixed power. This is an additive character on \(t/p\bmod p^2\); its order can be \(p\) or \(p^2\), and a nonzero integer lag need not have nonzero first or second digit. A first-digit version follows if \(2\rho>3-\sigma\) with slack. Removing the optional positive \(c_C\) still gives the analogous five-reading conclusion; this note keeps it.

### 1. The plateau replaces the one use of dominant \(T\)

Let \(m_D=\sum_D r(d)\) and \(P_0(d)=1_D(d)r(d)/m_D\), so \(m_D\tau\ge V^2/L\) by the first-mass hypothesis. By symmetry and Jensen on the same \(\Omega\), for \(P_j=P_0^{*j}\),
\[
 a_j=\|P_j\|_2^2=\int|\widehat P_0|^{2j}\ge\mu\tau^{2j}/L^{O(j)}.
\]
Choose a dyadic horizon slowly growing to infinity with \(j\,\log_n(L/\tau)=o(1)\) uniformly up to that horizon. The monotone exponents \(-\log_n a_j\) stay between \(0\) and \(-\log_n\mu+o(1)\le3-\sigma+o(1)\) there. Summing their increments over disjoint triples of dyadic times gives one \(j\) with \(a_{j/2}/a_{2j}=n^{o(1)}\). Cauchy gives \(\|P_j\|_\infty\le a_{j/2}\); its Fourier fourth mass is \(a_{2j}\).

The positive dyadic-height argument and the polynomial [Reiher–Schoen BSG bound](https://link.springer.com/article/10.1007/s00493-024-00092-5), detailed in [the independent near-full converse](https://github.com/Su-long-ai/math/blob/9160b30eae662da06651bcb4069a9e3bf793a4b7/notes/support-original-near-full-amplitude-transfer-and-thinning.md#converse-at-a-near-full-band-even-if-it-is-not-dominant), now give an integer \(X\) with \(|X|\le\mu^{-1}n^{o(1)}\), subpower doubling, and \(P_j(X)\ge n^{-o(1)}\). Indeed a dyadic level \(u\) with support \(Y\) has \(u^4E_{\rm add}(Y)\ge a_{2j}/n^{o(1)}\), and \(u|Y|\le1\) gives \(a_{2j}/n^{o(1)}\le u\le a_{j/2}\). Both its size and relative additive energy are then correct up to subpowers. This uses no \(a_2\le T/m_D^4\) comparison and no hereditary maximality. The horizon can be taken subpolynomial, preserving polynomial physical height and logarithmically many coefficient levels.

Since \(P_j=P_{j-1}*P_0\), some genuine translate \(z+X\) has \(P_0\)-mass at least \(n^{-o(1)}\). Use \(D'=D\cap(z+X)\). Its physical chord occurrence count \(m'\) satisfies \(m'\tau\ge V^2n^{-o(1)}\) and, for every fixed \(k\),
\[
                 |kD'-kD'|\le\mu^{-1}n^{o(1)}
 \tag{A}
\]
by Plünnecke. These are full static integer supports, not trimmed Fourier supports. Neither \(D'\) nor a later board is allowed to see its prime yet.

### 2. Build the genuine rows, then match at the actual prime

Set \(G'(\theta)=\sum_{d\in D'}r(d)e(d\theta)\). Its magnitude squared has the true row counts \(n_C=\#\{U,R\in D':U-R=C\}\), with actual raw representations and their multiplicities. On the present band \(\sum_C n_C c_C=\mathbb E_\Omega |G'|^2\ge (m'\tau)^2\). The zero level costs \(O(Ln^2)\) since nonzero chord multiplicities are subpower. Negative \(c_C\)'s can only lower this mean, and coefficients \(c_C\ll\tau^2\) can be discarded at small loss. Select joint dyads \(S\) of \(n_C\) and positive \(c_C\gg\tau^2/L\) preserving a subpower fraction of the mean. Parseval \(\sum c_C^2=\mu^{-1}\) and Cauchy give
\[
               E_S:=\sum_{C\in S}n_C^2
                     \gg \mu (m'\tau)^4/L
                     \ge T_\Omega^* n^{-o(1)} .
 \tag{B}
\]
Notice that the right hand side is the specified band's mass parameter, not \(T\).

On this genuine dyad each row population is \(\ge E_S/(Ln^4)\gg Ln\), since the number of all four-root ordered rows is at most \(n^4\). The original four-slot privacy argument therefore permits deletion of repeated and centered-antipodal within-row roots at negligible cost: at a fixed nonzero \(C\) each such pattern costs \(O(Ln)\) by the actual binary divisor fibres. A random four-colouring and Jensen give one static set of disjoint raw slot palettes retaining a constant fraction of \(E_S\); likewise retain one fixed multiplicity index per slot among the at most three raw roots above each given exact score. This is slotwise raw/score disambiguation on the specified alphabet, not replacement of that alphabet. Average over bank primes to remove score collisions of **different exact scores** modulo \(p\), and if desired levels \(C=0\bmod p\). For a fixed raw score at most \(Ln\) bank primes are bad, and for a fixed \(C\ne0\) at most \(L\) are bad. Apply this averaging to the preselected *exact \(C\)-matched pairs*, weighted by their actual physical count. Thus the surviving \(E_S\) is still \(\ge T_\Omega^* n^{-o(1)}\) at typical \(p\), before matching also by \(u=U\bmod p\). A shared actual root then lies in the same slot, forces the other endpoint's score equal modulo \(p\) and hence exactly equal there, and the slot index forces the same actual endpoint. It follows that \(t\ne0\) matches are genuine eight-distinct raw records. This does not exclude deeper \(p\)-adic depth for such a record.

### 3. Keep the sign, fold all digits of the board, and compare to full self

For a block \(B=(C,u)\), put \(b_E=c_Uc_R\) on its true rows. The folded signed sequence at \(g=t/p\bmod q\), \(q=p^j\), is \(\lambda(g)=\sum c_C b_Eb_{E'} c_t\) over the matched lifts. Its transform is exactly
\[
 L_p(a)=\sum_{B=(C,u)} c_C\,
      \mathbb E_{\theta\in\Omega}
       \left|\sum_{E\in B} b_E e\bigl(U_E(\theta+a/p^{j+1})\bigr)\right|^2\ge0 .
\]
This identity keeps even a negative \(c_t\) in the physical sum. Jensen on the unchanged real band, then Cauchy over at most \(p\) residue classes per **exact** \(C\), yield \(L_p(0)\ge E_S/(P n^{o(1)})\ge T_\Omega^*/(P n^{o(1)})\). The \(\tau\), \(c_C\), and Jensen factors are all subpower losses.

By (A) and bounded bank-prime divisors of every bounded-height nonzero integer, for each fixed \(k\), the **entire** support of \(\lambda^{*k}\) has at most
\[
 H_{p,k}\le1+\frac{\mu^{-1}}{P}n^{o(1)}
       \le1+n^{3-\sigma-\rho+o(1)}
\]
residues for typical \(p\). This is a support containment even for cancelling aliases: the proof never adds an unsigned positive approximation on high spectral labels. Parseval on the finite digit group and Cauchy on the signed sequence give
\[
 \frac1q\sum_a L_p(a)^{2k}=\|\lambda^{*k}\|_2^2
                    \ge L_p(0)^{2k}/H_{p,k}.
\]
For \(q=p^2\), \(3\rho>3-\sigma\) by a fixed margin so the principal is negligible; for \(q=p\) impose \(2\rho>3-\sigma\). Some \(a\ne0\) then has \(L_p(a)\gg L_p(0)H_{p,k}^{-1/(2k)}\). Let the fixed horizons grow diagonally slowly to get a subpower loss, while preserving the typical-bank conclusion. The original **complete** unweighted exact-zero self term is \(\sum_{U,R}r(U)^2r(R)^2=T_4^2\ll Ln^4\), since \(t=0\) forces exact equality of both matched chord values. The winner exceeds it since \(\rho<1+\sigma\).

### Whole-stock warning

The preceding result gives a **signed actual subboard**, not a full unsigned or even-powered transform. The full positive extension of [08612e60](https://github.com/Su-long-ai/math/commit/08612e60) needs its own numerator and its own principal comparison. If \(\xi\) is the positive compact counting measure of mass \(X\) and \(\nu\ge\xi\) is the full positive measure of mass \(W_{\rm full}\), the lower \(X^{2k}/H\) must beat the **full** principal \(W_{\rm full}^{2k}/q\). Thus it suffices to have \(W_{\rm full}/X=n^{o(1)}\) with a power margin in \(q/H\), or at a fixed \(k\) specifically \((W_{\rm full}/X)^{2k}\ll q/H\) and separately enough \(X H^{-1/(2k)}\) for the self comparison. The present corollary only supplies \(X\gtrsim T_\Omega^*/(P n^{o(1)})\); \(W_{\rm full}\) is controlled by the **entire** \(T/P\), which can be polynomially larger. No monotonicity of the signed transform, and no uncontrolled replacement of \(T_\Omega^*\) by \(T\), is used or claimed. Finally, neither this lower bound nor the original dominant version provides the opposing global arithmetic upper bound.
