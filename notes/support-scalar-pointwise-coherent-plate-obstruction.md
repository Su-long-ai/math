# Actual macro near-maximum peaks outside every large-occupancy nonpure plate

Status: a pointwise obstruction to forcing the [all-denominator score-fibre plates](support-scalar-score-fibre-macro-plates.md), not a counterexample to the scalar endpoint or to a supply theorem for substantial energy.

Fix any integer cubic with distinct critical points, for example \(P=x^3-3x+5\), and \(X\asymp n^2\). Let \(\theta=\sqrt2-1\), \(H=\lfloor c n\rfloor\) for a sufficiently small fixed \(c>0\). Partition the unit phase circle into \(50H\) equal arcs. By pigeonholing the actual phases \(\theta P(x)\bmod1\) for all integers \(X\le x\le2X\), there is one arc containing at least \(n\) actual roots. Choose any \(n\) such roots \(A\). For every integer \(1\le k\le H\), the phases \(k\theta P(x)\pmod1\) of \(x\in A\) lie in one arc of length at most \(1/50\), so \(|F(k\theta)|>.99n\). The peak persists up to constants for \(|\alpha-k\theta|\le c_1 X^{-3}\) and even for the two-dimensional true sum with \(|\beta|\le c_1/X\), with \(c_1>0\) small. The alpha peaks are disjoint since the same quadratic irrational gives \(\|(k-j)\theta\|\gg H^{-1}\) for \(j\ne k\).

No point in these peak neighborhoods can lie in any nonpure native macro plate of occupancy \(K\ge n^{3/4+\delta}\) for a fixed \(\delta>0\). Indeed a plate of actual pitch \(s\) and occupancy \(K\) has \(q\le s^2\), physical interval length \(L\ge(K-1)s\), and \(s\le X/(K-1)\). Since \(2k^2q^2-r^2\) is a nonzero integer, rationalization gives
\[
 {\rm dist}(k\theta,a/q)\gg \frac{1}{kq^2}\ge\frac{1}{H s^4}.
\]
For the asserted \(K\), \(X^{-3}=o((H s^4)^{-1})\) uniformly over the allowed \(s\), so moving by \(c_1X^{-3}\) does not affect this lower bound. The alpha plate width is \(O((XK^2s^2)^{-1})\). Membership would force \(s^2\gg XK^2/H\), hence \(K^4\ll H X\asymp n^3\), contradicting \(K\ge n^{3/4+\delta}\). This excludes every valid denominator and any beta location, not just the conventional \(q\le X\) arcs. In particular the occupancy used in the previous nonpure plate payment, \(K\gtrsim n^{-\kappa/10}V^2/n\) for \(V\asymp n\), is above the excluded threshold.

These \(\asymp n\) disjoint true near-maximum peaks only force scalar mass \(\gg n^9/X^3\asymp n^3\) in the named intervals; no fixed-power excess is exhibited. In fact the old [translated-comb](translated-comb-local-restriction.md) argument pays this whole prescribed family: with \(T\asymp X^3\), choose \(q\le T/n^2\) by Dirichlet so \(\|q\theta\|\ll n^2/T\); then \(H\|q\theta\|\ll n^3/T=o(n^{-2})\). The truth is an irrational orbit packet, not one of the coherent rational macro plates of high occupancy. Any remaining supplier must therefore use substantial measure or multiple actual cover mechanisms, not a pointwise high-amplitude-to-rational-plate shortcut, even near a maximum.

Regression: `node experiments/verify_support_scalar_nearmax_outside_plates.js`.

