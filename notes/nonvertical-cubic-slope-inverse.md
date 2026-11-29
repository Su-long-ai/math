# Independent nonvertical norm-slope tests for actual cubic chords

Let \(A\subset[1,M]\cap\mathbb Z\), \(n=|A|\asymp\sqrt M\), \(F(\alpha)=\sum_{a\in A}e(\alpha a^3)\), and let \(0<\delta<1/200\) be fixed. Suppose
\[
\int_0^1 |F|^8\ge n^{6-\delta}.
\]
Write \(h(a,b)=a-b\), \(v(a,b)=a^3-b^3\), and \(Q(a,b)=a^2+ab+b^2\), so \(v=hQ\). The nonzero \(v\)-fibres have size \(D\ll_\eta M^\eta\) by factoring out \(h\); the exact \(Q\)-fibres have size \(D_Q\ll_\eta M^\eta\) by the divisor bound in the Eisenstein integers. Take the exponents sufficiently small that \(D,D_Q\le n^{\delta/1000}\) below; the parameter \(M^\eta\) in the ordinary fixed-defect bound may also be taken at most \(n^{\delta/1000}\) up to constants.

Here are two consequences distinct from the [vertical prime-stride inverse](independent-prime-stride-inverse.md).

1. Choose disjoint dyadic prime ranges \([P_1,2P_1]\) and \([P_2,2P_2]\), with \(n^{1/3}\le P_i\le n^{1-20\delta}\). At least \(n^{2-12\delta}\) signed integer levels \(|t|>n^{2-12\delta}\) each have at least \(n^{2-13\delta}\) distinct genuine ordered two-chord representations **in each range** with the following property: there is a regular inert prime \(p\) in that range such that the two nonzero lengths are units modulo \(p\), the two distinct exact integer norms \(Q_1,Q_2\) agree modulo \(p\), and \(p\nmid t\). Within a representation all roots are distinct and are \(p\)-units in light root classes. Consequently its ordinary two-chord sum \(H\) is nonzero modulo \(p\) as well. Each range admits a selection of \(\lfloor n^{1-15\delta}\rfloor\) representations, jointly endpoint-disjoint across both ranges. The prime is allowed to vary between representations. In contrast to a vertical stride, neither the component values nor the common \(t\) vanish modulo the chosen prime.
2. For any \(n^{1/3}\le P\le n^{1/2-8\delta}\), at least \(P n^{-28\delta}\) choices of a prime \(p\asymp P\) and a nonzero slope \(\lambda\in\mathbb F_p\) support at least \(n^{6-11\delta}/P^4\) exact genuine four-chord collisions with all eight endpoints distinct, with \(Q_i\equiv\lambda\pmod p\) for all four chords, and with nonzero total ordinary defect \(H\) divisible by \(p\). At least two of the four exact \(Q_i\) can be required to differ. For each such \((p,\lambda)\), the corresponding integer chord-score support of size at most \(n^{2+5\delta}/P\) contains a subset of size at least \(n^{2-18\delta}/P^{11/6}\) and doubling at most \(P^4 n^{105\delta}\).

These are necessary structure statements for a near-maximal eighth moment, not a bound for the full \(M^\eta n^5\) target.

## Light root classes and light norm graphs

Let \(\mathcal E=\{\alpha:|F(\alpha)|\ge n^{1-\delta}\}\). The fourth moment is at most \((1+D)n^2\), so the hypothesis implies that \(\mathcal E\) has measure at least \(\tfrac12 n^{-2-\delta}\), as in the stride inverse.

Use primes \(p\equiv2\bmod3\) in the indicated dyadic range. Let \(W_p\) count nonzero lengths divisible by \(p\), and \(W^0_{p,\lambda}\) count ordered nonzero-length chords with \(Q\equiv\lambda\bmod p\). Each nonzero polynomial-height difference of roots or of norms has \(O(1)\) prime divisors in such a range. Consequently
\[
\sum_p W_p\ll n^2,\qquad
\sum_{p,\lambda} (W^0_{p,\lambda})^2\ll n^4+P D_Qn^2\ll n^4.
\]
The second inequality separates genuinely different integer norms from equal ones. Outside \(O(Pn^{-\delta})\) primes, therefore, \(W_p\le n^{2+\delta}/P\) and \(\sum_\lambda(W^0_{p,\lambda})^2\le n^{4+\delta}/P\). The prime number theorem in the fixed progression gives \(\gg P/\log n\) remaining primes.

