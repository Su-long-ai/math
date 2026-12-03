# Exact higher-power cuts for each literal one-port quotient

**Proved on the genuine rainbow cells.** For either actual separated port of the original B09 multiplier, rectangles whose exact rational port holonomy is an \(\ell\)-th power are power-small in a true thick fixed-\(t\) cell, for any fixed prime \(\ell\). This uses the original port, not the corrected norm or \(j\) proxy. It can be imposed simultaneously on both original ports in the existing primitive multi-phase test. It does **not** assert exact \(\ell\)-power independence of the two port holonomies, or a bound on the class of their product (the full original \(Q\)).

## 1. Private conics of the actual quotient

Work in the fixed normalized coordinate \(f(X)=X^3+\kappa X\) of the native port proof; a fixed integral affine normalization of an integer cubic is harmless if applied before the signed masks. This uses the actual four roots, their original fixed exact \(t\), and the live true chart in [the port normal form](support-actual-b09-port-numerator-and-additive-denominator.md). Put
\[
 S(a,b)=a^2+ab+b^2+\kappa,\quad j_i=x_i-y_i,\quad
 G_i=f(x_i)-f(y_i),\quad c_i=G_i/j_i^2.
\]
For the first actual source chord \((x_i,y_i)\) and its target \((a,b)\), the exact quotient is
\[
 \Theta_i(a,b)=\frac{j_i}{G_i}
 \frac{(f(a)-f(x_i))N_i(a,b)}{B_i(a,b)},\quad
 N_i=S(a,b)-c_i(a-b),\quad
 B_i=(a-x_i)S(b,y_i)-(b-y_i)S(a,x_i).
\tag{1}
\]
For the second port take its fixed original reversal on both source and target; (1) still applies with the corresponding true roots. Factors dictated by the old orientation are row/column gauges and cancel around a holonomy. Nonzero charts and fixed known source or target quotients are always checked on true integer data before reducing at the marked places.

The conic \(N_i\) is geometrically irreducible unless \(c_i^2=\kappa\): it is monic quadratic in \(b\), with discriminant
\[
 -3(a-c_i)^2+4(c_i^2-\kappa)
\]
which is not a square in \(\overline{\mathbf Q}(a)\) when \(c_i^2\ne\kappa\). Distinct \(c_i\)'s give distinct conics, since all \(N_i\) have the same monic quadratic part. None divides any \(B_h\), because otherwise \(a^2+ab+b^2\) divides the latter's highest homogeneous part \(ab(b-a)\). They also do not divide any vertical numerator \(f(a)-f(x_h)\), or the diagonal gap lines. In a packet with fixed size \(k\), the discriminants and pairwise resultants in \(b\) therefore leave only \(O_k(1)\) exceptional values of \(a\). At every other \(a\), every \(N_i(a,b)\) has a simple zero private to that quotient (even both zeros are private). The bound is in the actual first target root, independently of source heights. The fixed \(c_i^2=\kappa\) source cases, including any orientation where the ordinary gap or score is zero, are excluded. Here nonzero gaps and scores are already on the live physical support.

At any fixed exact \(t\), prescribing an admissible \(c\) costs at most \(O(nD_0)\) actual ordered source records, with \(D_0=M^{o(1)}\) denoting the usual nonzero binary score divisor bound. For each initial \(x\) there are at most two \(y\) solving \(S(x,y)=c(x-y)\); then the exact complementary chord score is fixed and nonzero on the old signed-private support. Thus the \(c^2=\kappa\) vertices and repeated-\(c\) source conflicts are uniformly payable, without treating a congruence as an exact equality.

## 2. The n-budget for concurrent exact port classes

Fix \(k\) actual source records with distinct admissible \(c_i\), and one actual reference target \(s_0\) live for every source. Fix an exact level \(t\). Seek actual targets \(s\) on this same level for which
\[
 \left[\frac{\Theta_i(s)}{\Theta_1(s)}\right]
  =\left[\frac{\Theta_i(s_0)}{\Theta_1(s_0)}\right]
 \quad(2\le i\le k)
\tag{2}
\]
in \(\mathbf Q^\times/\mathbf Q^{\times\ell}\). The statement also holds with any fixed moderate-height rational representatives in place of those on the right. In (2) the representatives automatically have polynomial height, with exponent independent of \(k\), by the fixed rational function (1).

Choose the genuine first endpoint \(a\) of the tested target chord in \(A\). For exceptional \(a\), charge all \(n\) choices of \(b\) and the divisor cost of the other exact chord. For other \(a\), write each rational function in (2), with its known rational representative divided out, as \(A_i(b)/D_i(b)\) with integer polynomial coefficients of fixed degree and polynomial height. The simple private valuations of \(N_i(a,b)\) for \(i\ge2\) certify that the \(k-1\) radicands are independent modulo \(\ell\) in \(\overline{\mathbf Q}(b)^\times\). The geometric cover adjoining their \(\ell\)-th roots has degree exactly \(\ell^{k-1}\). At a true specialization, multiply the rational \(\ell\)-th root by \(D_i(b)\), obtaining an integer \(w_i\) satisfying \(w_i^\ell=A_i(b)D_i(b)^{\ell-1}\). This uses that an integer with a rational \(\ell\)-th root has an integer root. Both fixed degree and the actual polynomial height bound give \(|w_i|\le C M^{C_0}\) with \(C_0\) independent of \(k\).

