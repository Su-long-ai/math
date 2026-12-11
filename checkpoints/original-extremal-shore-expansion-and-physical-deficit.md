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
In particular at \(W_p\le K_0 T/p\) **every** original-shore event of unmarked octet probability \(b\) occurs on both actual shores of at least \(b^2 T/p\) pairs. The transverse conclusion after pruning follows with the order of operations in §4 below; in particular raw heavy-residue owners are removed *before* Jensen. An event of fixed positive weight remains represented by physical proper crossings. To assert a vanishing event survives, compare its squared mass against the actual deletion error.

For the extremal four-on-one-side walk, by taking \(w(X)=|g(X_1)-g(X_2)|^2/4\) for unit \(g\), the uniform-root variance is \(\ll\sqrt{K_0\,\mathbb E_p|g(X_1)-g(X_2)|^2}\). In particular, test the *crossed* phase \(e(d(f(X_1)+f(X_3)-f(Y_1)-f(Y_3)))\) on this same matched population. Swapping \(X_1,X_2\) preserves the marking law. The triangle inequality bounds \(\mathbb E_p|g(X_1)-g(X_2)|^2\) by eight times the crossed real deficit for \(g=e(df)\). This implies squared raw deficit \(\ll K_0\) times that crossed deficit, at the same \(d,p\). It does **not** turn the usual *uncrossed* native numerator (which probes exactly slots 1 and 2) into a crossed probe. No condition has been put on replacing a genuine \(p^3\)-unit by an ordinary \(1/p\) shift.

**What is still missing.** A mere \(H(d)\ge T/m^{o(1)}\) says nothing close to (1)'s near-unit premise. Already \(A=\{1,2\},\,f(x)=x^3,\ d=1/14\) is exactly ratio-extremal at \(s=5\) (\(T=70\), singleton \(T=1\)) but \(F(d)=0,\ H(d)=6\). This is a finite guard, not a counterexample at a growing positive excess. The known same-native supplier gives weaker amplitude or denominators beyond the effective capacity. The unrestricted global upper, including true intermediate amplitudes, has not followed.

## 4. Positive signed signals on genuinely crossed and individual raw lags, not solely the marked lag

For an arbitrary finite family of **complex** functions \(w_i(X)\) on the whole positive shore define the two unnormalized Gram matrices \(G_{ij}=\sum_{v} z_{i,v}\overline{z_{j,v}}\) and \(G^p_{ij}=\sum_{v,t} z_{i,v,t}\overline{z_{j,v,t}}\), where each \(z\) is the sum of its function on the indicated actual rows and \(t=f(X_1)+f(X_2)\bmod p\). Vector-valued Cauchy on the \(p\) bins of each true four-sum yields
\[
                    G^p \succeq G/p
\tag{4}
\]
in positive-semidefinite order: apply scalar Cauchy to every complex linear combination. No ratio extremality, primality or favorable frequency is needed. Entrywise inequalities for arbitrary two *different* functions are not implied.

In particular choose any real vector \({\bf d}=(d_1,d_2,d_3,d_4)\), even after \(p\) and the physical input are known. Let \(I({\bf d})=\int\prod_{i=1}^4|F(\theta+d_i)|^2\,d\theta\). With \(w(X)=e(\sum_i d_i f(X_i))\), (4) gives the all-points identity/inequality
\[
 \sum_{\substack{v(X)=v(Y)\\ \beta(X)=\beta(Y)\bmod p}}
 e\!\left(\sum_i d_i[f(X_i)-f(Y_i)]\right)
     =\sum_{v,t}|z_{v,t}|^2\ \ge I({\bf d})/p .
\tag{5}
\]
The left side is the transform of the **actual vector of four raw chord lags** on that same original marked stock. It is not obtained by pretending the unmarked chord lags are divisible by \(p\). The condition remains \(\beta=f(X_1)+f(X_2)\) throughout. The unmarked integral follows by Fourier orthogonality in the single exact sum \(v\).