For such a prime delete from \(A\) the zero residue and every root residue class larger than \(B_0=\lceil n^{1+4\delta}/P\rceil\). At most \(O(W_p/B_0+B_0)=o(n^{1-\delta})\) roots are deleted. Among the remaining ordered chords delete those with \(p\mid h\), and those with norm residue \(\lambda\) whose original weight \(W^0_{p,\lambda}\) exceeds \(n^{2+5\delta}/P\). The additional edge losses are at most \(W_p+n^{2-4\delta}\). For each retained \(\lambda\) write \(r_{p,\lambda}(v)\) for the resulting value weight, write \(W_{p,\lambda}=\sum_v r_{p,\lambda}(v)\), and set
\[
U_{p,\lambda}(\alpha)=\sum_v r_{p,\lambda}(v)e(\alpha v),\qquad
D_{p,\lambda}=r_{p,\lambda}*r_{p,\lambda}.
\]
Everything is symmetric in chord orientation. Thus \(U\) is real, \(D\) is even, \(D(t)\le D W_{p,\lambda}\), and \(\sum_t D(t)=W_{p,\lambda}^2\). As the inert-prime norm is zero only at the zero pair, the regular roots ensure \(\lambda\ne0\). For each retained \(\lambda\) and given root, the other endpoint lies in at most two residues (the quadratic norm equation). The residue classes in a nontrivial component actually lie in the single unordered triple \(\{a,b,-a-b\}\): the two quadratic roots for the first endpoint are \(b,-a-b\), and all three paired norms equal \(\lambda\). Repeated members only decrease the degree. The actual chord graph degree is therefore at most \(2B_0\).

All original untruncated nonzero chords sum to \(|F|^2-n\). Applying this first to the kept roots and then subtracting the deleted edges gives
\[
\sum_\lambda U_{p,\lambda}(\alpha)\gg n^{2-2\delta}\quad(\alpha\in\mathcal E).
\tag{1}
\]
Unlike the vertical-stride test, individual \(U_{p,\lambda}\) need not be positive, and this proof does not use such a claim. Cauchy and fourth-power Hölder imply
\[
\sum_\lambda U_{p,\lambda}^2\gg n^{4-4\delta}/P,\qquad
\sum_\lambda U_{p,\lambda}^4\gg n^{8-8\delta}/P^3
\quad(\alpha\in\mathcal E).
\tag{2}
\]

## Independent ranges, genuinely common level and nonzero horizontal residues

For one prime range let \(X(t)=\sum_{p,\lambda}D_{p,\lambda}(t)\), and let \(T(\alpha)=\sum_{p,\lambda} U_{p,\lambda}(\alpha)^2\). Parseval, (2) and the same \(\mathcal E\) give
\[
 \sum_t X_1(t)X_2(t)=\int T_1 T_2\gg n^{6-9\delta}/(\log n)^2.
\tag{3}
\]
The \(L^1\) bound \(\sum_tX(t)\ll n^4\) is exactly the weight-square bound above. For \(t\ne0\) there is also
\[
X(t)\ll D n^2+P M^{o(1)}\ll n^{2+\delta/20},
\tag{4}
\]
with constant absorbed by choosing sufficiently small divisor exponents. For representations with \(Q_1\ne Q_2\), choose an arbitrary first chord and enumerate its signed complementary value by the divisor bound. Only \(O(1)\) primes divide the nonzero norm difference. For \(Q_1=Q_2=L\), one has \(t=L(h_1+h_2)\), so \(L\mid t\); every such \(L\) has only \(D_Q^2\) choices of four roots. This latter count may repeat at \(O(P)\) primes, hence the second term in (4). At \(t=0\) use \(X(0)\le Dn^2P\). The resulting product is \(o((3))\) since \(P_1P_2\le n^{2-40\delta}\).

The following losses are all \(o((3))\). In this list, nonzero levels are already imposed, so (4) applies whichever term is bounded pointwise.
* \(Q_1=Q_2\) on either side: the pointwise weight \(P M^{o(1)}\) multiplies the other side's \(L^1\) bound.
* Repeated roots within either side: pick one chord (at most \(n^2\) choices per prime), then the shared endpoint position and a companion from at most two light classes. The total over levels and over that prime range is \(O(n^{3+4\delta})\), by \(P B_0\ll n^{1+4\delta}\). Multiply by (4).
* \(p\mid t\) on either side: given the first chord, \(p\mid t\) forces \(h_2\equiv-h_1\) because the slope is nonzero. The identity \(4Q=3(a+b)^2+(a-b)^2\) then leaves at most two choices for the residue of the second pair of endpoints, by taking the two signs of its ordinary sum. That side's total mass over levels and primes is \(O(Pn^2B_0^2)=O(n^{4+8\delta}/P)\). Multiplication by (4) and \(P\ge n^{1/3}\) justify removal. The same congruence \(t\equiv\lambda H\) verifies the claimed unit property of \(H\) after removal.
* \(0<|t|\le n^{2-12\delta}\): apply (4) on both sides and count the levels.
* Levels where either surviving \(X_i(t)<n^{2-12\delta}\): multiply the threshold by the other side's \(L^1\) bound.

