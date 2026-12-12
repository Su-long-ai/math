# A true cross-prime upper for reciprocal-cube perturbations of one physical lag

**An all-amplitude upper for a specified physical family, not the unrestricted theorem.** Let \(f\in\mathbb Z[X]\) have degree three, let \(A\subset[-M,M]\cap\mathbb Z\), \(n=|A|\), and assume \(A\subset\{x:|x|\ge c_0 M\}\) for fixed \(c_0>0\). For the principal range take \(P\asymp n\) and \(M\asymp P^2\). Work with the original \(F(\theta)=\sum_{x\in A}e(\theta f(x))\), \(T=\int |F|^8\), \(r(t)=\widehat{|F|^4}(t)\), and the genuine nonnegative real
\[
               H(d)=\int |F(\theta)|^4|F(\theta+d)|^4\,d\theta
                    =\sum_t r(t)^2 e(td).
\]
No angular height, hypothesis on amplitudes, or cancellation at neighbours is used.

Fix \(0<\eta<1\), \(0\le\alpha<\eta\), and \(0\le\tau<1\). For every common real \(d_0\) and every common real \(c\) with \(P^{-\alpha}\le |c|\le C P^\tau\), uniformly in their values,
\[
 \boxed{\quad \sum_{p\sim P} H(d_0+c/p^3)
       \ll_{f,c_0,\eta,\alpha,\tau,C} P(\log(3M))^2n^5+P^{1-\kappa}T,\quad}       \tag{1}
\]
where the sum can be over any subset of prime denominators in \((P,2P]\), and one can take
\(\kappa=\min(1/8,(1-\tau)/14,(\eta-\alpha)/8)>0\). The same theorem with \(p\) replaced by all integer \(m\in(P,2P]\) holds. In particular the estimate already concerns the original whole \(H\), rather than a nearby phase, a mod-\(p^3\) moment, an alternate alphabet, or a physical ledger computed on reselected octets.

## 1. Pay the original small lags, then oscillate in the true denominator

