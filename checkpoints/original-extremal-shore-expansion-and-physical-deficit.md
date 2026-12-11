# The original four-on-one-side sampler expands: physical correlation deficit reads the actual roots at every depth

The unrestricted cubic eighth-moment bound is **open**. This is a reduction on a legitimate ratio-extremal input and an all-alphabet marked sampling identity, not a claim that positive correlations are nearly invariant. Let \(F(\theta)=\sum_{x\in A}e(\theta f(x)),\,T=\int|F|^8,\ H(d)=\int|F(\theta)|^4|F(\theta+d)|^4\). Write \(m=|A|\). Suppose \(T(B)/T\le(|B|/m)^s\) for every \(B\subset A\), with \(s\ge4\).

**At every real displacement, with no height, primality, amplitude, or denominator cutoff,**
\[
 1-|F(d)/m|^2 \ \le\ 300(1-H(d)/T).
\tag{1}
\]
This controls the original unsigned root average, not an antipodal/doubled phase, and not just the distribution under a selected good octet. Consequently the [ordinary native correlation divisor cap](original-real-correlation-spectral-gap-on-same-native-prime-bank.md) extends, on this input, up to the actual higher-moment capacity \(m^{2h}/\int|F|^{2h}\) for any fixed positive integer \(h\); at \(h=4\) that is \(W=m^8/T\), not just \(T/m^4\). Constants below do not require upper estimates from an unproved moment conjecture. The measured native cells themselves also sample arbitrary *whole physical shores* as in §3.

The extremalization is admissible in a contradiction: from \(N\) roots with \(T_0\ge N^{5+\delta}\) maximize \(T(B)/|B|^{5+\delta/2}\) on its nonempty subsets. The maximizer still has \(T\ge m^{5+\delta}\). It has size at least a fixed power of \(N\) by the trivial \(T(B)\le |B|^8\) when the fixed excess is feasible, so polynomial height is preserved. This need not be the entire starting input.

## 1. A uniform reversible expansion theorem for actual roots

Draw an ordered original octet uniformly from the \(T\) pairs of positive four-root rows \(X,Y\) with the *same integer* four-sum \(v\). Given \(v\), the two shores are independent and uniform among its genuine rows. Let \(Q(x,y)\) be the joint distribution of two distinct ordered **slots** of \(X\); their values can coincide. All four slots are exchangeable, so \(Q\) is symmetric with common marginal \(\pi\). The reversible transition is \(Q(x,y)/\pi(x)\).