* For the old uncrossed two-slot test (5) agrees with the elementary nonnegative lift average of \(H\). For \(d_1=d_3=d,\ d_2=d_4=0\) it gives exactly the same \(H(d)/p\) lower on the **crossed** two-slot lag instead; that lag need not be zero modulo \(p\). The other two-slot subsets work too.
* For just one slot (or three), the right integral is at least \(H(d)\): denoting the positive integrands \(|F(\theta)|^6|F(\theta+d)|^2\) and its swap by \(U,V\), their integrals are equal by \(|F(-\theta)|=|F(\theta)|\); Cauchy gives \(\int U=\int V\ge\int\sqrt{UV}=H(d)\). In particular at a true physical winner \(H(d)\ge T/m^{o(1)}\), **every individual raw chord and every crossed binary projected lag** has a positive signed sum \(\ge T/(p m^{o(1)})\), on this same original \(p\)-marked stock and at the same \(d\). Swapping the two slots within each marked/unmarked binary group on either shore leaves the full-marked law unchanged.
* Take four *different* angular offsets having actual common anchors \(\theta+d_i\) on an original near-full dyad \(|F|\ge V\) of measure \(\mu\), with the shared anchor measure \(\ge\mu/m^{o(1)}\) and \(\mu V^8\ge T/m^{o(1)}\). Then the **one vector phase** in (5) similarly has full-marked real sum \(\ge T/(pm^{o(1)})\). The [genuine commuting angular-cube supplier](original-nearfull-one-winner-full-proper-and-two-high-angles.md) permits offsets chosen from its actual corners, without claiming arbitrary independent real offsets have such anchors. Distinct markings can also be imposed before Cauchy with product loss; exact ties and geometric deletions must be repriced at that product before extracting any proper result.

**Correct pruning order for the genuine transverse ledger.** Work on a dyad \(p\asymp P\) with the fixed margins of [the generic single-match theorem](original-generic-native-single-match-transverse-secants.md), and let \(B_{\rm lift}=L m^{\eta/20}\max(1,m/P)\). First restrict the *common raw alphabet*, before applying any Jensen/Gram lower, to roots with raw-score residue multiplicity \(\le B_{\rm lift}\) (signed copies change only constants). At each fixed raw root the fraction of bank primes where its fibre is heavier is power-small by divisors of nonzero score differences; exact coincidences have bounded multiplicity. Summing the eight slot failures over the actual original octet measure and applying Markov in \(p\), for typical \(p\) this costs \(m^{-c}T\) in the **unmarked** measure. Accordingly every \(|w|\le1\) unmarked Gram entry changes by at most \(m^{-c}T\) at once, whether or not the test was chosen after the prime. Apply (3) or (4) to this restricted alphabet and **only then** divide the error by \(p\). There is no assertion that the original *marked* array lost only \(m^{-c}T/p\) to deleting heavy raw residues.

