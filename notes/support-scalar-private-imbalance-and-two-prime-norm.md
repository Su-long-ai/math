# Near-zero private imbalance and square-root stationary pair recovery

Status: unconditional private projection and physical deletions; a conditional live two-prime recovery. Neither a supply of all required labels nor an unrestricted scalar proof is claimed. This extends [the strip/defect identity](support-scalar-macro-beta-strip-and-plate-budget.md) and [the real stationary-prime collision cuts](support-scalar-large-stationary-prime-collision-cuts.md).

## 1. The small ordinary-imbalance projection retains truly eight-distinct records

For actual \(A\subset[X,2X]\), let \(R_k(d)\) be the score-equal \(k+k\)-collision count with exact signed ordinary root sum \(d\), and \(S_k(J)=\sum_{|d|\le J} R_k(d)\). For \(1\le J\le X\),
\[
 S_4(J)\gg (J/X) E_8(P,A).
 \tag{1}
\]
For each exact four-term score \(s\), partition possible ordinary sums \(h\) into intervals of integer length \(J\); two sums in the same bin lie within \(J\). There are \(O(X/J)\) bins, so Cauchy gives (1) for each \(s\) separately, then sum \(s\).

It is not enough to subtract an \(O(n^5)\) global endpoint-repeat budget after (1). There is the following stronger exact projection. Let \(\mathcal R\subseteq A^2\) be any true ordered root-pair relation of cardinality \(L\) independent of the other six roots, and prescribe any two signed slots to lie in \(\mathcal R\). Then its share of \(S_4(J)\) is
\[
 \ll M^\epsilon L n\sqrt{S_4(J)}.
 \tag{2}
\]
Indeed let \(w(\beta)=(1-|\beta|/\tau)_+\) on the circle, \(\tau=(2J)^{-1}\). Its Fourier coefficients are nonnegative and \(\widehat w(d)\gg\tau\) for \(|d|\le J\). By orthogonality the \(w\)-weighted integral of the restricted pair polynomial times the six free factors counts actual collisions with nonnegative weights. On taking an absolute upper bound the pair polynomial contributes \(L\) and the other factors contribute \(|G|^6\), irrespective of their signs. Cauchy against the same positive measure and the strip identity give
\[
 \int w|G|^6\le\sqrt{\int w|G|^4\int w|G|^8}
 \ll \tau\sqrt{S_2(J)S_4(J)}\ll M^\epsilon \tau n\sqrt{S_4(J)}.
\]
The factor \(\tau\) cancels. This proves (2) even for repeated roots on the **same** sign shore, not only an opposite-sign repeat. For the diagonal relation \(L=n\), summing the bounded list of slot pairs gives \(\ll M^\epsilon n^2\sqrt{S_4(J)}\).

In particular at \(X\asymp n^2\), \(J\asymp n\), an \(E_8\ge n^{5+\delta}\) counterexample with fixed \(\delta>0\) produces \(\gg n^{4+\delta}\) *eight-distinct literal* score collisions within \(|d|\le J\), up to standard subpower losses: the repeated share is \(O(M^\epsilon n^{-\delta/2})\). This is genuine centered ordinary imbalance, not just a translated bin and not a Fourier lower on a different tensor. Further relations of size \(L\le n^{1+\sigma}\), \(\sigma<\delta/2\), can also be deleted by (2). For example pairs sharing any actual large stationary prime of occupied mass at most \(n^\sigma\) form at most \(O_P(n^{1+\sigma})\) pairs because each root lies in only bounded-many such stationary sets. The admissible relation must be literal and independent of the six other slots; do not apply (2) to arbitrary conditioned labels.

## 2. Projected stationary cuts at the \(n^4\) scale

