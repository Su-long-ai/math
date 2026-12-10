# Asymmetric rank-two score progressions: finite-residue gain and original spectral receiver

This is a carrier exclusion, not an inverse theorem that arbitrary positive excess must have such a carrier. It supplements the [single-real-band overlap lemma](../checkpoints/original-positive-dyad-excess-and-physical-walk-flattening.md) and the [rank-two physical occupancy theorem](rank-two-integer-cubic-score-progression.md). A rank-two progression need not be proper here, since roots are assigned one actual row.

Let \(P\) be a fixed integral cubic, \(A\subset[1,M]\) with \(M\le n^C\), and let a set of physical scores lie in
\[
v+q_1[-H,H]+q_2[-J,J],\qquad H,J\ge1,\quad q_1q_2\ne0.
\]
Set \(K=2J+1\) and \(Q=|q_1|/\gcd(q_1,q_2)\). For one translate of the box, assign each physical root in its preimage \(B\) one admissible row \(j\), let \(B_j\) be those assigned, \(b_j=|B_j|\), \(b=\sum_j b_j\). Let \(U\) bound the parameter length of every individual CRT root AP in each row. Then
\[
T_8(B)\ll_\varepsilon M^\varepsilon U\,\frac{K^4}{\min(K,Q)}\, b^4.             \tag{1}
\]
Uniformly one can use \(U\ll_P1+H^{1/3}\). If \(P',P''\) are coprime over \(\mathbb Q\) with fixed \(P\), one can use \(U\ll_P1+H^{1/3}|q_1|^{-1/6}\); on a positive dyadic shell of height \(N\) beyond the fixed inflection range also \(U\ll_P1+\sqrt{H/N}\).

**Single-row input.** For each prime power \(p^e\parallel q_1\), factor \(P(x)-v-q_2j\) over \(\overline{\mathbb Q}_p\). If \(\alpha_i\) is a nearest root and \(s=v_p(x-\alpha_i)\), then
\[
v_p(P(x)-v-q_2j)=v_p(a)+\sum_\ell\min\{s,v_p(\alpha_i-\alpha_\ell)\}.
\]
Thus the congruence has its \(p\)-adic integer solutions in a union of at most three intersected discs, each either empty or exactly one coset in \(\mathbb Z_p\). Indeed the displayed formula witnesses membership of the disc for a nearest root; conversely union-disc membership forces every factor's valuation at least its corresponding minimum. CRT yields \(3^{\omega(q_1)}\) entire root cosets \(r+d\mathbb Z\). Taking differences of the integer polynomial \(P(r+dt)\) at \(t=0,1,2,3\) gives \(q_1\mid 6a d^3\); and, if \(P',P''\) are coprime over \(\mathbb Q\), also \(q_1\mid C_P d^2\), by Bézout after obtaining divisibility of \(6d^2P'(r)\) and \(6d^2P''(r)\). The allowable real score window has width \(O(|q_1|H)\). Its inverse image has at most three intervals and total length \(O_P((|q_1|H)^{1/3})\), by the leading finite difference on each interval. The dyadic shell curvature bound gives \(O_P(\sqrt{|q_1|H/N})\) there. Divide by \(d\) and add endpoints. If \(|q_1|\) exceeds the whole score span, each row contains at most one score and the claim holds directly with \(U=1\) and bounded root multiplicity; otherwise \(3^{\omega(q_1)}=M^{o(1)}\). Use [the uniform sparse cubic bound](support-sparse-hw-on-physical-parameter-aps.md), absorbing the CRT class count, to get \(T_8(B_j)\ll M^\varepsilon U b_j^4\). For coefficient families growing with \(M\), the stronger nonpure \(d^2\) assertion keeps the resultant; only the \(d^3\) estimate is uniform without it.

**Residue Young.** If scores in rows \(j_\ell\) satisfy one 4+4 equality, then \(\sum_{\ell\le4}j_\ell\equiv\sum_{\ell>4}j_\ell\pmod Q\). A particular mixed row count is bounded by \(\prod_\ell T_8(B_{j_\ell})^{1/8}\) by Hölder on the genuine score Fourier sums. Set \(a_j=b_j^{1/2}\) and \(A_z=\sum_{j=z\bmod Q}a_j\). After summing over the congruence of row labels, the upper bound is \(O_\varepsilon(M^\varepsilon U)\|A*A*A*A\|_2^2\) with counting norms on \(\mathbb Z/Q\). Young gives \(\|A*A*A*A\|_2^2\le\|A\|_{8/7}^8\). There are at most \(R=\min(K,Q)\) occupied residues, and each residue holds \(O(K/R)\) rows. Thus \(\|A\|_{8/7}^8\le R^3\|A\|_2^8\ll (K^4/R)b^4\), proving (1). No nonwrapping restriction is required. For \(Q\ge K\) this costs \(UK^3\), not the \(UK^4\) Minkowski loss.

**Return to the actual spectral measure.** On a hereditary ratio-maximizing alphabet let \(T=T_8(A)\ge n^{5+\delta}\), and let \(\mathcal P\) denote the probability of true directed cubic differences on a single positive dyad of its actual scalar band, as in the cited overlap lemma. For \(X=q_1[-2H,2H]+q_2[-2J,2J]\), \(Y=v+X\), and any \(d\) in the original box, \(X\cap(Y-d)\) contains the inner unshifted box. Since \(|X|\le 9|\text{inner box}|\) by a bounded coefficient-box cover, this overlap is \(\gg|X|\), even for nonproper progressions. Each translate's root preimage \(B_u(X)\) obeys (1) with widened \(H,J\); on summing use the exact identity \(\sum_u |B_u(X)|=n|X|\), and the same for \(Y\). The two-set dyad overlap gives
\[
\mathcal P(v+q_1[-H,H]+q_2[-J,J])
\ll_\varepsilon M^\varepsilon \left(\frac{U K^4 n^4}{\min(K,Q)T}\right)^{1/4}.
\]
Consequently an asymmetric box with \(Q\gtrsim J\) and \(H^{1/3}J^3 \le n^{1+\delta-\eta}\) has power-small mass for each fixed \(\eta>0\). At \(J\asymp n^\alpha\) this pays normalized box volume \(HJ\) as large as \(n^{3+3\delta-8\alpha-3\eta}\) under the checkable pitch condition, with no need to first pass to a Freiman model. The claim concerns one specified box, not an unbounded covering by many such boxes.
