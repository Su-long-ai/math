# Reuse one actual short prime on two opposite edges

**Status.** Positive mixed-angle supply on the original quartic, not an upper bound. Two opposite edges share one actual prime; the other two edge primes are independent. Per-word normalized weight now costs \(M^{o(1)}Q\), not \(M^{o(1)}\). Two different banks need not support the same real score-lag fibres.

Let \(A,f,F,T,H(d)\) and injective \(h\) be as in the [true feature sampler](support-astra63-full-scale-crt-unique-feature-receiver.md). Let \(L=n^{o(1)}\), \(T\ge n^{5+\delta}\), and \(n^{1/2+\eta}\le Q\le n^{(1+\delta)/2-\eta}\). Use a plain prime bank \(\mathcal Q\) at scale \(Q\) and a comparable \(\mathcal R\) (which may be disjoint) for the remaining two edges, each with at least \(Q/L\) primes. For each real root \(x\) let \(G_x(q,r)\) mark distinct short primes with unique combined \(h\)-residue in the entire \(A\). Additional symmetric prechecks are allowed if they remove at most a specified power-small fraction per root in the product bank.

## A genuine shared prime comes without an extra amplitude loss

Fix \(q\in\mathcal Q\) and use ordinary short residue feature vectors
\[
  \alpha_x[(r,u)]=\sqrt{r/|\mathcal R|}\,
       {\bf1}_{u=h(x)\bmod r}\,G_x(q,r).
\]
Their scalar product \(K_q(x,y)\) is nonnegative; for distinct actual roots it is at most \(L\) by divisibility, and \(\|\alpha_x\|^2\ll Q\). Crucially, in any one actual \(h\)-class \(j\) modulo \(q\) the vectors of different roots have disjoint supports: a shared \(r\)-feature would violate the very uniqueness gate. With the fixed unit vector \(u_{(r,a)}=(|\mathcal R|r)^{-1/2}\), \(\langle u,\alpha_x\rangle=b_{q,x}=|\mathcal R|^{-1}\sum_r G_x(q,r)\).

For real \(\theta\) put
\[
 \beta_j=\sum_{h(x)=j\bmod q}e(\theta f(x))\alpha_x,\qquad
 D_j=\sum_{h(x)=j\bmod q}\alpha_x\alpha_x^*,\qquad
 B_j=\beta_j\beta_j^*-D_j .
\]
On an alternating quartet in cyclic order \(a,b,c,d\) require \(q\) on edges \(ab,cd\), and the two independent \(r,s\) marks on \(bc,da\), with all adjacent roots different. Normalize the two shared marks by \(q^2\). The exact Fourier polynomial for the resulting true weighted quartets is
\[
 C_q(\theta)=q^2\sum_{j\ne k}\operatorname{tr}(B_jB_k).
\]
Indeed \(B_j\) imposes \(a,b\) different in one \(q\)-class; likewise \(B_k\) for \(c,d\). If the two classes agree, the remaining two edges could pass only on literal equalities, by disjointness of distinct roots' feature vectors in that class, so there are no proper contributions. If they differ the remaining adjacent roots are distinct automatically, and each of the two Gram factors exactly expands an independently chosen short prime with the appropriate true lift guard.

The positive term in this expansion can be lower-bounded without first paying the large same-class diagonal:
\[
 q^2\sum_{j\ne k} |\langle\beta_j,\beta_k\rangle|^2
 \ge \big(|F_{b_q}(\theta)|^2-O(Qn)\big)_+^2 .
\]
For \(\sum_{j\ne k}\langle\beta_j,\beta_k\rangle=
\|\sum_j\beta_j\|^2-\sum_j\|\beta_j\|^2\), use the unit-vector projection for the former and rowwise orthogonality for the latter, which equals \(\sum_x\|\alpha_x\|^2\). Cauchy over at most \(q^2\) pairs finishes. The positive \(D_jD_k\) term can be discarded. The two mixed costs are
\[
 E_q(\theta)=q^2\sum_{j\ne k}\sum_{y\in k}
                      |\langle\beta_j,\alpha_y\rangle|^2.
\]
Let \(E=\mathbb E_q E_q\). Its constant coefficient is at most \(LQ^2n^2\): each \(f(x)\) has \(O_f(1)\) aliases; \(x,y\) in different \(q\)-classes have \(K_q(x,y)\le L\). At a nonzero frequency \(f(x)-f(z)\), the two roots \(x,z\) really lie in the same \(h\)-class modulo \(q\), and only \(L\) such \(q\) exist. With the prefactor \(q^2/|\mathcal Q|\ll LQ\) and at most \(n\) choices of \(y\), the coefficient is \(O(LQn)\), using the actual nonzero cubic score-difference divisor bound to sum aliases. There are at most \(n^2\) frequencies, so \(\|E-\widehat E(0)\|_2\le LQn^2\).

For each \(x\), \(\mathbb E_q(1-b_{q,x})\ll Ln/Q^2\) by the same genuine double-divisor guard as before. The ordinary positive moment expansion, bounding a product of at most-one weights by any single one of its factors, implies
\[
 \mathbb E_q\|F-F_{b_q}\|_8\ll (Ln/Q^2)^{1/8}\|F\|_8.
\]
No per-\(q\) class-flatness assumption is imposed. Subtracting the mixed costs and using the nonnegative complementary weight as in the earlier receiver gives, for \(C=\mathbb E_q C_q\) at every true \(d\),
\[
 \int C(\theta)|F(\theta+d)|^4\,d\theta
 \ge \tfrac12 H(d)-L\left((n/Q^2)^{1/8}T+Q^2 n^4+Qn^2\sqrt T\right). \tag{1}
\]
Thus the full square-root excess scale is maintained.

## Payoff and limits

* If \(h=x\) or \(h=f\), the repeated \(q\) divides the **original crossed score** on its actual quartet. If \(h=x\), it divides the two opposed raw gaps, so each such raw gap cube has the free factor \(q^3\).
* Two actual CRT prime labels per root still give genuine unique lifts in the original \(A\). With the two neighbouring already known roots and their two prime labels, the target is physically unique. Once one of the two marked raw chords is known as an actual nonzero pair, its common opposed \(q\) is a divisor of its raw difference, hence has only \(L\) early choices.
* At \(d=0\), Cauchy gives \(\int C^2\gg T\). The two quartets may then choose repeated \(q\)'s independently **from the same bank**, but it is not shown that distinct choices retain a substantial stock or that two disjoint banks have overlapping score support. One may instead also retain a common \(q\) by averaging \(\int C_q^2\) and applying Cauchy. These are different normalized ledgers.
* A fixed actual quartet with a nonzero repeated raw edge is counted with normalized total weight at most \(LQ\) because \(q\) was averaged once but entered squared. Consequently the small-stock pruning from the earlier \(L\)-per-word theorem cannot be imported unchanged. In particular the bound does not force a subpower early secant menu or the master fifth-scale theorem.
