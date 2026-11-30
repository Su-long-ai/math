# Arbitrary vertical row bins lead to hybrid Fourier samples on the actual partner

This is a conditional elimination of arbitrary row centers, not an estimate for all hybrid samples. Use the same fixed root set \(A\subset[1,M]\), \(n\asymp\sqrt M\), and actual vertical/nonvertical common-integer-level mixed sum as in [the common-level inverse](nonvertical-cubic-slope-inverse.md). Write \(F(\alpha)=\sum_{x\in A}e(\alpha x^3)\). In a vertical prime range \(p\asymp P\), after the usual cuts,
\[
R_p(t)\le DW_p,\qquad W_p\le n^{2+\delta}/P,\qquad \sum_pW_p\ll n^2,
\]
where \(W_p\) counts distinct ordered root pairs in the same residue class and \(D\ll_\eta M^\eta\). The nonvertical actual quadruples under consideration have unequal exact norms, so each such quadruple can be labelled by only \(O(1)\) nonvertical primes \(q\) in the other polynomial dyadic range: each divides its nonzero exact norm gap.

Assume the part of the mixed mass under consideration comes from true levels \(t\) satisfying \(p\mid t\) and
\[
\|t/p^3-\vartheta_p\|_{\mathbb T}\le C/p,
\tag{1}
\]
with any center \(\vartheta_p\) selected separately for each \(p\). In particular, this covers arbitrary different cube bins for different vertical root classes: if the two endpoints of each vertical chord lie in the same row's interval of width \(O(p^2)\) modulo \(p^3\), both chord scores are in a window about zero of that width. Their sum \(t\) is in (1), independently of the row centers. More generally (1) can be the sum of boundedly many chosen compressed-score bins; a union of \(J\) possible windows costs a factor \(J\) in the estimates below.

Let \(N_p\) count actual ordered four-root quadruples from \(A\) with signed cubic score in (1) and divisible by \(p\) (it is harmless to include repetitions). For \(2\le L\le c_C p\), Fejér's kernel majorizes the indicated window up to \(O_C(1/L)\). Use orthogonality for the divisibility by \(p\). After expansion over actual roots,
\[
N_p\ll_C\frac1{Lp}\sum_{|u|<L}\sum_{b\bmod p}
 \left|F\!\left(\frac u{p^3}+\frac b p\right)\right|^4.
\tag{2}
\]
The window center contributes a phase of modulus one, discarded by triangle inequality. For every \(u\), independently,
\[
\sum_{b\bmod p}\left|F\!\left(\frac u{p^3}+\frac bp\right)\right|^2
=p\sum_{\tau\bmod p}\left|\sum_{\substack{x\in A\\x^3\equiv\tau\bmod p}}e(ux^3/p^3)\right|^2
\le p(n+W_p)\ll n^{2+\delta}.
\tag{3}
\]
Here \(p\equiv2\pmod3\) makes cubing bijective and \(P\le n\). Thus if all samples with \(0<|u|<L\) have magnitude \(<n^{1-\gamma}\), the \(u=0\) term carries its own \(L^{-1}\) factor and
\[
N_p\ll_C\frac{n^{4+\delta}}P(L^{-1}+n^{-2\gamma});
\qquad N_p\ll_C n^{4+\delta}/P
\quad\hbox{always}.
\tag{4}
\]
The mixed contribution of this level-window stratum is at most \(O(\sum_p D W_pN_p)\), using the bounded number of actual nonvertical labels. Among the primes where all nonzero \(u\) samples are small, (4) makes this
\[
O\!\left(D\,n^{6+\delta}P^{-1}(L^{-1}+n^{-2\gamma})\right).
\]
If the level-window supplies a fixed proportion of the inverse's lower bound \(\gg n^{6-9\delta}/(P\log^2n)\), and \(\min(\log_n L,2\gamma)>11\delta\) with \(D\le n^{\delta/1000}\), this is negligible. Each remaining prime has weight \(O(D n^{6+2\delta}/P^2)\), so there must be \(\gg P n^{-11\delta}/(D\log^2n)\) different primes with an actual **hybrid large sample**
\[
 \max_{\substack{0<|u|<L\\ b\bmod p}}\left|F\!\left(\frac u{p^3}+\frac bp\right)\right|\ge n^{1-\gamma}.
\tag{5}
\]
This reduction treats all row-bin centers at once; it does not commute an estimate for \(b=0\) with a supremum over \(b\).