Choose a separating integer linear combination of the \(w_i\)'s over the function field; for example a bounded box of possible coefficients avoids the finite union of pairwise embedding-equality hyperplanes. The coefficient bound depends on \(k,\ell\), not \(M\). The resulting plane curve in \((b,\sum_i u_iw_i)\) is geometrically integral and its degree is at least \(\ell^{k-1}\), read by the projection onto \(b\). Its total degree is also bounded solely in terms of \(k,\ell\) and the fixed rational-function degrees (use the norm polynomial). Every live true solution supplies an actual rational point of projective height \(O_{k,\ell}(M^{\max(1,C_0)})\). Apply [Binyamini–Cluckers–Kato, Theorem 1](https://arxiv.org/abs/2401.03982), the uniform bound \(O(d^2H^{2/d}(\log H)^C)\) for integral projective plane curves over \(\mathbf Q\). For \(k\) chosen sufficiently large first, the number of \(b\)'s at each nonexceptional \(a\) is \(O(M^\epsilon)\). The other chord still has the known exact nonzero score fixed by \(t\) and \((a,b)\), and gives the standard divisor cost. Thus (2) has \(O(n M^\epsilon)\) genuine target records, after reducing internal choices of \(\epsilon\). No arbitrary integral surfaces or uniform Siegel assertion is used.

## 3. Original weighted rectangles and the actual scope

Use the same thick fixed-\(p,t\) rainbow graph and reciprocal pads from [the original four-prime trace](support-native-target-voltage-rainbow-transverse-trace.md), with population \(N\ge n^{1+\eta}\), actual live density \(n^{-o(1)}\), and per-vertex \(b_i=n^{-3+o(1)}\). Fix the two actual targets \(s_0,s_1\). Among their common source neighbours, let \(m_\lambda\) count records bucketed by \([\Theta_i(s_0)/\Theta_i(s_1)]\). The trivial exact port holonomies are counted by the sum of \(\sum_\lambda m_\lambda^2\) over the two targets. Its underlying first moment is at most \(N^3\). To bound its \(k\)-th moment, choose \(k\) sources and \(s_0\); equal classes with the second target assert (2), which costs \(O(nM^\epsilon)\) targets. Tuples having equal \(c_i\)'s are separately bounded by choosing \(k-1\) sources and both targets, then paying the \(O(nD_0)\) repeated-\(c\) degree. Hence
\[
 \sum_{s_0,s_1,\lambda}m_\lambda^k\ll_{k,\ell,\epsilon}
 N^{k+1} nM^\epsilon,\qquad
 \sum_{s_0,s_1,\lambda}m_\lambda^2\ll_{k,\ell,\epsilon}
 N^4\left(\frac{nM^\epsilon}{N}\right)^{1/(k-1)}
\]
by Hölder. Terms with forbidden source vertices or the already paid physical chart failures need not be inserted. The bound after old actual weights is \(n^{-12+o(1)}\) times this count. An arbitrary subset of actual \(q\)-colored edges can only decrease it. Choose the primitive small-product exponent \(\theta\) sufficiently small relative to \(\eta/(k-1)\); this makes the deletion power-small even against the original \(R^{-4}\) primitive mass. The two independent tags \(\Theta_1,\Theta_2\) can also be carried **together** with the full literal \(H,Q\) by [the original multiphase action](support-native-rainbow-multiphase-lower-and-small-place-alias.md), since they are the exact rational factors on the same live physical edges and their bad reductions are screened on the original true mass. A union bound deletes the class-trivial holonomies of each port separately.

The class of the **product** can still be trivial when the two individual classes are nontrivial. In that mixed equation the other actual chord's quotient depends on both of its genuine integer roots. The degree-\(\ell^{k-1}\) Kummer **curve** proof exposes just one endpoint of the tested port, and cannot count the corresponding mixed higher-dimensional cover at the same \(n\) budget. Nor does any exact powerclass cut identify the primitive character distribution at the chosen finite prime. The unrestricted scalar eighth remains open.

[Regression](../experiments/check_support_native_literal_port_powerclass.py) tests both actual port charts on a true \(p=101,t=1999800\) sixteen-root rectangle with four distinct original transverse score marks \((151,19391,617,1571)\), raw and signed-score privacy at all relevant places, and live original/crossed charts; the holonomy valuation vectors at \(2,11\) are \((-3,-2),(1,1)\), so those particular two actual holonomies are independent modulo every prime exponent. This example is not a claim of joint independence on the full corpus.