# All fifteen known-five squareclass forecasts on one missing pair are paid

This closes the two single raw-port **global** cases left outside the classwise proof in [the thirteen-word classification](https://github.com/Su-long-ai/math/blob/01ac3f615fe45c82406ccdc4855abd659f564d33/notes/support-internal-pair-squareclass-classification.md). It does not claim per-level mixing, nor cover parity words supported across several unordered missing pairs. The original unrestricted scalar theorem remains open.

Let \(A\) be \(n\) actual roots at polynomial height, \(L=M^{o(1)}\), and \(W(x,y)=x+\sigma y\), \(\sigma=\pm1\), on one literal pair of the three missing positions. Ignore \(W=0\) and repeated physical roots. For each signed squareclass \(d\) let \(N_d\) be its actual ordered pair count. The weighted Gram of the preceding classification needs only
\[
                           \sum_dN_d^2\ll Ln^3 ,
\tag{1}
\]
not the stronger individual \(N_d\le Ln\). Indeed for each fixed \(d\), if \(m_s(d)\) counts actual triples at exact original subtotal \(s\), the proof there gives
\[
                      \sum_s m_s(d)^2\ll L(nN_d+N_d^2).
\tag{2}
\]
In (2) the real binary score \(g=\epsilon_1 f(x)+\epsilon_2 f(y)\) is independent of which raw port is forecast, is nonzero, and costs divisor-many exact lifts. The equal-third-root case uses its true \(g\)-histogram. For different real third roots, \(g-g'\ne0\) (on the injective chart) fixes their exact nonzero cubic difference by the original scalar equation, again at divisor cost.

To prove (1), write \(a_{y,d}=\#\{x\in A:[x+\sigma y]=d\}\). Counting across **all** classes first gives
\[
                 \sum_{y,d}a_{y,d}^2\ll Ln^2 .
\tag{3}
\]
The literal diagonal \(x=x'\) contributes at most \(n^2\). For fixed unequal integers \(x,x'\), equality of the two nonzero signed classes implies \((x+\sigma y)(x'+\sigma y)=u^2\) for an integer \(u\ge1\). The identity
\[
 (x+x'+2\sigma y-2u)(x+x'+2\sigma y+2u)=(x-x')^2\ne0
\tag{4}
\]
now recovers at most \(L\) choices of actual \(y\). There is no enumeration of \(d\) in this step: it is read after \(y\). This proves (3). Cauchy in the \(n\) actual \(y\)'s gives \(N_d^2\le n\sum_y a_{y,d}^2\), and (1) follows.

Consequently (2) gives \(\sum_{s,d}m_s(d)^2\ll Ln^3\). For any genuine visible quintuple \(Y\), allow any menu of at most \(J\) signed classes, arbitrary from its five actual roots. At its exact associated missing subtotal \(s\), the accepted unknown mass is at most \(\sqrt{J}(\sum_d m_s(d)^2)^{1/2}\). Sum with the genuine number \(V_s\) of visible five-tuples at that subtotal and use \(\sum_s V_s^2\le E_{10}\le n^2T\), where \(T=E_8(A)\) is the original scalar moment. The true accepted mass is
\[
                              \ll L\sqrt{J}\,n^{5/2}\sqrt T .
\tag{5}
\]
Thus on fixed-power excess \(T\ge n^{5+\delta}\), arbitrary five-visible menus of \(J\le n^{\delta-\eta}\) cover power-small original mass. Together with the thirteen previous words, this now pays **every nonempty word on any one missing pair**. A bounded positive mask can only decrease the numerator, and (5) leaves the initial denominator unchanged.

The real Mahler and \(2\)-cube families in the prior notes still explain why one cannot demand a corresponding estimate on an arbitrary single missing triple roster. The gain in (3) comes from summing exact collisions across *all* real anchors, before restoring the original \(V_s\) weights; it is not a prescription of conditional uniformity.

[Exact regression](https://github.com/Su-long-ai/math/blob/055edd3e641be544f8d361da77dfdd30ad802559/experiments/support-internal-pair-squareclass-classification.js) now checks (4) and the all-class \(y\)-aggregate on the actual ordered raw pairs of \(A=[2,38]\). There are 1,484 and 468 off-diagonal ordered common-neighbor incidences for minus and plus, and the summed squared class populations are respectively 80,436 and 54,552. The existing signed Gram and real \(3+5\) examples are unchanged.