## Rational major-arc part of the hybrid samples is removable

Fix \(n^\rho\le P\le n^{1-\kappa}\) with \(\rho,\kappa>0\). There are fixed \(e,\gamma,\sigma>0\) (depending only on \(\rho,\kappa\)) such that, for all but \(O(Pn^{-\sigma})\) integers \(m\asymp P\), every hybrid sample with \(0<|u|\le n^e\) is \(<n^{1-\gamma}\) whenever \(b/m\) satisfies a small-denominator rational proximity
\[
 |s b-r m|\le n^e,\qquad 1\le s\le n^e,
\tag{6}
\]
for some integers \(r,s\); choose \(0\le b<m\), so one can restrict \(|r|=O(s+1)\). In particular \(b\) itself may be comparable to \(m\). Write \(k=s b-rm\), so the frequency in (5) is
\[
 r/s + k/(s m)+u/m^3 .
\]
For any fixed quadruple \((r,s,k,u)\) in these ranges, expansion as in [the two-term derivative mean](stride-cross-residue-averages.md#5-low-complexity-row-dependent-cube-bins-also-fail-for-most-moduli) gives
\[
\sum_{P<m\le2P}\left|F\!\left(r/s+k/(s m)+u/m^3\right)\right|^2\ll Pn^{2-\sigma_0}
\tag{7}
\]
for some fixed \(\sigma_0>0\). Indeed the constant root-pair phase \(r(x^3-y^3)/s\) can be removed before taking absolute values of each modulus sum. The variable phase is exactly \(X/m^3+Y/m\) there, with \(X=u(x^3-y^3)\) and the rational \(Y=k(x^3-y^3)/s\); the derivative proof uses only the height bounds of these real coefficients, not the integrality of \(Y\). First run that proof with a fixed admissible height exponent \(e_0>0\) and its resulting \(\sigma_0\), then choose \(e,\gamma\ll \sigma_0\). Union over \(O(n^{4e})\) possibilities and apply Markov at \(n^{2-2\gamma}\); choose \(\sigma<\sigma_0-4e-2\gamma\). This proves the assertion uniformly over all (6).

Thus for sufficiently small near-maximality exponent \(\delta\), a genuine substantial contribution from row-bin-concentrated vertical pairs forces many hybrid large samples whose \(b/p\) are **outside** these small-denominator rational neighborhoods. The fixed-function derivative estimate does not rule out those \(b\)'s, and (2) alone gives no reason for them to be near (6).

## Each rich modulus supplies many actual harmonics

Prune primes with \(N_p<n^{4-11\delta}/P\) by \(\sum_pW_p\ll n^2\); their mixed weight is at most \(O(D n^{6-11\delta}/P)\), negligible. The lower mixed mass therefore forces \(\gg P n^{-11\delta}/(D\log^2 n)\) primes with \(N_p\ge n^{4-11\delta}/P\). For each, (2) implies a total fourth-power sample mass \(\gg L n^{4-11\delta}\). By (3), each individual \(u\) can contribute at most \(O(n^{4+\delta})\) after the sum in \(b\), whereas if all its \(b\) samples are smaller than \(n^{1-\gamma}\), it contributes only \(O(n^{4+\delta-2\gamma})\). For \(L\gg n^{12\delta}\) and \(2\gamma>12\delta\) with fixed slack, the \(u=0\) term and all low-amplitude \(u\)'s are negligible. Each rich prime consequently has
\[
\gg L n^{-12\delta}
\]
distinct **nonzero** harmonics \(u\) for which some \(b\) has magnitude at least \(n^{1-\gamma}\). This works at every choice of \(L\) meeting the range of (2). In particular \(L\asymp P\) gives \(\gg P^2 n^{-23\delta}/(D\log^2n)\) distinct selected hybrid samples (the denominator is \(p^3\) when \(0<|u|<p\)). The saving for small rational neighborhoods in (6) still uses its own small-\(L\) range; the amplification does not provide it for the large \(u\) range.

For example, for \(u\ll p^{1-\epsilon}\) the hybrid samples are approximated by the Fourier transform of the actual first/high cubic digit graph: writing \(x^3\bmod p^3=r+p k+p^2\ell\) with digits \(0\le r,k,\ell<p\),
\[
F(u/p^3+b/p)
=\sum_{x\in A}e_p(u\ell+b r)+O(n|u|/p).
\]
A thick graph can have many large characters without aligning them in a low-complexity linear family. Distinct-prime CRT also gives exact small-coefficient additive dissociation across individual primes, but the product denominators in higher moments are far larger than the scalar cube height \(M^3\). Neither observation controls all adaptive \(b\) for the same actual \(A\).

## Amplification to many separated samples, with large roots

Suppose the mixed contribution in (1) is a fixed proportion of the original near-maximal mixed lower bound. For every good prime with
\[
N_p\ge n^{4-11\delta}/P
\tag{8}
\]
and \(L\asymp c P\) with a sufficiently small fixed \(c>0\), the sum in (2) is \(\gg L n^{4-11\delta}\). Primes below the threshold (8) contribute \(O(D n^{6-11\delta}/P)\) to the mixed count by \(\sum_p W_p\ll n^2\), which is negligible. There are therefore still \(\gg P n^{-11\delta}/(D\log^2 n)\) rich primes by the same per-prime mixed upper bound. For each such prime, the single \(u=0\) term is negligible (\(L\gg n^{12\delta}\)). Take \(\gamma=8\delta\). A nonzero \(u\) for which every \(b\) is below \(n^{1-\gamma}\) contributes at most \(O(n^{4+\delta-2\gamma})\) by (3); each other \(u\) contributes at most \(O(n^{4+\delta})\). It follows that there are \(\gg L n^{-12\delta}\) distinct nonzero \(u\)'s with a high sample, not just one.

An extra independent mean gives many distinct \(b\)'s, provided the input is made of large roots \(A\subset[n^{3/2},M]\). We may arrange this for studying a near-maximal moment: by [Hughes–Wooley, Theorem 4.1](https://arxiv.org/abs/1911.12262), the removed roots in \([1,n^{3/2}]\) have eighth moment \(O_\eta(n^{11/2+\eta})\). Minkowski leaves eighth moment \(\gg n^{6-\delta}\) on the large roots, and the preceding proofs can be rerun there using the original upper scale \(n\) in the cardinality budgets. This may change which true levels carry substantial windowed mass; only a substantial window contribution in this rerun is assumed. The root heights for the reduced input remain polynomial and its size is at most \(n\). Primality, the large-value threshold, and all cut estimates used above only need these bounds.

For this large-root input the [global common-bin estimate](stride-cross-residue-averages.md#3-true-many-modulus-exclusion-of-one-common-cube-bin) has a saving independent of how close \(P\) is to \(n\). Fix any \(0<\rho<1\) and allow \(n^\rho\le P\le n\). In that derivative proof, the pairs with \(|a(x^3-y^3)|\le P^3 n^{e_0}\) now satisfy
\[
 |x-y| \le n^{e_0},
\]
since both roots are at least \(n^{3/2}\) and \(|x^3-y^3|\ge n^3|x-y|\). There are at most \(O(n^{1+e_0})\) such pairs, rather than \(O(n(1+P n^{e_0/3}))\). The remainder of the derivative estimate is unchanged, with a fixed \(e_0<\rho/100\); the derivative gains depend on \(\rho\) and this \(e_0\), not on \(P\)'s relative distance from \(n\). Thus some fixed \(b_0>0\), depending only on \(\rho\), has the following property for most primes: outside \(O(Pn^{-4b_0})\) exceptional moduli, every interval of width \(O(p^2)\) modulo \(p^3\) contains \(O(n^{1-b_0})\) of the actual cube residues, counting multiplicity. Any fixed constant in the width is harmless.

At such a prime, for each **fixed** \(b\), apply Fejér's inequality in the \(u\) variable with bandwidth \(2L\) and then discard the phase \(e(b(x^3-y^3)/p)\). If \(k_i\) are the histogram counts of the actual cube residues in bins of width comparable to \(p^2\), the result is
\[
 \sum_{|u|<L}|F(u/p^3+b/p)|^2
 \ll p\sum_i k_i^2\ll p n^{2-b_0}.
\tag{9}
\]
For the first inequality, the Fejér kernel at distance \(j\) bins decays as \(O(p/(1+j^2))\) (allow circular wrap); sum by Cauchy over offsets of histogram bins. Its coefficient weights are at least \(1/2\) on \(|u|<L\).

Thus a specific \(b\) accounts for at most \(O(p n^{-b_0+2\gamma})\) of the high \(u\)'s. Each rich good prime in (8) has \(\gg n^{b_0-2\gamma-12\delta}\) distinct \(b\)'s that carry such a sample. The excessive-bin exceptional primes are negligible among the rich ones, since \(b_0\) can be fixed first and \(\delta\) taken sufficiently small. Choose one nonzero \(u\) per distinct \(b\ne0\). At scales \(P\asymp n^{1-\kappa}\), with \(0<\kappa<b_0/4\) and \(20\delta<\kappa\) also sufficiently small relative to \(b_0\), the selected samples include \(\gg n^{1+b_0/4}\) distinct real frequencies. They have spacing \(\gg P^{-2}\): their reduced centers \(b/p\) are distinct with mutual distance at least \(1/(4P^2)\), and the displacement \(u/p^3\) has size at most \(c/P^2\).

This avoids collapsing all \(u\)'s per prime into one large value, and supplies more than \(n\) separated samples in the near-maximal windowed case. It is not a contradiction by a pointwise Weyl estimate or by completing the root sum and using absolute Gram values. The trivial diagonal in such a Gram argument is now subcritical, but even a square-root absolute off-diagonal bound \(O(M^{1/2})\) is of order \(n\), the threshold at which that absolute-value argument still gives only a bound of order \(n\) for the samples. A signed estimate, or a different structural use of the simultaneous separated frequencies, is needed. The large-root reduction and sample inference make no claim about the unwindowed part of the true mixed count.

### Local repulsion between high samples on the actual sparse roots

A second many-\(b\) proof keeps the actual \(A\) even in the Gram step. For a good \(p\), the derivative mean and a small union bound give fixed positive \(\lambda,e_1\) with
\[
 |F(d/p^3)|\ll n^{1-\lambda}\qquad(0<|d|\le n^{e_1}).
\]
The admissible \(e_1\) may be taken small relative to the fixed mean saving and is independent of \(\kappa\) for large roots as above. For a fixed \(b\), suppose there are \(T\) high samples with distinct \(u_i\) in one interval of length \(n^{e_1}\). Pair the \(T\) row vectors \((e((u_i/p^3+b/p)x^3))_{x\in A}\) with the actual all-ones vector and align their scalar outputs by unit phases. Cauchy, with diagonal norms at most \(n\) and off-diagonal inner products given by \(F((u_i-u_j)/p^3)\), gives
\[
 T^2 n^{2-2\gamma}\ll Tn^2+T^2 n^{2-\lambda}.
\]
If \(2\gamma<\lambda\) then \(T\ll n^{2\gamma}\). Partition the full \(u\)-range into \(O(p/n^{e_1})\) intervals. Each fixed \(b\) supports at most \(O(p n^{2\gamma-e_1})\) high samples, and hence a rich prime has \(\gg n^{e_1-2\gamma-12\delta}\) many \(b\)'s. The variant with \(b-b'\) also in one of the permitted small-denominator windows of (6) gives the same repulsion for a group with all \(u_i\) distinct; apply the fixed-input hybrid mean to the pairwise differences. None of these same-prime steps bounds the arbitrary signed Gram cross terms between different primes.
