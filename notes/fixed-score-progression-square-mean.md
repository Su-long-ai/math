# Absolute score support in a true integer progression

This extends the [fixed-score interval square mean](fixed-score-interval-square-mean.md) from contiguous intervals to dispersive exact score progressions. Let \(P(X)=aX^3+\cdots\) be a fixed integral cubic with \(a\ne0\), \(A\subset[1,M]\cap\mathbb Z\), \(n=|A|\ge1\), and \(r(\ell)\) the actual ordered \(+,+,-,-\) four-root score multiplicity. All moduli and extremal integers have polynomial height in \(M\).

**Main squarefree consequence.** For every progression \(\mathcal P=b+q\{0,1,\ldots,L-1\}\) with squarefree positive step \(q\), allow \(q=1\). Uniformly in the center and step,
\[
 \sum_{\ell\in\mathcal P}r(\ell)^2
 \ll_{P,\eta} M^\eta
  \min\{n^6,Mn^4,\ n^5+n^{13/3}L^{1/3}\}.
 \tag{1}
\]
In particular \(L\ll n^2\) gives the target \(O(M^\eta n^5)\), even if the physical span \(qL\) is much larger than \(n^2\). If every retained block has a root \(\ge R\ge C_P\), the same absolute target holds for \(L\ll R^2\). A fixed residue class modulo any \(q\) with \(\operatorname{rad}(q)\gg_P M\) is also target-scale, with no physical-span or high-root requirement.

## 1. Congruence lanes of a pinned cubic

For \(q=\prod p^e\) set
\[
 Q_0(q)=\prod_{p^e\Vert q}
          p^{\max(0,\lceil (e-v_p(a))/3\rceil)} .
\]
For every integer \(b_0\), the solutions of \(P(x)\equiv b_0\pmod q\) occupy at most \(3^{\omega(q)}\) residue classes modulo \(Q_0(q)\). Indeed factor \(f(X)=P(X)-b_0=a\prod_{i=1}^3(X-\alpha_i)\) over an algebraic closure of \(\mathbb Q_p\), with \(v_p(p)=1\). A solution at \(p^e\) has some
\(v_p(x-\alpha_i)\ge(e-v_p(a))/3\). All integer points within that distance of a fixed \(\alpha_i\) share one residue modulo \(p^{\max(0,\lceil (e-v_p(a))/3\rceil)}\), by the nonarchimedean triangle inequality and integrality of the valuation of their difference. Use CRT. There is no assumption on the splitting field or whether any root ball actually meets the integers.

A second, sometimes larger pitch follows from derivative data. Split by \(d=\gcd(q,P'(x))\), allowing the \(O(M^\eta)\) divisors of \(q\). If \(f(x)\ne0\) and \(r=\max_i v_p(x-\alpha_i)\), then termwise differentiation of the product gives
\[
 v_p(P'(x))\ge v_p(f(x))-r\ge e-r .
\]
It follows that \(r\ge e-v_p(d)\) whenever \(e>v_p(d)\). If \(f(x)=0\), an exact root already satisfies the required root ball. Thus the same argument puts the pinned roots with this derivative \(d\) in at most \(3^{\omega(q)}\) lanes modulo the stronger pitch
\[
 Q(q,d)=\operatorname{lcm}(Q_0(q),q/d).
\]
A split by \(d\) is optional. In particular \(d=1\) gives the full congruence pitch, even for a nonsquarefree modulus. For squarefree \(q\) the unconditional \(Q_0(q)=q/\gcd(q,a)\) is already a fixed fraction of \(q\); for general \(q\) it is at least \(\operatorname{rad}(q)/\prod_{p\mid a}p\).

## 2. Intersect the lanes with a real interval after two actual anchors

Choose which pair of opposite signs will be hidden, so that it contains the desired radial root \(x\ge R\) when there is one. Expose the other signed pair of actual roots. Pin the opposite hidden root \(y\). A prescribed residue class of the total score becomes one congruence \(P(x)\equiv b_0\pmod q\); a total-score interval of width \(H\) (with any center) becomes a real interval of width \(H\) for \(P(x)\). Since \(|P'(x)|\gg_P R^2\) on the radial range, the corresponding \(x\)-interval has width \(O_P(H/R^2)\), clipped to height \(M\). Its intersection with each congruence lane of pitch \(Q\) contains
\[
 O_P\left(1+\frac{\min(M,H/R^2)}{Q}\right)
\]
actual roots. Here \(Q=Q_0(q)\) always works, and the larger \(Q(q,d)\) works on the indicated derivative subfamilies with the divisor-size sum over \(d\). This remains valid if \(q\), the interval and the residue are chosen after the two actual exposed roots, without inspecting the hidden roots. For a pure congruence with no radial condition, use the width \(M\) directly. An actual maximum occupancy of the retained root cells may replace the ambient width estimate whenever it is smaller.

After summing the pinned slot \(y\), the hidden pair mass at a fixed two-root exposure is therefore
\[
 O_{P,\eta}\left(M^\eta n\left[1+
       \frac{\min(M,H/R^2)}{Q}\right]\right).
\]
Nonzero **exact** hidden pair scores retain their usual divisor-size lift multiplicity. Parseval in exact scores and Minkowski across at most \(n^2\) exposures give the high-root square mean
\[
 \boxed{\quad O_{P,\eta}\left(M^\eta n^5
       \left[1+\frac{\min(M,H/R^2)}{Q}\right]\right).\quad} \tag{2}
\]
A list of \(J\) prescribed interval/residue tests at each exposure costs at most \(J\) in (2), using their union pair mass before Parseval. The widths and pitches on the right may be replaced by uniform maxima in such a list. The zero hidden-pair score and fixed finite head have absolute \(O(M^\eta n^4)\) square-mean budgets by the argument in the interval note. A high radius is only needed when the real width improves the ambient \(M\); the pure congruence version applies to all blocks.

For a fixed progression of squarefree step \(q\) and \(L\) terms its physical span is at most \(qL\), and \(Q_0(q)\gg_P q\). Thus (2) costs at most \(M^\eta n^5(1+L/R^2)\). The blocks with all roots below \(R\) have unconditional \(O(M^\eta R n^4)\) square mean. Choosing \(R=\max(C_P,n,(nL)^{1/3})\), or using the ambient upper if larger than \(M\), gives (1). The same argument for arbitrary modulus and effective pitch replaces \(L\) by \(qL/Q\) under the hypotheses on \(Q\). In particular no squarefree restriction is needed if one eligible hidden endpoint has a large enough derivative pitch. If \(Q_0(q)\gg_P M\), applying the pure congruence part of (2) gives the claimed residue-class result at all radii.

A union of \(J\) fixed score supports with each individual square mean \(O(M^\eta n^5)\) costs at most \(O(M^\eta J n^5)\) by summing over the exact score sets. Thus this excludes small covers of near-maximal exact scalar energy by sparse rank-one supports, not just by intervals on the real score line. It does not show that a generic high-score set has such a cover, or that the nonsquarefree derivative or pitch requirement is automatic when the modulus is supplied adaptively.
