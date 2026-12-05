# One actual whole companion per prime, and pricing sparse sets of genuine companion names

**Unrestricted cubic scalar main proof OPEN.** This strengthens the actual positive supplier in [the common bank three-slot checkpoint](https://github.com/Su-long-ai/math/blob/a373492b9f8a70d73b8b76f77c65088e3c92dc70/notes/original-common-bank-primes-three-slot-rosters.md). Each matching prime now uses **one whole true early companion triple**, simultaneously in all three original raw coordinates, not a stitched list of three separate reference indices. On the same still-supercritical actual five-known/three-unknown product, all matching codes that use at most a slowly growing number of distinct companion names are then negligible, without reading the assignment of names to primes. This is a genuine restricted naming price, not an upper bound on the number of broad possible companion codes. The known five-root weights and every actual integer level remain unchanged.

Take the fixed injective depressed cubic \(f(X)=X^3+\kappa X\) (or its fixed normalization) on the strict signed private tail, all raw heights \(O(M)\) with \(M\le n^C\), and \(T\ge n^{5+\delta}\). The three missing real roots have an actual signed level \(S\), absorbing individual signs into true raw coordinates when convenient. Let \(\mathcal R_S\) be its true triple roster, \(R_S=|\mathcal R_S|\), and \(U_S\) the genuine opposite five-root count. Work on the usual nonzero signed binary fibres; fixing one original raw coordinate costs at most \(L=M^{o(1)}\) choices per triple. In particular light levels \(R_S<n^\gamma\) cost at most \(n^{5+\gamma}\), for fixed \(0<\gamma<\delta/4\). All counts used below can carry comparable earlier weights (by the usual loss of a logarithmic dyad at most); no arbitrary conditioned per-level law is substituted.

## 1. Full three raw residues share one actual early reference

Let \(P\) be a large scale and \(\mathcal P\) the common actual prime bank in \([P,2P]\). At a fixed level \(S\) and prime \(q\), the true triple raw cell \(\mathbf x\bmod q\) lives on
\[
                      f(x_1)+f(x_2)+f(x_3)=S\bmod q
\]
in the signed chart. There are at most \(3q^2\) possible ordered raw cells: given the first two real coordinate residues, solving the cubic constraint gives at most three possibilities for the third. This is the key dimension saving; it holds for every good measuring prime, **without** injectivity of the cubic modulo that prime. No posthoc third reference is needed.

Draw \(K=\lfloor P^{2-\eta}\rfloor\) independent whole actual same-level triples as one early helper list. Pairwise coordinatewise disjointness of the early list has failure probability \(O(K^2 L/R_S)\), using the true unary exact bound. Condition on this good event as soon as it has probability \(1-o(1)\). For a target actual triple \(\mathbf x\), let \(b_q(\mathbf x)\) be the true normalized mass of its whole raw cell. At each \(q\), the total target mass in cells with \(b_q<P^{-2-\eta_0}\) is \(\ll P^{-\eta_0}\), because there are at most \(12P^2\) such cells. Thus all but \(O(P^{-\eta_0})\) of targets have at least half the bank with \(b_q\ge P^{-2-\eta_0}\). For one reference subtract the at most \(3L/R_S\) probability of sharing any exact coordinate with this target; after subtraction the same lower bound holds up to a fixed constant when \(P^{2+\eta_0}L/R_S=o(1)\).

Count \(Z\), the number of good bank primes hit by at least one sampled **exact-coordinate-disjoint** companion (a trial that shares an exact coordinate contributes no hits). Independence of the early draws gives
\[
        \mathbb E Z\gg |\mathcal P|\, P^{-\eta-\eta_0}.
\]
For concentration there is no need for an upper entropy/atom estimate for the raw pair or triple. Every eligible reference can hit at most \(D=O(\log(2M)/\log P)\) primes, using any nonzero raw coordinate difference. Deleting one draw destroys at most \(D\) unique-covered primes, and the sum over deletions is at most \(Z\). The elementary Efron–Stein deletion bound gives \(\operatorname{Var}Z\le D\,\mathbb EZ\): for an independent replacement, the difference is \(a-b\) with \(a,b\ge0\) the two delete-one versions, so \((a-b)^2\le a^2+b^2\); then use \(a^2\le Da\) and sum the unique witnesses. Thus the chance of fewer than half the expected number of genuinely shared companion primes is \(O(D/\mathbb EZ)\). This remains negligible for the parameters below.

For a given prime, deduplicate the early helper list by the **whole raw residue cell**, keeping its earliest index. This is a single deterministic original companion index per cell, irrespective of how many independent sampled references happened to hit the cell. We additionally discard any target sharing even one exact raw coordinate with any early reference, at failure \(O(KL/R_S)\), so every retained match has genuine nonzero integer differences and it always matches the chosen canonical representative. No artificial cell, copy of a raw root, or three-way stitching is used. Average over the actual \(R_SU_S\) mass (or fix reference lists level by level by averaging). Conditioning on disjoint early lists does not change the lower rate beyond \(1+o(1)\). This is a positive direct original-stock statement: the actual five-side rosters \(U_S\) are not clipped.

Choose growing \(m_0=\lfloor(\log n)^\alpha\rfloor\) (or any fixed integer \(\ge2\) for the fixed version), \(P=n^{\beta/m_0}\), and \(\eta=\eta_0=c_0/m_0\), with small positive \(\beta,c_0\) depending only on \(\delta,C,\gamma\), and a separately small fixed \(0<\alpha<1/3\). All error bounds above are \(o(1)\) on the original mass, uniformly on retained levels; for example the raw low-cell tail is \(\exp(-\gg\log n/m_0^2)\). We only need this **before** freezing the prime tuple, not a false fixed-power failure bound relative to a later conditioned stock. Draw a uniform \(k\)-subset of the same actual bank with
\[
      k=\left\lceil (m_0-\theta)\log M/\log P\right\rceil,\qquad
      \theta=\theta_0>0 ,
\]
taking \(\beta\) small relative to \(\theta_0\) (also decrease it to ensure the above actual sampling conditions). On a good target the chance that all \(k\) primes match is at least \((c P^{-\eta-\eta_0})^k\), since the good bank count exceeds \(2k\) by a power. Here \(k=O_C(m_0^2/\beta)\), the constant loss is \(n^{-o(1)}\), and the power loss is at most \(n^{-2C c_0-o(1)}\). Choose \(c_0\) small in terms of \(\delta,C\). Some single globally fixed actual tuple of primes of product \(Q\) therefore retains at least \(n^{5+\delta/2}\) original octuples for sufficiently large \(n\), with
\[
             M^{m_0-\theta}\le Q\le M^{m_0-\theta/2}.
\tag{1}
\]
The right inequality follows from \(Q\le2^k P^k\), \(\log P\le(\beta+o(1))\log M/m_0\), and \(k\ll m_0^2=o((\log M)/m_0)\). The reference position for each matching prime can vary with the actual target. The later price below is not charged to the candidate prime bank, since this product has been genuinely preselected with the original positive loss.

## 2. Price an unordered group of actual early names, with no assignment to the primes

For a retained true target \(X=(x_1,x_2,x_3)\), suppose its matched-prime code uses at most \(m_0\) distinct early companion indices, and take their actual points \(R_1,\ldots,R_m\in\mathcal R_S\), \(m\le m_0\). We do **not** read which of these indices was used at which prime. The case \(m=1\) is impossible (or bounded when exact equalities are kept): all three differences would be divisible by \(Q>2M\), and the target was required to be exact-coordinate-disjoint.

For \(m\ge2\), place the early reference names in any fixed cyclic order. Use the graph \(\mathcal E\) consisting of the cycle on these \(m\) points when \(m\ge3\), and the single edge for \(m=2\). Its regular degree \(d\) is 2 or 1 respectively, so \(|\mathcal E|=dm/2\). This sparse choice is important: using all pairs is valid but would unnecessarily multiply the loss \(\theta\) by \(m-1\).

Use the fixed integer projections
\[
      \pi_t(x)=(x_2-tx_1,\ x_3-t^2x_1),\qquad
      n(t)=(1,t,t^2),\qquad 0\le t\le 2|\mathcal E|+5 .
\]
The product of true pair-line words of these fixed early references is
\[
 G_t(X)=\prod_{ij\in\mathcal E} L_{ij,t}(X),\qquad
 L_{ij,t}(X)=\det\!\big(\pi_t(X-R_i),\,\pi_t(R_j-R_i)\big).
\]
Each linear word has evaluated integer height \(\ll m_0^{O(1)}M^2\). At each genuine matched prime \(q\), the whole raw congruence \(X\equiv R_\ell\bmod q\) makes **all \(d\) incident words** vanish modulo \(q\), hence
\[
                            Q^d\mid G_t(X).
\]
This remains true at primes where determinants of early reference geometry vanish or multiple old indices could have matched the same residue. We never invert any of them.

If \(X\) is on an actual affine line of any of the graph's edges, pay it at \(\le3|\mathcal E|\) possibilities. The two reference points differ in every genuine raw coordinate; hence their three rational direction slopes are nonzero and their signed sum of cubes cannot vanish by Fermat's theorem for exponent three. The leading cubic along that real line is nonzero also for a fixed nonpure \(f\), so it meets the genuine original exact signed level in at most three points. No edge line uses a spurious constant-coordinate cancellation axis.

Otherwise every quadratic in \(t\) given by \(L_{ij,t}(X)=n(t)\cdot((X-R_i)\times(R_j-R_i))\) is nonzero. At most \(2|\mathcal E|\) values of \(t\) are lost to zeros. Choose a designated edge \(ij\) (fixed in advance in this graph). Two remaining projection parameters \(t,t'\) give linearly independent vectors \(n(t)\times(R_j-R_i)\) and \(n(t')\times(R_j-R_i)\): first exclude at most one \(n(t)\) parallel to the direction; then the determinant fixing independence for \(n(t')\) is a nonzero polynomial of degree at most two. The finite list of choices of projection parameters costs only a polynomial in \(m_0\), not an actual prime assignment.

The two nonzero integers \(h_t=G_t(X)/Q^d\) and \(h_{t'}=G_{t'}(X)/Q^d\) each have absolute value at most
\[
       m_0^{O(m_0)} M^{d(m-m_0+\theta)}
                  \le M^{2\theta_0+o(1)}
\]
by (1). For each pair of their possible values, the two designated evaluations are signed divisors of the respective \(Q^d h\)'s. Here one must not use the unrestricted divisor bound with a power-growing polylogarithmic \(m_0\). We only need divisors of size \(\ll m_0^{O(1)} M^2=M^{2+o(1)}\), because the two designated **individual** linear words are of that height. For \(N\) of height \(M^{O(m_0)}\) and \(s=2\alpha\in(0,1)\), Rankin's elementary estimate is
\[
\#\{d\mid |N|:d\le M^{2+o(1)}\}
 \le M^{(2+o(1))s}\prod_{\ell\mid N}(1-\ell^{-s})^{-1}
 \le M^{4\alpha+o(1)}.
\]
Indeed the sorted distinct prime factors are at least \(j+1\), their number is \(O(m_0\log M)=O((\log M)^{1+\alpha})\), and the logarithm of the Euler factor product is \(O_s((\log M)^{(1+\alpha)(1-2\alpha)})=o(\log M)\). Signed divisors cost only two-fold. The point is a small-divisor count for the two **individual** true words, not a count of factorizations of their whole product. The two prescribed true linear equations determine an affine line parallel to the genuine designated direction \(R_j-R_i\); it meets the actual original fixed level in at most three points as above. The true target multiplicity per unordered set of at most \(m_0\) distinct early names is therefore \(M^{4\theta_0+8\alpha+o(1)}\), not a count of arbitrary finite residue arrays.

The elementary per-name product threshold \(\prod_{q\text{ assigned to }R_i}q\le2M\) only gives \(Q\le(2M)^m\). In our range it already rules out substantially smaller \(m\); the genuine new arithmetic price is at the borderline \(m=m_0\), with \(Q<M^{m_0-\theta_0/2}\), where that elementary inequality does **not** rule anything out. This proof takes the lower-height range and forgets all q-to-index assignments. Varying the permitted slowly growing threshold yields the stated sparse-name consequence, not a broad entropy upper.

## 3. Charge against the unchanged five-known side

The number of unordered early index sets of size at most \(m_0\) is at most \(m_0(K+1)^{m_0}\le n^{2\beta+o(1)}\). Hence in **each** true level the entire sparse-name branch is at most \(n^{2\beta+C(4\theta_0+8\alpha)+o(1)}\) actual missing triples. Multiplying by the same genuine \(U_S\) and using \(\sum_S U_S\le n^5\), its total positive weight is at most \(n^{5+2\beta+C(4\theta_0+8\alpha)+o(1)}\). Choose \(\theta_0,\beta,\alpha\) small with \(2\beta+C(4\theta_0+8\alpha)<\delta/4\); this is negligible relative to the already selected \(n^{5+\delta/2}\) original product. In particular arbitrarily many fixed labels, and indeed a slowly growing lower bound on the distinct used actual names, are **forced** by the supercritical stock. No reliance on a dominant branch with few distinct labels remains possible.

This does not bound the broad-code aggregate when many distinct whole companions are used. Under independently uniform pair cells the expectation of bank hits remains near \(P(K/P^2)/\log P\); neither the source above nor the sparse-name deletion exceeds it. A new bound on the broad genuine index entropy, or a compulsory exact geometric relation that compresses those large palettes, is still needed. The unrestricted scalar theorem remains open.

The [exact physical regression](https://github.com/Su-long-ai/math/blob/bf3815cad550f91aef6847c42e8798fe7931fcc5/experiments/check_support_shared_companion_sparse_name_price.js) checks four true pure/nonpure same-bank examples, 48 actual pair-product divisibilities, four nonzero signed divisor readouts and four true cubic-line bounds. It includes a genuine pure exact third point on an early line and nonpure off-line points; it illustrates the arithmetic codec but does not simulate the asymptotic supplier or assert those small test products are globally overheight.