Divide the remaining mass of (3) by the per-level cap from (4) to obtain the stated level count. Each surviving local quadruple now comes with only \(O(1)\) prime labels, giving at least \(n^{2-13\delta}\) distinct representatives per range. At fixed nonzero \(t\), any fixed root appears in at most \(4nD\) distinct ordered two-chord representations regardless of prime labels: its chord partner has at most \(n\) choices and the other chord value is then fixed and nonzero. Greedy deletion of at most four roots per chosen representation produces the joint matchings at the claimed size.

## Within one norm graph: an exact nonzero horizontal defect

Integrate the second bound of (2) over \(\mathcal E\) and sum good primes. This gives
\[
\sum_{p,\lambda}\sum_tD_{p,\lambda}(t)^2\gg n^{6-9\delta}/(P^2\log n).
\tag{5}
\]
In the four-chord interpretation of this sum, reverse the orientations on one side to write \(\sum_i v_i=0\). Then \(\sum_i h_i\equiv0\bmod p\). To remove a repeated endpoint anywhere, choose one chord, the same-root companion with at most \(2B_0\) choices, a third chord, and the last chord from its fixed nonzero value. This costs \(O(DB_0\sum_{p,\lambda} W_{p,\lambda}^2)\ll n^{5+5\delta}/P\). All four exact norms equal cost only \(P n^2 D_Q^3\) by choosing the first chord. On the other tuples the prime can divide a fixed nonzero norm difference for only \(O(1)\) choices. Hence the entire \(H=0\) contribution there is \(O_\eta(M^\eta n^5)\) by the [fixed ordinary-defect bound](fixed-h-to-shifted-sixth-moment.md). All three costs are \(o((5))\) for \(P\) in the second claim. A surviving \(H\ne0\) is in particular \(|H|\ge p\).