After this step one can subtract the other guards directly even though some are single-owner tests in the alternative balanced grouping and not in the positive-shore grouping. At nonzero exact balanced level a given four-root source has at most \(L m B_{\rm lift}\) matched opposite owners: choose one of the first two roots, then the residue of the other with at most \(B_{\rm lift}\) lifts, then the exact complementary noncentral binary score with at most \(L\) lifts. When that complementary exact score is central, choose the first, now fixed noncentral binary score first and pay at most \(Lm\); exchange centers after the given signed normalization. The entire zero-level price is \(Lm^4\). The \(O(m^3)\) exact zero sources for each bounded-degree nonzero owner guard thus cost \(Lm^4B_{\rm lift}\) per prime; outside exact zero each source names at most \(L\) prime divisors, hence \(Lm^5B_{\rm lift}\) summed over the bank. Both are power-small at the relevant \(T/p\) scale (on most primes for the second bound). This covers the finite extra first-owner tests in the [two binary exits](https://github.com/Su-long-ai/math/blob/da3cd27301a95c9c72f04d5e664e568dabf11dba/notes/support-original-native-third-leaves-matched-binary-cell.md). With the usual full \(W_p\le L T/p\) at the same typical primes, the weighted pole, tangent and return graphs on the remaining native product cells cost at most \(L B_{\rm lift} m^2\sqrt{W_p}=m^{-c}T/p\); exact ties and nonzero improper lags cost the already established power-small amount. Thus the lower conclusions at \(T/(pm^{o(1)})\) survive in **real part on the same proper physical ledger**, uniformly over the stated tests. This is a lower for each signed sum, not a claim that every record realizes every phase maximum. The truncated transform need not be positive semidefinite.

The operator buys a crossed signal at the **already available** subpower-loss amplitude. Turning it into an upper requires a new quantitative estimate on the actual vector lag transform (or its genuine conditional distribution). Qualitative positivity, expansion of the unmarked root walk, or (4) alone does not force either a nearly unit signal or an upper estimate on a postselected stock.

## 5. A genuine positive-winner cap inside each physical lift coset

The crossed supplier is not tautological at an ordinary marked digit: the old two-slot transform at \(a/p\) is identically its total weight, whereas the single-slot transform on that same ledger can have a true deficit. See the [independent extremal audit, exact positive and signed counterexamples and finite CI](https://github.com/Su-long-ai/math/blob/e69af283ba17bd83097f9c3abb614e25335a2cff/notes/support-original-extremal-phase-expansion-and-conditional-falsifier.md). A simple stronger-in-amplitude packing test follows without ratio extremality.

Use the *common raw capped alphabet* \(A_p\) above, with maximum score-residue fibre \(B\), not an arbitrary edge-pruned array. Let \(M_{p,1}(s)\) be the unnormalized full marked one-slot transform in (5), all other offsets zero. It is real and nonnegative on the entire circle. For **every** real \(s\),
\[
 \sum_{a\bmod p}M_{p,1}(s+a/p)
 =p\sum_{\substack{\rm mark\\p\mid f(X_1)-f(Y_1)}} e\big(s(f(X_1)-f(Y_1))\big)
 \ \le Lp\,m^4B^2 .
\tag{6}
\]
Indeed the old binary match also forces equality of the second slot residues. There are \(\le m^2B^2\) choices for those two pairs of raw letters. For each, the two remaining chords have a prescribed total and at most \(\int|F_{A_p}|^4\le Lm^2\) realizations by shifted Cauchy, including central values. If the raw score is injective on residues, the counted first two raw pairs repeat exactly; in this case the full sum equals \(p|A_p|^2\int|F_{A_p}|^4\), and **the complete sum over the same lifts of the proper single-slot transform is zero**, at every offset. Use power-slack superlinear \(p\) and delete all aliased roots before Gram, as in §4, to get such an alphabet when the raw scores themselves are injective. Polynomial score aliases may first require score branches; one should not assume injectivity for an arbitrary uncapped original input.

It follows from (6) that at most \(L p^2 m^4B^2/(\lambda T)\) lifts in *any* such coset can have full single-slot amplitude \(\ge\lambda T/p\), as can the pruned real part at threshold \(2\lambda T/p\) once \(\lambda\) exceeds the §4 trimming error. In the transversal window \(p\asymp P,\ B=Lm^{\eta/20}\max(1,m/P)\), this is a power-small fraction even at \(\lambda=m^{-o(1)}\). No number of possible complex signs was turned into a positive count: positivity is on the full raw-capped Gram, before the controlled edge errors. This can be tested at the actual existing lower amplitude of the individual-chord supplier, unlike a mere near-unit exclusion. But existing winners can occupy different base cosets: their **total** count of order the grid size divided by \(W\) does not furnish sufficiently many of them in any one coset. No unrestricted upper or contradiction is claimed.