Put \(b=|B|/m,\ C=Q(B,B^c)\), and \(j=\#\{i:X_i\in B\}\). By Cauchy on \(v\), \(\mathbb P(j=4)\le\sqrt{T(B)/T}\le b^{s/2}\), and likewise for the complement. Since \(C=\mathbb E[j(4-j)/12]\), for \(b\le1/2\) we have
\[
 C\ge \tfrac14(1-b^{s/2}-(1-b)^{s/2})\ge b/4,\qquad
 \pi(B)=\mathbb E[j/4]\le3C+b^{s/2}\le5C .
\]
Apply to the smaller side in *uniform* size: the conductance for the actual \(\pi\) is at least \(1/5\), and pointwise \(\pi(x)\ge1/(4m)\) for \(m\ge2\). We do not assume \(\pi\) is uniform or has a comparable upper density. The finite reversible [Cheeger lower bound, Levin–Peres, 2nd ed., Theorem 13.10](https://pages.uoregon.edu/dlevin/MARKOV/mcmt2e.pdf#page=199), gives Poincaré gap at least \(1/50\) (not a bound on the absolute second eigenvalue). Thus for any complex function on the raw roots,
\[
 \operatorname{Var}_{\rm unif}g\le4\operatorname{Var}_\pi g
 \le200\,\tfrac12\mathbb E_Q|g(x)-g(y)|^2 .
\]

Now put \(g(x)=e(df(x))\) and \(U(X)=\frac16\sum_{i<j}g(X_i)g(X_j)\). The original Fourier recut and conditional independence give \(H(d)/T=\mathbb E_v|\mathbb E[U(X)\mid v]|^2\le\mathbb E|U(X)|^2\). In the 36-term expansion, six terms are 1, 24 share a slot and have real average \(\gamma=\mathbb E_Qg(x)\overline{g(y)}\), and the last six have real average at most 1. Thus \(H/T\le1/3+2\gamma/3\). The Dirichlet form here is \(1-\gamma\); this proves (1). Equivalently every actual raw-root observable of bounded variance has genuine same-shore variation, not merely a random-shore labeling. No spectral assumption on a modular graph is being substituted.

Conversely if \(4\le s<8\), \(\pi(B)\le b^{s/8}\) by Hölder on one selected positive slot with seven unrestricted factors. Take a unit \(z\) in the direction of the raw phase mean (any unit if the mean vanishes). If \(u=1-|F(d)|/m\), then \(\mathbb E_{\rm unif}|g-z|^2=2u\); integrating the \(\pi\)-tail bound \(\min(1,(2u/t)^{s/8})\) up to 4 yields \(\mathbb E_\pi|g-z|^2\ll_s u^{s/8}\). Telescoping the four phase factors of a balanced lag yields \(1-H(d)/T\ll_s u^{s/8}\). It is the reverse, linear implication (1) that gives the upper at deeper denominators.

## 2. Debt and gain at actual physical denominators

For \(h\) independent roots on each side let \(w_{h,q}\) be the probability that their two integer \(h\)-sums agree modulo \(q\). The distribution of their difference modulo \(q\) has every atom bounded by \(w_{h,q}\), by shift Cauchy. Its exact zero atom before reduction is \(1/S_h\), \(S_h=m^{2h}/\int|F|^{2h}\). Suppose each nonzero possible integer difference is divisible by at most \(D\) members of a bank \(\mathcal D\); put \(K=|\mathcal D|\). Then \(\sum w_{h,q}\le D+K/S_h\). For a primitive physical \(a_q/q\), if \(\Delta_q=1-H(a_q/q)/T\), (1) implies the real mean phase of this *unmatched independent root difference* is \(|F(a_q/q)/m|^{2h}\ge 1-300h\Delta_q\). A fixed fraction lies in an arc of \(O_h(\sqrt{\Delta_q}+1/q)\) turns (use the trivial cap if this exceeds a small constant). Counting residues gives
\[
 \sum_{q\in\mathcal D}\frac{1}{q(\sqrt{\Delta_q}+1/q)}
 \ll_h D+K/S_h .
\tag{2}
\]
Each unit numerator can be selected adversarially. On an ordinary fixed power-width prime bank or products of a fixed number of independent such banks, the reciprocal mass is bounded below, and \(D=O(1)\) at polynomial height for fixed \(h\). If \(K=O(S_h)\), (2) excludes any nearly full \(H\) with fixed selected precision outside an arbitrarily small fixed reciprocal fraction. This includes deep *physical products* up to the \(W\) capacity (account for the **number** of moduli); on a sparse bank such as native prime cubes one must keep its actual reciprocal mass. For example if the true \(T\)-fraction from \(|F|>m^{1-b}\) is \(\le m^{-\eta}\), then for any fixed \(2h>8\)
\[
 S_h\ge \tfrac12 W\,m^{\min(\eta,(2h-8)b)} .
\]
No such saving is automatic for a near-full-dominated input. Nor does (2) put a pointwise bound on the sum over an arbitrary shifted grid at these greater depths.

## 3. A whole positive-shore event transfers to the *same* marked original prime

This part needs no extremality. On the full positive shore \(X\in A^4\) choose **any** \(0\le w(X)\le1\), allowed to depend on \(p\) and its integer four-sum but not the opposite shore. In the above notation resolve each true four-sum \(v\) further by the original binary score \(t=f(X_1)+f(X_2)\bmod p\). Write \(\mathbb E_p\) for the full paired law in which \(X,Y\) have equal \(v,t\); its mass is exactly the old single-binary-lag \(W_p\). If \(z_{v,t}\) sums \(w\) over the corresponding rows and \(r_v\) counts all rows, then
\[
 T(\mathbb E_{\rm oct}w(X))^2
 \le\sum_v (\sum_t z_{v,t})^2
 \le p\sum_{v,t}z_{v,t}^2
 =pW_p \,\mathbb E_p[w(X)w(Y)] .
\tag{3}
\]
In particular at \(W_p\le K_0 T/p\) **every** original-shore event of unmarked octet probability \(b\) occurs on both actual shores of at least \(b^2 T/p\) pairs. On the transverse banks the previously proved absolute improper, pole, tangency and same-cell-return costs are \(o(T/p)\) on those same primes, so an event of fixed positive weight remains represented by physical proper crossings, whatever their geometry under the alternative grouping. To assert a vanishing event survives, compare its squared mass against the actual deletion error.

For the extremal four-on-one-side walk, by taking \(w(X)=|g(X_1)-g(X_2)|^2/4\) for unit \(g\), the uniform-root variance is \(\ll\sqrt{K_0\,\mathbb E_p|g(X_1)-g(X_2)|^2}\). In particular, test the *crossed* phase \(e(d(f(X_1)+f(X_3)-f(Y_1)-f(Y_3)))\) on this same matched population. Swapping \(X_1,X_2\) preserves the marking law. The triangle inequality bounds \(\mathbb E_p|g(X_1)-g(X_2)|^2\) by eight times the crossed real deficit for \(g=e(df)\). This implies squared raw deficit \(\ll K_0\) times that crossed deficit, at the same \(d,p\). It does **not** turn the usual *uncrossed* native numerator (which probes exactly slots 1 and 2) into a crossed probe. No condition has been put on replacing a genuine \(p^3\)-unit by an ordinary \(1/p\) shift.

**What is still missing.** A mere \(H(d)\ge T/m^{o(1)}\) says nothing close to (1)'s near-unit premise. Already \(A=\{1,2\},\,f(x)=x^3,\ d=1/14\) is exactly ratio-extremal at \(s=5\) (\(T=70\), singleton \(T=1\)) but \(F(d)=0,\ H(d)=6\). This is a finite guard, not a counterexample at a growing positive excess. The known same-native supplier gives weaker amplitude or denominators beyond the effective capacity. The unrestricted global upper, including true intermediate amplitudes, has not followed.