There are at most \(O(P^2)\) possible \((p,\lambda)\); those contributing less than \(n^{6-11\delta}/P^4\) can be discarded. For each remaining pair the genuine integer scalar energy is at most \(D W_{p,\lambda}^3\le D n^{6+15\delta}/P^3\). Comparing with (5) proves the count of such pairs. Passing from weighted chord values to their support \(C_{p,\lambda}\) loses only \(D^4\) in the energy; thus \(E_+(C_{p,\lambda})\ge D^{-4}n^{6-11\delta}/P^4\) and \(|C_{p,\lambda}|\le n^{2+5\delta}/P\). The trivial opposite bound \(|C|^3\) and the [Reiher–Schoen inverse](https://arxiv.org/abs/2308.10245) (fixed auxiliary parameter, size \(\gg K^{-1/2}|C|\), doubling \(O(K^4)\), where \(K=D^4P n^{26\delta}\)) give the stated bounds. Specifically, the aggregate bound must be divided by the \(O(P^2)\) number of slope labels when discarding small labels; it does not imply near-maximal energy per slope. The factor \(P\) in \(K\) is present, unlike the same-prime vertical stride inverse.

## A simultaneous vertical/nonvertical result on the same integer levels

With the same hypotheses, let disjoint dyadic scales \(P,Q\) lie in \([n^{2/3},n^{1-20\delta}]\). Then at least \(n^{2-14\delta}\) distinct nonzero integer levels have both kinds of representations **at once**. At each there is one fixed good prime \(p\asymp P\) dividing the level and both lengths of at least \(n^{2-14\delta}/P\) vertical representations. There are also at least \(n^{2-14\delta}\) nonvertical representations labelled by primes \(q\asymp Q\) as in the first result, and **both** of their lengths and the norms \(Q(a,b)\) are units modulo \(p\) (by inertness). They can be thinned to \(\lfloor n^{1-20\delta}\rfloor\) representatives on each side, with all displayed endpoints distinct. The nonvertical prime need not be the same for these many representatives. If \(P\ge n^{5/6+\nu}\) for fixed \(\nu>2\delta\), then one can enforce \(v_p(t)=1\) and exact own-prime valuation one of both vertical chords as in the square-stride pruning.

Here \(R_p(t)\) denotes the vertical two-chord weight \(D_p(t)\) of the stride inverse, before terminal pruning, built from the signed polynomial \(S_p\). Retain only pairs \((p,q)\) with \(W_{pq}\le n^{2+\delta}/(P Q)\), where \(W_{pq}\) is the number of ordered actual nonzero lengths divisible by \(pq\). There are \(\gg P Q/(\log n)^2\) good pairs: \(\sum_{p,q}W_{pq}\ll n^2\) by the fixed polynomial-height divisor budget. On \(\mathcal E\), \(S_p^2\gg n^{4-4\delta}/P^2\), and \(\sum_\lambda U_{q,\lambda}^2\gg n^{4-4\delta}/Q\). Summing exact coefficient identities gives
\[
\sum_{\mathrm{good}\ (p,q)}\sum_t R_p(t)\sum_\lambda D_{q,\lambda}(t)
 \gg n^{6-9\delta}/(P(\log n)^2).
\tag{6}
\]
For \(t\ne0\), at most \(O(1)\) vertical primes divide \(t\), so \(\sum_p R_p(t)\ll D n^{2+\delta}/P\), and \(\sum_{p,t}R_p(t)\ll n^{4+\delta}/P\). The nonvertical side has (4) and \(L^1\ll n^4\). At zero the product is \(O(D^2 n^4 Q)\) by \(\sum_p W_p\ll n^2\). All losses below are \(o((6))\).

On the nonvertical side remove the equal norm, repeated roots and \(q\mid t\) terms exactly as in the previous proof, now multiplying their respective pointwise or \(L^1\) bounds by the scaled vertical \(L^1\) or pointwise cap. On the vertical side remove repeated roots using their \(L^1\) bound \(O(n^{3+4\delta}/P)\) and nonvertical (4). When \(p\mid t\), a nonvertical representation with one length divisible by \(p\) has both lengths divisible by \(p\), since cubing is injective modulo this inert prime. For fixed \(p,t\), there are at most \(D W_p\) such ordered quadruples, and after the equal-exact-norm cut each is counted \(O(1)\) times across the nonvertical \(q\)'s. The mass lost is therefore at most
\[
 O\left(\frac{D n^{2+\delta}}P\sum_{p,t}R_p(t)\right)
 =O(D n^{6+2\delta}/P^2).
\]
On the vertical side a representation with a length additionally divisible by its paired \(q\) has count \(\le2D W_{pq}\) for fixed \(p,q,t\). The bounded number of vertical \(p\)'s per nonzero \(t\) and the nonvertical \(L^1\) bound give loss \(O(D n^{6+\delta}/(P Q))\). Thus all these extra crossings may be removed for each paired term of (6). For an individual \(q\), this loses only \(2D W_{pq}\) vertical choices; the conclusion does not claim one vertical matching simultaneously avoids all prime labels of the nonvertical matching.

With high \(P\), the original square-stride root deletion preserves the pointwise lower bound; \(\sum_{t:p^2\mid t}R_p(t)\ll n W_p\). Summing in \(p\) and using (4) removes \(O(n^{5+\delta/20})\), negligible against (6) for \(P\le n^{1-20\delta}\).

Finally remove terms with \(|t|\le n^{2-14\delta}\) by the per-level caps, and with total cleaned vertical weight \(<n^{2-13\delta}/P\) or total cleaned nonvertical \(q\)-weight \(<n^{2-13\delta}\) for a given \(p,t\) by the opposite \(L^1\) bounds. More explicitly, cap two types of surviving counts by \(R_p(t)\) and the entire nonvertical weight, respectively; if any good \(q\) has had extra crossings removed, its vertical factor differs from the common post-repeat \(R_p(t)\) by at most \(2D W_{pq}\), already accounted for above. One may therefore prune the small vertical count before deciding on any particular \(q\). There are only \(O(1)\) \(p\)'s per \(t\), and the per-level cap is \(O(n^{4+2\delta}/P)\), yielding the asserted number of levels. For each pick one surviving \(p\), ignoring the now optional dependence of the vertical matching on \(q\). The vertical root incidence bound is \(4D B_0\) with its own \(P\), and the nonvertical one is \(4nD\), so greedy selection as in the stride inverse makes both families jointly endpoint-disjoint.

The unresolved structural estimate is to constrain equal-score sums of genuinely sparse norm-graph chords **over many different primes for the same \(A\)**. A bound that replaces each graph by all points on its modular conic or assumes residue equidistribution has not been proved.
