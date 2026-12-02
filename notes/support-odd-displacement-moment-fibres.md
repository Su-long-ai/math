# True odd displacement moments have fourth-scale fibres, including four-root-adaptive forecasts

Let \(P\) be an integral cubic, \(A\subset[1,M]\cap\mathbb Z\), \(n=|A|\). Consider ordered **original** equal-value records
\[
 \sum_{i=1}^4P(x_i')=\sum_{i=1}^4P(x_i),\qquad x_i,x_i'\in A .
\]
Fix a pairing of these slots and put \(d_i=x_i'-x_i\). Work with \(d_i\ne0\) (in particular this holds on the all-endpoints-private source). Let \(g\in\mathbb Z[T]\) be odd of fixed degree \(D\ge3\), polynomial-height coefficients, and positive on positive \(1\le t\le M\) (negative on all these also works). Write \(\Phi_g=\sum_i g(d_i)\). For every fixed integer \(j\),
\[
  \#\{\text{these actual eight-root records}:\Phi_g=j\}\ll_{\epsilon,D}M^\epsilon n^4.
 \tag{1}
\]
The count holds with signed centered physical coordinates in a fixed four-slot exact level as well. In particular the opposite quartets need not share an affine line or a chart. Constants allow the fixed polynomial height envelopes. Contrasting (1) with the desired \(n^5\) supplies a whole power for choices of the exact displacement level; this is not a proof of the unrestricted moment.

**More flexible form.** Choose any pair \(k,l\) of omitted slots with \(d_kd_l>0\). Exposing the four true values \(x_i,x_i'\) at the other two slots may determine \(g\) as above and an arbitrary menu \(J\) of at most \(K\) integer values. The number with \(\Phi_g\in J\) and this same-sign condition is \(O(M^\epsilon n^4 K)\), uniformly in the rules. One may union the six choices. A preset moment and global menu has no orientation hypothesis since every four nonzero differences have two of the same sign. The moving-pair version works with signed raw \(d_i=\sigma_i(x_i'-x_i)\) when the centered scalar is \(\sum_i f(\sigma_i(hx_i+b))\) on each quartet. Raw \(d_i\), not a gigantic centered diameter, control the increment statistic.

## Proof

Write \(Y_i=\sigma_i(hx_i+b)\), \(Y_i'=\sigma_i(hx_i'+b)\), so \(v_i=Y_i'-Y_i=h d_i\), and \(m_i=Y_i'+Y_i\). For the original unsigned equality take all \(\sigma_i=1\), \(h=3a,\ b\) the coefficient of \(x^2\) in \(P=ax^3+bx^2+cx+e\), and \(\kappa=9ac-3b^2\). The common exact score equality for \(f(Y)=Y^3+\kappa Y\) is
\[
 3\sum_i v_i m_i^2+\sum_i v_i^3+4\kappa\sum_i v_i=0. \tag{2}
\]
This central-difference identity is exact even for a sign-indefinite \(\kappa\), shifted cubics or pure cubes.

Choose the omitted same-sign pair \(k,l\) and prescribe the four true exposed positions (\(\le n^4\)). For each \(j\in J\) we know
\[
 N=j-\sum_{i\notin\{k,l\}}g(d_i)=g(d_k)+g(d_l)\ne0
\]
on an admissible record. The nonzero integer \(s=d_k+d_l\) divides \(N\) by oddness. Even if the supplied \(j\) is huge the only values that need consideration satisfy \(|N|\le 2\max_{|t|\le M}|g(t)|=M^{O(1)}\). Fix a signed divisor \(s\). The polynomial \(g(X)+g(s-X)-N\) has degree \(D-1\) with leading coefficient \(D s\,{\rm lc}(g)\ne0\); thus there are \(O_D(1)\) ordered possible \((d_k,d_l)\). This step would be false for a merely linear \(g\), and a zero target without a same-sign convention must not trigger the divisor bound.

Now the two missing midpoint coordinates satisfy one diagonal conic
\[
 3v_k m_k^2+3v_l m_l^2=C,
\]
where all data on the right are fixed by (2). Its coefficients have the **same sign**: if \(C=0\) the only possible pair is \((0,0)\); otherwise there are \(M^{o(1)}\) integer solutions. For an explicit uniform proof write the equation as \(aX^2+bY^2=N'\) with positive integer \(a,b\), and \(N'>0\) polynomial-height. The algebraic integer \(aX+Y\sqrt{-ab}\) in the maximal order of the imaginary quadratic field has norm \(aN'\). Its principal ideal divides \((aN')\); the number of ideals of that norm is at most the integer divisor function (and the divisor-of-ideal bound is still subpower). There are at most six unit multiples per generator. The association of ordered integer pairs to these elements is injective, also when \(ab\) is a square. Known \(v_i,m_i\) give exact endpoints. This proves the adaptive estimate and (1).

## What it buys on the real source

* If an extremal source has \(T=E_8\ge n^{5+\delta}\) and polynomial-height as usual, a \(\le n^{1+\delta-\xi}\)-entry menu costs \(O(Tn^{-\xi+o(1)})\). Hence every preassigned pairing and each of finitely many odd moments, e.g. the raw cubic displacement moment, can be required simultaneously to avoid any such preset menu. This includes the exact cancellation \(\sum d_i^3=0\), much weaker than line membership. Equivalently the support on the genuine private rows has at least \(n^{1+\delta-o(1)}\) exact labels whenever it carries the excess. This is a true first-scale eight-root bound on all heights; no near-major-arc claim is involved.
* Original records with a specified matched equal endpoint contribute at most \(M^\epsilon n^5\) independent of the forecast (not \(n^4\)). Indeed one root is free and the remaining sixth-moment count is \(O(M^\epsilon n^4)\): choose four roots and complete a prescribed nonzero two-root difference by divisors; a zero difference is completed in \(O(n)\) ways and its remaining fourth-moment condition costs \(O(M^\epsilon n^2)\) by the same difference argument. A fixed cubic has at most three roots at any value. Other frozen degeneracies are already treated in the positive supplier.
* On a shared true hub and top, two different moving rows first yield matching lower quartets at the same nonzero scalar. Apply the signed version of (1) to these two quartets. If the two rows belong to the [pre-oriented source](support-max-level-two-moving-line-transfer.md), the unknown true hub costs \(n\), the two free hub partners cost only \(M^\epsilon\) from their nonzero prescribed score difference, and the true three-column top costs \(2UM^\epsilon\). Thus paths admitting a companion with a menu-hit cost \(M^\epsilon n^5UK\), hence are negligible at \(K\le n^{\delta-\xi}\). This deduction is on actual paired candidates and does not pretend that a moving-vs-moving face automatically carries the old prime marks. If one counts on this path source there is only **one** displacement label per pair, not one per witness for every term.

The argument forces escape/spread, not concentration of \(\Phi_g\). Even after every thin menu is removed, no contradiction is yet known for arbitrary \(A\). [BigInt regression](../experiments/check_support_direction_and_displacement.js) checks 600 actual all-eight-distinct comparisons at \(f(x)=x^3+6x\), every midpoint identity, and two odd forecasts; its finite enumeration is not the proof.
