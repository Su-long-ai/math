# Close the B10 smooth-gcd arithmetic inverse by fixed true anchors

This is a projection inverse on the **actual flagged pairs** of a B10 fan, not an unrestricted scalar eighth-moment claim. It removes the unresolved distinction between large-prime and smooth marks in the [previous marked gcd descent](support-b10-fan-marked-gcd-cell-descent.md). A short switched-gap-class graph reduces to genuine projected lines; the shallow-pitch joint degree-nine and the supply of short classes remain separate.

## 1. Arbitrary true gcd marks: a thick composite cell or bounded-degree carrier

Fix \(M_0\) and an \(F\)-row fan with \(F\ge M_0^\nu\), actual integer projected coordinates \(P_i=(X_i,Y_i)\) of size \(O(M_0)\), and no more than \(M_0^{o(1)}\) rows per exact \(X\)-value. The coordinates may already have undergone common genuine integer rescalings. Let \(0\le a_{ij}\le1\) be weights of ordered actual flagged pairs, with total \(\delta F^2\), \(\delta\ge F^{-e}\). Each contributing pair has distinct \(X_i,X_j\) and \(Y_i,Y_j\) and its own
\[
 q_{ij}=\operatorname{rad}\gcd(|X_i-X_j|,|Y_i-Y_j|)\ge F^\eta .
\]
Weights need not factor or be independently constructed. Fix \(0<\kappa<\eta\), a small positive \(\rho\), and then sufficiently small \(e>0\) (the precise order below). There is either an actual composite residue cell of size at least \(F^{1-\rho}\) with flagged density \(\gg\delta M_0^{-o(1)}\) and squarefree modulus \(r\ge F^\kappa\), or a nonzero integral polynomial of bounded degree and polynomial height vanishing on \(\gg F\delta^k\) literal rows, where \(k=O_{\nu,\eta-\kappa}(1)\). In the second case these rows are real common neighbors of fixed \(k\) actual anchors, and their original common-neighbor product weight is \(\gg F\delta^k\).

**Heavy pairs.** Call a flagged pair heavy if some true squarefree \(r\mid q_{ij}\), \(r\ge F^\kappa\), has a common \(X,Y\) residue cell (for its own actual residues) of size \(K\ge F^{1-\rho}\). If heavy pairs account for at least half the total weight, assign each such pair to a single witnessing cell. Summed over all these cells at all involved \(r\), the count of ordered pairs with unequal literal \(X\)-values is at most \(F^2M_0^{o(1)}\): each nonzero \(X_i-X_j\) has only divisor-many such \(r\)'s. In a cell of size \(K\ge F^{1-\rho}\) this count is \(\ge K(K-M_0^{o(1)})\asymp K^2\). Thus the sum of \(K^2\) over these cells is at most \(F^2M_0^{o(1)}\), and one has the asserted flagged density even counting just the assigned heavy weight. No count of the possible composite moduli is used.

**Nonheavy pairs.** Otherwise use only the nonheavy flagged weights, still of density \(\ge\delta/2\). Choose \(k\) independent, uniformly ordered true anchors. By Jensen,
\[
 \mathbb E_{i_1,\ldots,i_k}\sum_j\prod_{a=1}^k a_{i_a j}\ \ge\ F(\delta/2)^k .
\]
Repeated \(X\)-values among anchors contribute at most \(O_k(M_0^{o(1)})\) to the expectation (collision probability \(O_k(M_0^{o(1)}/F)\) and total product weight at most \(F\)). Choose an anchor tuple with distinct actual \(X\)-values and weighted common-neighbor sum \(\gg_k F\delta^k\). Form the fixed nonzero integer
\[
             B=\prod_{a<a'} |X_{i_a}-X_{i_{a'}}| .
\]
It has polynomial height, with exponent depending only on \(k\). For each genuine common neighbor \(j\), if \(\gcd(q_{i_a j},B)\ge F^\kappa\) for some anchor, it is a genuine squarefree divisor \(r\mid B\). By nonheaviness, the \(r\)-cell of that anchor has fewer than \(F^{1-\rho}\) rows. Union over the \(k\) anchors and at most \(\tau(B)=M_0^{o(1)}\) real \(r\)'s. This removes fewer than \(F^{1-\rho+o(1)}\) rows and product weight, negligible if \(ek<\rho/2\).

On each remaining actual neighbor the numbers
\[
          q'_a=q_{i_a j}/\gcd(q_{i_a j},B)
\]
are at least \(F^{\eta-\kappa}\) and are **pairwise coprime**. In fact any common prime among two marks would divide the nonzero \(X\)-difference between those two anchors and therefore \(B\). Removing the common-support part is done separately for each neighbor; no uniform list of the private primes is needed.

