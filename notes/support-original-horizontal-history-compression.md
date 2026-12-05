# Three true references compress the original prescribed horizontal value

This is for the original **additive isotropic horizontal test**
\[
 H(E,F)=\frac{(G-G')(jk-j'k')}{(j-j')(k-k')}.
\]
It is not the multiplicative B09 horizontal product of two \(\phi\)'s. It complements the [oblivious test-value list](https://github.com/Su-long-ai/math/blob/e47a34764445fc049826d7af22bedeebce2c80e6/notes/original-oblivious-sparse-horizontal-tests.md) and the [four-witness normalized experiment](https://github.com/Su-long-ai/math/blob/2e5c5cd25193f032992a194d877cc3b393379842/notes/original-four-witness-before-target-prime.md), but its three-source compression presupposes the actual reference history; it does not supply it at the single-pair normalization.

Fix the same true exact nonzero scalar level \(t\), the true rows \(E=(j,k,G)\), \(G=f(x)-f(y)\), \(G-t=f(u)-f(v)\), and a preassigned nonzero rational \(h\) of polynomial height. The target triple is \((J,K,G')\) and \(P'=JK\); write \(P=jk\). The exact or native live equation is
\[
      F_E(J,K,G')=(G'-G)(JK-P)-h(J-j)(K-k)=0,                    \tag{1}
\]
with true nonzero gap coordinates and live \(\Delta j,\Delta k\). All actual arithmetic below uses the original nonzero complementary exact score.

## 1. Two refs give a curve, one more usually kills it

The hypersurface (1) over an algebraic closure is integral: it is linear in \(G'\) and primitive because \(\gcd(JK-P,(J-j)(K-k))=1\), with \(P\ne0\). Distinct source triples give distinct hypersurfaces at the same \(h\ne0\); the leading \(JKG'\) coefficient is one, and the linear \(J,K\) coefficients read \(k,j\) while the \(JK\) coefficient reads \(G+h\). Consequently two distinct sources give a bounded-degree target set of dimension at most one, including their possible constant coordinate pieces. The geometry is componentwise on the nonzero live domain, not a count of all solutions to a cleared relation on a dead axis.

For any one-dimensional irreducible component \(\mathcal C\) of that actual target locus, consider true sources whose equation (1) **contains \(\mathcal C\)** and is live on a dense open of it. At most \(Ln\) actual sources do so over characteristic zero, or \(LnB_p\) over a native prime with physical upper bound \(B_p\) on raw residue buckets. Proof:

* Suppose the target gap \(J\) varies. For fixed source \(j\) outside boundedly many exceptional field values, the fibre \(J=j\) on \(\mathcal C\) has a finite point. Evaluating (1) at it gives either \((j,G)\) in the \((J,G')\) projection curve, or \((j,k)\) in the \((J,K)\) projection curve. The finitely many missing/pole exceptional source gaps cost \(LnB_p\) in total: expose the actual head \(x\), constrain the mate by its gap residue, and divisor-lift the other true chord.
* On the first branch, choose one fixed target point \(P_0=(J_0,K_0,G_0')\) on \(\mathcal C\) with \(J_0\ne j\) (two choices cover all \(j\)). Equation (1) is now linear in \(k\), with coefficient \(j(G-G_0')-h(j-J_0)\). If that coefficient vanishes its constant term must be \(hK_0(j-J_0)^2/j\ne0\), a contradiction. Thus \(k\) is solved by a rational function of \((j,G)\).
* On the second branch, if the target \(JK\) is nonconstant, choose one of two fixed target points with \(P_0'\ne jk\), and (1) solves \(G\) by a rational function of \((j,k)\). If instead \(JK=P_*\) is constant, this branch has \(jk=P_*\), and (1) would force \((J-j)(K-k)\) identically zero, contradicting the live variation of \(J,K\) on the nonzero product curve.
  
Thus outside bounded exceptional source gaps, in either branch the preserving source triples lie on a bounded-degree curve, including a possibly vertical \((j,G)\) projection. For a fixed **actual upper head** \(x=z\), \(G=G_z(j)\). The curve of possible \((j,G)\) meets this cubic graph in boundedly many \(j\)'s unless it is that very graph. There are at most boundedly many exceptional \(z\)'s, because \(G_z(J)=J^3-3zJ^2+(3z^2+\kappa)J\) are distinct. With a good \(z\), a true exact \(j\) reads \(y\), and the known nonzero opposite score reads the other physical chord by divisors. Modulo a field, the finite residue list for \(j\) gives at most \(B_p\) actual \(y\)'s, still with the same exact divisor readout. For an exceptional \(z\) residue use \(O(B_p)\) actual first roots and any mate. This proves the stated actual cost.

If \(J\) is constant and \(K\) varies on \(\mathcal C\), exchange the two true chords in both operands, with \(G\mapsto G-t,\ t\mapsto-t\); \(H\) is unchanged. If both gaps are constant and the curve is nontrivial, its score must vary. Then (1) cannot hold identically on its live domain: with unequal products the left side varies in the score, and with equal products the prescribed nonzero \(h\) is impossible.

Therefore, from any two fixed distinct genuine references, **one more actual reference** suffices to kill every target curve of the exact common \(h\)-fibre whenever the source width is above the \(Ln\) exception bound. The exceptional third sources are counted, not assumed absent. This gives \(O(1)\) complete exact target triples after exposure, even if the three physical reference roots were not independent across their chords.

## 2. Fixed-history prime names

With the above three actual source witnesses and the fixed \(h\) held, the three equations (1), saturated by the original live tests, are a fixed-size polynomial system with polynomial-height rational data. Its exact live set is zero-dimensional. Hence there are bounded-degree univariate polynomials of polynomial height in \(J,K,G'\), each nonzero, which any exact target satisfies. They specialize as necessary conditions at every prime outside one nonzero integer \(\Delta\) of polynomial height computable from the fixed histories and \(h\), **before the unknown target is read**. Use the fixed-system elimination and specialization certificates of the [literal curve-history proof, §3](support-b09-curve-history-compression.md): add an inverse of the product of excluded factors, pick a lexicographic elimination basis on the appropriate rational parameter stratum, and clear its finite list of leading coefficients and denominators. No arithmetic smoothness of the original sampled surface is required for this fixed finite system.

Outside these divisor primes every permitted native target tuple has bounded lists of all three residue coordinates. A tuple \((j,k,G)\) with \(j\) a unit bounds the raw upper residues: \(G_z(j)=G\) is quadratic in the upper head \(z\). There are at most \(O(B_p^2)\) choices of actual upper pair in a native tuple and then only \(L\) choices by the actual nonzero opposite score; on a globally raw-injective prime the cost is \(L\), not an ambient field cardinality. Every actual target which does not satisfy the three exact equations univariate in its triple has at most \(O(1)\) matching prime names in a polynomial-scale bank: such a prime divides a nonzero univariate evaluation of polynomial height. The exceptional exact root menus themselves have only boundedly many physical targets on the strict tail. Likewise, \(\Delta\) has only \(O(1)\) prime names in such a bank (and possibly \(O(\sqrt{\log n})\) in the subpower bank). Neither assertion prices the total possible original histories.

## 3. The original positive graph upper at one prime

At a fixed \(p,t\) live residue graph of the same prescribed \(h\), let \(\rho\) be the true marked edge fraction and use independent source/target weights of max atom \(L/B\) at original true width \(B\); \(B_p\) denotes the physical raw residue bucket cap. Sample \(m\ge3\) actual source rows. If there is a pair of distinct native source triples, choose it among the finitely many pairs; it gives a bounded list of true target curves. If one such curve remains after all sampled sources, the other \(m-2\) each pay the preserving-source budget \(LnB_p\), independently for this now known curve. When no such curve remains, the target native set is bounded and its actual count is \(LB_p^2\). Finally the probability that all sampled sources share one native triple is at most \((LB_p^2/B)^{m-1}\); this uses the genuine lift of a fixed score/gap triple, not injectivity of arbitrary global labels. Jensen on target degree therefore gives
\[
        \rho^m\ll_m LB_p^2/B+(LnB_p/B)^{m-2}+
                       (LB_p^2/B)^{m-1}.
\]
The old \(p\) and the exact level remain fixed. This upper can be unioned over an oblivious polylogarithmic list of \(h\)'s by its actual number of tests. It is not a lower at any chosen prime, or an improvement of the low-excess lower unless the roster and bucket scales make the two estimates comparable. The already established \(\rho\) lower of order \(1/q\) in a small measuring bank does not by itself satisfy this requirement.

[Standalone regression](../experiments/support-original-horizontal-history-compression.js) checks the literal cubic coefficients, the fibre-at-equal-gap split, the nonvanishing exceptional coefficient, and exact divisor-limited prime names for known true-source cancellations.