The range of \(t\) is \(|t|\ll_f M^3\). For \(|t|\le Y=P^{3+\eta}\), fix any three raw roots of an actual signed quartet. The fourth root has score in one true interval of length \(2Y\). On each of the two raw shells, \(|f'|\gg_{f,c_0} M^2\) for \(M\) large and \(f\) is monotone there. So at most \(O_{f,c_0}(1+Y/M^2)\) roots are possible on the two shells together. Hence
\[
 \sum_{|t|\le Y} r(t)\ll_{f,c_0} n^3(1+Y/M^2).
\]
Since \(0\le r(t)\le r(0)=T_4\ll_f n^2(\log(3M))^2\) by the [actual cubic image bound](https://github.com/Su-long-ai/math/blob/148273d1779039f23f6dedbeafb76dcccb64e07f/checkpoints/original-cubic-image-fourth-and-global-eighth-saving.md), their squared inventory total is \(\ll_{f,c_0}n^5(\log(3M))^2(1+Y/M^2)\). In the main range \(Y\ll M^2\), the low-lag stock is paid at fifth scale, including \(t=0\).

For the remaining actual lag \(t\) with \(Y<|t|\ll_f P^6\), the fourth derivative of \(x\mapsto ct/x^3\) has absolute magnitude comparable to \(\lambda=|ct|P^{-7}\) on \((P,2P]\). It has constant sign; conjugate the sum if needed. Use the [explicit fourth-derivative bound of Arias de Reyna, arXiv:2407.02094v1, Theorem (1)](https://arxiv.org/pdf/2407.02094) with \(d=4\), so
\[
 \frac{1}{P}\left|\sum_{P<m\le2P} e(ct/m^3)\right|
   \ll P^{-1/8}+\lambda^{1/14}+(P^4\lambda)^{-1/8}.
\]
Our two strict margins give \(\lambda\ll_f P^{-1+\tau}\) and \(P^4\lambda\gg P^{\eta-\alpha}\), proving \(O(P^{-\kappa})\). The estimate is applied **before** restricting the positive physical observable to prime samples; no derivative cancellation statement for primes is needed.

Expand the same original \(H(d_0+c/m^3)\) and sum over integer \(m\). The phase \(e(d_0t)\) has modulus one and is common for all \(m\). Take an absolute value only in bounding the fixed-\(t\) coefficient sum. The small lags cost \(P n^5(\log(3M))^2\); the large ones cost \(P^{1-\kappa} \sum_t r(t)^2=P^{1-\kappa}T\). Finally, \(H\ge0\) pointwise allows restriction to **any** prime subset. This proves (1). Without \(M\asymp P^2\), if \(M\le P^C\), one may take a larger fixed derivative order to treat the high range, retaining explicitly \(1+Y/M^2\) in the low-lag term. If the lower raw shell bound is absent, that low-lag price is not asserted.

## 2. An actual native-prime application with no common numerator requirement

Take \(Q=P^\alpha\) and a small fixed \(\tau\), with \(a/p^3\) a primitive native phase (\(p\nmid a\)) contained in a genuine circular arc
\[
 \left\|a/p^3-u/q\right\|\le P^{-3+\tau}
                      \quad\text{for some }1\le q\le Q,\quad u\bmod q.
\]
Choose representatives of the physical difference and write it exactly as \(v/(q p^3)\) with integer \(v\), where \(0<|v|\le8qP^\tau\). Zero is excluded because the primitive phase has reduced denominator \(p^3>q\). Each eligible triple \((u,q,v)\) specifies one genuinely common \(d_0=u/q\) and one common \(c=v/q\), without a rounding error in either. Summing (1) for these \(O(Q^3 P^\tau)\) triples gives
\[
 \sum_{p\sim P}
     \max_{\substack{a\bmod p^3,\ p\nmid a\\
               a/p^3\text{ in the indicated arcs}}} H(a/p^3)
 \ll P^{1+3\alpha+\tau}
     \left(n^5(\log(3M))^2+P^{-\kappa}T\right),                   \tag{2}
\]
with the maximum zero if the list is empty. In particular take \(T\ge n^{5+\delta}\); choosing \(3\alpha+\tau+\xi<\min(\delta,\kappa)\) shows that only a power-small share of the whole prime bank can have \(H(d)\ge T n^{-\xi}\) in any of these arcs. These are true phase restrictions on the same raw alphabet. More generally, one can apply (1) to any genuine menu of specified pairs \((d_0,c)\) whose size has the same power slack; the \(d_0\)'s need not be rational for that formulation. A different freely chosen \(d_0\) for every prime is **not** covered.

A proper-only signed ledger obtained by deleting a uniformly small original mass is covered at a threshold larger than the deletion: if its coefficientwise deletion has total at most \(D_p\), then \(|H_{\mathrm{proper},p}(d)-H(d)|\le D_p\) exactly at the same physical \(d\). For example, deleting original repeated labels only costs \(O_f(nT_6+n^{1/2}(\log(3M))^{1/2}T^{3/4})\): across shores cancel the repeated root, and within one shore integrate \(|F(2\theta)||F(\theta)|^6\) and use Hölder. At \(T\ge n^{5+\delta}\) this is \(O_f(T n^{-1/2+o(1)})\) in the principal range. This does not apply to a heavily signed weighted ledger with no small-deletion domination, or switch a prime-specific filtered ledger with no proven total-mass comparison.

It remains open whether the supplied strong central winners are in such a shared real menu. Large generic native numerators away from that menu are not bounded by (2); they cannot be declared excluded by a retuning that changes the actual real displacement. This is distinct from the [regular one-prime obstruction](support-astra63-regular-prime-cube-torsion-centres.md), which in particular does not assume excess or a broad high raw shell across the bank.