Take \(d\) minimal with \(N=\binom{d+2}{2}\ge2k\). Put \(C=1+\max_{i}(|X_i|,|Y_i|)\), and \(H=\lceil4N C^d\rceil\). Map integer coefficient tuples in \(\{0,\ldots,H\}^N\) to their \(k\) polynomial evaluations at the actual anchors. Each evaluation is bounded by \(NH C^d\); hence there are at most \((2NH C^d+1)^k<(H+1)^N\) outputs. A difference gives nonzero integral \(P\) of degree at most \(d\) vanishing at all anchors, with each coefficient at most \(H\) in modulus and \(\max_i |P(P_i)|\ll_d C^{2d}\). For any remaining \(j\), each \(q'_a\) divides \(P(P_j)\) because both actual coordinate differences to anchor \(i_a\) are divisible by it. Thus
\[
                    \prod_a q'_a \mid P(P_j),\qquad
                    \prod_a q'_a\ge F^{k(\eta-\kappa)}.
\]
Choose \(k\) so large that \(k(\eta-\kappa)\nu>2d+1\); this is possible since \(d=O(\sqrt{k})\). Then \(P(P_j)=0\) literally. Finally choose \(ek<\min(\rho/2,1/2)\), with fixed reserve for divisor losses. This argument does not bound the number of close residue triples one prime at a time and works when all available marks are smooth.

## 2. Short switched classes renew the *same* flags after each composite quotient

Assume on the original weighted edges
\[
           |D_{ij}|=\left|\operatorname{sf}((X_i-X_j)(Y_j-Y_i))\right|\le Y ,
\]
with a small power-size menu as in the [short switched-class fan](support-b10-fan-multiquadratic-line-reduction.md). More generally, fix any \(\beta<2\) and take \(Y\le F_0^\beta\), where \(F_0\) is the original fan size and both actual slot multiplicities are \(M_0^{o(1)}\). We claim that for any sufficiently small prescribed \(\epsilon_0>0\) there is an actual bounded-degree carrier of at least \(F_0^{1-\epsilon_0}\) rows, after choosing the original density exponent sufficiently small. Bounded degrees depend on fixed exponents, not on the marks or input.

Choose a positive \(\tau\), target exponent \(\eta\), and reserve \(b>0\) so small that \((1-b)(1-\tau-\eta)>\beta/2\), with \(b<\epsilon_0/4\) and \(b<1/10\). Whenever \(F\ge F_0^{1-b}\), the [single-coordinate actual class wedge](support-b10-fan-squareclass-large-gcd-inverse.md#2-fully-base-row-adaptive-physical-class-escape) deletes at most \(F^{2-\tau/2+o(1)}\) pairs failing \(|\operatorname{sf}(X_i-X_j)|\ge F^{1-\tau}\) or its literal \(Y\) counterpart. It applies to the actual shifted/divided integer coordinates, with unchanged coordinate multiplicities. On the rest the radical gcd is at least \(F^{1-\tau}/\sqrt Y\ge F^\eta\): the common factor of the two absolute signed squarefree parts is exactly the square root of their product divided by \(|D_{ij}|\). Start and renew this deletion **on the existing weighted flags**. In particular an unflagged edge is never promoted by a modulus.

Apply §1 with effective height exponent \(\nu/2\), any fixed \(\kappa\in(0,\eta)\), and with current \(\delta\) (it can be smaller than a constant). If the output is a heavy cell, divide both coordinates by its *same* genuine modulus after subtracting their respective residues. Signed switched classes are exactly unchanged, since the switched product is divided by \(r^2\). Flag weights are inherited from those very pairs; the density falls by at most a divisor-sized factor before the new negligible wedge deletion. If \(W_i\) is the maximum coordinate diameter, then \(W_{i+1}\le W_i/r_i\) exactly. Set \(T=\lceil4/(\nu\kappa)\rceil\) and choose \(\rho<b/(2T)\). Throughout at most \(T\) such steps the real row count is \(\ge F_0^{1-b}\), but the accumulated contraction is
\[
        \prod_{i<T}r_i\ge F_0^{T(1-b)\kappa}\gg M_0^2 ,
\]
impossible for a nonconstant integer coordinate of initial diameter \(O(M_0)\). There are many distinct actual coordinate values at every such population. The original density exponent and the fixed \(M_0^\zeta\)-style divisor slack can be taken small enough for all finitely many renewals, e.g. with reserve below \(\min(\rho/(8k),\tau/16,\epsilon_0/(8k))\) after comparing \(F\) with \(F_0\). The nonheavy case must have occurred. Its \(F\delta^k\) bound and fixed exponents give at least \(F_0^{1-\epsilon_0}\) actual rows for sufficiently large \(M_0\). The bounded number of affine quotients pulls the polynomial back to a nonzero bounded-degree polynomial in the literal original coordinates, with polynomial height. Factoring it or lifting through the actual ternary cubic loses only a bounded factor; a geometric factor not defined over \(\mathbb Q\) has only boundedly many rational points because those points are shared with its distinct conjugate.

## 3. Reuse on the actual preexisting B10 edge corpus

Substitute the unconditional geometric output of §2 for the arithmetic alternative in [the multiquadratic peeling argument, §3](support-b10-fan-multiquadratic-line-reduction.md#3-actual-dense-pair-loss-and-line-cell-decomposition). The short-class menu exponent must still obey that note's smaller \(J^r\) threshold; §2 by itself permits wider menus but does not prove a multi-cover count for them.

At every stage apply the inverse to the **currently uncovered original flagged graph** on the current actual rows. It yields a carrier large enough for the existing incident-edge estimate *measured against all rows of that stage*, whether or not the final normalized curve's own internal edges are dense. Nonlinear carriers, and edges entering a line from outside that same projected line, cost \(O(F_0^{1-\xi}K)\) over a set of \(K\) stripped rows, as before. Summing over disjoint stripped sets pays all such edges. Thus, given a sufficiently dense original short-class graph, all but a prescribed small fraction of its true flagged pairs accumulate inside the disjoint projected line subfans (with the usual stop when the leftover drops below that fraction). The arithmetic/smooth exit is no longer needed. A common set of true flagged pairs with both lower switched classes short can be peeled on each projection separately and its two original retained pair sets intersected. This yields the same literal two-line carriers as before, now without a separate arithmetic alternative. It does **not** turn two distinct individual lines into a single four-slot line or pay a genuinely nonconjugate shallow-pitch degree-nine joint lift, and does **not** show that unrestricted excess selects the two short classes.

[Exact regression](../experiments/check_support_b10_all_gcd_anchor_inverse.js) exercises the ordered-anchor fixed-product removal on actual cubic rows, and smooth composite quotients with original edge weights and actual switched gaps.
