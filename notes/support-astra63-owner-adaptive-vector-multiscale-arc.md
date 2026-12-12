# A vector multiscale arc exclusion even after the source is known

**Proved fixed-accuracy exclusion on the original integer stock, not a supply or a fifth-power upper bound.** This extends the real-column determinant step of the [multiscale scalar argument](../checkpoints/original-multiscale-rational-arc-sieve-on-true-octets.md) to fixed-dimensional feature vectors. In combination with an exact hyperplane receiver it also permits the tested direction and arc to depend on the entire actual source, or on a genuine fifth root for the [late symmetric reading](support-astra63-exact-nonlinear-source-row-receivers.md#4-a-different-row-whose-direction-may-be-chosen-even-after-a-fifth-root). The scales are newly selected; no conclusion is asserted at a preassigned native prime.

Fix dimension \(d\), positive constants \(B,\theta,\alpha_0\), integer \(h\ge1\), and \(0<\gamma<h\). Let \(\nu\) be a probability supported on \(W\in[-M^B,M^B]^d\cap\mathbb Z^d\), and suppose
\[
                  \sup_{\Pi\ {\rm proper\ affine\ hyperplane}}\nu(\Pi)\le M^{-\theta}.        \tag{1}
\]
At \(p\) let \(V_p(\nu)\) be the maximum mass in \(\|p^{-h}a\cdot W-b\|\le p^{-\gamma}\), over all nonzero rows \(a\bmod p^h\) and \(b\in\mathbb R/\mathbb Z\). Nonunit rows are allowed. For fixed \(c>0\) consider any fixed finite list of dyadic size scales \(P_i=M^{\alpha_i}\), \(\alpha_i=2^{-i}\alpha_0\), such that the number of indices \(i\) at which \(V_p(\nu)\ge c\) for more than \(K_i=O_{B,d,\theta,h,\gamma,\alpha_0,c,i}(1)\) primes is bounded independently of both \(M\) and the length of any fixed list. The bound depends on the displayed fixed parameters but not on \(\nu\). In particular one can choose some scale with \(V_p<c\) for all but a bounded number of primes.

## 1. Pointwise vector determinant argument

Suppose a set \(Z\) of positive constant \(\nu\)-measure meets chosen arcs at \(k_i=\lceil(dB+2)/\alpha_i\rceil\) distinct primes at every scale in a set \(I\). The number of selected scales and all counts are fixed. For one point \(W_0\in Z\), form the \(d\) coordinate rows of \(W-W_0\) and one extra row at each chosen prime:
\[
 R_p(W)\equiv a_p\cdot(W-W_0)\pmod {p^h},\qquad |R_p(W)|\le 2p^{h-\gamma}.
\]
These representatives exist because both points are in the same actual arc. The \(d\) coordinate rows are linearly independent since otherwise \(Z\) would lie in a true proper hyperplane.

In contrast to the scalar lemma, the \(k_i\) rows at one scale need not separate all distinct \(W\). What they do separate is enough. Every fibre of their joint readings is contained in a true proper affine hyperplane. Otherwise choose \(d+1\) affinely independent integer vectors in that fibre. Their \(d\times d\) difference determinant is a nonzero integer of size \(O_d(M^{dB})\). At any selected \(p\), equal readings imply each difference vector is killed modulo \(p^h\) by \(a_p\). Divide by the common \(p\)-power of this row to obtain a nonzero annihilator modulo \(p\); hence \(p\) divides the determinant. The product of the primes from this single scale exceeds the height, a contradiction. Therefore every fibre has measure at most \(M^{-\theta}\). The rank \(r_i\) of its extra rows consequently satisfies
\[
                    \alpha_i r_i\ge \theta/(2h)
\]
for large \(M\), since a basis of \(r_i\) integer rows already determines all the readings and each row has \(O(P_i^h)\) possibilities.

Beginning with the \(d\) true coordinate rows, scan the scales in order of decreasing size and retain extra rows increasing the rank, say \(b_i\) at scale \(i\). In a nonzero minor of the independent family, subtract \(a_p\cdot(W-W_0)\) from every retained row. Its determinant is divisible by \(\prod_{\rm retained}p^h\), including nonunit rows. The original integer entries bound it above by \(O(1)M^{dB}\prod_{\rm retained}p^{h-\gamma}\). Thus \(\gamma\sum_i\alpha_i b_i\le dB+o(1)\). The cumulative rank and geometric scale tail give
\[
        |I|\theta/(2h)\le\sum_{i\in I}\alpha_i r_i
              \le 2d\alpha_0+2dB/\gamma+o(1).
\]
This is a fixed bound \(J\) for the number of scales used by a common positive-mass intersection.

To pass from arbitrary separate masks to a common intersection, suppose at a given scale at least \(\lceil4k_i/c\rceil\) primes witness \(V_p\ge c\); choose one arc at each such prime. At that scale a set of measure at least \(c/2\) belongs to at least a \(c/2\) fraction of those masks. If there are \(s'\) such scales, a positive constant measure set belongs to these good subsets on at least \(cs'/4\) scales. Partition this set by the finitely many patterns and choose one pattern. Select \(k_i\) primes uniformly without replacement from the corresponding list at each of its good scales. Every point of the common pattern survives with probability at least \(\prod_i(c/4)^{k_i}\). Some selections therefore give a common positive-mass set, a contradiction once \(cs'/4>J\). This proves the claimed cardinal bound on bad scales. The argument also works if a supremum is approached rather than attained, by changing \(c\) by an absolute factor.

## 2. Conditional laws on the same original octets

Take \(n\ge M^\epsilon_0\) for a fixed \(\epsilon_0>0\), and suppose \(T\ge n^{5+\delta}\) with \(\delta>0\) fixed. In the true ordered original octet distribution, a source of total \(z\) has weight \(m_z/T\), where \(m_z=r_4(z)\), and its target law is uniform on the \(m_z\) true ordered quadruples. Choose any one of the following fixed feature maps:

* \(W=(S_1,S_2,S_3)\) on the target quadruple of known total, for exact affine planes.
* \(W=(S_1,S_2,S_3,S_1^2,S_2^2,S_3^2,S_4^2)\), for the [exact separated quadratic-plus-linear receiver](support-astra63-exact-nonlinear-source-row-receivers.md).
* With an additional true target root \(w=y_4\) exposed, \(W=(\sum_{i=1}^3 S_i^2,\sum_{i=1}^3 S_i^3)\) on the true triple of total \(z-S(w)\).

The same first-kind bound applies to the true affine feature pair \((C_1,A_3)\) at a prescribed source orientation, with notation from the [single-secant surface receiver](../checkpoints/original-single-secant-source-weighted-surfaces.md). An arbitrary exact affine line \(a C_1+b A_3=c\) with \(b\ne0\) is a nonzero scalar multiple of a source-weighted quadratic with arbitrary affine lower terms, since \(A_3=-3 B_2-C_1\). With \(b=0\), the source-gradient row now has an arbitrary right side; the source-gradient graph proof is unchanged. Its proportional-gradient exception is independent of the right side, and the other two affinely intersecting source hyperplanes still cannot have their affine plane contained in the smooth score threefold. The finitely many singular levels and nonproper sources are priced exactly there. This proves the weighted cap for all exact affine lines, not only origin lines. Thus the modular arc statement also allows the source-specific features \((C_1,A_3)\) themselves, of uniformly polynomial height. It controls an arc in a modular linear combination of the numerator and denominator; it does **not** control an arc in their quotient when the denominator is unrestricted.

In the first two displayed cases, and for this true affine secant feature pair, the weighted mean over sources of the maximal true hyperplane mass is at most
\[
             \frac{L(n^5+\sqrt{n^5T})}{T}\le n^{-\delta/2+o(1)}.
\]
This is the relevant exact receiver with a maximizing plane chosen at every source. In the third case the weighted mean is at most \(Ln^5/T\) using the conditional true fibre bound: each source and possible fourth root contributes at most \(L\) surviving triples. All weights here refer to the original score equality, without reweighting to a shifted or modular ledger. For sufficiently small fixed \(\theta=\theta(\delta,\epsilon_0)>0\), Markov therefore gives (1) on all but \(o(1)\) of the original conditioning mass. All feature heights are polynomial in \(M\).

Now allow the modular row and phase offset to be chosen **after** that conditioning record and after the prime. For every good conditional law of (1), the argument above limits the number of bad scales, where a bad scale is one with more than \(K_i\) high-concentration primes. Choose a fixed list long enough that there is some \(i\) on which the total weight of bad owners is less than any prescribed \(\zeta/4\); this follows by summing the per-owner scale bounds. Among the good owners at \(i\), the sum over primes of their exceptional owner weight is at most \(K_i\). Hence all but \(O_\zeta(K_i)\) primes have exceptional owner weight \(<\zeta/4\). Taking \(c<\zeta/4\) and adding the discarded \(o(1)\) conditioning mass gives on this one scale:
\[
 \text{original captured fraction under the fully adaptive arc test}<\zeta
\]
at every prime outside a bounded exceptional set. No factor \(n^6/T\) or interchange of maxima with a change of underlying stock is involved.

This treats a single adaptive arc per conditioning record. A fixed finite menu is harmless by a union bound and a smaller constant threshold. It does not turn a subpower loss into a fixed-power one, and it gives no control of the original preassigned prime. In particular it need not contradict only a \(T/n^{o(1)}\) central signal.

## 3. Conditional low doubling at a new scale, not ordinary global low doubling

For a single \(\nu\) uniform up to constant multiplicity on a feature set \(Y\) with \(|Y-Y|\le M^{o(1)}|Y|\), the usual translated intersection argument also gives a power version. Choose all witnessing sets across more than the fixed number of forbidden scales and group tuples by their differences from the first entry in \((Y-Y)^{l-1}\). The first coordinates in a largest fibre have translates inside all masks, have \(\nu\)-measure at least \(M^{-o(1)}\prod p^{-\tau}\), and still have at least \(M^{\theta/2}\) distinct joint readings if \(\tau>0\) is sufficiently small. Affine comparability of the feature law to uniform ensures the same determinant argument; translates do not change any hyperplane criterion after restricting to a set of the stated measure. In contrast, having \(|4 f(A)|\le n^{2+o(1)}\) does not by itself give this low doubling for the conditional feature sets, nor does a good scale for every owner separately automatically give a uniform weighted power bound for all owners on a common scale.

## 4. Two quantitative variations without small doubling

**One fixed size scale, but much shorter arcs.** Fix a dyad \(P\le p\le 2P\), any fixed family of true conditional laws \(\nu_o\) with original owner weights, and let \(\bar\mu\) be the weighted mean of the maximum *exact* affine-hyperplane mass. At each owner and prime an arbitrary menu of at most \(K\) exact residue equalities (each a possibly different nonzero affine row modulo \(p^h\)) may be chosen. Its captured fraction, averaged across the primes and the owner weights, is at most
\[
 \min\left(1,\; O_{d,B}(K)\left(\bar\mu+\frac{\log M}{P}\right)^{1/(d+1)}\right).
\]
In particular this applies to a single arc meeting at most \(K\) residue values. Choose a most-populated exact equality from each menu; it gets at least a \(1/K\) fraction. Sample \(d+1\) independent true columns from one conditional law. By Jensen the probability that all are in the selected equality bounds the \((d+1)\)-st power of the averaged captured fraction divided by \(K\). Their difference determinant is divisible by each passing prime, even for a nonunit row as in §1. If it is zero, some incremental draw lay in a true affine span of earlier draws, of probability at most \(d\mu_o\). If it is nonzero, its size \(O_d(M^{dB})\) permits at most \(O_{d,B}(\log M/\log P)\) such primes; dividing by the dyad prime count gives the claimed error. This estimate does not require selecting a new smaller scale, but loses a linear factor in \(K\) and has no guaranteed value on one separately chosen native prime.

**Near-complete narrow-arc menus across scales.** For a single law obeying (1), suppose that at each of more than \(J'\) scales there are at least \(k_i\) primes at which some menu of at most \(p^\tau\) arbitrarily directed arcs covers everything except \(M^{-\eta}\) of the law. Here \(\eta>0\) is fixed, \(J'\) is taken fixed sufficiently large, and then \(\tau>0\) sufficiently small depending on the fixed scale list. This is impossible, whether or not the law has small doubling. Choose \(k_i\) primes on each of \(J'\) bad scales and intersect the covered sets first; their complement has mass \(O(M^{-\eta})\). At every selected prime keep the most populated arc on the retained set, losing at most \(p^\tau\). The final mass is at least \(M^{-\theta/4}\) for small enough \(\tau\). Every joint fibre is still a true affine hyperplane, so every scale rank is at least \(\theta/(2h\alpha_i)\) for large \(M\). This contradicts the same retained-minor budget. A constant-fraction menu (rather than near-complete coverage), or a family chosen only at one prescribed \(p\), is not excluded by this argument.

## 5. Finite regression and scope

The [finite Python fixture](../experiments/astra63_owner_adaptive_vector_arc.py) ran under [GitHub Actions #48999505184 / job #150712581066](https://github.com/Su-long-ai/math/actions/runs/48999505184/job/150712581066) at `73e8607def5658270aacb417480ba86c71729ab3`. It checked 312 vanishing differences in genuinely nonsingleton three-dimensional mod fibres and 8,335 nonzero retained determinants divisible by both full \(p^2\) factors, one row nonunit. On the exact Markoff stock, there are 96 true source/target words and 16 late owners; the weighted count is 36,864. On the independent exact Mahler stock, there are 144 true source/target words, 19 late owners and 24 distinct owner-feature pairs, including 40 nonzero exact determinants passing an adaptive modular line. The separately enumerated weighted count is 77,760. These are finite structural checks, not asymptotic evidence for the moment conjecture.