For fixed \(P\), write \(p\)-stationary for \(p\mid P'(x)\) at the actual position. On \([X,2X]\), each root is in \(O_P(1)\) such prime inventories for \(p\gg\sqrt X\). Assume \(2J<p\) and \(p^e>X\), with \(e=2\) or 3 according to whether the critical points are distinct or repeated. The eight-distinct part of \(S_4(J)\) with \(s\in\{4,5,6,7\}\) slots stationary at any such prime is \(O_{P,\epsilon}(M^\epsilon n^4)\).

To see this, fix the \(s\) stationary slots and their true critical residues, leave one nonstationary slot unknown, and expose the other \(7-s\) roots. The exact score and the stationary congruences modulo \(p^e\) recover the nonstationary one from a simple Hensel lift, as in the previous stationary-prime cut. The subtotal of the stationary scores is now fixed, and their ordinary signed sum is in a true interval of length \(2J<p\), with prescribed residue modulo \(p\). Hence both sums are exact. Fixing \(s-3\) other roots in this stationary set reduces to a true signed triple with prescribed ordinary sum and cubic score. In the depressed variable absorb each sign into its coordinate. The identity
\[
 (u+v+w)^3-u^3-v^3-w^3=3(u+v)(v+w)(w+u)
\]
determines the nonzero product; nonzero holds because the eight original roots are distinct and the depressed roots all have the same sign on the macroscopic interval. Thus the remaining triple costs \(M^\epsilon\) by divisors. This gives \(M^\epsilon n^{7-s}m_p^{s-3}\), and \(\sum_p m_p^{s-3}\ll n^{s-3}\) for \(s\ge4\). The \(s=3\) case is not included: the exponent is zero and doing the same sum introduces the number of actual prime choices.

There is also a projected **all eight stationary** deletion for the distinct-critical type when \(p>C_P X^{2/3}\). Take the same positive weight \(w\), and by Minkowski, or its pointwise power inequality, split \(A_p\) into its at most two true critical residue branches \(r\). The upper for this real integral is \(O(\tau)\) times the sum of the projected \(S_4(J)\)'s of the individual branches. On such a branch \(x=r+pj\) the small ordinary defect \(|d|\le J<p\) forces the exact first \(j\)-defect \(D_1=0\). After dividing the \(P\) score equality by \(p^2\), \((3ar+b)D_2+apD_3=0\). The first coefficient is a unit modulo \(p\), so \(D_2\equiv0\bmod p\); and the actual interval \(|D_2|\ll (1+X/p)^2<p\) after shifting the index interval to its own origin (possible because \(D_1=0\)) forces \(D_2=0\), then \(D_3=0\). Weighted Vinogradov's mean value theorem in degrees \(1,2,3\) bounds this exact true collision count by \(M^\epsilon m_{p,r}^4\). Summing \(p,r\) pays \(M^\epsilon n^4\). This argument does not apply to the repeated-critical case, because \(3ar+b\) is then not a unit.

## 3. A literal same-code recovery for two stationary pairs when their ordinary imbalance is known

Fix four exposed roots and let the other four form two genuine pairs, stationary at different \(p,q\) respectively. Here \(p,q>C_P\sqrt X\) may be far below \(X^{3/4}\); the constants below ensure \(pq\) exceeds the physical signed-sum width and \(p^2,q^2\) exceed the absolute signed-sum bound in the depressed coordinates. For the literal \(P\) write \(z=3ax+b\), \(27a^2P=z^3+\lambda z+\mu\). Absorb each pair's true sign into its two \(z\)'s, and set \(h_i=u_i+v_i\), \(r_i=u_i-v_i\). Eight-distinctness guarantees \(h_i\ne0\). On the remaining four roots the required score in depressed form is known \(T\).

Given the exact ordinary signed imbalance \(d\) of the eight original roots, \(H=h_1+h_2\) is exact after fixed sign and exposed-root constants. Their actual stationary residue choices give \(h_1\bmod p\) and \(h_2\bmod q\); CRT and the physical width recover both exact values. Then the true scalar equality is
\[
 h_1 r_1^2+h_2 r_2^2
  =N:=\{4T-h_1^3-h_2^3-4\lambda H\}/3 .
\]
This is the **same** four unknown literal roots, not independent copies of two pair-score marginals. For \(N\ne0\) the uniform binary quadratic norm bound gives \(M^\epsilon\) candidates (see [the uniform exact norm lemma](support-native-exact-pitch-direction-cuts.md#1-uniform-divisor-fibre-for-the-nonzero-quadratic-norm)); all coefficient and solution heights are polynomial in \(M\). The null norm is also \(O(1)\) at these sizes: on a nonzero rational line write \(r_1=v k,r_2=\pm u k\) for \((u,v)=1\), so \(h_1v^2=-h_2u^2\). If \(p\mid v\), then \(p^2\mid h_2\), impossible since \(0<|h_2|<p^2\); similarly \(q\nmid u\). Their true critical residues give each \(r_i\bmod p_i\), so \(k\) is recovered up to \(O(1)\) by CRT and physical size. The origin is one candidate. If only one cross-slope is noninvertible at smaller constants, the other residue still suffices because \(k\) then ranges over \(O_P(X/p)\) or \(O_P(X/q)\); the double-invertibility failure at those constants is not silently deleted.

There is a literal way an original *same-code* p-test can supply \(d\) in the small window. For a genuine signed pair on these roots, if its signed depressed score \(S\) and unsigned square potential \(Q=u^2+v^2\) have actually been retained modulo \(p\), then \(h=u+v\) satisfies
\[
 h^3-(3Q+2\lambda)h+2S=0\pmod p.
\]
There are at most three candidates, without assuming stationarity at \(p\). The unsigned \(Q\) is equivalent to the sum of the two actual derivative potentials by \(3aP'(x)=z^2+(3ac-b^2)\). If both of the **literal remaining pairs** have these original score and potential codes at the same \(p\), then they give at most nine residues for the overall \(d\) (the affine physical normalizer is a unit at the good prime); on any prescribed length \(<p\) window these are at most nine real integers. There is no licence to borrow this \(Q\) after a pairing change which did not preserve that exact code. In particular if the two real primes, residue branches, and score/potential codes all come from subpower menus after the same four exposed roots, each such projected family has \(O(M^\epsilon n^4)\) rows. Neither those menus nor the required same-record code attachment are automatic.

Regression: `node experiments/verify_support_scalar_private_projection_and_norm.js`. It checks actual repeat counts and positive Fourier weights, 68 genuine short-imbalance collisions with literal p=23 and q=29 whose squared moduli are too small for direct score CRT, exact same-pair potential transport, and a separate real stationary null-norm pair recovered through its two integer residues.

