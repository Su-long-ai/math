# Two-sided fine-digit transport for a first-block-adaptive forecast

This extends the [old-pad prime-square trace](support-original-pad-prime-square.md), with the same physical native blocks, nonzero exact \(t=a-b\), switched \(u=a-c=b-d\), and true primes \(p\mid t,\ q\mid u\). The q pad remains the original coarse one; all conclusions are positive majorants after scalar-equality extraction. A forecast of the original switched digit \(\kappa=u/q\bmod q\) may see the **entire first actual block**, including its individual p row, only with the reverse-fibre safeguard below or within the independent short exact interval budget. An arbitrary such forecast does not have the same covariance bound as a single common shift. This distinction already occurs on actual private cubic quartets.

## 1. Fine-bin transport, not a common-shift replacement

At a fixed original \((p,t,q,s,z=s-t)\) cell let \(j=(a-s)/q\bmod q\), with a fixed representative for \(s\). Optionally refine to a score-interval bin \((I,j)\) where each interval has width at most \(B\) and the partition is independent of q at fixed p,t. Write \(F_x=\sum_{e\text{ in bin }x}w_e\), with the original \(w_e=1/H_{p,a_e}\). The same enlarged bank can be used on both sides; any different physical subcollections are bounded by this common positive one.

Each first block \(e\) is allowed to nominate at most \(J\) **distinct destination bins**; the nominations can depend arbitrarily on its exact four roots, p, q, or its individual p row. A destination specifies the required partner fine digit \(j'=(c-s)/q\bmod q\), equivalently the genuine \(\kappa=j-j'\), and, when present, the required score interval for \(c\). For each source bin \(x\) and destination \(y\), let \(G_{x,y}\) be total first weight in \(x\) nominating \(y\). Assume every destination receives nominees from at most \(L\) distinct source bins. This is a condition on actual positive source bins, not \(L\) individual incoming edges. Then
\[
  0\le G_{x,y}\le F_x,\qquad
  \sum_y G_{x,y}\le J F_x,\qquad
  \sum_{x,y}G_{x,y}^2\le J\sum_xF_x^2.
\]
Cauchy in the at most \(L\) source bins for each destination gives
\[
  \sum_y F_y \sum_x G_{x,y}
     \le \sqrt{JL}\sum_x F_x^2 .
\]
The fixed factor \(1/(H_{q,s}H_{q,z})\) remains unchanged. For fine digit only, the sum of this diagonal over original cells is exactly the enlarged full q² trace, so the full-height four-root modular reduction applies at price \(\sqrt{JL}\). For fine digits together with intervals, the diagonal uses the Baier–Zhao/Baier–Corrigan–Lynch–Zhao short-window estimate at the same price, including the old level-wide \(P^2\) squared-padding budget. For intervals with **coarse** q colour only and no digit forecast, the same transport uses the ordinary large sieve and its real zero-mode sum, under the macro or weighted assumptions already given in that note. The interval case permits nomination even when the interval centre reads the full first physical block. A bounded list of nonconstant rational maps \(j\mapsto j'\) of bounded degree over \(\mathbb F_q\), supplied on the common cell, has bounded reverse degree after removing true poles. A constant map need not have bounded \(L\). More specifically, for a rational *literal score* forecast \(c\equiv\Phi(a)\pmod{q^2}\), with coefficients read on the common cell and denominator a unit at \(a\equiv s\pmod q\), Taylor expansion gives
\[
  \Phi(s+qj)\equiv\Phi(s)+q\Phi'(s)j\pmod{q^2}.
\]
If the forecast has the same required coarse row \(s\), the destination fine digit is therefore an affine bijection when \(\Phi'(s)\not\equiv0\bmod q\). If the derivative vanishes, this forecast collapses to a single target digit and belongs to the next section's light-or-heavy alternative. This also covers rational expressions in the two native scores after using \(b=a-t\); it does not cover coefficients varied independently for each first block without a separate reverse-fibre check.

Without knowing reverse fibres, a weaker bound \(J\sqrt{G}\) holds when the nominations are \(J\) common translations of the digit variable on each of \(G\) disjoint own-record classes. Apply Cauchy to \(\sum_{g=1}^G\|F_g\|_2\|F\|_2\), followed by positivity \(\sum_g\|F_g\|_2^2\le\|F\|_2^2\). Neither a singleton menu per whole first block nor the fact that it only reads the native row gives a constant bound.

## 2. Two unconditional first-block-adaptive subbranches

*For arbitrary collapsed destinations:* if each nominated target fine q² cell has at most \(L_0\) actual chords in the original chosen q-clean bank, then at fixed t it contributes at most \(D L_0\) true partner blocks: choose its first physical chord, then use exact \(b=c-t\) and the binary divisor bound \(D\). Discarding this piece is affordable at relative cost
\[
       O(D J L_0\,Q n^4/T)
\]
in the original four-pad trace. Indeed use \(w_f\ll P/n^2\), \(O(Q)\) actual q, the q-pair pad bound \(O(Q^2/n^4)\), and \(\sum_{p,t,e}w_e\ll Pn^2\). Thus a concentrated reverse fibre is not problematic if its target is truly light. This works for the good actual q-clean numerator while using the original unthinned pad.

*For a short literal interval and one nominated residue:* if each nomination stipulates an arbitrary actual score interval of width at most \(B\) and a single resulting digit, then \(c\) occupies one class modulo \(q^2\) in that interval. There are only \(O(1+B/Q^2)\) exact possibilities and then at most \(D^2\) actual partner blocks. The same pad accounting gives relative cost
\[
       O\!\left(D^2 J\,\frac{n^4}{T}\left[Q+B/Q\right]\right).
\]
It does not assume uniform or finite-to-one reverse transport, and the score forecasts may read the full first block as well as both actual primes. The q² branch itself has digit zero without any further forecast. In contrast, the scalar width alone on the ordinary q branch is not covered by this proof. For a true deeper \(q^j\) condition, or a complete forecast modulo \(q^j\) after the coarse q residue, the same calculation replaces \(B/Q\) by \(B/Q^{j-1}\), with no claim of supply of the higher digit condition.

## 3. Actual finite obstruction to arbitrary own-row collapse

Take \(P(X)=X^3\), \(p=107,\ q=101,\ t=107,\ s=66\) and the five physical native blocks
\[
 (51,46;33,9),\quad (485,208;561,415),\quad
 (148,76;141,8),\quad (197,12;267,225),\quad (564,361;1125,1089).
\]
The semicolon just separates the two true chord slots. All 20 roots are distinct and globally signed/derivative clean at both primes. The five old p rows are distinct, and all first true scores share the same q column; their fine q² residues are
\[
4712,\ 4712,\ 7742,\ 3096,\ 2288 .
\]
Use the old pads computed from all actual chords on these 20 roots, not from the thin selected five records. The corresponding p weights are \(1/8,1/6,1/4,1/4,1/5\). On the selected five-record bank, prescribe one nonzero digit per individual old p row: send both records in the common fine residue 4712 to 7742, and send each of the three other records to 4712. Every resulting pair is physically disjoint, has nonzero \(u\), \(q\mid u,\ q^2\nmid u,\ p\nmid u\), and preserves the same nonzero exact \(t\) and all four pads. Before the fixed positive original q-pad factor, its weight is
\[
 (1/8+1/6)(1/4+1/4+1/4+1/5)=399/1440,
\]
which is strictly larger than the **whole** zero-shift weight on the same five-record bank, *including all diagonal atoms*,
\[
 (1/8+1/6)^2+1/4^2+1/4^2+1/5^2=3601/14400.
\]
Thus the uniform unit constant in the common-digit covariance does not extend to a digit depending on the first block's p row. The exact [regression](../experiments/support_first_block_digit_transport.js) verifies the actual pads, original eight-root atoms, and \(\sqrt{JL}\) bound, and separately gives a growing abstract bin instance with a \(\sqrt L\) loss. The finite integer instance is not an asymptotic obstruction or a superlinear source. No assertion that it survives every stronger inherited frozen exclusion is needed for this covariance boundary.
